"""视频服务 — 接入FFmpeg"""
from typing import Dict, Optional
from app.ai.video.ffmpeg import FFmpegProcessor


class VideoService:
    """视频处理服务"""

    def __init__(self):
        self.processor = FFmpegProcessor()

    async def create_video(
        self,
        script: str = "",
        audio_url: str = "",
        digital_human_url: Optional[str] = None,
        params: Optional[Dict] = None
    ) -> Dict:
        """创建完整视频: 音频 + 动态字幕 + 标题"""
        params = params or {}
        params["subtitle"] = script

        result = await self.processor.create_video(
            audio_url=audio_url,
            digital_human_url=digital_human_url,
            params=params
        )
        return result
