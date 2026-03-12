import sys
from PIL import Image

def remove_black_background(input_path, output_path, threshold=20):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    newData = []
    for item in datas:
        # Check if the pixel is close to black
        if item[0] < threshold and item[1] < threshold and item[2] < threshold:
            newData.append((0, 0, 0, 0)) # Fully transparent
        else:
            newData.append(item)

    img.putdata(newData)
    img.save(output_path, "PNG")

if __name__ == "__main__":
    if len(sys.argv) > 2:
        threshold = int(sys.argv[3]) if len(sys.argv) > 3 else 20
        remove_black_background(sys.argv[1], sys.argv[2], threshold)
        print(f"Processed {sys.argv[1]} -> {sys.argv[2]}")
    else:
        print("Usage: python process.py input_path output_path [threshold]")
