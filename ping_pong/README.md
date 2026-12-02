# Ping-pong

Responds `pong N` to GET requests on `/pingpong`. Since exercise 1.11 the counter is saved to
`/usr/src/app/data/pingpong.txt` on a shared PersistentVolume, so it survives pod restarts
and the Log output app can read it. Any other path returns 404.

## Run locally
docker build -t gabrielechegollen/ping-pong:1.11 .
docker run --rm --init -p 3001:3000 gabrielechegollen/ping-pong:1.11
# open http://localhost:3001/pingpong

## Deploy to Kubernetes
kubectl apply -f ../volumes/      # PersistentVolume + PersistentVolumeClaim
kubectl apply -f manifests/
# Shared Ingress (with Log output) lives in ../log_output/manifests/ingress.yaml
kubectl apply -f ../log_output/manifests/
# open http://localhost:8081/pingpong
