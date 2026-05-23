from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    # 应用配置
    APP_NAME: str = "AI Video Agent"
    DEBUG: bool = True
    
    # 数据库
    DATABASE_URL: str = "postgresql://user:pass@localhost:5432/video_agent"
    
    # Redis
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # 存储
    OSS_ENDPOINT: Optional[str] = None
    OSS_ACCESS_KEY: Optional[str] = None
    OSS_SECRET_KEY: Optional[str] = None
    OSS_BUCKET: str = "video-agent"
    
    # AI API Keys
    DEEPSEEK_API_KEY: Optional[str] = None
    VOLCENGINE_TTS_APPID: Optional[str] = None
    VOLCENGINE_TTS_ACCESS_KEY: Optional[str] = None
    VOLCENGINE_TTS_SECRET_KEY: Optional[str] = None
    HEYGEN_API_KEY: Optional[str] = None
    
    # 视频处理
    FFMPEG_PATH: str = "ffmpeg"
    TEMP_DIR: str = "/tmp/video_agent"
    
    class Config:
        env_file = ".env"

settings = Settings()
