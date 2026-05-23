"""Edge TTS实现（免费，无需API Key）"""

import os
import tempfile
import subprocess
from typing import Dict, Optional, List

import edge_tts
from app.ai.tts.base import BaseTTS

# 音频输出目录
# 音频输出目录：backend/audio_output
BACKEND_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
AUDIO_DIR = os.path.join(BACKEND_DIR, "audio_output")
os.makedirs(AUDIO_DIR, exist_ok=True)


class EdgeTTS(BaseTTS):
    """Edge TTS语音合成（免费，中文效果好）"""

    async def synthesize(
        self,
        text: str,
        voice_id: str = "zh-CN-XiaoxiaoNeural",
        params: Optional[Dict] = None
    ) -> Dict:
        """语音合成 — 生成真实MP3文件"""
        params = params or {}
        rate = params.get("rate", "+0%")
        volume = params.get("volume", "+0%")
        pitch = params.get("pitch", "+0Hz")

        # 构建带参数的声音ID
        # 生成唯一文件名
        import hashlib
        text_hash = hashlib.md5(text.encode()).hexdigest()[:8]
        output_file = os.path.join(AUDIO_DIR, f"tts_{text_hash}.mp3")

        # 调用 Edge TTS（参数分开传入）
        communicate = edge_tts.Communicate(
            text,
            voice_id,
            rate=rate,
            volume=volume,
            pitch=pitch
        )
        await communicate.save(output_file)

        # 获取实际时长
        duration = await self._get_audio_duration(output_file)
        file_size = os.path.getsize(output_file)

        return {
            "audio_url": f"/audio/{os.path.basename(output_file)}",
            "file_path": output_file,
            "duration": duration,
            "file_size": file_size,
            "format": "mp3",
            "provider": "edge_tts"
        }

    async def _get_audio_duration(self, file_path: str) -> float:
        """获取音频时长（秒）"""
        try:
            result = subprocess.run(
                ["ffprobe", "-v", "quiet", "-print_format", "json",
                 "-show_format", file_path],
                capture_output=True, text=True, timeout=10
            )
            import json
            info = json.loads(result.stdout)
            return float(info.get("format", {}).get("duration", 0))
        except Exception:
            return 0

    async def get_voices(self) -> List[Dict]:
        """获取所有可用中文音色"""
        voices = await edge_tts.list_voices()
        # 筛选中文音色 + 常用英文音色
        chinese_voices = []
        for v in voices:
            name = v.get("ShortName", "")
            locale = v.get("Locale", "")
            gender = v.get("Gender", "Unknown")
            if locale and locale.startswith("zh"):
                chinese_voices.append({
                    "id": name,
                    "name": v.get("FriendlyName", name),
                    "locale": locale,
                    "gender": gender,
                    "type": "chinese"
                })

        # 添加几个常用英文音色
        english_voices = [
            {"id": "en-US-JennyNeural", "name": "Jenny (美式英语)", "locale": "en-US", "gender": "Female", "type": "english"},
            {"id": "en-GB-SoniaNeural", "name": "Sonia (英式英语)", "locale": "en-GB", "gender": "Female", "type": "english"},
        ]

        return chinese_voices + english_voices

    async def clone_voice(self, audio_url: str, name: str) -> Dict:
        """克隆声音 - Edge TTS不支持"""
        return {"error": "Edge TTS does not support voice cloning", "suggestion": "请使用火山引擎TTS的声音克隆功能"}
