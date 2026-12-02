# Log output

Two containers in a single pod that share an `emptyDir` volume (exercise 1.10):

- **writer/** — generates a random UUID on startup and appends `timestamp: uuid` to `/usr/src/app/files/log.txt` every 5 seconds.
- **reader/** — HTTP server on port 3000 that returns the latest line of that file.

## Build and push
docker build -t gabrielechegollen/log-output-writer:1.10 writer
docker build -t gabrielechegollen/log-output-reader:1.10 reader
docker push gabrielechegollen/log-output-writer:1.10
docker push gabrielechegollen/log-output-reader:1.10

## Deploy to Kubernetes
kubectl apply -f manifests/
curl localhost:8081
