"""
RobotixFunnel AI Chat — Store Knowledge Base
─────────────────────────────────────────────
Centralised knowledge about the store, products, policies, and FAQs.
Injected into every Gemini prompt so the chatbot can answer general
questions beyond product search.
"""

STORE_KNOWLEDGE = """
=== STORE INFORMATION ===
Name: RobotixFunnel
Tagline: Robotised E-Commerce — Radio & Electronics
Owner: Query Curious
Website: www.robotixfunnel.com
Currency: RON (Romanian Leu)
Country: Romania (EU)

=== ABOUT ===
RobotixFunnel is a premium European e-commerce platform specialising in CB radios,
antennas, surveillance equipment, security systems, smart home devices, car electronics,
and general electronics. We operate a fully automated AI-powered Digital Twin warehouse
with robotic order fulfilment (AGV robots). Every order is processed and packed by our
autonomous warehouse system.

=== PRODUCT CATEGORIES ===
1. Radio Stations (statii-radio) — CB radios, PMR radios, UHF/VHF radios, radio scanners, POC stations, CB antennas, UHF/VHF antennas, radio accessories
2. Video Surveillance (sisteme-supraveghere-video) — IP cameras, DVR/NVR systems, surveillance accessories, trail cameras, baby monitors
3. Electrical & Electronics (electrice-si-electronice) — Network cables, solar panels, connectors & adapters, batteries, power supplies, computers & accessories, network switches
4. Security Systems (sisteme-securitate) — Access control, alarm systems, gas & smoke detectors, video intercoms, gate automation
5. Smart Home (smart-home) — Home automation, smart lighting, thermostats, smart cameras
6. Car Electronics (electronice-auto) — Car accessories, car players, GPS navigation, car alarms, car speakers, parking sensors, radar detectors
7. Photo Video Audio (foto-video-audio) — Flashlights, audio systems, action cameras, interactive toys, video recorders
8. Home & Garden (casa-si-gradina) — Irrigation systems, kitchen appliances, animal feeders, vacuum cleaners, greenhouses, air purifiers, pest control, irons
9. Health & Wellness (sanatate-si-wellness) — Aromatherapy, thermometers, blood pressure monitors, weather stations, health articles, wake-up lights
10. Phones & Tablets (telefoane-si-tablete) — Phone accessories, memory cards
11. DIY & Tools (bricolaj-si-scule) — Power tools, beverage dispensers, portable radios
12. Miscellaneous (diverse) — Other products

=== SHIPPING ===
- Free shipping on orders over €50
- Standard delivery: 1-3 business days within Romania
- We ship across the European Union
- Tracked shipping with GLS, DPD, and other courier partners
- Real-time order tracking available in your account

=== RETURNS & WARRANTY ===
- 30-day return policy on all products
- 24-month warranty on all electronics
- Easy returns process through your account
- Full refund or exchange available

=== CUSTOMER SUPPORT ===
- Phone: +91 93295 44611
- Available during business hours
- AI Shopping Assistant available 24/7 (that's me!)

=== UNIQUE FEATURES ===
- AI-Powered Digital Twin Warehouse with live robot visualisation
- Automated robotic order fulfilment (4 AGV robots: Octobot, Marcobot, Cyberbot, Vegbot)
- Real-time warehouse simulation viewable at /digital-twin
- Premium European logistics with fast EU-wide delivery
- Gemini AI-powered product recommendations
"""

# Conversational phrases that don't need product search
GREETING_PATTERNS = {
    "hi", "hello", "hey", "hola", "howdy", "sup", "yo",
    "good morning", "good afternoon", "good evening",
    "what's up", "whats up", "how are you",
    "thanks", "thank you", "thx", "ty",
    "bye", "goodbye", "see you", "cya",
    "ok", "okay", "sure", "cool", "great", "nice",
}

STORE_QUESTION_KEYWORDS = {
    "shipping", "delivery", "return", "returns", "refund", "warranty",
    "hours", "contact", "phone", "email", "support", "help",
    "payment", "pay", "visa", "card",
    "who are you", "what are you", "what is this", "about",
    "what do you sell", "what can i buy", "categories", "category",
    "where are you", "location", "address", "country",
    "robot", "warehouse", "digital twin",
    "how does", "how do", "tell me about",
}


def is_conversational(message: str) -> bool:
    """Check if the message is a greeting or general question (no product search needed)."""
    msg_lower = message.lower().strip().rstrip("?!.")
    
    # Exact greeting match
    if msg_lower in GREETING_PATTERNS:
        return True
    
    # Short messages (1-2 words) that are clearly not product queries
    words = msg_lower.split()
    if len(words) <= 2 and any(w in GREETING_PATTERNS for w in words):
        return True
    
    # Store-related questions
    if any(kw in msg_lower for kw in STORE_QUESTION_KEYWORDS):
        return True
    
    return False


def get_greeting_response(message: str) -> str:
    """Fallback greeting response when Gemini is unavailable."""
    msg_lower = message.lower().strip()
    
    if any(w in msg_lower for w in ["bye", "goodbye", "see you", "cya"]):
        return (
            "Goodbye! Thanks for chatting with me. "
            "Come back anytime you need help finding the perfect product! 👋"
        )
    
    if any(w in msg_lower for w in ["thanks", "thank", "thx", "ty"]):
        return (
            "You're welcome! Happy to help. "
            "Let me know if you need anything else! 😊"
        )
    
    if any(w in msg_lower for w in ["shipping", "delivery"]):
        return (
            "We offer free shipping on orders over €50! "
            "Standard delivery takes 1-3 business days within Romania, "
            "and we ship across the EU. All orders come with real-time tracking."
        )
    
    if any(w in msg_lower for w in ["return", "refund", "warranty"]):
        return (
            "We have a 30-day return policy and 24-month warranty on all electronics. "
            "You can manage returns through your account dashboard."
        )
    
    if any(w in msg_lower for w in ["what do you sell", "categories", "what can i buy"]):
        return (
            "We sell CB radios, antennas, surveillance cameras, security systems, "
            "smart home devices, car electronics, and much more! "
            "Try asking me about any of these categories, or type a product name."
        )
    
    if any(w in msg_lower for w in ["who are you", "what are you"]):
        return (
            "I'm your AI Shopping Assistant, powered by Google Gemini! 🤖 "
            "I help you find products, answer questions about our store, "
            "and make your shopping experience easier. Just ask me anything!"
        )
    
    # Default greeting
    return (
        "Hey there! 👋 Welcome to RobotixFunnel! "
        "I'm your AI shopping assistant. I can help you find products, "
        "answer questions about shipping, returns, or our categories. "
        "What can I help you with today?"
    )
