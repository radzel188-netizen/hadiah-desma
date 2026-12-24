"""
Selamat Ulang Tahun Desma - Full Python Web Application
Menyajikan seluruh web (HTML, CSS, JS), API galeri momen/, dan audio WAV
Selamat Ulang Tahun yang disintesis langsung oleh Python.
"""

import http.server
import io
import json
import math
import os
import socket
import socketserver
import struct
import threading
import urllib.parse
import wave
import webbrowser

PORT = 8765
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MOMEN_DIR = os.path.join(BASE_DIR, "momen")
MUSIK_DIR = os.path.join(BASE_DIR, "musik")
os.makedirs(MUSIK_DIR, exist_ok=True)

IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
VIDEO_EXTS = {".mp4", ".webm", ".mov"}
MEDIA_MUSIC_EXTS = {".mp3", ".wav", ".m4a", ".ogg", ".aac", ".mp4", ".webm", ".mov"}

VIDEO_CAPTIONS = [
    "Video momen indah abangg & adeek emaa 🎬",
    "Momen gemas bersama sayangg 💫",
    "Cerita manis yang abangg simpan 🎥",
    "Kenangan spesial untuk adeek emaa ✨",
]


def get_local_ip():
    """Mendapatkan IP lokal Wi-Fi agar web bisa dibuka langsung dari HP."""
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "localhost"


def scan_momen_folder():
    """Membaca semua foto dan video dari folder momen/."""
    items = []
    if not os.path.isdir(MOMEN_DIR):
        return items

    vid_idx = 0
    for name in sorted(os.listdir(MOMEN_DIR)):
        ext = os.path.splitext(name)[1].lower()
        if ext in IMAGE_EXTS:
            items.append({"file": name, "type": "photo"})
        elif ext in VIDEO_EXTS:
            caption = VIDEO_CAPTIONS[vid_idx % len(VIDEO_CAPTIONS)]
            vid_idx += 1
            items.append({"file": name, "type": "video", "caption": caption})
    return items


