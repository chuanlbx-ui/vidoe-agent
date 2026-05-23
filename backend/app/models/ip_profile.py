from sqlalchemy import Column, String, Integer, DateTime, JSON, Text
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime
from app.models import Base


class IPProfile(Base):
    __tablename__ = "ip_profiles"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False, comment="IP名称")
    avatar_url: Mapped[str | None] = mapped_column(String(500), comment="数字人形象URL")
    voice_id: Mapped[str | None] = mapped_column(String(50), comment="声音ID")
    voice_params: Mapped[dict] = mapped_column(JSON, default=dict, comment="声音参数{volume,speed,pitch}")
    style: Mapped[dict] = mapped_column(JSON, default=dict, comment="表达风格配置")
    description: Mapped[str | None] = mapped_column(Text, comment="IP描述")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
