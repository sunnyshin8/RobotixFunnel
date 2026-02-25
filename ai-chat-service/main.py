"""
RobotixFunnel AI Chat Service
─────────────────────────────
A lightweight FastAPI micro-service that powers the storefront AI chatbox.
It receives a user message, searches the product catalog via the existing
Fastify backend, then uses Google Gemini to craft a helpful natural-language
reply together with matching product recommendations.

Run:  uvicorn main:app --port 5050 --reload
"""

import os
from typing import Optional

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from knowledge_base import (
    STORE_KNOWLEDGE,
    is_conversational,
    get_greeting_response,
)

load_dotenv()

# ── Config ──────────────────────────────────────────────────────────────────
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
BACKEND_URL = os.getenv("BACKEND_URL", "http://localhost:9000")

# ── Gemini setup (new google-genai SDK) ──────────────────────────────────────
gemini_client = None
GEMINI_MODEL = "gemini-3-flash-preview"
if GEMINI_API_KEY and GEMINI_API_KEY != "your-gemini-api-key-here":
    try:
        from google import genai
        gemini_client = genai.Client(api_key=GEMINI_API_KEY)
        # Quick test
        test_resp = gemini_client.models.generate_content(
            model=GEMINI_MODEL, contents="test"
        )
        print(f"✅ Gemini connected: {GEMINI_MODEL}")
    except Exception as e:
        gemini_client = None
        print(f"⚠️  Gemini init failed: {e}. Falling back to template mode.")

