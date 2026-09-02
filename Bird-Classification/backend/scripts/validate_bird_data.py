import json
from pathlib import Path
import sys

def main():
    base_dir = Path(__file__).resolve().parent.parent.parent
    class_names_path = base_dir / "data" / "class_names.json"
    metadata_path = base_dir / "backend" / "data" / "bird_metadata.json"
    images_dir = base_dir / "bird_images"
    
    if not class_names_path.exists():
        print("ERROR: class_names.json not found.")
        sys.exit(1)
        
    with open(class_names_path, 'r', encoding='utf-8') as f:
        class_names = json.load(f)
        
    if not metadata_path.exists():
        print("ERROR: bird_metadata.json not found.")
        sys.exit(1)
        
    with open(metadata_path, 'r', encoding='utf-8') as f:
        metadata = json.load(f)
        
    print("=====================================")
    print("BirdVision Data Validation")
    print("=====================================")
    
    model_classes_count = len(class_names)
    metadata_entries = len(metadata)
    
    missing_metadata = 0
    missing_images = 0
    placeholder_fields = 0
    duplicate_species = len(class_names) - len(set(class_names))
    
    missing_metadata_list = []
    missing_image_list = []
    placeholder_list = []
    
    for name in class_names:
        if name not in metadata:
            missing_metadata += 1
            missing_metadata_list.append(name)
            continue
            
        # Check for placeholders
        info = metadata[name]
        has_placeholder = False
        for k, v in info.items():
            if "Information not available" in str(v) or v == "" or v == "N/A" or v == "Unknown":
                has_placeholder = True
                
        if has_placeholder:
            placeholder_fields += 1
            placeholder_list.append(name)
            
        # Check for image
        img_path = images_dir / name / "representative.jpg"
        if not img_path.exists():
            missing_images += 1
            missing_image_list.append(name)
            
    images_found = model_classes_count - missing_images
            
    print(f"Model classes:       {model_classes_count}")
    print(f"Metadata entries:    {metadata_entries}")
    print(f"Images found:        {images_found}")
    print(f"Missing metadata:    {missing_metadata}")
    print(f"Missing images:      {missing_images}")
    print(f"Placeholder fields:  {placeholder_fields}")
    print(f"Duplicate species:   {duplicate_species}")
    print("\n")
    
    if missing_metadata_list:
        print("Missing Metadata For:")
        for m in missing_metadata_list[:10]:
            print(f"- {m}")
        if len(missing_metadata_list) > 10:
            print("...")
            
    if placeholder_list:
        print("Placeholders Present For:")
        for p in placeholder_list[:10]:
            print(f"- {p}")
        if len(placeholder_list) > 10:
            print("...")
            
    if missing_image_list:
        print("Missing Images For:")
        for img in missing_image_list[:10]:
            print(f"- {img}")
        if len(missing_image_list) > 10:
            print("...")
            
    if missing_metadata == 0 and missing_images == 0 and placeholder_fields == 0 and duplicate_species == 0:
        print("STATUS: PASS")
    else:
        print("STATUS: FAIL")
        sys.exit(1)

if __name__ == "__main__":
    main()
