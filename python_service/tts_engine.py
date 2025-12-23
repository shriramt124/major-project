import wave
import io
import piper
import os

class TTSEngine:
    def __init__(self):
        print("Loading Piper TTS Model...")
        # Path to the downloaded model
        self.model_path = os.path.join(os.path.dirname(__file__), "models", "en_US-lessac-medium.onnx")
        
        if not os.path.exists(self.model_path):
            raise FileNotFoundError(f"Piper model not found at {self.model_path}. Please download it first.")

        # Initialize Piper Voice
        self.voice = piper.PiperVoice.load(self.model_path)
        print("Piper TTS Model Loaded.")

    def generate_audio(self, text):
        # Create an in-memory buffer for the WAV file
        buffer = io.BytesIO()
        
        # Create a wave file in the buffer
        with wave.open(buffer, "wb") as wav_file:
            # synthesize_wav handles setting params and writing frames
            self.voice.synthesize_wav(text, wav_file)
            
        buffer.seek(0)
        return buffer
