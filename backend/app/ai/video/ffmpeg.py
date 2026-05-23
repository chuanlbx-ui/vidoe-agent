"""FFmpeg视频处理实现 — 支持本地视频合成"""

import os
import subprocess
import json as json_lib
from typing import Dict, List, Optional

from app.ai.video.base import BaseVideoProcessor

# 视频输出目录
BACKEND_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
VIDEO_DIR = os.path.join(BACKEND_DIR, "video_output")
os.makedirs(VIDEO_DIR, exist_ok=True)

# 中文字体路径（Windows）
FONT_PATH = r"C:\Windows\Fonts\msyh.ttc"
FONT_OPTION = f"fontfile={FONT_PATH}:" if os.path.exists(FONT_PATH) else ""

# 竖屏尺寸（抖音/快手）
VIDEO_WIDTH = 1080
VIDEO_HEIGHT = 1920
BG_COLOR = "#1a1a2e"  # 深色背景


class FFmpegProcessor(BaseVideoProcessor):
    """基于FFmpeg的视频处理器"""

    def _get_duration(self, file_path: str) -> float:
        """获取媒体文件时长"""
        try:
            r = subprocess.run(
                ["ffprobe", "-v", "quiet", "-print_format", "json",
                 "-show_format", file_path],
                capture_output=True, text=True, timeout=10
            )
            info = json_lib.loads(r.stdout)
            return float(info.get("format", {}).get("duration", 0))
        except Exception:
            return 0

    async def create_video(self, audio_url: str, digital_human_url: Optional[str] = None,
                           params: Optional[Dict] = None) -> Dict:
        """创建视频：音频 + 背景图片/颜色 + 字幕"""
        params = params or {}
        bg_color = params.get("bg_color", BG_COLOR)
        title = params.get("title", "")
        subtitle_text = params.get("subtitle", "")

        # 解析音频URL（支持 /audio/ 和本地路径）
        if audio_url.startswith("/audio/"):
            audio_path = os.path.join(BACKEND_DIR, "audio_output", os.path.basename(audio_url))
        else:
            audio_path = audio_url

        if not os.path.exists(audio_path):
            return {"error": f"音频文件不存在: {audio_path}"}

        audio_duration = self._get_duration(audio_path)

        # 生成唯一输出文件名
        import hashlib, time
        output_name = f"video_{hashlib.md5((audio_url + str(time.time())).encode()).hexdigest()[:8]}.mp4"
        output_path = os.path.join(VIDEO_DIR, output_name)

        # 构建FFmpeg命令
        # Step 1: 创建带背景颜色的视频，同步音频
        cmd = [
            "ffmpeg", "-y",
            "-f", "lavfi", "-i", f"color=c={bg_color}:s={VIDEO_WIDTH}x{VIDEO_HEIGHT}",
            "-i", audio_path,
            "-c:v", "libx264", "-preset", "fast", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "192k",
            "-shortest",
            output_path
        ]

        r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
        if r.returncode != 0:
            return {"error": f"视频创建失败: {r.stderr[:200]}"}

        result = {
            "video_url": f"/video/{output_name}",
            "file_path": output_path,
            "duration": audio_duration,
            "file_size": os.path.getsize(output_path),
            "resolution": f"{VIDEO_WIDTH}x{VIDEO_HEIGHT}",
            "format": "mp4"
        }

        # Step 2: 如果有字幕文字，添加字幕
        if subtitle_text:
            sub_result = await self.add_subtitle(output_path, subtitle_text)
            if "error" not in sub_result:
                result["video_url"] = sub_result["video_url"]
                result["file_path"] = sub_result["file_path"]

        # Step 3: 如果有标题，添加标题文字
        if title:
            title_result = await self._add_title(output_path, title)
            if "error" not in title_result:
                result["video_url"] = title_result["video_url"]
                result["file_path"] = title_result["file_path"]

        return result

    async def _add_title(self, video_path: str, title: str) -> Dict:
        """在视频开头添加标题文字"""
        output_path = video_path.replace(".mp4", "_title.mp4")
        escape_text = title.replace(":", "\\:").replace("'", "\\'")

        cmd = [
            "ffmpeg", "-y", "-i", video_path,
            "-vf", (
                f"drawtext={FONT_OPTION}"
                f"text='{escape_text}':"
                f"fontsize=48:fontcolor=white:"
                f"x=(w-text_w)/2:y=(h-text_h)/2-100:"
                f"enable='between(t,0,5)'"
            ),
            "-c:v", "libx264", "-preset", "fast",
            "-c:a", "copy",
            output_path
        ]

        r = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        if r.returncode != 0:
            return {"error": f"标题添加失败: {r.stderr[:200]}"}

        os.replace(output_path, video_path)
        return {"video_url": f"/video/{os.path.basename(video_path)}"}

    async def add_subtitle(self, video_path: str, subtitle_text: str,
                           params: Optional[Dict] = None) -> Dict:
        """添加字幕（分段滚动显示）"""
        params = params or {}
        font_size = params.get("font_size", 36)
        font_color = params.get("font_color", "white")
        position_y = params.get("position_y", VIDEO_HEIGHT - 200)
        text_per_frame = params.get("text_per_frame", 8)

        # 分段字幕：每段显示几秒
        text_len = len(subtitle_text)
        duration = self._get_duration(video_path)
        if duration <= 0:
            duration = 30

        # 每段显示时间
        chunk_size = text_per_frame
        chunks = [subtitle_text[i:i+chunk_size] for i in range(0, text_len, chunk_size)]
        chunk_duration = max(duration / max(len(chunks), 1), 2)

        # 构建 drawtext 滤镜（逐段显示）
        drawtext_filters = []
        for i, chunk in enumerate(chunks):
            t_start = i * chunk_duration
            t_end = min((i + 1) * chunk_duration, duration)
            if t_end <= t_start:
                break
            escape_chunk = chunk.replace(":", "\\:").replace("'", "\\'").replace("\n", " ")
            drawtext_filters.append(
                f"drawtext={FONT_OPTION}"
                f"text='{escape_chunk}':"
                f"fontsize={font_size}:fontcolor={font_color}:"
                f"x=(w-text_w)/2:y={position_y}:"
                f"enable='between(t,{t_start},{t_end})'"
            )

        if not drawtext_filters:
            return {"video_url": f"/video/{os.path.basename(video_path)}"}

        output_path = video_path.replace(".mp4", "_sub.mp4")
        filter_str = ",".join(drawtext_filters)

        cmd = [
            "ffmpeg", "-y", "-i", video_path,
            "-vf", filter_str,
            "-c:v", "libx264", "-preset", "fast",
            "-c:a", "copy",
            output_path
        ]

        r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
        if r.returncode != 0:
            return {"error": f"字幕添加失败: {r.stderr[:200]}"}

        os.replace(output_path, video_path)
        return {"video_url": f"/video/{os.path.basename(video_path)}"}

    async def add_bgm(self, video_path: str, bgm_url: str, volume: float = 0.3) -> Dict:
        """添加背景音乐"""
        if bgm_url.startswith("/audio/"):
            bgm_path = os.path.join(BACKEND_DIR, "audio_output", os.path.basename(bgm_url))
        else:
            bgm_path = bgm_url

        if not os.path.exists(bgm_path):
            return {"error": f"BGM文件不存在: {bgm_path}"}

        output_path = video_path.replace(".mp4", "_bgm.mp4")

        cmd = [
            "ffmpeg", "-y",
            "-i", video_path,
            "-i", bgm_path,
            "-filter_complex",
            f"[1:a]volume={volume}[bgm];[0:a][bgm]amix=inputs=2:duration=first",
            "-c:v", "copy",
            "-c:a", "aac", "-b:a", "192k",
            output_path
        ]

        r = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        if r.returncode != 0:
            return {"error": f"BGM添加失败: {r.stderr[:200]}"}

        os.replace(output_path, video_path)
        return {"video_url": f"/video/{os.path.basename(video_path)}"}

    async def composite(self, video_path: str, elements: List[Dict]) -> Dict:
        """合成视频（多个元素叠加）"""
        output_path = video_path.replace(".mp4", "_comp.mp4")
        # 简单实现：叠加一张图片水印
        overlay_filters = []
        for i, el in enumerate(elements):
            if el.get("type") == "image" and el.get("url"):
                overlay_filters.append(
                    f"movie={el['url']}[img{i}];"
                    f"[vid][img{i}]overlay={el.get('x', 10)}:{el.get('y', 10)}[vid]"
                )

        if not overlay_filters:
            return {"video_url": f"/video/{os.path.basename(video_path)}"}

        filter_str = "[0:v]null[vid];" + ";".join(overlay_filters)
        cmd = [
            "ffmpeg", "-y", "-i", video_path,
            "-filter_complex", f"[0:v]{filter_str}",
            "-c:v", "libx264", "-preset", "fast",
            "-c:a", "copy",
            output_path
        ]

        r = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        if r.returncode != 0:
            return {"error": f"合成失败: {r.stderr[:200]}"}

        os.replace(output_path, video_path)
        return {"video_url": f"/video/{os.path.basename(video_path)}"}
