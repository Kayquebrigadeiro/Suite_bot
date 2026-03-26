"""
services/deepseek.py — Cliente da API do DeepSeek
"""

import os
import httpx
import logging
from typing import AsyncGenerator

log = logging.getLogger(__name__)

DEEPSEEK_URL = "https://api.deepseek.com/v1/chat/completions"


def get_api_key() -> str:
    key = os.getenv("DEEPSEEK_API_KEY", "")
    if not key:
        raise ValueError("DEEPSEEK_API_KEY não configurada no .env")
    return key


async def chat_completion(messages: list[dict], model: str = "deepseek-chat", max_tokens: int = 2048) -> str:
    """Envia mensagens para a API e retorna a resposta completa."""
    async with httpx.AsyncClient(timeout=60) as client:
        resp = await client.post(
            DEEPSEEK_URL,
            headers={"Authorization": f"Bearer {get_api_key()}", "Content-Type": "application/json"},
            json={"model": model, "messages": messages, "max_tokens": max_tokens},
        )
        resp.raise_for_status()
        return resp.json()["choices"][0]["message"]["content"]


async def stream_completion(messages: list[dict], model: str = "deepseek-chat") -> AsyncGenerator[str, None]:
    """Envia mensagens e retorna a resposta em streaming (SSE)."""
    async with httpx.AsyncClient(timeout=120) as client:
        async with client.stream(
            "POST",
            DEEPSEEK_URL,
            headers={"Authorization": f"Bearer {get_api_key()}", "Content-Type": "application/json"},
            json={"model": model, "messages": messages, "max_tokens": 2048, "stream": True},
        ) as resp:
            resp.raise_for_status()
            async for line in resp.aiter_lines():
                if line.startswith("data: ") and "[DONE]" not in line:
                    import json
                    try:
                        chunk = json.loads(line[6:])
                        delta = chunk["choices"][0]["delta"].get("content", "")
                        if delta:
                            yield delta
                    except Exception:
                        pass
