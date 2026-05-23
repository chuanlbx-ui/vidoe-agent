"""数字人API — 接入HeyGen"""
from fastapi import APIRouter, HTTPException
from typing import Dict, Optional
from app.services.digital_human_service import DigitalHumanService

router = APIRouter()
dh_service = DigitalHumanService()


@router.get("/health")
async def health_check():
    """健康检查"""
    return {"module": "digital_human", "status": "ok", "provider": "heygen"}


@router.post("/render")
async def render_digital_human(data: Dict):
    """渲染数字人视频（HeyGen）"""
    script = data.get("script", "")
    avatar_id = data.get("avatar_id", "c38947978aec400b847b655a19a64a95")
    voice_id = data.get("voice_id", "d2f4f24783d04e22ab49ee8fdc3715e0")
    audio_url = data.get("audio_url", "")

    if not script and not audio_url:
        raise HTTPException(status_code=422, detail="需要文案(script)或音频URL(audio_url)")

    try:
        result = await dh_service.render(
            audio_url=audio_url,
            avatar_id=avatar_id,
            params={"script": script, "voice_id": voice_id, "title": data.get("title", "文笔塔AI视频")}
        )
        if isinstance(result, dict) and result.get("error"):
            return result  # 返回友好错误信息
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"数字人渲染失败: {str(e)}")


@router.get("/avatars")
async def list_avatars():
    """获取可用数字人形象列表"""
    try:
        avatars = await dh_service.get_avatars()
        return avatars
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"获取形象列表失败: {str(e)}")


@router.get("/voices")
async def list_voices(language: Optional[str] = ""):
    """获取可用音色列表"""
    try:
        voices = await dh_service.get_voices(language)
        return voices
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"获取音色列表失败: {str(e)}")


@router.post("/customize")
async def customize_avatar(data: Dict):
    """自定义数字人形象"""
    return await dh_service.heygen.customize_avatar(data)
