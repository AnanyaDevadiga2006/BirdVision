import sys
import os
import random
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from io import BytesIO
from PIL import Image
from urllib.parse import unquote
import json
from pathlib import Path

# Define project_root globally
project_root = Path(__file__).resolve().parent.parent

# Add parent directory to sys.path so we can import utils
sys.path.append(str(project_root))

from utils.predictor import load_model, load_class_names, is_bird_image, predict_image
from backend.utils.species_utils import normalize_species_name, get_image_folder_name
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

# Global variables for models and caches
model = None
class_names = None
validator_model = None
image_cache = {}

def build_image_cache():
    global image_cache
    images_dir = project_root / "bird_images"
    if not images_dir.exists():
        print(f"Directory not found: {images_dir}")
        return
        
    for species_folder in images_dir.iterdir():
        if species_folder.is_dir():
            img_path = species_folder / "representative.jpg"
            if img_path.exists():
                image_cache[normalize_species_name(species_folder.name)] = str(img_path)
    print(f"Image cache built with {len(image_cache)} entries.")

@app.on_event("startup")
async def startup_event():
    global model, class_names, validator_model
    try:
        build_image_cache()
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

def normalize_bird_name(name: str) -> str:
    return normalize_species_name(name)

# Cache for bird metadata
_metadata_cache = None

# Load bird metadata dynamically when requested
def get_bird_metadata(bird_name: str) -> dict:
    global _metadata_cache
    
    if _metadata_cache is None:
        metadata_path = project_root / "backend" / "data" / "bird_metadata.json"
        if not metadata_path.exists():
            return None
            
        try:
            with open(metadata_path, 'r', encoding='utf-8') as f:
                _metadata_cache = json.load(f)
        except Exception as e:
            print(f"Error loading bird metadata: {e}")
            return None
            
    return _metadata_cache.get(normalize_bird_name(bird_name))

@app.get("/api/birds/{bird_name}")
async def get_bird_info(bird_name: str):
    """
    Returns the JSON metadata for a specific bird species from bird_info.json
    """
    metadata = get_bird_metadata(bird_name)
    
    if metadata:
        # According to the prompt example, it expects a "name" key with the requested/normalized name
        metadata["name"] = normalize_bird_name(bird_name)
        return metadata
    else:
        # According to requirements, if not found, return a proper 404
        raise HTTPException(status_code=404, detail=f"Information not available for this species.")

@app.get("/static/images/{bird_name}/{filename}")
async def get_cached_image(bird_name: str, filename: str):
    if filename != "representative.jpg":
        raise HTTPException(status_code=404, detail="Image not found")
        
    normalized = normalize_bird_name(bird_name)
    img_path = image_cache.get(normalized)
    
    if img_path and os.path.exists(img_path):
        return FileResponse(
            img_path,
            headers={"Cache-Control": "public, max-age=31536000, immutable"}
        )
    raise HTTPException(status_code=404, detail="Image not found")


