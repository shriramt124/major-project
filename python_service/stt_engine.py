from faster_whisper import WhisperModel
import os

class STTEngine:
    def __init__(self):
        print("Loading Faster-Whisper Model...")
        # Run on CPU with INT8 quantization for speed
        self.model = WhisperModel("tiny", device="cpu", compute_type="int8")
        print("Faster-Whisper Model Loaded.")

    def transcribe(self, audio_path):
        # Transcribe directly from file path
        segments, info = self.model.transcribe(audio_path, beam_size=5)
        
        # Combine segments
        text = " ".join([segment.text for segment in segments])
        return text.strip()
