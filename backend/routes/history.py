"""
routes/history.py — Histórico de uso das ferramentas
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db, HistoryEntry

router = APIRouter(prefix="/history", tags=["history"])


@router.get("/")
def list_history(tool: str = None, limit: int = 50, db: Session = Depends(get_db)):
    query = db.query(HistoryEntry)
    if tool:
        query = query.filter(HistoryEntry.tool == tool)
    entries = query.order_by(HistoryEntry.created_at.desc()).limit(limit).all()
    return [
        {
            "id": e.id,
            "tool": e.tool,
            "input_text": e.input_text,
            "output_text": e.output_text,
            "created_at": e.created_at,
        }
        for e in entries
    ]


@router.delete("/{entry_id}")
def delete_entry(entry_id: int, db: Session = Depends(get_db)):
    entry = db.query(HistoryEntry).filter(HistoryEntry.id == entry_id).first()
    if entry:
        db.delete(entry)
        db.commit()
    return {"ok": True}


@router.delete("/")
def clear_all(db: Session = Depends(get_db)):
    db.query(HistoryEntry).delete()
    db.commit()
    return {"ok": True}
