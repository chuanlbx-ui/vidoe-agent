from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.api import api_router

# 创建FastAPI应用
app = FastAPI(
    title=settings.APP_NAME,
    description="智能口播视频生成系统API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/api/v1/openapi.json"
)

# 配置CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 生产环境应指定具体域名
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


from fastapi.staticfiles import StaticFiles
import os
audio_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "audio_output")
os.makedirs(audio_dir, exist_ok=True)
app.mount("/audio", StaticFiles(directory=audio_dir), name="audio")
video_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "video_output")
os.makedirs(video_dir, exist_ok=True)
app.mount("/video", StaticFiles(directory=video_dir), name="video")
uploads_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "uploads")
os.makedirs(uploads_dir, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=uploads_dir), name="uploads")


# 注册API路由
app.include_router(api_router, prefix="/api/v1")

@app.get("/")
async def root():
    """根路径"""
    return {
        "message": "AI Video Agent API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    """健康检查"""
    return {"status": "healthy"}

# 启动事件
@app.on_event("startup")
async def startup_event():
    """应用启动时执行"""
    # 初始化数据库表
    from app.core.database import init_db
    init_db()
    print("AI Video Agent 启动成功！")
    print(f"API文档地址: http://localhost:8000/docs")

# 关闭事件
@app.on_event("shutdown")
async def shutdown_event():
    """应用关闭时执行"""
    print("AI Video Agent 关闭")
