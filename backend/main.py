"""
main.py — AI Suite — Backend FastAPI
======================================
Autor: Kayque Moura Gregorio
Uso  : uvicorn main:app --reload
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from database import create_tables
from routes import tools, chat, history

load_dotenv()
create_tables()

app = FastAPI(
    title="AI Suite API",
    description="Plataforma de ferramentas de IA com DeepSeek",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(tools.router)
app.include_router(chat.router)
app.include_router(history.router)


@app.get("/")
def root():
    return {"status": "ok", "message": "AI Suite API rodando!"}


@app.get("/health")
def health():
    return {"status": "healthy"}
