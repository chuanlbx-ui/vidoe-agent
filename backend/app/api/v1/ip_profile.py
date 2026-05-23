from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.ip_profile import IPProfile

router = APIRouter()

@router.post("/")
async def create_ip_profile(data: dict, db: Session = Depends(get_db)):
    """创建IP人设"""
    ip_profile = IPProfile(
        name=data.get("name"),
        avatar_url=data.get("avatar_url"),
        voice_id=data.get("voice_id"),
        voice_params=data.get("voice_params", {}),
        style=data.get("style", {}),
        description=data.get("description")
    )
    db.add(ip_profile)
    db.commit()
    db.refresh(ip_profile)
    return {"id": ip_profile.id, "name": ip_profile.name}

@router.get("/")
async def list_ip_profiles(db: Session = Depends(get_db)):
    """获取IP人设列表"""
    profiles = db.query(IPProfile).all()
    return [{"id": p.id, "name": p.name} for p in profiles]

@router.get("/{profile_id}")
async def get_ip_profile(profile_id: int, db: Session = Depends(get_db)):
    """获取IP人设详情"""
    profile = db.query(IPProfile).filter(IPProfile.id == profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile

@router.put("/{profile_id}")
async def update_ip_profile(profile_id: int, data: dict, db: Session = Depends(get_db)):
    """更新IP人设"""
    profile = db.query(IPProfile).filter(IPProfile.id == profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    for key, value in data.items():
        setattr(profile, key, value)
    db.commit()
    return {"message": "Profile updated successfully"}

@router.delete("/{profile_id}")
async def delete_ip_profile(profile_id: int, db: Session = Depends(get_db)):
    """删除IP人设"""
    profile = db.query(IPProfile).filter(IPProfile.id == profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    db.delete(profile)
    db.commit()
    return {"message": "Profile deleted successfully"}
