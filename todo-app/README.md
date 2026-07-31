# Todo App — MERN Stack

Full stack task/todo manager.

- **Backend**: Node.js + Express + Mongoose + MongoDB (via `MONGODB_URI`)
- **Frontend**: React 18 + Vite
- **Deploy**: Docker / docker-compose

## Project structure

```
todo-app/
├── backend/            Express REST API
│   ├── src/            app.js, routes, models, config
│   ├── tests/          Jest + Supertest test suite
│   └── server.js       Entry point (DB connect + listen)
├── frontend/           React + Vite SPA
│   └── src/            components, api client
├── docker-compose.yml  MongoDB + backend + frontend together
└── README.md
```

## Run locally (dev)

### Backend (http://localhost:8000)

Requires MongoDB on `localhost:27017` (database `todos`).
Override with the `MONGODB_URI` env var, e.g.:

```bash
cd backend
npm install
$env:MONGODB_URI = "mongodb://localhost:27017/todos"   # Windows
export MONGODB_URI="mongodb://localhost:27017/todos"   # Linux/macOS
npm run dev
```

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
npm install
npm test
```

Tests use `mongodb-memory-server`, so no local MongoDB is required.

## Run with Docker

```bash
docker compose up --build
```

- Frontend: http://localhost:8080
- Backend API: http://localhost:8000
- MongoDB: `localhost:27017` (database `todos`, data in the `mongo-data` volume)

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
