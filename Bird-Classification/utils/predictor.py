import os
import json
import numpy as np
import tensorflow as tf
from PIL import Image
import streamlit as st
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input, decode_predictions

MODEL_PATH = r"C:\Users\SATHWIK\OneDrive\Documents\NNDL project\bird-identification-platform\backend\model\bird_model.keras"
CLASS_NAMES_PATH = "data/class_names.json"

def load_model():
    """Loads the trained InceptionV3 model."""
    if not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(f"Model file not found at {MODEL_PATH}")
    model = tf.keras.models.load_model(MODEL_PATH)
    return model

def load_class_names():
    """Loads the 525 bird class names."""
    if not os.path.exists(CLASS_NAMES_PATH):
        raise FileNotFoundError(f"Class names file not found at {CLASS_NAMES_PATH}")
    with open(CLASS_NAMES_PATH, "r") as f:
        class_names = json.load(f)
    return class_names

def preprocess_image(image: Image.Image):
    """
    Preprocesses the image for the InceptionV3 model:
    - Convert to RGB
    - Resize to 224x224
    - Convert to NumPy array
    - Normalize pixels (0-255 -> 0-1)
    - Add batch dimension
    """
    # Convert to RGB if it's RGBA or grayscale
    if image.mode != "RGB":
        image = image.convert("RGB")
    
    # Resize to 224x224
    image = image.resize((224, 224))
    
    # Convert to numpy array
    image_array = np.array(image)
    
    # Normalize pixel values
    image_array = image_array / 255.0
    
    # Add batch dimension
    image_array = np.expand_dims(image_array, axis=0)
    
    return image_array

def predict_image(model, image: Image.Image, class_names):
    """
    Runs inference on the image and returns top 5 predictions.
    Returns: list of dicts with 'class_name' and 'probability'
    """
    processed_image = preprocess_image(image)
    
    # Get probabilities
    predictions = model.predict(processed_image)
    probabilities = predictions[0]
    
    # Get top 5 indices
    top_5_indices = np.argsort(probabilities)[-5:][::-1]
    
    results = []
    for idx in top_5_indices:
        results.append({
            "class_name": class_names[idx],
            "probability": float(probabilities[idx]) * 100.0  # Convert to percentage
        })
        
    return results

def is_bird_image(validator_model, image: Image.Image):
    """
    Checks if the uploaded image contains a bird using a pre-trained ImageNet classifier.
    """
    if image.mode != "RGB":
        image = image.convert("RGB")
        
    image_resized = image.resize((224, 224))
    img_array = np.array(image_resized)
    img_array = np.expand_dims(img_array, axis=0)
    img_array = preprocess_input(img_array)
    
    preds = validator_model.predict(img_array)
    
    # ImageNet classes 7 to 146 are strictly bird species.
    # We also check top 5 decoded keywords just in case.
    top_class_idx = np.argmax(preds[0])
    if 7 <= top_class_idx <= 146:
        return True
        
    decoded = decode_predictions(preds, top=5)[0]
    
    bird_keywords = ['bird', 'cock', 'hen', 'ostrich', 'brambling', 'finch', 'junco', 'bunting', 
                     'robin', 'bulbul', 'jay', 'magpie', 'chickadee', 'ouzel', 'kite', 'eagle', 
                     'vulture', 'owl', 'grouse', 'ptarmigan', 'prairie_chicken', 'peacock', 'quail', 
                     'partridge', 'parrot', 'macaw', 'cockatoo', 'lorikeet', 'coucal', 'bee_eater', 
                     'hornbill', 'hummingbird', 'jacamar', 'toucan', 'drake', 'merganser', 'goose', 
                     'swan', 'stork', 'spoonbill', 'flamingo', 'heron', 'egret', 'bittern', 'crane', 
                     'limpkin', 'gallinule', 'coot', 'bustard', 'turnstone', 'sandpiper', 'redshank', 
                     'dowitcher', 'oystercatcher', 'pelican', 'penguin', 'albatross']
                     
    for _, class_name, _ in decoded:
        class_name_lower = class_name.lower()
        if any(keyword in class_name_lower for keyword in bird_keywords):
            return True
            
    return False
