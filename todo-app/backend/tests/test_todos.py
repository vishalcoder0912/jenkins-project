import os
import sys

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.database import Base, get_db
from app.main import app


@pytest.fixture()
def client(tmp_path):
    db_file = tmp_path / "test.db"
    test_engine = create_engine(
        f"sqlite:///{db_file}", connect_args={"check_same_thread": False}
    )
    TestingSessionLocal = sessionmaker(
        autocommit=False, autoflush=False, bind=test_engine
    )
    Base.metadata.create_all(bind=test_engine)

    def override_get_db():
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()


def test_health(client):
    assert client.get("/api/health").json() == {"status": "ok"}


def test_create_and_list_todos(client):
    resp = client.post("/api/todos", json={"title": "Buy milk", "description": "2% milk"})
    assert resp.status_code == 201
    todo = resp.json()
    assert todo["title"] == "Buy milk"
    assert todo["completed"] is False

    items = client.get("/api/todos").json()
    assert len(items) == 1
    assert items[0]["id"] == todo["id"]


def test_get_todo_404(client):
    assert client.get("/api/todos/999").status_code == 404


def test_update_todo(client):
    todo_id = client.post("/api/todos", json={"title": "Write code"}).json()["id"]
    resp = client.put(
        f"/api/todos/{todo_id}", json={"completed": True, "title": "Write code!"}
    )
    assert resp.status_code == 200
    assert resp.json()["completed"] is True
    assert resp.json()["title"] == "Write code!"


def test_delete_todo(client):
    todo_id = client.post("/api/todos", json={"title": "Temp"}).json()["id"]
    assert client.delete(f"/api/todos/{todo_id}").status_code == 204
    assert client.get(f"/api/todos/{todo_id}").status_code == 404
