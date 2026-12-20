pipeline {
    agent any
triggers {
    pollSCM('H/2 * * * *')
}

    tools {
        nodejs 'NodeJS'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Test') {
            steps {
                sh 'mkdir -p reports'
                sh 'node node_modules/vitest/vitest.mjs run --environment jsdom --reporter=junit --outputFile=reports/junit.xml'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true, testResults: 'reports/junit.xml'
        }
    }
}

