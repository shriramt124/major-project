'use client';

import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX, X, Zap, Brain } from 'lucide-react';

export default function VoiceChat({ onInput, isProcessing, responseToSpeak }) {
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [autoMode, setAutoMode] = useState(false);
    const [useOfflineModel, setUseOfflineModel] = useState(false); // Toggle for Python Service

    const recognitionRef = useRef(null);
    const synthRef = useRef(null);
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);

    // Initialize Browser Speech Recognition (Fallback/Fast Mode)
    useEffect(() => {
        if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = false;
            recognitionRef.current.lang = 'en-US';

            recognitionRef.current.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                console.log('Browser STT:', transcript);
                onInput(transcript);
                setIsListening(false);
            };

            recognitionRef.current.onerror = (event) => {
                if (event.error === 'no-speech') {
                    // Ignore no-speech error as it just means silence
                    return;
                }
                console.error('Browser STT Error:', event.error);
                setIsListening(false);
                setAutoMode(false);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        }

        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            synthRef.current = window.speechSynthesis;
        }

        return () => {
            recognitionRef.current?.stop();
            synthRef.current?.cancel();
        };
    }, [onInput]);

    // Handle Auto-Speaking when response changes
    useEffect(() => {
        if (responseToSpeak && autoMode) {
            if (useOfflineModel) {
                speakOffline(responseToSpeak);
            } else {
                speakBrowser(responseToSpeak);
            }
        }
    }, [responseToSpeak, autoMode, useOfflineModel]);

    // --- Offline Service Logic (Python) ---

    // --- WAV Encoder Helper ---
    const encodeWAV = (samples, sampleRate) => {
        const buffer = new ArrayBuffer(44 + samples.length * 2);
        const view = new DataView(buffer);
        const writeString = (view, offset, string) => {
            for (let i = 0; i < string.length; i++) view.setUint8(offset + i, string.charCodeAt(i));
        };
        writeString(view, 0, 'RIFF');
        view.setUint32(4, 36 + samples.length * 2, true);
        writeString(view, 8, 'WAVE');
        writeString(view, 12, 'fmt ');
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true);
        view.setUint16(22, 1, true);
        view.setUint32(24, sampleRate, true);
        view.setUint32(28, sampleRate * 2, true);
        view.setUint16(32, 2, true);
        view.setUint16(34, 16, true);
        writeString(view, 36, 'data');
        view.setUint32(40, samples.length * 2, true);
        const floatTo16BitPCM = (output, offset, input) => {
            for (let i = 0; i < input.length; i++, offset += 2) {
                const s = Math.max(-1, Math.min(1, input[i]));
                output.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
            }
        };
        floatTo16BitPCM(view, 44, samples);
        return view;
    };

    const sendAudioToPython = async (audioBlob) => {
        setIsListening(false);

        const formData = new FormData();
        formData.append("file", audioBlob, "recording.wav");

        try {
            const response = await fetch('http://localhost:8000/stt', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) throw new Error('STT Service Error');

            const data = await response.json();
            console.log('Python STT:', data.text);
            if (data.text && data.text.trim().length > 0) {
                onInput(data.text);
            } else {
                console.warn("STT returned empty text, ignoring.");
            }

        } catch (error) {
            console.error("Offline STT Failed:", error);
            alert("Offline Service Error. Ensure 'python main.py' is running.");
            setAutoMode(false);
        }
    };

    const stopOfflineListening = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
            mediaRecorderRef.current.stop();
            setIsListening(false);
        }
    };

    const startOfflineListening = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            audioChunksRef.current = [];

            // --- VAD (Voice Activity Detection) Setup ---
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const source = audioContext.createMediaStreamSource(stream);
            const analyser = audioContext.createAnalyser();
            analyser.fftSize = 512;
            source.connect(analyser);

            const dataArray = new Uint8Array(analyser.frequencyBinCount);
            let silenceStart = performance.now();
            let hasSpoken = false;

            const checkSilence = () => {
                if (mediaRecorderRef.current?.state !== 'recording') {
                    // Cleanup if needed
                    return;
                }

                analyser.getByteFrequencyData(dataArray);
                const sum = dataArray.reduce((a, b) => a + b, 0);
                const average = sum / dataArray.length;

                // Threshold for speech (adjustable)
                if (average > 20) {
                    hasSpoken = true;
                    silenceStart = performance.now();
                }

                // If user has spoken and then is silent for 1.0 seconds (was 0.6s)
                if (hasSpoken && (performance.now() - silenceStart > 1000)) {
                    stopOfflineListening();
                    return;
                }

                requestAnimationFrame(checkSilence);
            };
            // --------------------------------------------

            mediaRecorderRef.current.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };

            mediaRecorderRef.current.onstop = async () => {
                try {
                    // Convert WebM to WAV
                    const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                    const arrayBuffer = await audioBlob.arrayBuffer();
                    const audioContextDecode = new (window.AudioContext || window.webkitAudioContext)();
                    const audioBuffer = await audioContextDecode.decodeAudioData(arrayBuffer);
                    const wavData = encodeWAV(audioBuffer.getChannelData(0), audioBuffer.sampleRate);
                    const wavBlob = new Blob([wavData], { type: 'audio/wav' });

                    await sendAudioToPython(wavBlob);
                } catch (e) {
                    console.error("Error converting audio:", e);
                    setIsListening(false);
                }
            };

            mediaRecorderRef.current.start();
            setIsListening(true);
            checkSilence(); // Start monitoring
        } catch (err) {
            console.error("Error accessing microphone:", err);
            setIsListening(false);
        }
    };

    const speakOffline = async (text) => {
        setIsSpeaking(true);
        try {
            const response = await fetch('http://localhost:8000/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text }),
            });

            if (!response.ok) throw new Error('TTS Service Error');

            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const audio = new Audio(url);

            audio.onended = () => {
                setIsSpeaking(false);
                if (autoMode) setTimeout(() => startListening(), 500);
            };

            await audio.play();
        } catch (error) {
            console.error("Offline TTS Failed:", error);
            alert(`Offline TTS Error: ${error.message}. Is the Python server running on port 8000?`);
            setIsSpeaking(false);
            // Fallback to browser
            speakBrowser(text);
        }
    };

    // --- Browser Native Logic ---

    const speakBrowser = (text) => {
        if (!synthRef.current) return;
        synthRef.current.cancel();
        setIsSpeaking(true);

        const utterance = new SpeechSynthesisUtterance(text);
        const voices = synthRef.current.getVoices();
        const preferredVoice = voices.find(v =>
            v.name.includes('Natural') || v.name.includes('Neural') ||
            v.name.includes('Google US English') || v.name.includes('Samantha')
        );
        if (preferredVoice) utterance.voice = preferredVoice;
        utterance.pitch = 1.0;
        utterance.rate = 0.9;

        utterance.onend = () => {
            setIsSpeaking(false);
            if (autoMode) setTimeout(() => startListening(), 500);
        };

        synthRef.current.speak(utterance);
    };

    // --- Main Controls ---

    const startListening = () => {
        if (useOfflineModel) {
            startOfflineListening();
        } else {
            recognitionRef.current?.start();
            setIsListening(true);
        }
    };

    const stopListening = () => {
        if (useOfflineModel) {
            stopOfflineListening();
        } else {
            recognitionRef.current?.stop();
            setIsListening(false);
        }
    };

    const toggleListening = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    };

    const toggleAutoMode = () => {
        if (autoMode) {
            setAutoMode(false);
            stopListening();
            synthRef.current?.cancel();
            setIsSpeaking(false);
        } else {
            setAutoMode(true);
            startListening();
        }
    };

    return (
        <div className="flex items-center gap-4">
            {/* Mode Toggle */}
            <button
                onClick={() => setUseOfflineModel(!useOfflineModel)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${useOfflineModel
                    ? 'bg-purple-100 text-purple-700 border-purple-200'
                    : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                    }`}
                title={useOfflineModel ? "Using Offline Python Service (Realistic)" : "Using Browser Native (Fast)"}
            >
                {useOfflineModel ? <Brain size={14} /> : <Zap size={14} />}
                {useOfflineModel ? "Realistic AI" : "Fast Mode"}
            </button>

            {autoMode && (
                <div className="flex items-center gap-2 px-3 py-1 bg-red-50 rounded-full border border-red-100">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                    <span className="text-xs font-medium text-red-500">Live</span>
                </div>
            )}

            <button
                onClick={toggleAutoMode}
                disabled={isProcessing}
                className={`p-4 rounded-full transition-all shadow-lg flex items-center justify-center ${autoMode
                    ? 'bg-red-500 text-white ring-4 ring-red-200'
                    : 'bg-calm-green text-white hover:bg-opacity-90'
                    } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                title={autoMode ? "Stop Voice Mode" : "Start Voice Conversation"}
            >
                {autoMode ? <X size={24} /> : <Mic size={24} />}
            </button>
        </div>
    );
}
