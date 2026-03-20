# ═══════════════════════════════════════════════════════
# X (Twitter) Platform Handler
# ═══════════════════════════════════════════════════════

import asyncio
from typing import Dict, Any, List, Optional


async def post_to_x(page, content: str, media_urls: List[str] = []) -> Dict[str, Any]:
    """
    Post content to X (Twitter) using Camoufox.
    """
    try:
        # Navigate to compose
        await page.goto("https://x.com/compose/post")
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(2)

        # Find and click the tweet text area
        textbox = page.locator('[data-testid="tweetTextarea_0"]')
        await textbox.click()
        await asyncio.sleep(0.5)

        # Type content character by character (human-like)
        await textbox.type(content, delay=30)
        await asyncio.sleep(1)

        # Upload media if any
        for url in media_urls:
            if url.startswith("http"):
                # Handle remote URLs - download first then upload
                pass
            # TODO: File upload handling

        # Click post button
        post_button = page.locator('[data-testid="tweetButton"]')
        await post_button.click()
        await asyncio.sleep(3)

        # Check if posted successfully
        # Look for success indicators
        current_url = page.url

        return {
            "status": "posted",
            "platform": "x",
            "url": current_url,
        }

    except Exception as e:
        return {
            "status": "error",
            "platform": "x",
            "message": str(e),
        }


async def like_post_x(page, post_url: str) -> Dict[str, Any]:
    """Like a post on X."""
    try:
        await page.goto(post_url)
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(2)

        like_button = page.locator('[data-testid="like"]')
        await like_button.click()
        await asyncio.sleep(1)

        return {"status": "liked", "platform": "x", "url": post_url}
    except Exception as e:
        return {"status": "error", "message": str(e)}


async def comment_on_post_x(page, post_url: str, comment: str) -> Dict[str, Any]:
    """Comment on a post on X."""
    try:
        await page.goto(post_url)
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(2)

        # Click reply button
        reply_button = page.locator('[data-testid="reply"]')
        await reply_button.click()
        await asyncio.sleep(1)

        # Type reply
        reply_textbox = page.locator('[data-testid="tweetTextarea_0"]')
        await reply_textbox.type(comment, delay=30)
        await asyncio.sleep(1)

        # Submit reply
        submit_button = page.locator('[data-testid="tweetButton"]')
        await submit_button.click()
        await asyncio.sleep(2)

        return {"status": "commented", "platform": "x", "url": post_url}
    except Exception as e:
        return {"status": "error", "message": str(e)}


async def follow_user_x(page, username: str) -> Dict[str, Any]:
    """Follow a user on X."""
    try:
        await page.goto(f"https://x.com/{username}")
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(2)

        follow_button = page.locator('[data-testid="followButton"]')
        await follow_button.click()
        await asyncio.sleep(1)

        return {"status": "followed", "platform": "x", "username": username}
    except Exception as e:
        return {"status": "error", "message": str(e)}


async def unfollow_user_x(page, username: str) -> Dict[str, Any]:
    """Unfollow a user on X."""
    try:
        await page.goto(f"https://x.com/{username}")
        await page.wait_for_load_state("networkidle")
        await asyncio.sleep(2)

        # Click following button to open menu
        following_button = page.locator('[data-testid="userActionsButton"]')
        await following_button.click()
        await asyncio.sleep(1)

        # Click unfollow in dropdown
        unfollow_option = page.locator('[data-testid="confirmationSheetConfirm"]')
        await unfollow_option.click()
        await asyncio.sleep(1)

        return {"status": "unfollowed", "platform": "x", "username": username}
    except Exception as e:
        return {"status": "error", "message": str(e)}
