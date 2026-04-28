import subprocess

sdkmanager_path = r'D:\Android\Sdk\cmdline-tools\latest\bin\sdkmanager.bat'

print("Accepting licenses...")
p = subprocess.Popen([sdkmanager_path, '--licenses'], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
out, err = p.communicate(b'y\n' * 50)
try:
    print(out.decode('utf-8', errors='ignore'))
except Exception as e:
    print(e)
    
print("Installing SDK packages...")
packages = ["platforms;android-34", "build-tools;34.0.0", "platform-tools"]
p2 = subprocess.Popen([sdkmanager_path] + packages, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
out2, err2 = p2.communicate(b'y\n' * 20)
try:
    print(out2.decode('utf-8', errors='ignore'))
except Exception as e:
    print(e)
