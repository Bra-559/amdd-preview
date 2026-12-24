from pathlib import Path
from PIL import Image

UPLOADS_DIR = Path("static/uploads")
BACKUP_DIR = Path("backup_vision_gifs")

MODE_PER_FILE = {
    "vision-fabricate.gif": "crossfade",
    "vision-analyse.gif": "crossfade",
    "vision-simulate.gif": "pingpong",
    "vision-data.gif": "crossfade",
}

BACKUP_DIR.mkdir(exist_ok=True)

for name, mode in MODE_PER_FILE.items():
    src = UPLOADS_DIR / name
    if not src.exists():
        print(f"فایل پیدا نشد: {src}")
        continue

    backup = BACKUP_DIR / name
    if not backup.exists():
        backup.write_bytes(src.read_bytes())

    im = Image.open(backup)
    frames, durations = [], []
    for i in range(im.n_frames):
        im.seek(i)
        frames.append(im.convert("RGBA"))
        durations.append(max(20, im.info.get("duration", 50)))

    n = len(frames)
    if n < 6:
        print(f"تعداد فریم‌های {name} کم است ({n}).")
        continue

    if mode == "pingpong":
        out_frames = frames + frames[-2:0:-1]
        out_durations = durations + durations[-2:0:-1]
    else:
        k = max(2, min(18, n // 4, (n - 2) // 2))
        middle = frames[k : n - k]
        mid_dur = durations[k : n - k]
        blended, blend_dur = [], []
        for i in range(k):
            alpha = (i + 1) / (k + 1)
            blended.append(Image.blend(frames[n - k + i], frames[i], alpha))
            blend_dur.append(durations[n - k + i])
        out_frames = middle + blended
        out_durations = mid_dur + blend_dur

    pal_frames = [f.convert("RGB").quantize(colors=256) for f in out_frames]
    pal_frames[0].save(
        src,
        save_all=True,
        append_images=pal_frames[1:],
        duration=out_durations,
        loop=0,
        optimize=False,
        disposal=2,
    )
    print(f"انجام شد ({mode}): {name} | فریم‌ها: {n} -> {len(pal_frames)}")