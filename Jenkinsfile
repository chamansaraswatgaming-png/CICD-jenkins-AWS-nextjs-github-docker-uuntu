pipeline {
    agent any

    options {
        timeout(time: 15, unit: 'MINUTES')
        timestamps()
    }

    environment {
        CONTAINER_NAME = 'nextjs-app-container'
        IMAGE_NAME = 'nextjs-app'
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
                sh 'docker build -t $IMAGE_NAME .'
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
                sh 'docker run -d --name $CONTAINER_NAME -p $PORT:$PORT $IMAGE_NAME'
            }
        }
        stage('send email notification') {
            steps {
                mail to: "$EMAIL",
                     subject: "Jenkins Pipeline Notification",
                     body: "The Jenkins pipeline has completed successfully. The Docker container is running on port $PORT.",
                    echo "Email notification sent to $EMAIL"
            }
        }
        
    }
    
}
