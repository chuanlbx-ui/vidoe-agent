"""V1版本API路由模块"""

from fastapi import APIRouter

router = APIRouter()

from . import ip_profile, script, tts, digital_human, video, task, publish, material, workflow

router.include_router(ip_profile.router)
router.include_router(script.router)
router.include_router(tts.router)
router.include_router(digital_human.router)
router.include_router(video.router)
router.include_router(task.router)
router.include_router(publish.router)
router.include_router(material.router)
router.include_router(workflow.router)
