"""LLM调用模块"""

import httpx
from app.core.config import settings
from typing import Optional

class LLMService:
    """LLM服务类"""
    
    def __init__(self):
        self.api_key = settings.DEEPSEEK_API_KEY
        self.base_url = "https://api.deepseek.com/v1"
    
    async def generate(
        self,
        prompt: str,
        system_prompt: Optional[str] = None,
        temperature: float = 0.7,
        max_tokens: int = 2000
    ) -> str:
        """
        调用LLM生成内容
        
        Args:
            prompt: 用户提示词
            system_prompt: 系统提示词
            temperature: 温度参数
            max_tokens: 最大token数
            
        Returns:
            生成的内容
        """
        messages = []
        if system_prompt:
            messages.append({"role": "system", "content": system_prompt})
        messages.append({"role": "user", "content": prompt})
        
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{self.base_url}/chat/completions",
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                    "Content-Type": "application/json"
                },
                json={
                    "model": "deepseek-chat",
                    "messages": messages,
                    "temperature": temperature,
                    "max_tokens": max_tokens
                },
                timeout=60.0
            )
            
            if response.status_code != 200:
                raise Exception(f"LLM API error: {response.text}")
            
            result = response.json()
            return result["choices"][0]["message"]["content"]
    
    async def chat(self, messages: list) -> str:
        """
        Chat对话接口
        
        Args:
            messages: 消息列表 [{"role": "user", "content": "..."}]
            
        Returns:
            回复内容
        """
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{self.base_url}/chat/completions",
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                    "Content-Type": "application/json"
                },
                json={
                    "model": "deepseek-chat",
                    "messages": messages,
                    "temperature": 0.7,
                    "max_tokens": 2000
                },
                timeout=60.0
            )
            
            if response.status_code != 200:
                raise Exception(f"LLM API error: {response.text}")
            
            result = response.json()
            return result["choices"][0]["message"]["content"]
    
    async def generate_script(
        self,
        topic: str,
        style: str = "专业",
        duration: int = 60
    ) -> str:
        """
        生成口播文案
        
        Args:
            topic: 主题
            style: 风格
            duration: 时长(秒)
            
        Returns:
            生成的文案
        """
        prompt = f"""请为主题"{topic}"创作一篇口播文案。
风格：{style}
目标时长：约{duration}秒

要求：
1. 内容有吸引力
2. 适合口播
3. 语言流畅自然
4. 有开头和结尾的号召性语句

直接输出文案内容。"""
        
        return await self.generate(prompt)
    
    async def rewrite_script(
        self,
        original_script: str,
        target_style: str
    ) -> str:
        """
        改写文案
        
        Args:
            original_script: 原文案
            target_style: 目标风格
            
        Returns:
            改写后的文案
        """
        prompt = f"""请将以下口播文案改写为{target_style}风格：

{original_script}

要求：
1. 保持原意
2. 适应{target_style}风格
3. 语言流畅
4. 直接输出改写后的文案"""

        return await self.generate(prompt)
