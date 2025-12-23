from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from tts_engine import TTSEngine
from stt_engine import STTEngine
import io
import shutil
import os

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize engines
# We initialize them globally so they load once on startup
tts_engine = TTSEngine()
stt_engine = STTEngine()

class TTSRequest(BaseModel):
    text: str

@app.get("/")
def read_root():
    return {"status": "Service is running"}

import logging

# Configure logging
logging.basicConfig(
    filename='server.log',
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

@app.post("/tts")
def text_to_speech(request: TTSRequest):
    try:
        logging.info(f"TTS Request: {request.text}")
        audio_buffer = tts_engine.generate_audio(request.text)
        return StreamingResponse(audio_buffer, media_type="audio/wav")
    except Exception as e:
        logging.error(f"TTS Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/stt")
async def speech_to_text(file: UploadFile = File(...)):
    try:
        logging.info(f"STT Request: {file.filename}")
        # Save temp file
        temp_filename = f"temp_{file.filename}"
        with open(temp_filename, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # Transcribe
        text = stt_engine.transcribe(temp_filename)
        logging.info(f"STT Result: {text}")
        
        # Cleanup
        os.remove(temp_filename)
        
        return {"text": text}
    except Exception as e:
        logging.error(f"STT Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
