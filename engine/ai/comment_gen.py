# ═══════════════════════════════════════════════════════
# AI Comment Generator
# ═══════════════════════════════════════════════════════
# Generates human-like comments for engagement automation.

import os
import httpx
from typing import Optional


COMMENT_PROMPT = """You are generating a comment for a social media post. 

Rules:
- Sound like a real person, not a bot
- Reference specific content from the post
- Ask a genuine question OR share a brief experience
- Keep it 1-2 sentences
- Never mention yourself or promote anything
- Match the tone of the conversation
- No generic comments like "Great post!" or "Love this!"

Post content:
{post_content}

Generate ONE natural comment:"""


async def generate_comment(
    post_content: str,
    provider: str = "groq",
    model: Optional[str] = None,
) -> str:
    """Generate a human-like comment for a post."""

    prompt = COMMENT_PROMPT.format(post_content=post_content[:500])

    if provider == "groq":
        return await _call_groq(prompt, model or "llama-3.1-70b-versatile")
    elif provider == "ollama":
        return await _call_ollama(prompt, model or "llama3.1:8b")
    elif provider == "openai":
        return await _call_openai(prompt, model or "gpt-4o-mini")
    else:
        return await _call_groq(prompt, "llama-3.1-70b-versatile")


async def _call_groq(prompt: str, model: str) -> str:
    async with httpx.AsyncClient() as client:
        response = await client.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers={"Authorization": f"Bearer {os.getenv('GROQ_API_KEY', '')}"},
            json={
                "model": model,
                "messages": [
                    {"role": "system", "content": "You write natural social media comments."},
                    {"role": "user", "content": prompt},
                ],
                "temperature": 0.8,
                "max_tokens": 100,
            },
        )
        data = response.json()
        return data["choices"][0]["message"]["content"].strip()


async def _call_ollama(prompt: str, model: str) -> str:
    ollama_url = os.getenv("OLLAMA_URL", "http://localhost:11434")
    async with httpx.AsyncClient() as client:
        response = await client.post(
            f"{ollama_url}/api/generate",
            json={
                "model": model,
                "system": "You write natural social media comments.",
                "prompt": prompt,
                "stream": False,
            },
        )
        data = response.json()
        return data["response"].strip()


async def _call_openai(prompt: str, model: str) -> str:
    async with httpx.AsyncClient() as client:
        response = await client.post(
            "https://api.openai.com/v1/chat/completions",
            headers={"Authorization": f"Bearer {os.getenv('OPENAI_API_KEY', '')}"},
            json={
                "model": model,
                "messages": [
                    {"role": "system", "content": "You write natural social media comments."},
                    {"role": "user", "content": prompt},
                ],
                "temperature": 0.8,
                "max_tokens": 100,
            },
        )
        data = response.json()
        return data["choices"][0]["message"]["content"].strip()
