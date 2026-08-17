from backend.app.core.config import settings
from backend.app.ai.provider import AIProvider
from backend.app.ai.demo_provider import DemoProvider
from backend.app.ai.gemini_provider import GeminiProvider
from backend.app.ai.openai_provider import OpenAIProvider

def get_ai_provider() -> AIProvider:
    if settings.AI_PROVIDER.lower() == "gemini" and settings.AI_API_KEY:
        return GeminiProvider(api_key=settings.AI_API_KEY)
    elif settings.AI_PROVIDER.lower() == "openai" and settings.AI_API_KEY:
        return OpenAIProvider(api_key=settings.AI_API_KEY)
    else:
        # High-performance built-in deterministic heuristic AI engine
        return DemoProvider()
