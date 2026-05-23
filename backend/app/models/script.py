"""文案数据模型"""
from sqlalchemy import Column, String, Integer, DateTime, Text, JSON
from app.models import Base
from datetime import datetime


class Script(Base):
    """生成的文案记录"""
    __tablename__ = "scripts"

    id = Column(Integer, primary_key=True, index=True)
    topic = Column(String(200), nullable=False, comment="主题")
    content = Column(Text, nullable=False, comment="文案内容")
    style = Column(String(50), default="通用", comment="风格")
    word_count = Column(Integer, default=0, comment="字数")
    estimated_duration = Column(Integer, default=0, comment="预计口播时长(秒)")
    tags = Column(JSON, default=list, comment="标签")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
