#!/usr/bin/env bash
set -euo pipefail

kubectl apply -f apps/juice-shop/namespace.yaml
kubectl apply -f security/rbac/sa.yaml
kubectl apply -f apps/juice-shop/deployment.yaml
kubectl apply -f apps/juice-shop/service.yaml

kubectl -n juice rollout status deploy/juice-shop --timeout=180s
echo "[OK] Juice Shop up -> http://localhost:30080"
