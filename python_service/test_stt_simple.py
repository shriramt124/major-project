from stt_engine import STTEngine
import os

try:
    print("Initializing STT Engine...")
    stt = STTEngine()
    
    audio_file = "test_output.wav"
    if not os.path.exists(audio_file):
        print(f"Error: {audio_file} not found. Run test_tts_simple.py first.")
    else:
        print(f"Transcribing {audio_file}...")
        text = stt.transcribe(audio_file)
        print(f"Transcription Result: '{text}'")
        
except Exception as e:
    print(f"Error: {e}")
