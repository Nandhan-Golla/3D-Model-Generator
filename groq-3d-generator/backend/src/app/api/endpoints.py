from fastapi import APIRouter, HTTPException
from app.models.mesh import Mesh
from app.services.groq_client import GroqClient

router = APIRouter()
groq_client = GroqClient()

@router.post("/generate-model", response_model=Mesh)
async def generate_model(data: dict):
    try:
        model = await groq_client.generate_model(data)
        return model
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/models/{model_id}", response_model=Mesh)
async def get_model(model_id: str):
    try:
        model = await groq_client.get_model(model_id)
        if model is None:
            raise HTTPException(status_code=404, detail="Model not found")
        return model
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))