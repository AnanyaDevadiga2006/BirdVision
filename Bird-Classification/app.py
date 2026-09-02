import streamlit as st
from PIL import Image
import pandas as pd
import matplotlib.pyplot as plt
from utils.predictor import load_model, load_class_names, predict_image, is_bird_image
import os

# --- PAGE CONFIGURATION ---
st.set_page_config(
    page_title="AI Bird Classifier",
    page_icon="🐦",
    layout="wide",
    initial_sidebar_state="expanded"
)

# --- CUSTOM CSS ---
st.markdown("""
<style>
    .main {
        background-color: #f8f9fa;
    }
    .stApp {
        font-family: 'Inter', sans-serif;
    }
    .hero-container {
        background: linear-gradient(135deg, #e0f2fe 0%, #dcfce7 100%);
        padding: 3rem;
        border-radius: 15px;
        text-align: center;
        margin-bottom: 2rem;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }
    .hero-title {
        color: #0369a1;
        font-size: 2.5rem;
        font-weight: 800;
        margin-bottom: 0.5rem;
    }
    .hero-subtitle {
        color: #15803d;
        font-size: 1.2rem;
        font-weight: 500;
    }
    .result-card {
        background-color: white;
        padding: 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        text-align: center;
    }
    .top-prediction {
        font-size: 2rem;
        color: #0369a1;
        font-weight: 700;
        margin-bottom: 0.5rem;
    }
    .confidence-score {
        font-size: 1.5rem;
        color: #15803d;
        font-weight: 600;
    }
</style>
""", unsafe_allow_html=True)

# --- SIDEBAR ---
with st.sidebar:
    st.image("https://cdn-icons-png.flaticon.com/512/3062/3062276.png", width=100) # Placeholder bird icon
    st.title("🐦 Bird Classifier")
    st.markdown("---")
    
    page = st.radio(
        "Navigation",
        ["Home & Classify", "About Model", "Project Information"]
    )
    
    st.markdown("---")
    st.markdown("**Built for NNDL Project**")

# --- INITIALIZE MODEL ---
@st.cache_resource
def get_inference_tools():
    try:
        from tensorflow.keras.applications.mobilenet_v2 import MobileNetV2
        model = load_model()
        class_names = load_class_names()
        validator_model = MobileNetV2(weights='imagenet')
        return model, class_names, validator_model, None
    except Exception as e:
        return None, None, None, str(e)

model, class_names, validator_model, load_error = get_inference_tools()

# --- MAIN CONTENT ---
if page == "Home & Classify":
    
    # Hero Section
    st.markdown("""
        <div class="hero-container">
            <div class="hero-title">🐦 AI BIRD CLASSIFIER</div>
            <div class="hero-subtitle">Identify bird species using Deep Learning and InceptionV3</div>
            <p style="margin-top: 1rem; color: #475569;">
                Upload a bird image and let the AI identify the species.<br>
                Powered by an InceptionV3-based deep learning model trained to classify 525 bird species.
            </p>
        </div>
    """, unsafe_allow_html=True)

    if load_error:
        st.error(f"Failed to load model or data. Ensure `bird_model.keras` and `class_names.json` are present.\nError: {load_error}")
    else:
        st.markdown("### Upload a Bird Image")
        uploaded_file = st.file_uploader("Drag and drop an image here or click to browse. Supported formats: JPG, JPEG, PNG", type=["jpg", "jpeg", "png"])
        
        if uploaded_file is not None:
            col1, col2 = st.columns([1, 1])
            
            with col1:
                st.markdown("#### Image Preview")
                try:
                    image = Image.open(uploaded_file)
                    st.image(image, caption=f"Uploaded: {uploaded_file.name} | Size: {image.size[0]}x{image.size[1]}", use_column_width=True)
                    
                    if st.button("🔍 Classify Bird", type="primary", use_container_width=True):
                        with st.spinner("Analyzing image..."):
                            try:
                                if is_bird_image(validator_model, image):
                                    predictions = predict_image(model, image, class_names)
                                    st.session_state['predictions'] = predictions
                                    st.session_state['is_bird'] = True
                                else:
                                    st.session_state['predictions'] = None
                                    st.session_state['is_bird'] = False
                            except Exception as e:
                                st.error(f"Error during prediction: {str(e)}")
                                
                except Exception as e:
                    st.error("We couldn't process this image. Please upload a valid JPG, JPEG, or PNG image.")
            
            with col2:
                if 'is_bird' in st.session_state and not st.session_state['is_bird']:
                    st.markdown("""
                        <div class="result-card" style="border-left: 5px solid #ef4444;">
                            <h3 style="color:#ef4444; margin-top:0;">NO BIRD DETECTED</h3>
                            <p style="font-size: 1.1rem; color: #475569;">Please upload an image containing a bird.</p>
                        </div>
                    """, unsafe_allow_html=True)
                    if st.button("↺ Try Another Image", use_container_width=True):
                        if 'predictions' in st.session_state:
                            st.session_state.pop('predictions')
                        if 'is_bird' in st.session_state:
                            st.session_state.pop('is_bird')
                        st.rerun()
                elif 'predictions' in st.session_state and st.session_state['predictions']:
                    predictions = st.session_state['predictions']
                    top_pred = predictions[0]
                    conf = top_pred['probability']
                    
                    # Primary Result Card
                    st.markdown(f"""
                        <div class="result-card">
                            <h4 style="color:#64748b; margin-top:0;">PREDICTION RESULT</h4>
                            <div class="top-prediction">🐦 {top_pred['class_name']}</div>
                            <div class="confidence-score">{conf:.2f}% Confidence</div>
                        </div>
                    """, unsafe_allow_html=True)
                    
                    # Confidence Interpretation
                    if conf >= 90:
                        interp_color = "green"
                        interp_text = "High confidence prediction"
                    elif conf >= 70:
                        interp_color = "olive"
                        interp_text = "Good confidence prediction"
                    elif conf >= 50:
                        interp_color = "orange"
                        interp_text = "Moderate confidence prediction"
                    else:
                        interp_color = "red"
                        interp_text = "Low confidence prediction — consider uploading a clearer bird image."
                    
                    st.markdown(f"*{interp_text}*")
                    if conf < 50:
                         st.info("The model is not highly confident. Try uploading a clearer image where the bird is visible and occupies more of the frame.")
                    
                    st.markdown("---")
                    st.markdown("### Top 5 Predictions")
                    
                    # Create horizontal bar chart
                    df = pd.DataFrame(predictions)
                    
                    # Custom progress bars using HTML/CSS
                    for i, row in df.iterrows():
                        medal = ""
                        if i == 0: medal = "🥇"
                        elif i == 1: medal = "🥈"
                        elif i == 2: medal = "🥉"
                        else: medal = f"{i+1}."
                        
                        st.markdown(f"""
                        <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                            <span style="font-weight: {'bold' if i==0 else 'normal'};">{medal} {row['class_name']}</span>
                            <span>{row['probability']:.2f}%</span>
                        </div>
                        <div style="background-color: #e2e8f0; border-radius: 5px; height: 12px; margin-bottom: 15px; width: 100%;">
                            <div style="background-color: {'#3b82f6' if i==0 else '#94a3b8'}; width: {row['probability']}%; height: 100%; border-radius: 5px;"></div>
                        </div>
                        """, unsafe_allow_html=True)
                        
                    if st.button("↺ Classify Another Bird", use_container_width=True):
                        if 'predictions' in st.session_state:
                            st.session_state.pop('predictions')
                        if 'is_bird' in st.session_state:
                            st.session_state.pop('is_bird')
                        st.rerun()

