# Simple Node.js App

A minimal Express.js server for Docker & Kubernetes deployment practice.

## Endpoints
| Route | Description |
|---|---|
| `GET /` | Returns hello message + hostname |
| `GET /health` | Health check |
| `GET /greet/:name` | Greet by name |

---

## 1. Run Locally
```bash
npm install
npm start
# Visit http://localhost:3000
```

---

## 2. Docker

### Build
```bash
docker build -t simple-node-app:latest .
```

### Run
```bash
docker run -d -p 3000:3000 --name simple-node-app simple-node-app:latest
# Visit http://localhost:3000
```

### Push to Docker Hub (needed for kubectl)
```bash
docker tag simple-node-app:latest <your-username>/simple-node-app:latest
docker push <your-username>/simple-node-app:latest
```

---

## 3. Kubernetes (kubectl)

> Update the image field in `k8s-deployment.yaml` with your Docker Hub username before applying.

```bash
# Apply deployment + service
kubectl apply -f k8s-deployment.yaml

# Watch pods come up
kubectl get pods -w

# Get service URL (for LoadBalancer)
kubectl get svc simple-node-app-svc

# View logs
kubectl logs -l app=simple-node-app

# Delete everything
kubectl delete -f k8s-deployment.yaml
```
