

pipeline {
    agent any

    environment {
        KUBECONFIG = 'C:\\ProgramData\\Jenkins\\kubeconfig\\config'
    }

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
                bat 'kubectl config current-context'
                bat 'kubectl get nodes'
                echo 'Kubernetes connection verified!'
            }
        }
        stage('Deploy to Kubernetes') {
    steps {
        bat 'kubectl apply -f kubernetes/deployment.yaml'
        bat 'kubectl apply -f kubernetes/service.yaml'
        bat 'kubectl rollout status deployment/self-healing-deployment'
        echo 'Application deployed successfully!'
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
