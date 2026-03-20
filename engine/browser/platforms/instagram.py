# ═══════════════════════════════════════════════════════
# Instagram Platform Handler
# ═══════════════════════════════════════════════════════

import asyncio
from typing import Dict, Any, List


async def post_to_instagram(page, content: str, media_urls: List[str] = []) -> Dict[str, Any]:
    """
    Post content to Instagram using Camoufox.
    """
    try:
        # Navigate to Instagram
        await page.goto("https://www.instagram.com/")
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(3)

        # Click "New post" button (+ icon)
        new_post_button = page.locator('svg[aria-label="New post"]').first
        await new_post_button.click()
        await asyncio.sleep(2)

        # TODO: Handle file upload for images/videos
        # Instagram requires media for posts

        # Add caption
        caption_area = page.locator('[aria-label="Write a caption..."]')
        await caption_area.click()
        await caption_area.type(content, delay=30)
        await asyncio.sleep(1)

        # Share button
        share_button = page.locator('div:has-text("Share")').last
        await share_button.click()
        await asyncio.sleep(5)

        return {
            "status": "posted",
            "platform": "instagram",
        }

    except Exception as e:
        return {
            "status": "error",
            "platform": "instagram",
            "message": str(e),
        }


async def like_post_instagram(page, post_url: str) -> Dict[str, Any]:
    """Like a post on Instagram."""
    try:
        await page.goto(post_url)
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(2)

        like_button = page.locator('svg[aria-label="Like"]').first
        await like_button.click()
        await asyncio.sleep(1)

        return {"status": "liked", "platform": "instagram"}
    except Exception as e:
        return {"status": "error", "message": str(e)}


async def comment_on_post_instagram(page, post_url: str, comment: str) -> Dict[str, Any]:
    """Comment on an Instagram post."""
    try:
        await page.goto(post_url)
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(2)

        comment_input = page.locator('textarea[aria-label="Add a comment…"]')
        await comment_input.click()
        await comment_input.type(comment, delay=30)
        await asyncio.sleep(1)

        post_button = page.locator('button:has-text("Post")')
        await post_button.click()
        await asyncio.sleep(2)

        return {"status": "commented", "platform": "instagram"}
    except Exception as e:
        return {"status": "error", "message": str(e)}


async def follow_user_instagram(page, username: str) -> Dict[str, Any]:
    """Follow a user on Instagram."""
    try:
        await page.goto(f"https://www.instagram.com/{username}/")
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(3)

        follow_button = page.locator('button:has-text("Follow")').first
        await follow_button.click()
        await asyncio.sleep(1)

        return {"status": "followed", "platform": "instagram", "username": username}
    except Exception as e:
        return {"status": "error", "message": str(e)}
