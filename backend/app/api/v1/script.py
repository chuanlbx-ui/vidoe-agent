"""文案生成API — 接入DeepSeek LLM"""
from fastapi import APIRouter, HTTPException
from typing import Dict, List, Optional
from app.services.script_service import ScriptService
from app.ai.llm import LLMService

router = APIRouter()
script_service = ScriptService()
llm_service = LLMService()


@router.get("/health")
async def health_check():
    """健康检查"""
    return {"module": "script", "status": "ok", "llm_configured": llm_service.api_key is not None}


@router.post("/generate")
async def generate_script(data: Dict):
    """生成文案 — 接入 DeepSeek"""
    topic = data.get("topic", "")
    if not topic:
        raise HTTPException(status_code=422, detail="缺少主题(topic)参数")

    style = data.get("style", {})
    length = data.get("length", 300)

    try:
        script = await script_service.generate_script(
            topic=topic,
            style=style,
            length=length
        )
        return {
            "script": script,
            "word_count": len(script),
            "estimated_duration": max(30, len(script) // 4)  # 大约每秒4个字
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"文案生成失败: {str(e)}")


@router.post("/optimize")
async def optimize_script(data: Dict):
    """优化文案 — 接入 DeepSeek"""
    script = data.get("script", "")
    if not script:
        raise HTTPException(status_code=422, detail="缺少文案(script)参数")

    try:
        optimized = await script_service.optimize_script(script)
        return {
            "original": script,
            "optimized": optimized,
            "original_length": len(script),
            "optimized_length": len(optimized)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"文案优化失败: {str(e)}")


@router.post("/analyze")
async def analyze_script(data: Dict):
    """分析文案 — 使用 LLM 分析"""
    script = data.get("script", "")
    if not script:
        raise HTTPException(status_code=422, detail="缺少文案(script)参数")

    try:
        analysis_prompt = f"""请分析以下口播文案的质量，返回JSON格式（不要markdown包裹）：
{{
  "word_count": {len(script)},
  "readability_score": 0-100,
  "keyword_density": {{"关键词": 百分比}},
  "suggestions": ["建议1", "建议2"],
  "strengths": ["优点1"],
  "weaknesses": ["不足1"],
  "estimated_duration_seconds": 0
}}

文案内容：
{script}"""
        
        result = await llm_service.generate(analysis_prompt, temperature=0.3)
        # Try to parse as JSON
        import json
        # Strip markdown code blocks if present
        result = result.strip()
        if result.startswith("```"):
            result = result.split("\n", 1)[1] if "\n" in result else result[3:]
            if "```" in result:
                result = result.rsplit("```", 1)[0]
        result = result.strip()
        
        analysis = json.loads(result)
        return analysis
    except Exception:
        # Fallback to basic analysis
        return {
            "word_count": len(script),
            "readability_score": 75,
            "keyword_density": {},
            "suggestions": ["建议增加钩子开头", "建议增强结尾号召力"],
            "strengths": ["内容完整"],
            "weaknesses": [],
            "estimated_duration_seconds": max(30, len(script) // 4)
        }


@router.get("/templates")
async def list_templates():
    """获取文案模板列表"""
    templates = [
        {"id": "intro", "name": "开场介绍", "description": "适合开场白，快速吸引注意力"},
        {"id": "product", "name": "产品推荐", "description": "适合商品推广，突出卖点"},
        {"id": "knowledge", "name": "知识分享", "description": "适合科普内容，干货输出"},
        {"id": "story", "name": "故事讲述", "description": "以故事为主线，情感共鸣"},
        {"id": "tutorial", "name": "教程指南", "description": "步骤式教学，实操性强"},
    ]
    return templates


@router.post("/templates/apply")
async def apply_template(data: Dict):
    """应用文案模板 — 接入 DeepSeek"""
    template_id = data.get("template_id", "")
    topic = data.get("topic", "")
    params = data.get("params", {})

    if not topic:
        raise HTTPException(status_code=422, detail="缺少主题(topic)参数")

    template_prompts = {
        "intro": f"请为主题「{topic}」写一段30秒的开场介绍口播，要能瞬间抓住观众注意力，语气热情有感染力。",
        "product": f"请为主题「{topic}」写一段60秒的产品推荐口播，突出3个核心卖点，结尾引导购买。",
        "knowledge": f"请为「{topic}」写一段90秒的知识分享口播，包含1-2个让人惊叹的冷知识，最后总结启发。",
        "story": f"请围绕「{topic}」讲一个60秒的小故事，有起承转合，结尾升华主题。",
        "tutorial": f"请为「{topic}」写一段120秒的教程口播，分3个步骤，每一步都有实操说明。",
    }

    prompt = template_prompts.get(template_id, template_prompts["intro"])

    try:
        script = await llm_service.generate(prompt)
        return {
            "script": script,
            "template_id": template_id,
            "word_count": len(script),
            "estimated_duration": max(30, len(script) // 4)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"模板生成失败: {str(e)}")


@router.post("/batch-generate")
async def batch_generate(data: Dict):
    """批量生成文案 — 逐个调用 LLM"""
    requests = data.get("requests", [])

    if len(requests) > 10:
        return {"error": "批量请求数量不能超过10", "count": len(requests)}

    results = []
    for req in requests:
        topic = req.get("topic", "")
        style = req.get("style", {})
        try:
            script = await script_service.generate_script(topic=topic, style=style)
            results.append({
                "topic": topic,
                "script": script,
                "word_count": len(script)
            })
        except Exception as e:
            results.append({
                "topic": topic,
                "script": f"生成失败: {str(e)}",
                "word_count": 0
            })

    return {"results": results, "total": len(results)}
