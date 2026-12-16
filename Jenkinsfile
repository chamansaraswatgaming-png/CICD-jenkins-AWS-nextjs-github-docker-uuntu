pipeline {
    agent any

    options {
        timeout(time: 15, unit: 'MINUTES')
        timestamps()
    }

    environment {
        CONTAINER_NAME = 'nextjs-app-container'
        IMAGAE_NAME = 'nextjs-app'
        EMAIL = "chamansaraswatgaming@gmail.com"
        PORT = "3000"
    }

    stages {


        stage('clone Repository') {
            steps {
                git branch: 'main', url: 'https://github.com/chamansaraswatgaming-png/CICD-jenkins-AWS-nextjs-github-docker-uuntu.git'
            }
        }
        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGAE_NAME .'
            }
        }
        stage('stop and remove existing container') {
            steps {
                sh 'docker stop $CONTAINER_NAME || true'
                sh 'docker rm $CONTAINER_NAME || true'
            }
        }
        stage('Run Docker Container') {
            steps {
                sh 'docker run -d --name $CONTAINER_NAME -p $PORT:$PORT $IMAGAE_NAME'
            }
        }
        stage('send email notification') {
            steps {
                mail to: "$EMAIL",
                     subject: "Jenkins Pipeline Notification",
                     body: "The Jenkins pipeline has completed successfully. The Docker container is running on port $PORT."
                    
            }
        }
        stage('Check Environment') {
            steps {
                sh 'node --version && npm --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install --no-audit --no-fund --prefer-offline'
            }
        }

        stage('Build Static Website') {
            steps {
                sh 'npm run build && test -d out'
            }
        }

        stage('Deploy to Nginx Directory') {
            steps {
                sh '''
                    sudo mkdir -p /var/www/nextjs-app
                    sudo rsync -av --delete out/ /var/www/nextjs-app/
                '''
            }
        }
    }

    post {
        success { echo 'Build and static deployment completed successfully.' }
        failure { echo 'Pipeline failed. Check the stage logs above.' }
    }
}
