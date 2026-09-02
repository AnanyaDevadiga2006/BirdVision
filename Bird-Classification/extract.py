import json
import os
import re

with open('notebook3346ba17e9.ipynb', encoding='utf-8') as f:
    nb = json.load(f)

# Find the cell that printed 525 classes
classes_str = ""
for cell in nb['cells']:
    if cell.get('cell_type') == 'code':
        outputs = cell.get('outputs', [])
        for output in outputs:
            text = output.get('text', '')
            if 'Number of classes: 525' in text:
                classes_str = text
                break
        if classes_str:
            break

if not classes_str:
    print("Could not find classes in notebook")
    exit(1)

# Clean up string
# The text looks like:
# Number of classes: 525\n['ABBOTTS BABBLER' 'ABBOTTS BOOBY' ... 'ZEBRA DOVE']\n
classes_str = classes_str.replace('Number of classes: 525\n', '')
classes_str = classes_str.replace('[', '').replace(']', '').replace('\n', '')

# Since they are wrapped in single quotes and separated by space, we can split by "' '"
classes = classes_str.split("' '")
# Strip leading and trailing single quotes from the first and last elements
classes = [c.strip("'").strip() for c in classes]

print(f"Extracted {len(classes)} classes.")

os.makedirs('data', exist_ok=True)
with open('data/class_names.json', 'w') as f:
    json.dump(classes, f, indent=4)
