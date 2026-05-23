"""HeyGen数字人实现 — v2 API"""
import httpx
import json
import time
from typing import Dict, Optional, List

from app.ai.digital_human.base import BaseDigitalHuman
from app.core.config import settings


class HeyGenDigitalHuman(BaseDigitalHuman):
    """HeyGen数字人 v2 API"""

    def __init__(self):
        self.api_key = settings.HEYGEN_API_KEY
        self.base_url = "https://api.heygen.com"
        self.headers = {
            "X-Api-Key": self.api_key,
            "Content-Type": "application/json"
        }

    async def _get(self, endpoint: str, params: Optional[Dict] = None) -> Dict:
        """GET请求"""
        async with httpx.AsyncClient() as client:
            r = await client.get(
                f"{self.base_url}{endpoint}",
                headers=self.headers,
                params=params,
                timeout=60
            )
            return r.json()

    async def _post(self, endpoint: str, data: Dict) -> Dict:
        """POST请求"""
        async with httpx.AsyncClient() as client:
            r = await client.post(
                f"{self.base_url}{endpoint}",
                headers=self.headers,
                json=data,
                timeout=120
            )
            return r.json()

    async def render(
        self,
        audio_url: str = "",
        avatar_id: str = "c38947978aec400b847b655a19a64a95",
        params: Optional[Dict] = None
    ) -> Dict:
        """渲染数字人视频（文字 + 形象 + 声音）"""
        params = params or {}

        # 构建请求体
        video_data = {
            "script": params.get("script", ""),
            "avatar_id": avatar_id,
            "voice_id": params.get("voice_id", ""),
            "title": params.get("title", "文笔塔AI视频"),
            "dimension": {
                "width": params.get("width", 1080),
                "height": params.get("height", 1920)
            }
        }

        # 如果有音频URL，优先使用
        if audio_url:
            video_data["audio_url"] = audio_url
            video_data.pop("script", None)
            video_data.pop("voice_id", None)

        result = await self._post("/v2/videos", video_data)

        # 处理错误
        if "error" in result and result["error"]:
            error = result["error"]
            code = error.get("code", "")
            msg = error.get("message", "")

            if code == "MOVIO_PAYMENT_INSUFFICIENT_CREDIT":
                return {
                    "error": True,
                    "code": "insufficient_credit",
                    "message": "HeyGen账户API额度不足，请到 https://app.heygen.com 充值",
                    "suggestion": "使用本地FFmpeg方案代替（免费）"
                }

            return {"error": True, "code": code, "message": msg}

        # 成功创建，等待渲染完成
        video_id = result.get("data", {}).get("video_id", "")
        if not video_id:
            return {"error": True, "message": "未获取到video_id"}

        # 轮询等待渲染完成（最多60秒）
        for _ in range(12):
            time.sleep(5)
            status_result = await self._get("/v2/videos", {"video_id": video_id})
            videos = status_result.get("data", [])
            if isinstance(videos, list) and len(videos) > 0:
                video = videos[0]
                status = video.get("status", "")
                if status == "completed":
                    return {
                        "video_url": video.get("video_url", ""),
                        "video_id": video_id,
                        "duration": video.get("duration", 0),
                        "status": "completed",
                        "title": video.get("title", ""),
                        "page_url": video.get("video_page_url", ""),
                        "provider": "heygen"
                    }
                elif status == "failed":
                    return {
                        "error": True,
                        "video_id": video_id,
                        "code": video.get("failure_code", ""),
                        "message": video.get("failure_message", "渲染失败"),
                        "status": "failed"
                    }
                # else: still processing

        return {
            "video_id": video_id,
            "status": "processing",
            "message": "视频正在渲染中，请稍后查看",
            "page_url": f"https://app.heygen.com/videos/{video_id}"
        }

    async def get_avatars(self) -> List[Dict]:
        """获取可用形象列表"""
        result = await self._get("/v2/avatars")
        avatars = result.get("data", {}).get("avatars", [])

        # 去重（同一个avatar_id只保留一个）
        seen = set()
        unique = []
        for a in avatars:
            aid = a.get("avatar_id", "")
            if aid not in seen:
                seen.add(aid)
                unique.append({
                    "id": aid,
                    "name": a.get("avatar_name", ""),
                    "gender": a.get("gender", ""),
                    "preview_url": a.get("preview_video_url", ""),
                    "type": a.get("type", "standard")
                })
        return unique

    async def get_voices(self, language: str = "") -> List[Dict]:
        """获取可用音色列表"""
        params = {}
        if language:
            params["language"] = language
        result = await self._get("/v2/voices", params)
        voices = result.get("data", {}).get("voices", [])
        return [
            {
                "id": v.get("voice_id", ""),
                "name": v.get("name", ""),
                "language": v.get("language", ""),
                "gender": v.get("gender", ""),
                "preview_url": v.get("preview_audio_url", "")
            }
            for v in voices
        ]

    async def customize_avatar(self, data: Dict) -> Dict:
        """自定义形象（HeyGen支持上传照片创建）"""
        return {"message": "请在 https://app.heygen.com 创建自定义形象", "docs": "https://docs.heygen.com"}