elif page == "About Model":
    st.header("About the Model")
    
    st.markdown("""
    ### Model Architecture
    This AI system is built using deep learning techniques, specifically **Transfer Learning** with a Convolutional Neural Network (CNN).
    
    The pipeline uses **InceptionV3** as its core architecture:
    
    ```text
    InceptionV3 (ImageNet Pretrained)
          ↓
    Global Average Pooling
          ↓
    Dense Layer
          ↓
    Softmax (525 Bird Species)
    ```
    
    #### Key Concepts:
    * **CNN (Convolutional Neural Network)**: Automatically learns visual features such as edges, textures, shapes, and complex patterns from bird images.
    * **Transfer Learning**: We utilize InceptionV3, pre-trained on millions of generic images (ImageNet), which provides powerful visual feature extraction capabilities without training from scratch.
    * **Global Average Pooling**: Converts the rich, multi-dimensional feature maps into a compact, 1D feature representation before classification.
    * **Softmax Layer**: The final output layer maps the extracted features to 525 distinct probability values—one for each bird species.
    
    """)
    
    st.markdown("### Technical Pipeline")
    st.markdown("""
    ```text
    User Upload
         ↓
    Image Validation
         ↓
    RGB Conversion
         ↓
    Resize to 224×224
         ↓
    Pixel Normalization (/255.0)
         ↓
    InceptionV3 Feature Extraction
         ↓
    Global Average Pooling
         ↓
    525-Class Softmax
         ↓
    Top-5 Predictions
         ↓
    Results Dashboard
    ```
    """)

elif page == "Project Information":
    st.header("Project Information")
    
    st.markdown("### Dataset Overview")
    st.markdown("""
    The model was trained on the **BIRDS 525 SPECIES** dataset.
    
    * **Number of classes:** 525
    * **Training images:** 84,635
    * **Validation images:** 2,625
    * **Test images:** 2,625
    """)
    
    st.markdown("---")
    st.markdown("### Model Performance")
    st.markdown("""
    <div style="background-color: #f0fdf4; padding: 1.5rem; border-radius: 10px; border-left: 5px solid #22c55e; max-width: 400px;">
        <h3 style="color: #166534; margin: 0;">Test Accuracy</h3>
        <h1 style="color: #15803d; margin: 0; font-size: 3rem;">84.19%</h1>
    </div>
    """, unsafe_allow_html=True)
    
    st.markdown("---")
    st.markdown("### Limitations")
    st.info("Predictions depend heavily on image quality. The model is trained *only* for the 525 known bird species in its dataset. If a different species or non-bird image is uploaded, the model will still forcefully classify it into one of the known 525 categories.")

