# Todo App — FastAPI + React

Full stack task/todo manager.

- **Backend**: FastAPI + SQLAlchemy + PostgreSQL (via `DATABASE_URL`)
- **Frontend**: React 18 + Vite
- **Deploy**: Docker / docker-compose

## Project structure

```
todo-app/
├── backend/            FastAPI REST API
│   ├── app/            main.py, models, schemas, routers
│   └── tests/          pytest test suite
├── frontend/           React + Vite SPA
│   └── src/            components, api client
├── docker-compose.yml  Backend + frontend together
└── README.md
```

## Run locally (dev)

### Backend (http://localhost:8000)

Requires PostgreSQL on `localhost:5432` (user `postgres` / password `postgres`, database `todos`).
Override with the `DATABASE_URL` env var, e.g.:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
$env:DATABASE_URL = "postgresql+psycopg2://postgres:postgres@localhost:5432/todos"   # Windows
export DATABASE_URL="postgresql+psycopg2://postgres:postgres@localhost:5432/todos"  # Linux/macOS
uvicorn app.main:app --reload
```

API docs: http://localhost:8000/docs

### Frontend (http://localhost:5173)

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server proxies `/api` to the backend on port 8000.

## Tests

```bash
cd backend
pip install -r requirements.txt
pytest
```

## Run with Docker

```bash
docker compose up --build
```

- Frontend: http://localhost:8080
- Backend API: http://localhost:8000
- PostgreSQL: `localhost:5432` (user `postgres` / password `postgres`, database `todos`, data in the `postgres-data` volume)

## API endpoints

| Method | Path             | Description        |
|--------|------------------|--------------------|
| GET    | /api/todos       | List all todos     |
| POST   | /api/todos       | Create a todo      |
| GET    | /api/todos/{id}  | Get one todo       |
| PUT    | /api/todos/{id}  | Update a todo      |
| DELETE | /api/todos/{id}  | Delete a todo      |
| GET    | /api/health      | Health check       |

Example payload:

```json
{
  "title": "Buy milk",
  "description": "2% milk",
  "completed": false
}
```
