# ═══════════════════════════════════════════════════════
# LinkedIn Platform Handler
# ═══════════════════════════════════════════════════════

import asyncio
from typing import Dict, Any, List


async def post_to_linkedin(page, content: str, media_urls: List[str] = []) -> Dict[str, Any]:
    """
    Post content to LinkedIn using Camoufox.
    """
    try:
        await page.goto("https://www.linkedin.com/feed/")
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(3)

        # Click "Start a post" button
        start_post = page.locator('button:has-text("Start a post")').first
        await start_post.click()
        await asyncio.sleep(2)

        # Type content in the modal
        text_area = page.locator('[contenteditable="true"]').first
        await text_area.click()
        await text_area.type(content, delay=30)
        await asyncio.sleep(1)

        # Click Post button
        post_button = page.locator('button:has-text("Post")').first
        await post_button.click()
        await asyncio.sleep(3)

        return {
            "status": "posted",
            "platform": "linkedin",
        }

    except Exception as e:
        return {
            "status": "error",
            "platform": "linkedin",
            "message": str(e),
        }


async def like_post_linkedin(page, post_url: str) -> Dict[str, Any]:
    """Like a post on LinkedIn."""
    try:
        await page.goto(post_url)
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(2)

        like_button = page.locator('button[aria-label*="React"]').first
        await like_button.click()
        await asyncio.sleep(1)

        return {"status": "liked", "platform": "linkedin"}
    except Exception as e:
        return {"status": "error", "message": str(e)}


async def comment_on_post_linkedin(page, post_url: str, comment: str) -> Dict[str, Any]:
    """Comment on a LinkedIn post."""
    try:
        await page.goto(post_url)
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(2)

        comment_input = page.locator('[contenteditable="true"]').first
        await comment_input.click()
        await comment_input.type(comment, delay=30)
        await asyncio.sleep(1)

        submit_button = page.locator('button:has-text("Post")').first
        await submit_button.click()
        await asyncio.sleep(2)

        return {"status": "commented", "platform": "linkedin"}
    except Exception as e:
        return {"status": "error", "message": str(e)}


async def connect_user_linkedin(page, profile_url: str) -> Dict[str, Any]:
    """Send connection request on LinkedIn."""
    try:
        await page.goto(profile_url)
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(3)

        connect_button = page.locator('button:has-text("Connect")').first
        await connect_button.click()
        await asyncio.sleep(2)

        # Click "Send without a note" or send with note
        send_button = page.locator('button:has-text("Send without a note")')
        if await send_button.count() > 0:
            await send_button.click()
        else:
            send_button = page.locator('button:has-text("Send")')
            await send_button.click()
        await asyncio.sleep(1)

        return {"status": "connected", "platform": "linkedin"}
    except Exception as e:
        return {"status": "error", "message": str(e)}
