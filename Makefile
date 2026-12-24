include .env

.PHONY: all

build:
	docker build -t ragman-frontend .

run:
	export $(cat .env | xargs)
	docker stop ragman-frontend || true && docker rm ragman-frontend || true
	docker run --name ragman-frontend --rm -e RAGMAN_BACKEND_HOST=${RAGMAN_BACKEND_HOST} -p 3333:3333 ragman-frontend

logs:
	docker logs -f ragman-frontend

push:
	docker tag ragman-frontend:latest ${DOCKER_USER}/ragman-frontend:${DOCKER_TAG}
	docker push ${DOCKER_USER}/ragman-frontend:${DOCKER_TAG}