def generate_happy_birthday_wav():
    """
    Mensintesis lagu 'Selamat Ulang Tahun' (Happy Birthday) dengan nada piano/music-box
    yang benar, lembut, polifonik (melodi + akor pengiring), dalam format WAV 16-bit.
    """
    sample_rate = 22050
    notes = {
        "C3": 130.81, "F2": 87.31, "G2": 98.00, "G3": 196.00, "A3": 220.00,
        "B3": 246.94, "C4": 261.63, "D4": 293.66, "E4": 329.63, "F4": 349.23,
        "G4": 392.00, "A4": 440.00, "B4": 493.88,
        "C5": 523.25, "D5": 587.33, "E5": 659.25, "F5": 698.46, "G5": 783.99,
    }

    # (melody_note, duration_sec, chord_notes)
    score = [
        ("G4", 0.36, ["C3", "G3"]),
        ("G4", 0.18, []),
        ("A4", 0.54, ["C3", "E4", "G4"]),
        ("G4", 0.54, ["C3", "E4"]),
        ("C5", 0.54, ["C3", "E4"]),
        ("B4", 1.08, ["G2", "D4", "G4"]),

        ("G4", 0.36, ["G2", "D4"]),
        ("G4", 0.18, []),
        ("A4", 0.54, ["G2", "D4", "F4"]),
        ("G4", 0.54, ["G2", "D4"]),
        ("D5", 0.54, ["G2", "B3"]),
        ("C5", 1.08, ["C3", "E4", "G4"]),

        ("G4", 0.36, ["C3", "G3"]),
        ("G4", 0.18, []),
        ("G5", 0.54, ["C3", "E4", "C5"]),
        ("E5", 0.54, ["C3", "G4"]),
        ("C5", 0.54, ["F2", "C4", "A4"]),
        ("B4", 0.54, ["F2", "C4"]),
        ("A4", 0.90, ["F2", "C4", "F4"]),

        ("F5", 0.36, ["F2", "A3"]),
        ("F5", 0.18, []),
        ("E5", 0.54, ["C3", "G4"]),
        ("C5", 0.54, ["G2", "E4"]),
        ("D5", 0.54, ["G2", "B3", "F4"]),
        ("C5", 1.50, ["C3", "E4", "G4"]),
    ]

    total_duration = sum(d for _, d, _ in score) + 1.4
    total_samples = int(total_duration * sample_rate)
    buffer = [0.0] * total_samples

    def add_piano_tone(start_sample, freq, dur, amp):
        ring_samples = int((dur + 0.95) * sample_rate)
        attack = int(0.015 * sample_rate)
        for i in range(ring_samples):
            idx = start_sample + i
            if idx >= total_samples:
                break
            t = i / sample_rate
            env = (i / attack) if i < attack else math.exp(-3.2 * (t - 0.015))
            # Warm piano/music-box harmonics
            wave_val = (
                0.68 * math.sin(2.0 * math.pi * freq * t)
                + 0.22 * math.sin(2.0 * math.pi * freq * 2.0 * t) * math.exp(-2.5 * t)
                + 0.10 * math.sin(2.0 * math.pi * freq * 3.0 * t) * math.exp(-4.0 * t)
            )
            buffer[idx] += amp * env * wave_val

    cursor_sec = 0.15
    for mel, dur, chord in score:
        start_idx = int(cursor_sec * sample_rate)
        add_piano_tone(start_idx, notes[mel], dur, 0.34)
        for c_i, c_note in enumerate(chord):
            # Slight arpeggio feel on chords
            c_start = start_idx + int(c_i * 0.03 * sample_rate)
            add_piano_tone(c_start, notes[c_note], dur + 0.3, 0.13)
        cursor_sec += dur

    # Soft normalize & pack WAV
    peak = max((abs(x) for x in buffer), default=1.0)
    scale = 0.85 / peak if peak > 0 else 1.0

    wav_io = io.BytesIO()
    with wave.open(wav_io, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        pcm = bytearray()
        for s in buffer:
            val = max(-32767, min(32767, int(s * scale * 32767)))
            pcm.extend(struct.pack("<h", val))
        wf.writeframes(bytes(pcm))

    return wav_io.getvalue()


HBD_WAV_BYTES = generate_happy_birthday_wav()


def generate_romantic_piano_wav():
    """
    Mensintesis alunan piano romantis yang tenang (loop 16 detik) dalam format WAV 16-bit
    sebagai musik pengiring bawaan yang selalu bisa diputar di web.
    """
    sample_rate = 22050
    progression = [
        (["C3", "G3", "E4", "G4", "C5", "E5"], 4.0),
        (["A2", "E3", "C4", "E4", "A4", "C5"], 4.0),
        (["F2", "C3", "A3", "C4", "F4", "A4"], 4.0),
        (["G2", "D3", "B3", "D4", "G4", "B4"], 4.0),
    ]
    freqs = {
        "F2": 87.31, "G2": 98.00, "A2": 110.00, "C3": 130.81, "D3": 146.83,
        "E3": 164.81, "G3": 196.00, "A3": 220.00, "B3": 246.94,
        "C4": 261.63, "D4": 293.66, "E4": 329.63, "F4": 349.23, "G4": 392.00,
        "A4": 440.00, "B4": 493.88, "C5": 523.25, "E5": 659.25,
    }
    total_dur = sum(d for _, d in progression) + 1.0
    total_samples = int(total_dur * sample_rate)
    buf = [0.0] * total_samples

    cursor = 0.1
    for chord, dur in progression:
        step = dur / len(chord)
        for idx_n, n in enumerate(chord):
            start_s = int((cursor + idx_n * step * 0.72) * sample_rate)
            ring = int(2.6 * sample_rate)
            f = freqs[n]
            for i in range(ring):
                pos = start_s + i
                if pos >= total_samples:
                    break
                t = i / sample_rate
                env = (i / (0.02 * sample_rate)) if i < int(0.02 * sample_rate) else math.exp(-2.2 * t)
                buf[pos] += 0.22 * env * (math.sin(2 * math.pi * f * t) + 0.25 * math.sin(4 * math.pi * f * t))
        cursor += dur

    peak = max((abs(x) for x in buf), default=1.0)
    scale = 0.8 / peak if peak > 0 else 1.0
    wav_io = io.BytesIO()
    with wave.open(wav_io, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        pcm = bytearray()
        for s in buf:
            pcm.extend(struct.pack("<h", max(-32767, min(32767, int(s * scale * 32767)))))
        wf.writeframes(bytes(pcm))
    return wav_io.getvalue()


ROMANTIC_WAV_BYTES = generate_romantic_piano_wav()


def ensure_audio_assets():
    """Menyimpan file audio WAV asli ke folder assets/ agar selalu terbaca oleh browser."""
    assets_dir = os.path.join(BASE_DIR, "assets")
    os.makedirs(assets_dir, exist_ok=True)
    with open(os.path.join(assets_dir, "hbd.wav"), "wb") as f:
        f.write(HBD_WAV_BYTES)
    with open(os.path.join(assets_dir, "romantic.wav"), "wb") as f:
        f.write(ROMANTIC_WAV_BYTES)


ensure_audio_assets()


def match_track_id_from_filename(name):
    """Mencocokkan nama file musik/video di folder musik/ ke ID lagu di playlist."""
    lower = name.lower()
    if "__" in name:
        return name.split("__", 1)[0]
    if "yung kai" in lower or "blue" in lower:
        return "blue"
    if "dimas" in lower or "kita tua" in lower or "sekarang hingga" in lower:
        return "dimas-m"
    if "anti hero" in lower or "anti ∞ hero" in lower or "mighfar" in lower:
        return "anti-hero"
    if "aku milikmu" in lower or "dewa" in lower:
        return "aku-milikmu"
    if "jaz" in lower or "bersamamu" in lower:
        return "bersamamu"
    if "vierra" in lower or "tentangmu" in lower:
        return "vierra"
    if "ulang tahun" in lower or "hbd" in lower or "birthday" in lower:
        return "hbd"
    return os.path.splitext(name)[0].lower()


def scan_musik_folder():
    """Membaca file musik/video yang tersimpan di folder musik/ untuk tiap lagu."""
    mapping = {}
    if not os.path.isdir(MUSIK_DIR):
        return mapping
    for name in sorted(os.listdir(MUSIK_DIR)):
        ext = os.path.splitext(name)[1].lower()
        if ext not in MEDIA_MUSIC_EXTS:
            continue
        track_id = match_track_id_from_filename(name)
        is_video = ext in VIDEO_EXTS
        mapping[track_id] = {
            "url": f"musik/{urllib.parse.quote(name)}",
            "name": name,
            "isVideo": is_video,
        }
    return mapping


class HadiahDesmaHandler(http.server.SimpleHTTPRequestHandler):
    """Handler HTTP Python untuk menyajikan web, API momen/, musik/, dan audio WAV."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/upload-music":
            qs = urllib.parse.parse_qs(parsed.query)
            track_id = qs.get("trackId", ["custom"])[0]
            raw_name = qs.get("filename", ["lagu.mp3"])[0]
            safe_name = os.path.basename(raw_name).replace(" ", "_")
            # Hapus file lama milik track_id ini jika ada
            for old in os.listdir(MUSIK_DIR):
                if old.startswith(f"{track_id}__"):
                    try:
                        os.remove(os.path.join(MUSIK_DIR, old))
                    except OSError:
                        pass
            dest_name = f"{track_id}__{safe_name}"
            dest_path = os.path.join(MUSIK_DIR, dest_name)
            length = int(self.headers.get("Content-Length", "0"))
            data = self.rfile.read(length)
            with open(dest_path, "wb") as f:
                f.write(data)
            ext = os.path.splitext(dest_name)[1].lower()
            resp = json.dumps({
                "ok": True,
                "trackId": track_id,
                "url": f"musik/{urllib.parse.quote(dest_name)}",
                "isVideo": ext in VIDEO_EXTS,
            }).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(resp)))
            self.end_headers()
            self.wfile.write(resp)
            return
        self.send_error(404)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/music-files":
            payload = json.dumps(scan_musik_folder(), ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        if parsed.path == "/api/momen":
            payload = json.dumps(scan_momen_folder(), ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return

        if parsed.path == "/api/hbd.wav":
            self.send_response(200)
            self.send_header("Content-Type", "audio/wav")
            self.send_header("Content-Length", str(len(HBD_WAV_BYTES)))
            self.send_header("Accept-Ranges", "bytes")
            self.end_headers()
            self.wfile.write(HBD_WAV_BYTES)
            return

        if parsed.path == "/api/romantic.wav":
            self.send_response(200)
            self.send_header("Content-Type", "audio/wav")
            self.send_header("Content-Length", str(len(ROMANTIC_WAV_BYTES)))
            self.send_header("Accept-Ranges", "bytes")
            self.end_headers()
            self.wfile.write(ROMANTIC_WAV_BYTES)
            return

        if parsed.path == "/":
            self.path = "/index.html"
        return super().do_GET()

    def log_message(self, format, *args):
        pass


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


def main():
    local_ip = get_local_ip()
    url_local = f"http://localhost:{PORT}/"
    url_mobile = f"http://{local_ip}:{PORT}/"
    print("==================================================")
    print("  Selamat Ulang Tahun Desma (Full Python App)     ")
    print(f"  Di Laptop : {url_local}")
    print(f"  Di HP     : {url_mobile}  (satu Wi-Fi)")
    print("  Tekan Ctrl+C untuk menutup server.")
    print("==================================================")

    threading.Timer(1.0, lambda: webbrowser.open(url_local)).start()
    with ReusableTCPServer(("0.0.0.0", PORT), HadiahDesmaHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer dihentikan.")


if __name__ == "__main__":
    main()
