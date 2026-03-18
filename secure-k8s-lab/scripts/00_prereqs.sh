#!/usr/bin/env bash
set -euo pipefail

echo "==============================================="
echo " 🔍 Secure Kubernetes Lab — Prerequisites Check"
echo "==============================================="
echo

# List of required commands
REQUIRED_TOOLS=("docker" "kubectl" "kind" "helm" "git" "curl")

echo "[*] Checking required tools..."
echo

for tool in "${REQUIRED_TOOLS[@]}"; do
  if ! command -v "$tool" >/dev/null 2>&1; then
    echo "❌ Missing tool: $tool"
    echo "   Please install it before continuing."
    exit 1
  else
    echo "✅ Found: $tool"
  fi
done

echo
echo "[OK] All required binaries are installed."
echo

# Check Docker daemon
echo "[*] Checking Docker daemon..."

if ! docker info >/dev/null 2>&1; then
  echo "❌ Docker is installed but NOT running."
  echo
  echo "👉 Fix with:"
  echo "   sudo systemctl start docker"
  echo "   sudo systemctl enable docker"
  exit 1
else
  echo "✅ Docker is running."
fi

echo
echo "[*] Checking Kubernetes client connectivity..."

if ! kubectl version --client >/dev/null 2>&1; then
  echo "❌ kubectl is installed but not working properly."
  exit 1
else
  echo "✅ kubectl is working."
fi

echo
echo "==============================================="
echo " ✅ Prerequisites satisfied. Ready to run lab!"
echo "==============================================="
echo
echo "Next step:"
echo "   ./scripts/01_cluster_up.sh"
echo
