from fastapi import APIRouter
from .stream_manager import StreamManager
from .ai_models import run_models

router = APIRouter()
manager = StreamManager()

@router.get("/start-stream/{stream_id}")
def start_stream(stream_id: str):
    manager.add_stream(stream_id)
    return {"message": f"Stream {stream_id} started"}

@router.get("/stop-stream/{stream_id}")
def stop_stream(stream_id: str):
    manager.remove_stream(stream_id)
    return {"message": f"Stream {stream_id} stopped"}

@router.get("/streams")
def get_streams():
    return {"active_streams": manager.get_active_streams()}

@router.get("/model-output/{stream_id}")
def get_model_output(stream_id: str):
    output = run_models(stream_id)
    return {"stream_id": stream_id, "models": output}
