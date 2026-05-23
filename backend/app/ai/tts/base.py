"""TTS基类"""

from abc import ABC, abstractmethod
from typing import Optional, Dict

class BaseTTS(ABC):
    """TTS引擎基类"""
    
    @abstractmethod
    async def synthesize(
        self,
        text: str,
        voice_id: str,
        params: Optional[Dict] = None
    ) -> Dict:
        """
        语音合成
        
        Args:
            text: 要合成的文本
            voice_id: 声音ID
            params: 可选参数字典 {volume, speed, pitch}
            
        Returns:
            Dict包含 audio_url, duration等
        """
        pass
    
    @abstractmethod
    async def get_voices(self) -> list:
        """
        获取可用音色列表
        
        Returns:
            音色列表
        """
        pass
    
    @abstractmethod
    async def clone_voice(self, audio_url: str, name: str) -> Dict:
        """
        克隆声音
        
        Args:
            audio_url: 参考音频URL
            name: 声音名称
            
        Returns:
            克隆结果
        """
        pass
