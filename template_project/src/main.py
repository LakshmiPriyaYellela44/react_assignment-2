from fastapi import FastAPI
import uvicorn
from dotenv import load_dotenv
import os

load_dotenv()  # Load environment variables from .env file

app = FastAPI()

@app.get("/")
async def read_root():
    return {"Hello": "World"}

def run():
    """Run the FastAPI application."""
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv('PORT', 8000)))

if __name__ == "__main__":
    run()