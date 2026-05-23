"""数字人服务"""
from typing import Dict, Optional, List
from app.ai.digital_human.heygen import HeyGenDigitalHuman


class DigitalHumanService:
    """数字人服务"""

    def __init__(self):
        self.heygen = HeyGenDigitalHuman()
        self.providers = {
            "heygen": self.heygen,
            "sadtalker": None  # SadTalker 暂未部署
        }

    async def render(
        self,
        audio_url: str = "",
        avatar_id: str = "c38947978aec400b847b655a19a64a95",
        provider: str = "heygen",
        params: Optional[Dict] = None
    ) -> Dict:
        """渲染数字人视频"""
        return await self.heygen.render(audio_url, avatar_id, params)

    async def get_avatars(self) -> List[Dict]:
        """获取形象列表"""
        return await self.heygen.get_avatars()

    async def get_voices(self, language: str = "") -> List[Dict]:
        """获取音色列表"""
        return await self.heygen.get_voices(language)
