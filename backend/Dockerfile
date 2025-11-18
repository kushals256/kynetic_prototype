# 1. Base Image
FROM python:3.12-slim

# 2. Install System Dependencies
# CHANGED: Replaced 'libgl1-mesa-glx' with 'libgl1'
RUN apt-get update && apt-get install -y \
    cmake \
    build-essential \
    libopenblas-dev \
    liblapack-dev \
    tesseract-ocr \
    libgl1 \
    git \
    && rm -rf /var/lib/apt/lists/*

# 3. Set Work Directory
WORKDIR /app

# 4. Install Python Dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 5. Copy Source Code
COPY . .

# 6. Run the Server
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
