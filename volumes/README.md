# Volumes

Cluster-level storage, kept apart from the apps (in real clusters it is usually managed by an administrator).

- `persistentvolume.yaml` — `shared-pv`: 1Gi local volume at `/tmp/kube-shared` on node `k3d-k3s-default-agent-0`.
- `persistentvolumeclaim.yaml` — `shared-claim`: used by **ping-pong** (writes the counter) and **Log output** (reads it).

## Setup
docker exec k3d-k3s-default-agent-0 mkdir -p /tmp/kube-shared
kubectl apply -f .

> Local PersistentVolumes tie pods to one node. They are fine for learning, not for production.
