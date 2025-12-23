# How to Run the Offline Voice Service

To use the realistic human voices, you need to run the Python service.

## Prerequisites
1.  **Install Python**: Download and install Python 3.10+ from [python.org](https://www.python.org/downloads/).
2.  **Install FFmpeg**: Required for audio processing.
    *   **Windows**: `winget install ffmpeg` (or download from [ffmpeg.org](https://ffmpeg.org/download.html) and add to PATH).

## Setup Steps

1.  **Open a new terminal** in the `python_service` folder:
    ```powershell
    cd d:\androidprojects\mjrproj\python_service
    ```

2.  **Install Dependencies** (this may take a few minutes):
    ```powershell
    pip install -r requirements.txt
    ```

3.  **Run the Server**:
    ```powershell
    python main.py
    ```
    *   The first time you run this, it will download the models (approx 1-2 GB). Please be patient.
    *   You will see "Service is running" when it's ready.

## Usage
Once the server is running on `http://localhost:8000`, the Chat app will automatically use it for:
*   **Hearing**: High-accuracy Whisper model.
*   **Speaking**: Realistic SpeechT5 voice.
