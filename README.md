# Production Node.js App

A production-grade Express.js REST API with structured logging, rate limiting, security headers, graceful shutdown, and full Kubernetes support.

## Project Structure
```
src/
├── config/        # App configuration (env vars)
├── controllers/   # Route handler logic
├── middleware/    # requestId, errorHandler, notFound
├── routes/        # Express router definitions
├── utils/         # Winston logger
├── app.js         # Express app setup
└── server.js      # HTTP server + graceful shutdown
k8s/
├── namespace.yaml
├── configmap.yaml
├── deployment.yaml  # 3 replicas, rolling update, probes, resource limits
├── service.yaml
└── hpa.yaml         # Auto-scaling 2–10 pods
```

## API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | App info |
| GET | `/api/v1/health/live` | Liveness probe |
| GET | `/api/v1/health/ready` | Readiness probe |
| GET | `/api/v1/health/info` | App metrics & info |
| GET | `/api/v1/items` | List all items |
| GET | `/api/v1/items/:id` | Get item by ID |
| POST | `/api/v1/items` | Create item `{name, price}` |
| PUT | `/api/v1/items/:id` | Update item |
| DELETE | `/api/v1/items/:id` | Delete item |

---

## 1. Run Locally
```bash
cp .env.example .env
npm install
npm start
# Visit http://localhost:8080
```

---

## 2. Docker

### Build
```bash
docker build -t production-node-app:latest .
```

### Run
```bash
docker run -d \
  -p 8080:8080 \
  --name production-node-app \
  -e NODE_ENV=production \
  production-node-app:latest

# Test
curl http://localhost:8080/api/v1/health/live
curl http://localhost:8080/api/v1/items
```

### Push to Docker Hub
```bash
docker tag production-node-app:latest <your-username>/production-node-app:latest
docker push <your-username>/production-node-app:latest
```

---

## 3. Kubernetes (kubectl)

> Update the `image:` field in `k8s/deployment.yaml` with your Docker Hub username.

```bash
# 1. Create namespace
kubectl apply -f k8s/namespace.yaml

# 2. Apply all manifests
kubectl apply -f k8s/

# 3. Watch pods
kubectl get pods -n prod-app -w

# 4. Get service URL
kubectl get svc -n prod-app

# 5. Test (replace <EXTERNAL-IP>)
curl http://<EXTERNAL-IP>/api/v1/health/info
curl http://<EXTERNAL-IP>/api/v1/items

# 6. View logs
kubectl logs -l app=production-node-app -n prod-app -f

# 7. Check HPA scaling
kubectl get hpa -n prod-app

# 8. Rolling update (after pushing new image)
kubectl rollout restart deployment/production-node-app -n prod-app
kubectl rollout status deployment/production-node-app -n prod-app

# 9. Teardown
kubectl delete namespace prod-app
```

## Production Features
- **Helmet** — HTTP security headers
- **Rate limiting** — 100 req / 15 min per IP
- **Compression** — gzip responses
- **Winston** — structured JSON logging
- **Request IDs** — X-Request-Id on every response
- **Graceful shutdown** — SIGTERM / SIGINT handled
- **Non-root container** — runs as UID 1000
- **Multi-stage Dockerfile** — minimal final image
- **Resource limits** — CPU & memory requests/limits
- **HPA** — auto-scales 2–10 pods on CPU/memory
- **Rolling updates** — zero-downtime deploys
- **Liveness & Readiness probes** — proper health gates
