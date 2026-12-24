
pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t inventory-api .'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker rm -f inventory-container || true'
                sh 'docker run -d --name inventory-container -p 3000:3000 inventory-api'
            }
        }
    }
}
