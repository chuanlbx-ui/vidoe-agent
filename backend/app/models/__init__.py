"""数据模型模块
导入所有模型以确保它们被SQLAlchemy注册
"""
from sqlalchemy.orm import declarative_base

# 统一 Base：所有模型使用同一个 metadata registry
Base = declarative_base()

from app.models.ip_profile import IPProfile
from app.models.video_task import VideoTask, TaskStatus
from app.models.material import Material, MaterialType
from app.models.workflow import Workflow
from app.models.script import Script

__all__ = [
    'Base',
    'IPProfile',
    'VideoTask',
    'TaskStatus',
    'Material',
    'MaterialType',
    'Workflow',
    'Script'
]
