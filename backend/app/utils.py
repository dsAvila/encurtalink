import secrets
import string
from urllib.parse import urlparse

ALPHABET = string.ascii_letters + string.digits
RESERVED_CODES = {"api", "painel", "health", "favicon.ico"}

def generate_short_code(length: int = 6) -> str:
    while True:
        code = "".join(secrets.choice(ALPHABET) for _ in range(length))
        if code.lower() not in RESERVED_CODES:
            return code

def normalize_and_validate_url(raw_url: object) -> str | None:
    if not isinstance(raw_url, str):
        return None

    url = raw_url.strip()
    if not url or len(url) > 2048 or any(ch.isspace() for ch in url):
        return None

    parsed = urlparse(url)
    if parsed.scheme not in {"http", "https"}:
        return None

    hostname = parsed.hostname
    if not hostname or ("." not in hostname and hostname != "localhost"):
        return None

    return url