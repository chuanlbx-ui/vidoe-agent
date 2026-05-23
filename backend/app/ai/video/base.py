"""视频处理基类"""

from abc import ABC, abstractmethod
from typing import Optional, Dict, List

class BaseVideoProcessor(ABC):
    """视频处理器基类"""
    
    @abstractmethod
    async def create_video(
        self,
        audio_url: str,
        digital_human_url: str,
        params: Optional[Dict] = None
    ) -> Dict:
        """
        创建视频
        
        Args:
            audio_url: 音频URL
            digital_human_url: 数字人视频URL
            params: 可选参数 {subtitle, bgm, ...}
            
        Returns:
            Dict包含 video_url, duration等
        """
        pass
    
    @abstractmethod
    async def add_subtitle(
        self,
        video_url: str,
        subtitle_url: str,
        params: Optional[Dict] = None
    ) -> Dict:
        """
        添加字幕
        
        Args:
            video_url: 视频URL
            subtitle_url: 字幕文件URL
            params: 可选参数 {font, size, color, position}
            
        Returns:
            处理结果
        """
        pass
    
    @abstractmethod
    async def add_bgm(
        self,
        video_url: str,
        bgm_url: str,
        volume: float = 0.5
    ) -> Dict:
        """
        添加背景音乐
        
        Args:
            video_url: 视频URL
            bgm_url: BGM URL
            volume: 音量(0-1)
            
        Returns:
            处理结果
        """
        pass
    
    @abstractmethod
    async def composite(
        self,
        video_url: str,
        elements: List[Dict]
    ) -> Dict:
        """
        合成视频（添加多个元素）
        
        Args:
            video_url: 主视频URL
            elements: 元素列表 [{type, url, position, ...}]
            
        Returns:
            处理结果
        """
        pass
