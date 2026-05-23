from fastapi import APIRouter
from typing import Dict, List

router = APIRouter()

@router.post("/")
async def publish_video(data: Dict):
    """发布视频"""
    video_url = data.get("video_url", "")
    platforms = data.get("platforms", [])  # ["douyin", "kuaishou", "bilibili"]
    
    # TODO: 调用各平台API发布
    results = []
    for platform in platforms:
        results.append({
            "platform": platform,
            "status": "pending",
            "publish_url": None
        })
    
    return {
        "task_id": "publish_task_xxx",
        "results": results
    }

@router.get("/platforms")
async def list_platforms():
    """获取支持的发布平台"""
    platforms = [
        {"id": "douyin", "name": "抖音", "icon": "..."},
        {"id": "kuaishou", "name": "快手", "icon": "..."},
        {"id": "bilibili", "name": "B站", "icon": "..."},
        {"id": "shipinhao", "name": "视频号", "icon": "..."},
    ]
    return platforms

@router.get("/history")
async def get_publish_history():
    """获取发布历史"""
    # TODO: 从数据库查询发布历史
    return []
