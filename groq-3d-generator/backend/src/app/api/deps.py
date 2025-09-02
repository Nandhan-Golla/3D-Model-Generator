from fastapi import Depends
from .services.groq_client import GroqClient

def get_groq_client() -> GroqClient:
    return GroqClient()