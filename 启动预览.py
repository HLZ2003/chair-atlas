"""双击或运行 python 启动预览.py。首次使用系统空闲端口，以后优先复用。"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import gettempdir
from hashlib import sha256
from urllib.request import urlopen
import webbrowser
import sys

class PreviewServer(ThreadingHTTPServer):
    # A cold browser load requests the catalogue, interface modules and art together.
    request_queue_size = 128

root = Path(__file__).resolve().parent
key = sha256(str(root).encode()).hexdigest()[:16]
port_file = Path(gettempdir()) / f"chair-atlas-{key}.port"
try:
    previous = int(port_file.read_text().strip())
    if not 1024 <= previous <= 65535:
        previous = 0
except (OSError, ValueError):
    previous = 0
handler = partial(SimpleHTTPRequestHandler, directory=str(root))
if previous:
    previous_url = f"http://127.0.0.1:{previous}/"
    try:
        with urlopen(previous_url, timeout=1) as response:
            same_guide = "椅尺 Chair Atlas" in response.read(4096).decode("utf-8", "replace")
        if same_guide:
            print(previous_url, flush=True)
            if "--no-browser" not in sys.argv:
                webbrowser.open(previous_url)
            sys.exit(0)
    except OSError:
        pass
try:
    server = PreviewServer(("127.0.0.1", previous), handler)
except OSError:
    server = PreviewServer(("127.0.0.1", 0), handler)
port_file.write_text(str(server.server_port))
url = f"http://127.0.0.1:{server.server_port}/"
print(url, flush=True)
if "--no-browser" not in sys.argv:
    webbrowser.open(url)
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
