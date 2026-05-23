"""文案服务"""

from typing import Dict
from app.ai.llm import LLMService

class ScriptService:
    """文案生成服务"""
    
    def __init__(self):
        self.llm = LLMService()
    
    async def generate_script(
        self,
        topic: str,
        style: Dict,
        length: int = 300
    ) -> str:
        """
        生成文案
        
        Args:
            topic: 主题
            style: 风格配置
            length: 目标字数
            
        Returns:
            生成的文案
        """
        prompt = f"""
        请为主题"{topic}"创作一篇口播文案。
        
        要求：
        1. 字数约{length}字
        2. 风格：{style.get('tone', 'professional')}
        3. 包含吸引人的开头
        4. 内容有价值、有逻辑
        5. 结尾有行动号召
        
        直接输出文案内容，不要包含任何解释。
        """
        
        script = await self.llm.generate(prompt)
        return script
    
    async def optimize_script(self, script: str) -> str:
        """
        优化文案
        
        Args:
            script: 原文案
            
        Returns:
            优化后的文案
        """
        prompt = f"""
        请优化以下口播文案，使其更吸引人、更有感染力：
        
        {script}
        
        要求：
        1. 保持原意
        2. 增强节奏感
        3. 优化开头和结尾
        4. 直接输出优化后的文案
        """
        
        optimized = await self.llm.generate(prompt)
        return optimized
