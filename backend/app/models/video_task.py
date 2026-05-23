import enum
from sqlalchemy import Column, String, Integer, DateTime, JSON, Text, Enum, Float, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime
from app.models import Base


class TaskStatus(str, enum.Enum):
    """视频任务状态"""
    PENDING = "pending"           # 等待处理
    SCRIPT_GENERATED = "script_generated"  # 文案已生成
    TTS_PROCESSING = "tts_processing"       # TTS处理中
    TTS_DONE = "tts_done"                   # TTS完成
    VIDEO_GENERATING = "video_generating"   # 视频生成中
    VIDEO_DONE = "video_done"               # 视频生成完成
    PUBLISHING = "publishing"               # 发布中
    COMPLETED = "completed"                 # 已完成
    FAILED = "failed"                       # 失败


class VideoTask(Base):
    """视频生成任务"""
    __tablename__ = "video_tasks"

    id = Column(Integer, primary_key=True, index=True)
    task_id = Column(String(50), unique=True, nullable=False, comment="任务唯一标识")
    ip_profile_id = Column(Integer, nullable=False, comment="关联IP人设")
    script_content = Column(Text, comment="文案内容")
    params = Column(JSON, default={}, comment="任务参数")
    status = Column(Enum(TaskStatus), default=TaskStatus.PENDING, comment="任务状态")
    progress = Column(Integer, default=0, comment="进度百分比")
    error_message = Column(Text, comment="错误信息")
    result_url = Column(String(500), comment="生成视频URL")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
