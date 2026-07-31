# jenkins-project

Full-stack todo app with a CI/CD-ready layout for Jenkins practice.

## Repo layout

```
jenkins-project/
└── todo-app/        MERN stack todo app (Express + MongoDB + React)
```

## todo-app

Full-stack todo manager:

- **Backend**: Node.js + Express + Mongoose + MongoDB (`todo-app/backend`, Jest tests)
- **Frontend**: React 18 + Vite (`todo-app/frontend`, served via nginx)
- **Deploy**: Docker / docker-compose, or run locally (see below)

### Run locally (dev)

Backend (http://localhost:8000) — requires MongoDB on `localhost:27017`
(database `todos`; override with `MONGODB_URI`):

```bash
cd todo-app/backend
npm install
npm run dev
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
- Backend API: http://localhost:8000

See `todo-app/README.md` for full API reference and tests.
