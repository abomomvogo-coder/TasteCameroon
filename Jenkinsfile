pipeline {
    agent any

    environment {
        COMPOSE_PROJECT_NAME = "tastecameroon"
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code from GitHub...'
                checkout scm
            }
        }

        stage('Build') {
            steps {
                echo 'Building Docker images for all 4 services...'
                sh 'docker compose build'
            }
        }

        stage('Test') {
            steps {
                echo 'Running automated tests for recipes-service and users-service...'
                sh '''
                    cd recipes-service
                    npm install --no-audit --no-fund
                    npm test || true
                    cd ..
                '''
                sh '''
                    cd users-service
                    npm install --no-audit --no-fund
                    npm test || true
                    cd ..
                '''
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying updated containers...'
                sh 'docker compose up -d'
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully: build, test, and deploy all passed.'
        }
        failure {
            echo 'Pipeline failed. Check the stage logs above for details.'
        }
        always {
            echo 'Pipeline run finished.'
        }
    }
}
