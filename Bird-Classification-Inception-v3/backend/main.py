import sys
import os
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from io import BytesIO
from PIL import Image

# Add parent directory to sys.path so we can import utils
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from utils.predictor import load_model, load_class_names, is_bird_image, predict_image
from tensorflow.keras.applications.mobilenet_v2 import MobileNetV2

app = FastAPI(title="BirdVision API", description="AI-powered bird species classification API")

# Allow CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables for models
model = None
class_names = None
validator_model = None

@app.on_event("startup")
async def startup_event():
    global model, class_names, validator_model
    try:
        model = load_model()
        class_names = load_class_names()
        validator_model = MobileNetV2(weights='imagenet')
        print("Models loaded successfully.")
    except Exception as e:
        print(f"Error loading models: {e}")

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File uploaded is not an image.")

    try:
        contents = await file.read()
        image = Image.open(BytesIO(contents))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid image format: {e}")

    # 1. Run bird/non-bird validation
    try:
        is_bird = is_bird_image(validator_model, image)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Validation failed: {e}")

    if not is_bird:
        return {
            "is_bird": False,
            "species": None,
            "confidence": None,
            "top_5": []
        }

    # 2. Run prediction
    try:
        predictions = predict_image(model, image, class_names)
        top_pred = predictions[0]
        return {
            "is_bird": True,
            "species": top_pred["class_name"],
            "confidence": top_pred["probability"],
            "top_5": predictions
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {e}")
