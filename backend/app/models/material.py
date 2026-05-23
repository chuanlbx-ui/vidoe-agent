from sqlalchemy import Column, String, Integer, DateTime, JSON, Text, Enum as SQLEnum
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime
from app.models import Base
import enum

class MaterialType(str, enum.Enum):
    VIDEO = "video"
    AUDIO = "audio"
    IMAGE = "image"
    SUBTITLE = "subtitle"
    OTHER = "other"

class Material(Base):
    __tablename__ = "materials"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False, comment="素材名称")
    type = Column(SQLEnum(MaterialType), default=MaterialType.OTHER, comment="素材类型")
    file_url = Column(String(500), nullable=False, comment="文件URL")
    file_path = Column(String(500), comment="本地文件路径")
    file_type = Column(String(20), comment="文件扩展名")
    file_size = Column(Integer, comment="文件大小(字节)")
    duration = Column(Integer, comment="时长(秒)")
    resolution = Column(String(20), comment="分辨率")
    meta_info = Column(JSON, default={}, comment="元数据")
    tags = Column(JSON, default=[], comment="标签")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
