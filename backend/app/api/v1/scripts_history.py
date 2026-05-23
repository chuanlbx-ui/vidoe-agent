"""文案持久化API — 保存/列表/删除"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Dict, List
from app.core.database import get_db
from app.models.script import Script
from datetime import datetime

router = APIRouter()


@router.get("/")
async def list_scripts(db: Session = Depends(get_db)):
    """获取文案历史列表"""
    scripts = db.query(Script).order_by(Script.created_at.desc()).all()
    return [
        {
            "id": s.id,
            "topic": s.topic,
            "content": s.content,
            "style": s.style,
            "word_count": s.word_count,
            "estimated_duration": s.estimated_duration,
            "tags": s.tags or [],
            "created_at": s.created_at.isoformat() if s.created_at else None
        }
        for s in scripts
    ]


@router.post("/save")
async def save_script(data: Dict, db: Session = Depends(get_db)):
    """保存生成的文案"""
    topic = data.get("topic", "")
    content = data.get("content", "")
    if not content:
        raise HTTPException(status_code=422, detail="文案内容不能为空")

    script = Script(
        topic=topic or "未命名",
        content=content,
        style=data.get("style", "通用"),
        word_count=data.get("word_count", len(content)),
        estimated_duration=data.get("estimated_duration", max(30, len(content) // 4)),
        tags=data.get("tags", [])
    )
    db.add(script)
    db.commit()
    db.refresh(script)
    return {"id": script.id, "message": "保存成功"}


@router.get("/{script_id}")
async def get_script(script_id: int, db: Session = Depends(get_db)):
    """获取单条文案详情"""
    script = db.query(Script).filter(Script.id == script_id).first()
    if not script:
        raise HTTPException(status_code=404, detail="文案不存在")
    return {
        "id": script.id,
        "topic": script.topic,
        "content": script.content,
        "style": script.style,
        "word_count": script.word_count,
        "estimated_duration": script.estimated_duration,
        "tags": script.tags or [],
        "created_at": script.created_at.isoformat() if script.created_at else None
    }


@router.delete("/{script_id}")
async def delete_script(script_id: int, db: Session = Depends(get_db)):
    """删除文案"""
    script = db.query(Script).filter(Script.id == script_id).first()
    if not script:
        raise HTTPException(status_code=404, detail="文案不存在")
    db.delete(script)
    db.commit()
    return {"message": "删除成功"}
