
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
    }
}
