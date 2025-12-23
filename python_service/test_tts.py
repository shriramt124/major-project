import sys
import os

# Add current directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

try:
    from tts_engine import TTSEngine
    print("Initializing TTSEngine...")
    engine = TTSEngine()
    import pprint
    print("PiperVoice attributes:")
    pprint.pprint(dir(engine.voice))
    
    print("Testing phonemize...")
    try:
        phonemes = engine.voice.phonemize("Hello world")
        print(f"Phonemes: '{phonemes}'")
    except Exception as e:
        print(f"Phonemize error: {e}")

    print("Generating audio with synthesize_wav and wave module...")
    import wave
    with wave.open("test_output_3.wav", "wb") as wav_file:
        # synthesize_wav should set params and write frames
        engine.voice.synthesize_wav("Hello world", wav_file)
        
    print(f"Success! File 3 size: {os.path.getsize('test_output_3.wav')} bytes")
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
