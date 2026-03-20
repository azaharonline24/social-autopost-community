# ═══════════════════════════════════════════════════════
# Session Manager — Encrypted Cookie Storage
# ═══════════════════════════════════════════════════════

import os
import json
from typing import Optional, Dict, Any
from cryptography.fernet import Fernet

SESSIONS_DIR = os.path.join(os.path.dirname(__file__), "..", "profiles", "sessions")
os.makedirs(SESSIONS_DIR, exist_ok=True)


def get_encryption_key() -> bytes:
    """Get or generate encryption key for cookie storage."""
    key = os.getenv("COOKIE_ENCRYPTION_KEY", "")
    if not key:
        raise ValueError("COOKIE_ENCRYPTION_KEY environment variable not set")
    # Use first 32 bytes as Fernet key (base64 encoded)
    return key[:32].encode().ljust(32, b'0')


def encrypt_cookies(cookies: Dict[str, Any]) -> str:
    """Encrypt cookies for secure storage."""
    key = get_encryption_key()
    f = Fernet(key)
    data = json.dumps(cookies).encode()
    return f.encrypt(data).decode()


def decrypt_cookies(encrypted: str) -> Dict[str, Any]:
    """Decrypt stored cookies."""
    key = get_encryption_key()
    f = Fernet(key)
    data = f.decrypt(encrypted.encode())
    return json.loads(data)


def save_session(platform: str, username: str, cookies: Dict[str, Any]) -> str:
    """Save encrypted session to disk."""
    encrypted = encrypt_cookies(cookies)
    path = os.path.join(SESSIONS_DIR, f"{platform}_{username}.json")

    with open(path, "w") as f:
        json.dump({
            "platform": platform,
            "username": username,
            "cookies": encrypted,
        }, f)

    return path


def load_session(platform: str, username: str) -> Optional[Dict[str, Any]]:
    """Load and decrypt session from disk."""
    path = os.path.join(SESSIONS_DIR, f"{platform}_{username}.json")

    if not os.path.exists(path):
        return None

    with open(path, "r") as f:
        data = json.load(f)

    return decrypt_cookies(data["cookies"])


def list_sessions() -> list:
    """List all saved sessions."""
    sessions = []
    if not os.path.exists(SESSIONS_DIR):
        return sessions

    for filename in os.listdir(SESSIONS_DIR):
        if filename.endswith(".json"):
            parts = filename.replace(".json", "").split("_", 1)
            if len(parts) == 2:
                sessions.append({
                    "platform": parts[0],
                    "username": parts[1],
                    "file": filename,
                })

    return sessions
