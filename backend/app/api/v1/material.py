from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Dict, List
from app.core.database import get_db
from app.models.material import Material
import os, shutil, uuid, time

router = APIRouter()

# Material storage directory
MATERIALS_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))),
    "uploads"
)
os.makedirs(MATERIALS_DIR, exist_ok=True)


@router.post("/upload")
async def upload_material(file: UploadFile = File(...), db: Session = Depends(get_db)):
    """Upload a material file"""
    try:
        # Generate unique filename
        ext = os.path.splitext(file.filename or "file")[1]
        unique_name = f"{uuid.uuid4().hex[:8]}_{int(time.time())}{ext}"
        file_path = os.path.join(MATERIALS_DIR, unique_name)

        # Save file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        file_size = os.path.getsize(file_path)

        # Save to database
        material = Material(
            name=file.filename or unique_name,
            file_path=file_path,
            url=f"/uploads/{unique_name}",
            file_type=ext.lstrip("."),
            file_size=file_size,
            tags=[]
        )
        db.add(material)
        db.commit()
        db.refresh(material)

        return {
            "id": material.id,
            "name": material.name,
            "file_url": material.file_url,
            "size": file_size,
            "file_type": ext.lstrip("."),
            "created_at": material.created_at.isoformat() if material.created_at else None
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Upload failed: {str(e)}")


@router.get("/")
async def list_materials(db: Session = Depends(get_db)):
    """List all materials"""
    materials = db.query(Material).order_by(Material.created_at.desc()).all()
    return [
        {
            "id": m.id,
            "name": m.name,
            "url": m.file_url or m.url if hasattr(m, 'url') else "",
            "file_type": m.file_type or "",
            "size": m.file_size or 0,
            "tags": m.tags or [],
            "created_at": m.created_at.isoformat() if m.created_at else None
        }
        for m in materials
    ]


@router.get("/{material_id}")
async def get_material(material_id: int, db: Session = Depends(get_db)):
    """Get material detail"""
    material = db.query(Material).filter(Material.id == material_id).first()
    if not material:
        raise HTTPException(status_code=404, detail="Material not found")
    return {
        "id": material.id,
        "name": material.name,
        "file_url": material.file_url,
        "file_type": material.file_type,
        "file_size": material.file_size,
        "file_path": material.file_path,
        "tags": material.tags or [],
        "created_at": material.created_at.isoformat() if material.created_at else None
    }


@router.delete("/{material_id}")
async def delete_material(material_id: int, db: Session = Depends(get_db)):
    """Delete a material"""
    material = db.query(Material).filter(Material.id == material_id).first()
    if not material:
        raise HTTPException(status_code=404, detail="Material not found")
    
    # Delete physical file
    if material.file_path and os.path.exists(material.file_path):
        try:
            os.remove(material.file_path)
        except Exception:
            pass

    db.delete(material)
    db.commit()
    return {"message": "Material deleted"}


@router.post("/{material_id}/tags")
async def add_tags(material_id: int, data: Dict, db: Session = Depends(get_db)):
    """Add tags to material"""
    material = db.query(Material).filter(Material.id == material_id).first()
    if not material:
        raise HTTPException(status_code=404, detail="Material not found")
    tags = data.get("tags", [])
    existing = material.tags or []
    material.tags = list(set(existing + tags))
    db.commit()
    return {"tags": material.tags}
