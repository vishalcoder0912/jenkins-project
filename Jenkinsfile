pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(
            numToKeepStr: '10',
            artifactNumToKeepStr: '5'
        ))
    }

    environment {
        BACKEND_DIR = "todo-app\\backend"
        FRONTEND_DIR = "todo-app\\frontend"
        APP_DIR = "todo-app"
        DOCKER_BIN = "C:\\Program Files\\Docker\\Docker\\resources\\bin"
        PATH = "${DOCKER_BIN};${env.PATH}"
    }

    def dockerDaemonUp() {
        return bat(script: 'docker info >nul 2>&1', returnStatus: true) == 0
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Environment') {
            steps {
                bat '''
                    echo ============================
                    echo VERIFYING TOOLS
                    echo ============================

                    git --version
                    node -v
                    npm -v
                    docker --version
                    docker compose version
                '''
            }
        }

        stage('Backend Install') {
            steps {
                dir("${BACKEND_DIR}") {
                    bat '''
                        npm ci
                    '''
                }
            }
        }

        stage('Backend Test') {
            steps {
                dir("${BACKEND_DIR}") {
                    bat '''
                        npm test
                    '''
                }
            }
        }

        stage('Frontend Install') {
            steps {
                dir("${FRONTEND_DIR}") {
                    bat '''
                        npm ci
                    '''
                }
            }
        }

        stage('Frontend Lint') {
            steps {
                dir("${FRONTEND_DIR}") {
                    bat '''
                        npm run lint
                    '''
                }
            }
        }

        stage('Frontend Build') {
            steps {
                dir("${FRONTEND_DIR}") {
                    bat '''
                        npm run build
                    '''
                }
            }
        }

        stage('Docker Build') {
            when { expression { dockerDaemonUp() } }
            steps {
                dir("${APP_DIR}") {
                    bat '''
                        docker compose build
                    '''
                }
            }
        }

        stage('Docker Deploy') {
            when { expression { dockerDaemonUp() } }
            steps {
                dir("${APP_DIR}") {
                    bat '''
                        docker compose up -d --force-recreate
                    '''
                }
            }
        }

        stage('Health Check') {
            when { expression { dockerDaemonUp() } }
            steps {
                powershell '''
                    $retries = 10
                    $delay = 5
                    for ($i = 1; $i -le $retries; $i++) {
                        try {
                            $res = Invoke-WebRequest -Uri http://localhost:8000/api/health -UseBasicParsing -TimeoutSec 5
                            if ($res.StatusCode -eq 200) {
                                Write-Host "Health check passed: $($res.Content)"
                                exit 0
                            }
                        } catch {
                            Write-Host "Attempt $i/$retries - backend not ready yet: $($_.Exception.Message)"
                        }
                        Start-Sleep -Seconds $delay
                    }
                    Write-Error "Health check failed after $retries attempts"
                    exit 1
                '''
            }
        }
    }

    post {

        success {
            echo "===================================="
            echo "Pipeline completed successfully."
            echo "===================================="
        }

        failure {
            echo "===================================="
            echo "Pipeline failed."
            echo "===================================="
        }

        always {
            archiveArtifacts artifacts: 'todo-app/frontend/dist/**', fingerprint: true, allowEmptyArchive: true
            deleteDir()
        }
    }
}
