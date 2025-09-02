import pytest
from fastapi.testclient import TestClient
from src.app.api.endpoints import app

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to the 3D Model Generator API"}

def test_generate_model():
    response = client.post("/generate-model", json={"input_data": "sample data"})
    assert response.status_code == 200
    assert "model_id" in response.json()