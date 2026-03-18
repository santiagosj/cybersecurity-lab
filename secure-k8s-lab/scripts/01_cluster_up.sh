#!/usr/bin/env bash
set -euo pipefail

CLUSTER_NAME="secure-k8s-lab"

kind create cluster --name "$CLUSTER_NAME" --config cluster/kind-config.yaml --image kindest/node:v1.30.4

# Instalar Calico (NetworkPolicy real)
kubectl apply -f https://raw.githubusercontent.com/projectcalico/calico/v3.27.2/manifests/calico.yaml

kubectl wait --for=condition=Ready nodes --all --timeout=180s
kubectl -n kube-system wait --for=condition=Ready pods --all --timeout=300s

echo "[OK] Cluster up: kind/$CLUSTER_NAME + Calico"
