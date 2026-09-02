# AI Bird Species Classification System

## Overview
The AI Bird Species Classification System is a deep-learning-based image classification web application that predicts bird species from an uploaded image.

## Features
* Bird image upload functionality
* AI prediction using deep learning
* Supports classification into 525 distinct bird species
* Top-5 predictions display
* Confidence scores interpretation
* Probability visualization using dynamic progress bars
* Modern, responsive web interface
* Built with InceptionV3 transfer learning

## Model
The core of this system relies on the **InceptionV3** architecture. InceptionV3 is a powerful Convolutional Neural Network (CNN) pretrained on the ImageNet dataset. We used transfer learning to replace the final classification layers, training it specifically to recognize 525 bird species. The architecture concludes with a Global Average Pooling layer followed by a Dense (Softmax) output layer.

## Dataset
The model was trained on the **BIRDS 525 SPECIES** dataset, encompassing:
* Number of classes: 525
* Training images: 84,635
* Validation images: 2,625
* Test images: 2,625

## Preprocessing
For accurate inference, the model requires input images to undergo specific preprocessing steps matching the original training pipeline:
* **Resize**: Images are resized to 224 × 224 pixels.
* **Normalize**: Pixel values are scaled from the [0, 255] range to [0, 1] by dividing by 255.0.

## Prediction Pipeline
1. **User Upload**: A JPG/PNG image is provided by the user.
2. **Image Validation & RGB Conversion**: The image is validated and converted to standard RGB if needed.
3. **Resizing & Normalization**: The image is scaled to 224x224 and pixel values are normalized.
4. **InceptionV3 Feature Extraction**: The image passes through the convolutional layers.
5. **Global Average Pooling**: Feature maps are collapsed into a compact 1D vector.
6. **525-Class Softmax**: Output probabilities are generated.
7. **Results Dashboard**: Top-5 species predictions are presented to the user.

## Installation

Install the required Python packages using pip:
```bash
pip install -r requirements.txt
```

## Run
Start the web application locally:
```bash
streamlit run app.py
```

## Project Structure
```text
bird-classification-system/
│
├── app.py
├── data/
│   └── class_names.json
├── model/
│   └── bird_model.keras
├── utils/
│   ├── __init__.py
│   └── predictor.py
├── requirements.txt
└── README.md
```

## Model Performance
Test Accuracy: **84.19%**

## Limitations
* Predictions depend heavily on image quality, framing, and clarity.
* The model is strictly trained for 525 known bird species; images of unrepresented species, or non-bird images, will be forcefully classified into one of the known 525 categories, often with low confidence.
