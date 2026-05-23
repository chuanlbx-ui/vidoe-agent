from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Dict, List
from app.core.database import get_db

router = APIRouter()

@router.get("/health")
async def health_check():
    """健康检查"""
    return {"module": "workflow", "status": "ok"}

@router.post("/")
async def create_workflow(data: Dict, db: Session = Depends(get_db)):
    """创建工flow"""
    from app.models.workflow import Workflow
    
    workflow = Workflow(
        name=data.get("name"),
        description=data.get("description"),
        steps=data.get("steps", []),
        is_active=data.get("is_active", True)
    )
    db.add(workflow)
    db.commit()
    
    return {
        "id": workflow.id,
        "name": workflow.name
    }

@router.get("/")
async def list_workflows(db: Session = Depends(get_db)):
    """获取工作流列表"""
    from app.models.workflow import Workflow
    workflows = db.query(Workflow).all()
    return [{
        "id": w.id,
        "name": w.name,
        "is_active": w.is_active
    } for w in workflows]

@router.get("/{workflow_id}")
async def get_workflow(workflow_id: int, db: Session = Depends(get_db)):
    """获取工作流详情"""
    from app.models.workflow import Workflow
    workflow = db.query(Workflow).filter(Workflow.id == workflow_id).first()
    if not workflow:
        return {"error": "Workflow not found"}
    return workflow

@router.put("/{workflow_id}")
async def update_workflow(workflow_id: int, data: Dict, db: Session = Depends(get_db)):
    """更新工作流"""
    from app.models.workflow import Workflow
    workflow = db.query(Workflow).filter(Workflow.id == workflow_id).first()
    if not workflow:
        return {"error": "Workflow not found"}
    for key, value in data.items():
        setattr(workflow, key, value)
    db.commit()
    return {"message": "Workflow updated"}

@router.delete("/{workflow_id}")
async def delete_workflow(workflow_id: int, db: Session = Depends(get_db)):
    """删除工作流"""
    from app.models.workflow import Workflow
    workflow = db.query(Workflow).filter(Workflow.id == workflow_id).first()
    if not workflow:
        return {"error": "Workflow not found"}
    db.delete(workflow)
    db.commit()
    return {"message": "Workflow deleted"}

@router.post("/{workflow_id}/execute")
async def execute_workflow(workflow_id: int, data: Dict):
    """执行工作流"""
    # TODO: 执行工作流
    return {
        "task_id": "task_xxx",
        "status": "pending"
    }
