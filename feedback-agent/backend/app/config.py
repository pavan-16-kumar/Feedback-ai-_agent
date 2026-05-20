import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    # Use SQLite as fallback if PostgreSQL URL is not provided
    DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./feedback.db")
    GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY", "")

settings = Settings()
