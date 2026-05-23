from fastapi import APIRouter, Depends, BackgroundTasks
from sqlalchemy.orm import Session
from typing import Dict
from app.core.database import get_db
from app.models.video_task import VideoTask, TaskStatus
import uuid


def _task_to_dict(task: VideoTask) -> dict:
    """VideoTask to dict"""
    return {
        "task_id": task.task_id,
        "ip_profile_id": task.ip_profile_id,
        "script_content": task.script_content,
        "status": task.status.value if hasattr(task.status, 'value') else task.status,
        "progress": task.progress or 0,
        "result_url": task.result_url or "",
        "error_message": task.error_message or "",
        "params": task.params or {},
        "created_at": task.created_at.isoformat() if task.created_at else None,
        "updated_at": task.updated_at.isoformat() if task.updated_at else None,
    }


async def _run_pipeline(task_id: str, db: Session):
    """Background pipeline: script -> TTS -> video"""
    from app.core.database import SessionLocal

    try:
        # Create a new session for background task (request session is closed)
        task_db = SessionLocal()
    except Exception:
        task_db = db  # fallback

    try:
        task = task_db.query(VideoTask).filter(VideoTask.task_id == task_id).first()
        if not task:
            return

        script = task.script_content or ""
        if not script or len(script.strip()) < 10:
            task.status = TaskStatus.SCRIPT_GENERATED
            task.progress = 10
            task_db.commit()

            from app.services.script_service import ScriptService
            script_svc = ScriptService()
            topic = (task.params or {}).get("topic", "untitled")
            style = (task.params or {}).get("style", {})
            script = await script_svc.generate_script(topic=topic, style=style, length=300)
            task.script_content = script
            task_db.commit()

        task.status = TaskStatus.TTS_PROCESSING
        task.progress = 30
        task_db.commit()

        from app.ai.tts.edge_tts import EdgeTTS
        tts = EdgeTTS()
        voice_id = "zh-CN-XiaoxiaoNeural"
        tts_result = await tts.synthesize(text=script[:3000], voice_id=voice_id)
        if "error" in tts_result:
            task.status = TaskStatus.FAILED
            task.error_message = f"TTS failed: {tts_result['error']}"
            task_db.commit()
            return

        audio_url = tts_result["audio_url"]
        task.progress = 50
        task_db.commit()

        task.status = TaskStatus.VIDEO_GENERATING
        task_db.commit()

        from app.services.video_service import VideoService
        video_svc = VideoService()
        video_result = await video_svc.create_video(
            script=script,
            audio_url=audio_url,
            params={"title": (task.params or {}).get("topic", "AI Video"), "subtitle": script},
        )

        if "error" in video_result:
            task.status = TaskStatus.FAILED
            task.error_message = f"Video failed: {video_result['error']}"
            task_db.commit()
            return

        task.status = TaskStatus.COMPLETED
        task.progress = 100
        task.result_url = video_result.get("video_url", "")
        task_db.commit()

    except Exception as e:
        try:
            task = task_db.query(VideoTask).filter(VideoTask.task_id == task_id).first()
            if task:
                task.status = TaskStatus.FAILED
                task.error_message = f"Pipeline error: {str(e)}"
                task_db.commit()
        except Exception:
            pass
    finally:
        try:
            task_db.close()
        except Exception:
            pass
router = APIRouter()


@router.get("/health")
async def health_check():
    return {"module": "task", "status": "ok"}


@router.post("/")
@router.post("/create")
async def create_task(data: Dict, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    """Create task and auto-start pipeline"""
    task_id = str(uuid.uuid4())
    task = VideoTask(
        task_id=task_id,
        ip_profile_id=data.get("ip_profile_id", 1),
        script_content=data.get("script_content", ""),
        status=TaskStatus.PENDING,
        progress=0,
        params={
            "topic": data.get("topic", ""),
            "style": data.get("style", {}),
            **(data.get("params", {})),
        }
    )
    db.add(task)
    db.commit()
    background_tasks.add_task(_run_pipeline, task_id, db)
    return {"task_id": task_id, "status": "pending", "message": "Task created, pipeline running in background"}


@router.get("/{task_id}")
async def get_task_status(task_id: str, db: Session = Depends(get_db)):
    task = db.query(VideoTask).filter(VideoTask.task_id == task_id).first()
    if not task:
        return {"error": "Task not found"}
    return _task_to_dict(task)


@router.get("/")
async def list_tasks(db: Session = Depends(get_db)):
    tasks = db.query(VideoTask).order_by(VideoTask.created_at.desc()).all()
    return [_task_to_dict(t) for t in tasks]


@router.delete("/{task_id}")
async def cancel_task(task_id: str, db: Session = Depends(get_db)):
    task = db.query(VideoTask).filter(VideoTask.task_id == task_id).first()
    if not task:
        return {"error": "Task not found"}
    task.status = TaskStatus.FAILED
    task.error_message = "Cancelled by user"
    db.commit()
    return {"message": "Task cancelled"}
