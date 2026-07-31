# jenkins-project

Full-stack todo app with a CI/CD-ready layout for Jenkins practice.

## Repo layout

```
jenkins-project/
└── todo-app/        FastAPI + React todo app
```

## todo-app

Full-stack todo manager:

- **Backend**: FastAPI + SQLAlchemy + PostgreSQL (`todo-app/backend`, pytest tests)
- **Frontend**: React 18 + Vite (`todo-app/frontend`, served via nginx)
- **Deploy**: Docker / docker-compose, or run locally (see below)

### Run locally (dev)

Backend (http://localhost:8000) — requires PostgreSQL on `localhost:5432`
(user `postgres` / password `postgres`, database `todos`; override with `DATABASE_URL`):

```bash
cd todo-app/backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend (http://localhost:5173):

```bash
cd todo-app/frontend
npm install
npm run dev
```

### Run with Docker

```bash
cd todo-app
docker compose up --build
```

- Frontend: http://localhost:8080
- Backend API: http://localhost:8000 (docs at `/docs`)

See `todo-app/README.md` for full API reference and tests.
