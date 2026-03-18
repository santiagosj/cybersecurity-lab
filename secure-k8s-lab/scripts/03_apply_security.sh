#!/usr/bin/env bash
set -euo pipefail

kubectl apply -f security/rbac/role.yaml
kubectl apply -f security/rbac/rolebinding.yaml

kubectl apply -f security/networkpolicies/default-deny.yaml
kubectl apply -f security/networkpolicies/allow-dns.yaml
kubectl apply -f security/networkpolicies/allow-ingress-to-app.yaml

echo "[OK] RBAC + NetworkPolicies applied"
