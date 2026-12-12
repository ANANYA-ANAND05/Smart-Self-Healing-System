
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo 'GitHub source code downloaded successfully!'
            }
        }

        stage('Verify Project') {
            steps {
                bat 'dir'
                echo 'Project files verified successfully!'
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('app') {
                    bat 'npm install'
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t smart-self-healing-app:v1 ./app'
            }
        }

        stage('Verify Docker Image') {
            steps {
                bat 'docker images smart-self-healing-app'
            }
        }
        stage('Verify Kubernetes') {
    steps {
        bat 'whoami'
        bat 'echo USERPROFILE=%USERPROFILE%'
        bat 'echo KUBECONFIG=%KUBECONFIG%'
        bat 'where kubectl'
        bat 'kubectl config current-context'
    }
}
    }

    post {
        success {
            echo 'CI Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}
