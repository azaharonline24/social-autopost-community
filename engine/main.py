# ═══════════════════════════════════════════════════════
# Social Autopost — Camoufox Engine
# ═══════════════════════════════════════════════════════

import os
import uvicorn
from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import json
import asyncio

from browser.runner import BrowserRunner
from sessions.manager import save_session, load_session, list_sessions
from ai.comment_gen import generate_comment

# Platform handlers
from browser.platforms.x import post_to_x, like_post_x, comment_on_post_x, follow_user_x, unfollow_user_x
from browser.platforms.instagram import post_to_instagram, like_post_instagram, comment_on_post_instagram, follow_user_instagram
from browser.platforms.facebook import post_to_facebook, like_post_facebook, comment_on_post_facebook
from browser.platforms.linkedin import post_to_linkedin, like_post_linkedin, comment_on_post_linkedin, connect_user_linkedin
from browser.platforms.youtube import post_community, comment_on_video

# Try to import Camoufox
try:
    from camoufox.async_api import AsyncCamoufox
    CAMOUFOX_AVAILABLE = True
except ImportError:
    CAMOUFOX_AVAILABLE = False
    print("⚠️  Camoufox not installed. Run: pip install camoufox[geoip]")

app = FastAPI(
    title="Social Autopost Engine",
    description="Browser automation engine powered by Camoufox",
    version="0.1.0",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Auth ──
ENGINE_SECRET = os.getenv("ENGINE_SECRET", "change-me")
PROFILES_DIR = os.path.join(os.path.dirname(__file__), "profiles")
os.makedirs(PROFILES_DIR, exist_ok=True)


async def verify_token(authorization: str = Header(None)):
    if not authorization or authorization != f"Bearer {ENGINE_SECRET}":
        raise HTTPException(status_code=401, detail="Invalid token")
    return True


# ── Models ──
class PostRequest(BaseModel):
    platform: str
    content: str
    media_urls: List[str] = []
    profile_dir: Optional[str] = None

class SessionRequest(BaseModel):
    platform: str
    username: str
    cookies: str

class EngageRequest(BaseModel):
    platform: str
    action: str  # like, comment, follow, unfollow
    target_url: Optional[str] = None
    target_username: Optional[str] = None
    target_hashtag: Optional[str] = None
    comment_text: Optional[str] = None
    daily_limit: int = 50


# ── Routes ──
@app.get("/")
async def root():
    return {
        "status": "running",
        "service": "social-autopost-engine",
        "camoufox": CAMOUFOX_AVAILABLE,
    }

@app.get("/health")
async def health():
    return {"status": "healthy"}


# ── Posting ──
@app.post("/post", dependencies=[Depends(verify_token)])
async def create_post(request: PostRequest):
    """Post content to a social media platform."""
    if not CAMOUFOX_AVAILABLE:
        raise HTTPException(status_code=500, detail="Camoufox not installed")

    profile_dir = os.path.join(PROFILES_DIR, request.profile_dir or f"{request.platform}/default")
    os.makedirs(profile_dir, exist_ok=True)

    try:
        async with AsyncCamoufox(
            headless="virtual" if os.name != "darwin" else True,
            humanize=True,
            persistent_context=True,
            user_data_dir=profile_dir,
            block_webrtc=True,
        ) as context:
            page = await context.new_page()

            # Route to platform handler
            platform_handlers = {
                "x": post_to_x,
                "instagram": post_to_instagram,
                "facebook": post_to_facebook,
                "linkedin": post_to_linkedin,
                "youtube": post_community,
            }

            handler = platform_handlers.get(request.platform)
            if not handler:
                raise HTTPException(status_code=400, detail=f"Unsupported platform: {request.platform}")

            result = await handler(page, request.content, request.media_urls)
            await page.close()

            return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ── Engagement ──
@app.post("/engage", dependencies=[Depends(verify_token)])
async def engage(request: EngageRequest):
    """Perform engagement actions (like, comment, follow)."""
    if not CAMOUFOX_AVAILABLE:
        raise HTTPException(status_code=500, detail="Camoufox not installed")

    profile_dir = os.path.join(PROFILES_DIR, f"{request.platform}/default")
    os.makedirs(profile_dir, exist_ok=True)

    try:
        async with AsyncCamoufox(
            headless="virtual" if os.name != "darwin" else True,
            humanize=True,
            persistent_context=True,
            user_data_dir=profile_dir,
            block_webrtc=True,
        ) as context:
            page = await context.new_page()

            # Generate AI comment if needed
            comment_text = request.comment_text
            if request.action == "comment" and not comment_text and request.target_url:
                comment_text = await generate_comment(
                    f"Post at {request.target_url}",
                    provider="groq"
                )

            # Route to action handler
            result = await _route_engagement(
                page, request.platform, request.action,
                target_url=request.target_url,
                target_username=request.target_username,
                comment_text=comment_text,
            )

            await page.close()
            return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


async def _route_engagement(page, platform: str, action: str, **kwargs) -> Dict[str, Any]:
    """Route engagement action to the right platform handler."""
    handlers = {
        "x": {
            "like": lambda: like_post_x(page, kwargs.get("target_url", "")),
            "comment": lambda: comment_on_post_x(page, kwargs.get("target_url", ""), kwargs.get("comment_text", "")),
            "follow": lambda: follow_user_x(page, kwargs.get("target_username", "")),
            "unfollow": lambda: unfollow_user_x(page, kwargs.get("target_username", "")),
        },
        "instagram": {
            "like": lambda: like_post_instagram(page, kwargs.get("target_url", "")),
            "comment": lambda: comment_on_post_instagram(page, kwargs.get("target_url", ""), kwargs.get("comment_text", "")),
            "follow": lambda: follow_user_instagram(page, kwargs.get("target_username", "")),
        },
        "facebook": {
            "like": lambda: like_post_facebook(page, kwargs.get("target_url", "")),
            "comment": lambda: comment_on_post_facebook(page, kwargs.get("target_url", ""), kwargs.get("comment_text", "")),
        },
        "linkedin": {
            "like": lambda: like_post_linkedin(page, kwargs.get("target_url", "")),
            "comment": lambda: comment_on_post_linkedin(page, kwargs.get("target_url", ""), kwargs.get("comment_text", "")),
            "follow": lambda: connect_user_linkedin(page, kwargs.get("target_url", "")),
        },
        "youtube": {
            "comment": lambda: comment_on_video(page, kwargs.get("target_url", ""), kwargs.get("comment_text", "")),
        },
    }

    platform_handlers = handlers.get(platform, {})
    handler = platform_handlers.get(action)

    if not handler:
        return {"status": "error", "message": f"Unsupported: {platform}/{action}"}

    return await handler()


# ── Sessions ──
@app.post("/session/save", dependencies=[Depends(verify_token)])
async def save_session_endpoint(request: SessionRequest):
    """Save encrypted session cookies."""
    try:
        path = save_session(request.platform, request.username, json.loads(request.cookies))
        return {"status": "saved", "path": path}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/session/list", dependencies=[Depends(verify_token)])
async def list_sessions_endpoint():
    """List all saved sessions."""
    return {"sessions": list_sessions()}


# ── Run ──
if __name__ == "__main__":
    port = int(os.getenv("ENGINE_PORT", "8001"))
    uvicorn.run(app, host="0.0.0.0", port=port)
