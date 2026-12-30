"""Build the deployable website into public/.  Standard library only: python3 build.py"""
import hashlib
import shutil
from pathlib import Path

# Set this once the domain is bought, for example "https://www.example.com", then rebuild.
# It adds the canonical link, the WhatsApp/Facebook share image and the sitemap.
SITE_URL = ""

ROOT = Path(__file__).parent
OUT = ROOT / "public"
HASHED = ["assets/css/style.css", "assets/js/guide-image.js", "assets/js/main.js"]

HEADERS = """/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com; object-src 'none'; base-uri 'self'; frame-ancestors 'none'

/assets/css/*
  Cache-Control: public, max-age=31536000, immutable

/assets/js/*
  Cache-Control: public, max-age=31536000, immutable

/assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/assets/images/*
  Cache-Control: public, max-age=86400
"""


def build() -> None:
    if OUT.exists():
        shutil.rmtree(OUT)
    shutil.copytree(ROOT / "assets", OUT / "assets")

    # Content hash in the file name, so visitors always get the newest CSS and JS.
    renamed = {}
    for name in HASHED:
        src = OUT / name
        digest = hashlib.sha256(src.read_bytes()).hexdigest()[:10]
        new = src.with_name(f"{src.stem}.{digest}{src.suffix}")
        src.rename(new)
        renamed[name] = new.relative_to(OUT).as_posix()

    url = SITE_URL.rstrip("/")
    tags = ""
    if url:
        tags = (
            f'<link rel="canonical" href="{url}/">\n'
            f'<meta property="og:url" content="{url}/">\n'
            f'<meta property="og:image" content="{url}/assets/images/share.jpg">'
        )
    for page in ("index.html", "404.html"):
        html = (ROOT / page).read_text(encoding="utf-8")
        for old, new in renamed.items():
            html = html.replace(old, new)
        html = html.replace("<!--SITE_URL_TAGS-->\n", tags + "\n" if tags else "")
        (OUT / page).write_text(html, encoding="utf-8")

    robots = "User-agent: *\nAllow: /\n"
    if url:
        robots += f"Sitemap: {url}/sitemap.xml\n"
        (OUT / "sitemap.xml").write_text(
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
            f"<url><loc>{url}/</loc></url></urlset>\n"
        )
    (OUT / "robots.txt").write_text(robots)
    (OUT / "_headers").write_text(HEADERS)
    size = sum(f.stat().st_size for f in OUT.rglob("*") if f.is_file())
    print(f"Built {OUT.name}/ ({size // 1024} KB), domain: {url or 'not set'}")


if __name__ == "__main__":
    build()
