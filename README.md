# jenkins-project

Hands-on Jenkins CI/CD playground: a Jenkins learning project plus a full-stack
todo app with Docker and automated pipelines.

## Repo layout

```
jenkins-project/
├── jenkins-101/     Jenkins + Blue Ocean setup, first Jenkinsfile, Python agent
└── todo-app/        FastAPI + React todo app (Docker / docker-compose)
```

## jenkins-101

Set up a Jenkins Blue Ocean instance inside Docker, then run the classic
Build → Test → Deliver pipeline (`jenkins-101/Jenkinsfile`) on a Python agent.

- `Dockerfile` – Jenkins 2.414.2 + Blue Ocean + Docker CLI image
- `Jenkinsfile` – declarative pipeline (Build, Test, Deliver stages)
- `Jenkinsfile.template` – skeleton to copy for new jobs
- `myapp/` – tiny Python CLI used by the pipeline
- `readme.md` – full install & run instructions (Docker commands, admin
  password, agent setup)

Quick start:

```bash
cd jenkins-101
docker build -t myjenkins-blueocean:2.414.2 .
docker network create jenkins
docker run --name jenkins-blueocean --restart=on-failure --detach \
  --network jenkins --env DOCKER_HOST=tcp://docker:2376 \
  --env DOCKER_CERT_PATH=/certs/client --env DOCKER_TLS_VERIFY=1 \
  --publish 8080:8080 --publish 50000:50000 \
  --volume jenkins-data:/var/jenkins_home \
  --volume jenkins-docker-certs:/certs/client:ro \
  myjenkins-blueocean:2.414.2
docker exec jenkins-blueocean cat /var/jenkins_home/secrets/initialAdminPassword
```

## todo-app

Full-stack todo manager:

- **Backend**: FastAPI + SQLAlchemy + SQLite (`todo-app/backend`, pytest tests)
- **Frontend**: React 18 + Vite (`todo-app/frontend`, served via nginx)
- **Deploy**: `docker compose up --build`

```bash
cd todo-app
docker compose up --build
```

- Frontend: http://localhost:8080
- Backend API: http://localhost:8000 (docs at `/docs`)

See `todo-app/README.md` for local dev setup and API reference.

## Prerequisites

- Docker with Docker Compose
- Git
- (Optional) Jenkins Blue Ocean plugins are installed by the image

## License

See upstream `jenkins-101` tutorial by DevOps Journey for that portion's
content. The `todo-app` portion is provided as-is for learning.
