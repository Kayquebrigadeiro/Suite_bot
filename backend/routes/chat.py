"""
routes/chat.py — Chat com streaming e histórico
"""

from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from sqlalchemy.orm import Session
from database import get_db, ChatMessage
from services.deepseek import stream_completion, chat_completion
import uuid, json

router = APIRouter(prefix="/chat", tags=["chat"])


class ChatRequest(BaseModel):
    message: str
    session_id: str = ""
    system_prompt: str = "Você é um assistente de programação útil e direto. Responda em português."


class HistoryRequest(BaseModel):
    session_id: str


@router.post("/stream")
async def chat_stream(req: ChatRequest, db: Session = Depends(get_db)):
    """Chat com streaming de resposta."""
    session_id = req.session_id or str(uuid.uuid4())

    # Buscar histórico da sessão
    past = db.query(ChatMessage).filter(
        ChatMessage.session_id == session_id
    ).order_by(ChatMessage.created_at).all()

    messages = [{"role": "system", "content": req.system_prompt}]
    messages += [{"role": m.role, "content": m.content} for m in past]
    messages.append({"role": "user", "content": req.message})

    # Salvar mensagem do usuário
    db.add(ChatMessage(session_id=session_id, role="user", content=req.message))
    db.commit()

    full_response = []

    async def generate():
        async for chunk in stream_completion(messages):
            full_response.append(chunk)
            yield f"data: {json.dumps({'chunk': chunk, 'session_id': session_id})}\n\n"

        # Salvar resposta do assistente
        assistant_msg = "".join(full_response)
        db.add(ChatMessage(session_id=session_id, role="assistant", content=assistant_msg))
        db.commit()
        yield f"data: {json.dumps({'done': True, 'session_id': session_id})}\n\n"

    return StreamingResponse(generate(), media_type="text/event-stream")


@router.get("/history/{session_id}")
def get_history(session_id: str, db: Session = Depends(get_db)):
    msgs = db.query(ChatMessage).filter(
        ChatMessage.session_id == session_id
    ).order_by(ChatMessage.created_at).all()
    return [{"role": m.role, "content": m.content, "created_at": m.created_at} for m in msgs]


@router.delete("/history/{session_id}")
def clear_history(session_id: str, db: Session = Depends(get_db)):
    db.query(ChatMessage).filter(ChatMessage.session_id == session_id).delete()
    db.commit()
    return {"ok": True}
