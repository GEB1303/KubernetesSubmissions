# ☸️ Kubernetes Submissions — DevOps with Kubernetes 2026

Hands-on exercises from **[DevOps with Kubernetes](https://courses.mooc.fi/org/uh-cs/courses/devops-with-kubernetes-2026)**, an official university course by the **University of Helsinki** (MOOC.fi). Every exercise is delivered as a tagged GitHub release.

![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?logo=kubernetes&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![k3d](https://img.shields.io/badge/k3d%20%2F%20k3s-FFC61C?logo=k3s&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Traefik](https://img.shields.io/badge/Traefik%20Ingress-24A1C1?logo=traefikproxy&logoColor=white)

## 🧰 What I practice here

- Containerizing Node.js apps with **Docker** and publishing images to **Docker Hub**
- Running a local multi-node cluster with **k3d** (1 server + 2 agents)
- Declarative **Deployments** with YAML manifests and `kubectl apply`
- **Services** (NodePort and ClusterIP) and **Ingress** with path-based routing
- Debugging with `kubectl describe`, `logs`, Events and **Freelens**
- Volumes: `emptyDir` and local **PersistentVolumes / PersistentVolumeClaims**

## 📦 Applications

| App | Description | Docker image |
|-----|-------------|--------------|
| [`log_output`](./log_output) | Writer + reader containers sharing an `emptyDir`; also shows the ping-pong count from a shared PersistentVolume | `gabrielechegollen/log-output-writer`, `gabrielechegollen/log-output-reader` |
| [`ping_pong`](./ping_pong) | Counts requests to `/pingpong` and persists the count in a PersistentVolume | `gabrielechegollen/ping-pong` |
| [`todo_app`](./todo_app) | Course project: a Todo web app that grows each exercise | `gabrielechegollen/todo-app` |

## 🏗️ Current architecture

```mermaid
flowchart LR
    U["Browser (localhost:8081)"] --> T["Traefik Ingress"]
    T -->|"path: /"| LS["log-output-svc (ClusterIP)"]
    T -->|"path: /pingpong"| PS["ping-pong-svc (ClusterIP)"]
    LS --> LP["log-output pod"]
    PS --> PP["ping-pong pod"]
    PP -->|"writes count"| PV[("shared-pv (PersistentVolume)")]
    PV -->|"reads count"| LP
```

## 🚀 Run it locally

```bash
k3d cluster create --agents 2 -p 8081:80@loadbalancer --port 8082:30080@agent:0
docker exec k3d-k3s-default-agent-0 mkdir -p /tmp/kube-shared
kubectl apply -f volumes/
kubectl apply -f log_output/manifests/
kubectl apply -f ping_pong/manifests/deployment.yaml -f ping_pong/manifests/service.yaml
# open http://localhost:8081 and http://localhost:8081/pingpong
```

## 📚 Exercises

### Chapter 2 — Kubernetes basics

- [1.1](https://github.com/GEB1303/KubernetesSubmissions/tree/1.1/log_output) — Getting started (Log output)
- [1.2](https://github.com/GEB1303/KubernetesSubmissions/tree/1.2/todo_app) — The project, step 1
- [1.3](https://github.com/GEB1303/KubernetesSubmissions/tree/1.3/log_output) — Declarative approach
- [1.4](https://github.com/GEB1303/KubernetesSubmissions/tree/1.4/todo_app) — The project, step 2
- [1.5](https://github.com/GEB1303/KubernetesSubmissions/tree/1.5/todo_app) — The project, step 3
- [1.6](https://github.com/GEB1303/KubernetesSubmissions/tree/1.6/todo_app) — The project, step 4 (NodePort)
- [1.7](https://github.com/GEB1303/KubernetesSubmissions/tree/1.7/log_output) — External access with Ingress
- [1.8](https://github.com/GEB1303/KubernetesSubmissions/tree/1.8/todo_app) — The project, step 5 (Ingress)
- [1.9](https://github.com/GEB1303/KubernetesSubmissions/tree/1.9/ping_pong) — More services (shared Ingress: [log_output/manifests](https://github.com/GEB1303/KubernetesSubmissions/tree/1.9/log_output/manifests))
- [1.10](https://github.com/GEB1303/KubernetesSubmissions/tree/1.10/log_output) — Even more services (two containers sharing an emptyDir volume)
- [1.11](https://github.com/GEB1303/KubernetesSubmissions/tree/1.11) — Persisting data (ping-pong and Log output share a PersistentVolume: [volumes/](https://github.com/GEB1303/KubernetesSubmissions/tree/1.11/volumes))

## 📈 Progress

- ✅ Chapter 1 — Getting started
- 🔄 Chapter 2 — Kubernetes basics (exercises 1.1–1.11 completed)
- ⏳ Chapters 3–5 — Including Google Kubernetes Engine (GKE)

---
👤 **Gabriel Echegollen** · [GitHub](https://github.com/GEB1303)
- [1.12](https://github.com/GEB1303/KubernetesSubmissions/tree/1.12/todo_app)
- [1.13](https://github.com/GEB1303/KubernetesSubmissions/tree/1.13/todo_app)
- [2.1](https://github.com/GEB1303/KubernetesSubmissions/tree/2.1) (ping-pong y log-output conectados por HTTP)
