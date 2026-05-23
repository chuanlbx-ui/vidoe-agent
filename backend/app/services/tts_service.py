"""TTS服务"""

from typing import Dict, Optional
from app.ai.tts.base import BaseTTS
from app.ai.tts.volcengine import VolcengineTTS
from app.ai.tts.edge_tts import EdgeTTS

class TTSService:
    """TTS语音合成服务"""
    
    def __init__(self):
        self.providers = {
            "volcengine": VolcengineTTS(),
            "edge": EdgeTTS()
        }
    
    async def synthesize(
        self,
        text: str,
        voice_id: str,
        provider: str = "volcengine",
        params: Optional[Dict] = None
    ) -> Dict:
        """
        语音合成
        
        Args:
            text: 要合成的文本
            voice_id: 声音ID
            provider: TTS提供商
            params: 参数
            
        Returns:
            合成结果
        """
        tts = self.providers.get(provider)
        if not tts:
            raise ValueError(f"Unsupported TTS provider: {provider}")
        
        result = await tts.synthesize(text, voice_id, params)
        return result
    
    async def get_voices(self, provider: str = "volcengine") -> list:
        """获取可用音色"""
        tts = self.providers.get(provider)
        if not tts:
            return []
        return await tts.get_voices()
