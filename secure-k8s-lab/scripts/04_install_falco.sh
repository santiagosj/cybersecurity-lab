#!/usr/bin/env bash
set -euo pipefail

helm repo add falcosecurity https://falcosecurity.github.io/charts
helm repo update

kubectl create ns falco --dry-run=client -o yaml | kubectl apply -f -

helm upgrade --install falco falcosecurity/falco \
  -n falco \
  -f security/falco/values.yaml

kubectl -n falco rollout status daemonset/falco --timeout=300s || true
echo "[OK] Falco installed. Logs: kubectl -n falco logs -l app.kubernetes.io/name=falco -f"
