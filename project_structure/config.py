from pydantic import BaseSettings
from dotenv import load_dotenv
import os

load_dotenv()  # Load environment variables from .env file

class Settings(BaseSettings):
    app_name: str = os.getenv("APP_NAME", "FastAPI Application")
    admin_email: str = os.getenv("ADMIN_EMAIL")
    items_per_user: int = int(os.getenv("ITEMS_PER_USER", 50))

settings = Settings()