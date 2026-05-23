"""TTS语音合成API — 已接入Edge TTS"""
from fastapi import APIRouter, HTTPException
from typing import Dict, Optional
from app.services.tts_service import TTSService

router = APIRouter()
tts_service = TTSService()


@router.get("/health")
async def health_check():
    """健康检查"""
    return {"module": "tts", "status": "ok", "provider": "edge_tts"}


@router.post("/synthesize")
async def synthesize_speech(data: Dict):
    """语音合成 — 接入Edge TTS（免费）"""
    text = data.get("text", "")
    if not text:
        raise HTTPException(status_code=422, detail="缺少文本(text)参数")

    voice_id = data.get("voice_id", "zh-CN-XiaoxiaoNeural")
    provider = data.get("provider", "edge")
    params = data.get("params", {})

    # 限制文本长度（Edge TTS 限制约3000字符）
    if len(text) > 3000:
        raise HTTPException(status_code=422, detail="文本过长，请限制在3000字符以内")

    try:
        result = await tts_service.synthesize(text, voice_id, provider, params)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"语音合成失败: {str(e)}")


@router.get("/voices")
async def list_voices(provider: Optional[str] = "edge"):
    """获取可用音色列表"""
    try:
        voices = await tts_service.get_voices(provider)
        return voices
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"获取音色列表失败: {str(e)}")


@router.post("/clone")
async def clone_voice(data: Dict):
    """克隆声音 — 仅火山引擎TTS支持"""
    provider = data.get("provider", "edge")
    if provider == "edge":
        return {"error": "Edge TTS does not support voice cloning",
                "suggestion": "请使用火山引擎TTS的声音克隆功能"}
    try:
        result = await tts_service.synthesize("", "", provider, {"action": "clone", **data})
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"声音克隆失败: {str(e)}")
