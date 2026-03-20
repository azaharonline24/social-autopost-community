# ═══════════════════════════════════════════════════════
# Facebook Platform Handler
# ═══════════════════════════════════════════════════════

import asyncio
from typing import Dict, Any, List


async def post_to_facebook(page, content: str, media_urls: List[str] = []) -> Dict[str, Any]:
    """
    Post content to Facebook using Camoufox.
    """
    try:
        await page.goto("https://www.facebook.com/")
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(3)

        # Click "What's on your mind" text area
        post_area = page.locator('[role="button"]:has-text("What\'s on your mind")').first
        await post_area.click()
        await asyncio.sleep(2)

        # Type content
        text_area = page.locator('[contenteditable="true"]').first
        await text_area.click()
        await text_area.type(content, delay=30)
        await asyncio.sleep(1)

        # Click Post button
        post_button = page.locator('div[role="button"]:has-text("Post")').first
        await post_button.click()
        await asyncio.sleep(3)

        return {
            "status": "posted",
            "platform": "facebook",
        }

    except Exception as e:
        return {
            "status": "error",
            "platform": "facebook",
            "message": str(e),
        }


async def like_post_facebook(page, post_url: str) -> Dict[str, Any]:
    """Like a post on Facebook."""
    try:
        await page.goto(post_url)
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(2)

        like_button = page.locator('[aria-label="Like"]').first
        await like_button.click()
        await asyncio.sleep(1)

        return {"status": "liked", "platform": "facebook"}
    except Exception as e:
        return {"status": "error", "message": str(e)}


async def comment_on_post_facebook(page, post_url: str, comment: str) -> Dict[str, Any]:
    """Comment on a Facebook post."""
    try:
        await page.goto(post_url)
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(2)

        comment_input = page.locator('[contenteditable="true"]').first
        await comment_input.click()
        await comment_input.type(comment, delay=30)
        await asyncio.sleep(1)

        await page.keyboard.press("Enter")
        await asyncio.sleep(2)

        return {"status": "commented", "platform": "facebook"}
    except Exception as e:
        return {"status": "error", "message": str(e)}
