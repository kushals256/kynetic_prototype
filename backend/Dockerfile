# Use Python 3.12 Slim (Lightweight Linux)
FROM python:3.12-slim

# 1. Install System Dependencies (The critical step)
# We need 'build-essential' and 'cmake' for dlib
# We need 'tesseract-ocr' for the ID reader
RUN apt-get update && apt-get install -y \
    cmake \
    build-essential \
    libopenblas-dev \
    liblapack-dev \
    tesseract-ocr \
    libgl1-mesa-glx \
    && rm -rf /var/lib/apt/lists/*

# 2. Set Work Directory
WORKDIR /app

# 3. Copy Requirements First (For caching speed)
COPY requirements.txt .

# 4. Install Python Libraries
# This might take 5-10 mins on the cloud because of dlib
RUN pip install --no-cache-dir -r requirements.txt

# 5. Copy Source Code
COPY . .

# 6. Run the Server
# We use host 0.0.0.0 so the cloud can route traffic to it
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
