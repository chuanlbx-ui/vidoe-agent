"""视频合成API — 使用FFmpeg本地合成"""
from fastapi import APIRouter, HTTPException
from typing import Dict, Optional
from app.services.video_service import VideoService

router = APIRouter()
video_service = VideoService()


@router.get("/health")
async def health_check():
    """健康检查"""
    return {"module": "video", "status": "ok"}


@router.post("/create")
async def create_video(data: Dict):
    """创建视频：音频 + 字幕合成（本地FFmpeg）"""
    script = data.get("script", "")
    audio_url = data.get("audio_url", "")
    if not audio_url:
        raise HTTPException(status_code=422, detail="缺少音频URL(audio_url)参数")

    try:
        result = await video_service.create_video(
            script=script,
            audio_url=audio_url,
            digital_human_url=data.get("digital_human_url"),
            params=data.get("params", {})
        )
        if "error" in result:
            raise HTTPException(status_code=500, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"视频创建失败: {str(e)}")


@router.post("/{video_id}/add-subtitle")
async def add_subtitle(video_id: str, data: Dict):
    """为视频添加字幕"""
    script = data.get("script", "")
    if not script:
        raise HTTPException(status_code=422, detail="缺少字幕文本(script)参数")

    import os
    backend = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    backend_root = os.path.dirname(backend)
    video_path = os.path.join(backend_root, "video_output", f"{video_id}.mp4")
    
    if not os.path.exists(video_path):
        raise HTTPException(status_code=404, detail="视频文件不存在")

    try:
        result = await video_service.processor.add_subtitle(
            video_path, script, data.get("params")
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"字幕添加失败: {str(e)}")


@router.post("/{video_id}/add-bgm")
async def add_bgm(video_id: str, data: Dict):
    """添加背景音乐"""
    bgm_url = data.get("bgm_url", "")
    if not bgm_url:
        raise HTTPException(status_code=422, detail="缺少BGM URL")

    import os
    backend = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    backend_root = os.path.dirname(backend)
    video_path = os.path.join(backend_root, "video_output", f"{video_id}.mp4")

    if not os.path.exists(video_path):
        raise HTTPException(status_code=404, detail="视频文件不存在")

    try:
        result = await video_service.processor.add_bgm(
            video_path, bgm_url, data.get("volume", 0.3)
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"BGM添加失败: {str(e)}")


@router.get("/{video_id}/preview")
async def preview_video(video_id: str):
    """预览视频"""
    import os
    backend = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    backend_root = os.path.dirname(backend)
    video_path = os.path.join(backend_root, "video_output", f"{video_id}.mp4")

    if not os.path.exists(video_path):
        raise HTTPException(status_code=404, detail="视频文件不存在")

    return {
        "video_url": f"/video/{video_id}.mp4",
        "file_size": os.path.getsize(video_path),
        "exists": True
    }
