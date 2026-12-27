#!/usr/bin/env python3
"""Generate or edit one image with Cloudflare Workers AI. Standard library only.

Text to image:  cf_image.py "prompt" -o media/start.jpg --width 1344 --height 768
Edit / match:   cf_image.py "same room, floor now dry" --ref media/start.jpg -o media/end.jpg
Env vars:       CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN
"""
import argparse, base64, json, os, shutil, subprocess, sys, tempfile, urllib.error, urllib.request, uuid

MODEL = "@cf/black-forest-labs/flux-2-klein-4b"


def shrink(path, tmp, index):
    """Reference images must fit within 512x512."""
    if not shutil.which("ffmpeg"):
        sys.exit("ffmpeg is required to resize reference images. Install it and retry.")
    out = os.path.join(tmp, f"ref{index}.png")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", path, "-vf",
                    "scale=511:511:force_original_aspect_ratio=decrease",
                    "-frames:v", "1", out], check=True)
    return out


def multipart(fields, files):
    boundary = uuid.uuid4().hex
    body = bytearray()
    for name, value in fields.items():
        body += (f"--{boundary}\r\nContent-Disposition: form-data; "
                 f'name="{name}"\r\n\r\n{value}\r\n').encode()
    for name, path in files.items():
        with open(path, "rb") as f:
            data = f.read()
        body += (f"--{boundary}\r\nContent-Disposition: form-data; name=\"{name}\"; "
                 f"filename=\"{name}.png\"\r\nContent-Type: image/png\r\n\r\n").encode()
        body += data + b"\r\n"
    body += f"--{boundary}--\r\n".encode()
    return bytes(body), f"multipart/form-data; boundary={boundary}"


def main():
    p = argparse.ArgumentParser()
    p.add_argument("prompt")
    p.add_argument("-o", "--out", required=True)
    p.add_argument("--ref", action="append", default=[], help="reference image, max 4")
    p.add_argument("--width", type=int, default=1344)
    p.add_argument("--height", type=int, default=768)
    p.add_argument("--seed", type=int)
    a = p.parse_args()

    account = os.environ.get("CLOUDFLARE_ACCOUNT_ID")
    token = os.environ.get("CLOUDFLARE_API_TOKEN")
    if not account or not token:
        sys.exit("Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN first.")
    if len(a.ref) > 4:
        sys.exit("At most 4 reference images.")

    fields = {"prompt": a.prompt, "width": a.width, "height": a.height}
    if a.seed is not None:
        fields["seed"] = a.seed

    with tempfile.TemporaryDirectory() as tmp:
        files = {f"input_image_{i}": shrink(path, tmp, i) for i, path in enumerate(a.ref)}
        body, content_type = multipart(fields, files)

    url = f"https://api.cloudflare.com/client/v4/accounts/{account}/ai/run/{MODEL}"
    req = urllib.request.Request(url, data=body, method="POST", headers={
        "Authorization": f"Bearer {token}", "Content-Type": content_type})
    try:
        with urllib.request.urlopen(req, timeout=180) as res:
            payload = json.load(res)
    except urllib.error.HTTPError as e:
        sys.exit(f"Cloudflare error {e.code}: {e.read().decode(errors='replace')[:800]}")

    image = (payload.get("result") or payload).get("image")
    if not image:
        sys.exit(f"No image in response: {json.dumps(payload)[:800]}")
    data = base64.b64decode(image)

    ext = ".png" if data.startswith(b"\x89PNG") else ".jpg"
    out = os.path.splitext(a.out)[0] + ext
    os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
    with open(out, "wb") as f:
        f.write(data)
    print(out)


if __name__ == "__main__":
    main()
