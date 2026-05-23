from fastapi import APIRouter
from app.api.v1 import ip_profile, video, script, tts, digital_human, task, publish, material, workflow

api_router = APIRouter()

api_router.include_router(ip_profile.router)
api_router.include_router(video.router)
api_router.include_router(script.router)
api_router.include_router(tts.router)
api_router.include_router(digital_human.router)
api_router.include_router(task.router)
api_router.include_router(publish.router)
api_router.include_router(material.router)
api_router.include_router(workflow.router)
