import os
import random
import shutil
import re

def normalize_name(name):
    # Lowercase, replace spaces/underscores with hyphens, remove non-alphanumeric (except hyphens)
    name = name.lower()
    name = re.sub(r'[\s_]+', '-', name)
    name = re.sub(r'[^a-z0-9\-]', '', name)
    return name

def main():
    # Potential dataset locations
    potential_paths = [
        os.path.join("..", "BIRDS 525 SPECIES", "train"),
        os.path.join(".", "dataset", "train"),
        os.path.join("..", "dataset", "train"),
        os.path.join("..", "..", "BIRDS 525 SPECIES", "train"),
        os.path.join(".", "BIRDS 525 SPECIES", "train"),
        os.path.join("C:\\", "kaggle", "input", "birds525species", "train")
    ]
    
    dataset_path = None
    for p in potential_paths:
        if os.path.isdir(p):
            dataset_path = p
            break
            
    if not dataset_path:
        print("Dataset directory not found. Please ensure the 'train' folder of the dataset is available.")
        return
        
    print(f"Found dataset at: {dataset_path}")
    
    dest_dir = os.path.join("frontend", "public", "bird-images")
    os.makedirs(dest_dir, exist_ok=True)
    
    copied = 0
    # List species folders
    for species_folder in os.listdir(dataset_path):
        species_path = os.path.join(dataset_path, species_folder)
        if not os.path.isdir(species_path):
            continue
            
        images = [f for f in os.listdir(species_path) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]
        if not images:
            continue
            
        # Select one random image
        selected = random.choice(images)
        src_path = os.path.join(species_path, selected)
        
        # Normalize species name for filename
        clean_name = normalize_name(species_folder)
        dest_path = os.path.join(dest_dir, f"{clean_name}.jpg")
        
        # Copy
        shutil.copy2(src_path, dest_path)
        copied += 1
        
    print(f"Extracted {copied} representative bird images to {dest_dir}")

if __name__ == "__main__":
    main()
