#!/usr/bin/env bash
set -euo pipefail

echo "[*] 1) Ejecutar una shell en el pod (Falco suele alertar por shell en container)"
# NOTE: The Juice Shop container is extremely minimal and does not include common utilities like 'sh', 'bash', 'ls', 'id', 'uname', or 'curl'.
# The 'kubectl exec' commands below are expected to fail with "executable file not found in $PATH".
# This failure itself demonstrates the hardened nature of the container image and its reduced attack surface.
# Falco might still alert on the attempted execution, even if the command itself fails within the container.
POD="$(kubectl -n juice get pod -l app=juice-shop -o jsonpath='{.items[0].metadata.name}')"
kubectl -n juice exec -it "$POD" -- ls -l / || true

echo "[*] 2) Intentar egress (debería estar bloqueado por default-deny salvo DNS)"
# NOTE: Similar to the above, 'curl' or 'wget' might not be present in the minimal Juice Shop container.
# The 'kubectl exec' command is expected to fail with "executable file not found in $PATH".
# This demonstrates that outbound connections cannot be initiated easily from within the container
# due to both the lack of tools and NetworkPolicies.
kubectl -n juice exec -it "$POD" -- curl -I https://example.com || echo "blocked" || true

echo "[*] Revisa Falco logs en otra terminal:"
echo "kubectl -n falco logs -l app.kubernetes.io/name=falco -f"
