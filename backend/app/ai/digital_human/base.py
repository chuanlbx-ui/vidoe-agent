"""数字人基类"""

from abc import ABC, abstractmethod
from typing import Optional, Dict

class BaseDigitalHuman(ABC):
    """数字人引擎基类"""
    
    @abstractmethod
    async def render(
        self,
        audio_url: str,
        avatar_id: str,
        params: Optional[Dict] = None
    ) -> Dict:
        """
        渲染数字人视频
        
        Args:
            audio_url: 音频URL
            avatar_id: 形象ID
            params: 可选参数 {background, resolution, ...}
            
        Returns:
            Dict包含 video_url, duration等
        """
        pass
    
    @abstractmethod
    async def get_avatars(self) -> list:
        """
        获取可用形象列表
        
        Returns:
            形象列表
        """
        pass
    
    @abstractmethod
    async def customize_avatar(self, data: Dict) -> Dict:
        """
        自定义形象
        
        Args:
            data: 形象配置数据
            
        Returns:
            自定义结果
        """
        pass
