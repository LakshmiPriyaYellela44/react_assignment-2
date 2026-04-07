from fastapi import FastAPI
import uvicorn
from dotenv import load_dotenv
import os

app = FastAPI()

@app.get("/")
async def read_root():
    return {"Hello": "World"}

def run():
    load_dotenv()
    host = os.getenv("HOST", "127.0.0.1")
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host=host, port=port)

if __name__ == "__main__":
    run()