from fastapi import APIRouter
from app.api.v1 import ip_profile, script, tts, digital_human, video, task, publish, material, workflow, scripts_history

# 创建API路由
api_router = APIRouter()

# 注册v1版本的路由
api_router.include_router(ip_profile.router, prefix="/ip-profiles", tags=["IP人设管理"])
api_router.include_router(script.router, prefix="/scripts", tags=["文案生成"])
api_router.include_router(tts.router, prefix="/tts", tags=["TTS语音合成"])
api_router.include_router(digital_human.router, prefix="/digital-human", tags=["数字人"])
api_router.include_router(video.router, prefix="/videos", tags=["视频剪辑"])
api_router.include_router(task.router, prefix="/tasks", tags=["任务调度"])
api_router.include_router(publish.router, prefix="/publish", tags=["发布分发"])
api_router.include_router(material.router, prefix="/materials", tags=["素材库"])
api_router.include_router(workflow.router, prefix="/workflows", tags=["工作流"])
api_router.include_router(scripts_history.router, prefix="/scripts-history", tags=["文案历史"])
