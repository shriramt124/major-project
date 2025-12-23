from tts_engine import TTSEngine
import os

try:
    print("Initializing TTS Engine...")
    tts = TTSEngine()
    print("Generating audio...")
    buffer = tts.generate_audio("Hello, this is a test of the offline voice.")
    
    with open("test_output.wav", "wb") as f:
        f.write(buffer.read())
    
    print("Success! Audio saved to test_output.wav")
except Exception as e:
    print(f"Error: {e}")
