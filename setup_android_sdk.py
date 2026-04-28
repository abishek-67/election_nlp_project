import urllib.request
import zipfile
import os
import re
import shutil
import tempfile

sdk_dir = r"D:\Android\Sdk"
zip_path = os.path.join(sdk_dir, "cmdline.zip")

print("Finding download URL...")
html = urllib.request.urlopen('https://developer.android.com/studio').read().decode('utf-8')
match = re.search(r'https://dl\.google\.com/android/repository/commandlinetools-win-\d+_latest\.zip', html)
url = match.group(0) if match else "https://dl.google.com/android/repository/commandlinetools-win-11076708_latest.zip"

print(f"Downloading from {url}...")
os.makedirs(sdk_dir, exist_ok=True)
urllib.request.urlretrieve(url, zip_path)

print("Extracting to temp...")
temp_extract = tempfile.mkdtemp()
with zipfile.ZipFile(zip_path, 'r') as zip_ref:
    zip_ref.extractall(temp_extract)

extracted_cmdline_dir = os.path.join(temp_extract, "cmdline-tools")
latest_dir = os.path.join(sdk_dir, "cmdline-tools", "latest")

if os.path.exists(latest_dir):
    shutil.rmtree(latest_dir)
os.makedirs(os.path.dirname(latest_dir), exist_ok=True)

# Move the extracted 'cmdline-tools' folder to be 'latest'
shutil.move(extracted_cmdline_dir, latest_dir)

shutil.rmtree(temp_extract)
os.remove(zip_path)

print(f"Successfully installed command-line tools to {latest_dir}")
