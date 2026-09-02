import json
from pathlib import Path
from urllib.parse import unquote

# Cache the class names so we only load it once
_class_names_cache = None

def get_all_classes():
    global _class_names_cache
    if _class_names_cache is None:
        project_root = Path(__file__).resolve().parent.parent.parent
        class_names_path = project_root / "data" / "class_names.json"
        if class_names_path.exists():
            with open(class_names_path, 'r', encoding='utf-8') as f:
                _class_names_cache = json.load(f)
        else:
            _class_names_cache = []
    return _class_names_cache

def normalize_species_name(name: str) -> str:
    """
    Normalizes a requested species name (e.g., from URL or predict) to the EXACT model class name.
    E.g. 'Indian Roller' -> 'INDIAN ROLLER'
    """
    if not name:
        return ""
    # Unquote URL encoding
    name = unquote(name)
    # Remove extra spaces, uppercase
    normalized = " ".join(name.strip().upper().split())
    
    # Try exact match first
    classes = get_all_classes()
    if normalized in classes:
        return normalized
        
    # Sometimes apostrophes differ: "ABBOTTS BABBLER" vs "ABBOTT'S BABBLER"
    # or hyphens: "BLACK-CAPPED CHICKADEE" vs "BLACK CAPPED CHICKADEE"
    for c in classes:
        c_clean = c.replace("'", "").replace("-", " ")
        n_clean = normalized.replace("'", "").replace("-", " ")
        if c_clean == n_clean:
            return c
            
    # If no match found, just return the normalized version (which will likely 404, safely)
    return normalized

def get_display_name(name: str) -> str:
    """
    Returns the Title Cased display name.
    E.g. 'INDIAN ROLLER' -> 'Indian Roller'
    """
    normalized = normalize_species_name(name)
    return " ".join([word.capitalize() for word in normalized.split(" ")])

def get_slug(name: str) -> str:
    """
    Returns the URL-safe slug.
    E.g. 'INDIAN ROLLER' -> 'indian-roller'
    """
    normalized = normalize_species_name(name)
    return normalized.replace(" ", "-").lower()

def get_image_folder_name(name: str) -> str:
    """
    Returns the exact folder name expected in bird_images/.
    This is identical to the canonical model class name.
    """
    return normalize_species_name(name)