# ── FastAPI app ─────────────────────────────────────────────────────────────
app = FastAPI(title="RobotixFunnel AI Chat", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Models ──────────────────────────────────────────────────────────────────
class ChatRequest(BaseModel):
    message: str
    history: Optional[list] = []


class ProductCard(BaseModel):
    id: str
    title: str
    handle: str
    thumbnail: Optional[str] = None
    price: Optional[str] = None
    currency: str = "RON"


class ChatResponse(BaseModel):
    response: str
    products: list[ProductCard] = []


# ── Helpers ─────────────────────────────────────────────────────────────────
async def search_products(query: str, limit: int = 6) -> list[dict]:
    """Search products via the existing Fastify backend."""
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(
                f"{BACKEND_URL}/store/products",
                params={"q": query, "limit": limit},
            )
            resp.raise_for_status()
            data = resp.json()
            return data.get("products", [])
    except Exception as e:
        print(f"Product search error: {e}")
        return []


def extract_search_terms(message: str) -> list[str]:
    """Extract likely product search keywords from the user message."""
    stop_words = {
        "i", "me", "my", "want", "need", "looking", "for", "a", "an", "the",
        "show", "find", "search", "get", "can", "you", "please", "some",
        "do", "have", "any", "what", "which", "are", "is", "there", "best",
        "good", "cheap", "expensive", "buy", "order", "recommend", "suggest",
        "help", "with", "about", "tell", "hi", "hello", "hey", "thanks",
        "thank", "ok", "okay", "yes", "no", "sure", "of", "to", "in", "on",
        "and", "or", "it", "that", "this", "how", "much", "does", "cost",
        "price", "like", "something", "anything",
    }
    words = message.lower().split()
    keywords = [w for w in words if w not in stop_words and len(w) > 1]
    return keywords


def format_products_for_ai(products: list[dict]) -> str:
    """Format product list as context for the AI prompt."""
    if not products:
        return "No products found matching the query."

    lines = []
    for i, p in enumerate(products, 1):
        price_info = ""
        variants = p.get("variants", [])
        if variants:
            v = variants[0]
            cp = v.get("calculated_price", {})
            amount = cp.get("calculated_amount")
            currency = cp.get("currency_code", "RON")
            if amount is not None:
                price_info = f" | Price: {amount/100:.2f} {currency}"

        lines.append(
            f"{i}. {p.get('title', 'Untitled')}"
            f" (ID: {p.get('id', '')}, Handle: {p.get('handle', '')})"
            f"{price_info}"
        )
    return "\n".join(lines)


def build_product_cards(products: list[dict]) -> list[ProductCard]:
    """Convert raw product data to ProductCard models."""
    cards = []
    for p in products:
        price_str = None
        currency = "RON"
        variants = p.get("variants", [])
        if variants:
            v = variants[0]
            cp = v.get("calculated_price", {})
            amount = cp.get("calculated_amount")
            currency = cp.get("currency_code", "RON")
            if amount is not None:
                price_str = f"{amount/100:.2f}"

        cards.append(ProductCard(
            id=p.get("id", ""),
            title=p.get("title", "Untitled"),
            handle=p.get("handle", ""),
            thumbnail=p.get("thumbnail"),
            price=price_str,
            currency=currency,
        ))
    return cards


async def generate_ai_response(
    user_message: str,
    products: list[dict],
    history: list,
    is_chat: bool = False,
) -> str:
    """Generate a response using Gemini, or fall back to a template."""
    product_context = format_products_for_ai(products)
    import sys

    if gemini_client:
        print(f"🔄 Calling Gemini (is_chat={is_chat})...", flush=True)
        sys.stdout.flush()
        system_prompt = (
            "You are a friendly, helpful shopping assistant for RobotixFunnel. "
            "Here is everything you know about the store:\n\n"
            f"{STORE_KNOWLEDGE}\n\n"
            "RULES:\n"
            "- Keep your reply SHORT (2-4 sentences max).\n"
            "- Be enthusiastic but concise.\n"
            "- If the user greets you (hi, hello, etc.), greet them back warmly and "
            "ask how you can help them find products.\n"
            "- If they ask about the store (shipping, returns, categories, etc.), "
            "answer from the knowledge base above.\n"
            "- If they ask about products, recommend specific products from the catalog.\n"
            "- If no products match, suggest different keywords or browsing categories.\n"
            "- Do NOT use markdown formatting — reply in plain text.\n"
            "- Never mention that you're reading from a knowledge base or prompt."
        )

        if is_chat:
            prompt = (
                f"{system_prompt}\n\n"
                f"User message: {user_message}\n\n"
                f"Reply:"
            )
        else:
            prompt = (
                f"{system_prompt}\n\n"
                f"Available products matching their query:\n{product_context}\n\n"
                f"User message: {user_message}\n\n"
                f"Reply:"
            )

        try:
            response = gemini_client.models.generate_content(
                model=GEMINI_MODEL, contents=prompt
            )
            with open("gemini_debug.log", "a") as f:
                f.write(f"OK: {response.text[:100]}\n")
            return response.text.strip()
        except Exception as e:
            with open("gemini_debug.log", "a") as f:
                f.write(f"ERROR: {type(e).__name__}: {e}\n")
            # Fall through to template response

    # ── Fallback: template-based response ───────────────────────────────
    if is_chat:
        return get_greeting_response(user_message)

    if products:
        names = [p.get("title", "product") for p in products[:3]]
        product_list = ", ".join(names)
        return (
            f"Great news! I found some products for you. "
            f"Check out: {product_list}. "
            f"Click any card below to see details!"
        )
    else:
        return (
            "I couldn't find products matching your query. "
            "Try different keywords, or browse our categories for inspiration!"
        )


# ── Routes ──────────────────────────────────────────────────────────────────
@app.get("/health")
async def health():
    return {
        "status": "ok",
        "ai_enabled": gemini_client is not None,
        "model": GEMINI_MODEL if gemini_client else None,
    }


@app.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    import sys
    print(f"📨 Chat request: '{req.message}' | gemini_client={gemini_client is not None}", flush=True)
    sys.stdout.flush()
    
    if not req.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")

    # Check if message is conversational (greeting, store question, etc.)
    if is_conversational(req.message):
        ai_response = await generate_ai_response(
            req.message, [], req.history or [], is_chat=True
        )
        return ChatResponse(response=ai_response, products=[])

    # Product search flow
    keywords = extract_search_terms(req.message)
    search_query = " ".join(keywords) if keywords else req.message

    products = await search_products(search_query)

    # If first search returned nothing, try the full message
    if not products and keywords:
        products = await search_products(req.message)

    # Generate AI response
    ai_response = await generate_ai_response(
        req.message, products, req.history or []
    )

    # Build product cards
    cards = build_product_cards(products)

    return ChatResponse(
        response=ai_response,
        products=cards,
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5050)
