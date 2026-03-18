# 🔐 Secure Kubernetes Lab (Portfolio Project)

A reproducible local Kubernetes security lab demonstrating **defense-in-depth** principles:

- Minimal RBAC permissions  
- Zero Trust NetworkPolicies  
- Runtime threat detection with Falco  
- Vulnerable workload simulation (OWASP Juice Shop)

This project is designed as a **hands-on security sandbox** to understand what happens when a container is compromised and how Kubernetes security controls mitigate risk.

## 🎯 Project Goals

This lab was built to demonstrate practical Kubernetes security fundamentals:

### ✅ 1. Secure Workload Deployment
Deploy a real vulnerable application inside a cluster.

### ✅ 2. Least Privilege Access Control (RBAC)
Reduce attack surface by enforcing minimal permissions.

### ✅ 3. Network Segmentation (NetworkPolicies)
Apply Zero Trust networking between pods.

### ✅ 4. Runtime Threat Detection (Falco)
Detect suspicious container behavior at syscall/kernel level.

## 🏗️ Architecture Overview

```bash
┌───────────────────────────────┐
│ Local Kubernetes Cluster │
│ kind + Calico CNI │
└──────────────┬────────────────┘
│
┌─────────▼───────────────┐
│ Namespace: juice │
│ OWASP Juice Shop │
│ - RBAC minimal SA │
│ - NetworkPolicies │
└─────────┬───────────────┘
│
┌─────────▼───────────────┐
│ Falco Runtime Security │
│ DaemonSet Monitoring │
│ Detects suspicious syscalls
└─────────────────────────┘
```

## 🔍 Why These Components?

### kind (Kubernetes in Docker)
- Fast, reproducible, ideal for local labs and CI pipelines
- Lightweight compared to Minikube

### Calico CNI
- Required because kind does **not enforce NetworkPolicies by default**
- Calico is widely used in production environments

### OWASP Juice Shop
- Intentionally vulnerable web application
- Provides realistic attack surface for testing controls

### NetworkPolicies
- Kubernetes networking is open by default
- Policies allow applying **Zero Trust segmentation**

### RBAC Minimal ServiceAccount
- Prevents over-privileged workloads
- Demonstrates least privilege enforcement

### Falco Runtime Detection
- Detects attacks that bypass preventive controls
- Monitors syscall behavior inside containers

# ✅ Requirements

This lab requires the following tools installed locally:

| Tool | Purpose |
|------|---------|
| Docker | Runs kind Kubernetes nodes |
| kubectl | Kubernetes CLI |
| kind | Local cluster creation |
| Helm | Falco installation |

## Install Prerequisites (Linux / Kali)

### Docker
```bash
sudo apt update
sudo apt install docker.io -y
sudo systemctl enable --now docker

# Add current user to the 'docker' group to avoid permission issues
sudo usermod -aG docker "$USER"

# IMPORTANT: You must log out and log back in (or restart your terminal) for the group changes to take effect.
# After logging back in, verify Docker is running and accessible:
docker ps
```

### kubectl
```bash
┌──(kali㉿kali)-[~]
└─$ curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100 55.8M  100 55.8M    0     0  25.3M      0  0:00:02  0:00:02 --:--:-- 25.3M
                                                                                                                                                                                                                                            
┌──(kali㉿kali)-[~]
└─$ curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl.sha256"
  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100    64  100    64    0     0    625      0 --:--:-- --:--:-- --:--:--   627
                                                                                                                                                                                                                                            
┌──(kali㉿kali)-[~]
└─$ echo "$(cat kubectl.sha256)  kubectl" | sha256sum --check
kubectl: OK
                                                                                                                                                                                                                                            
┌──(kali㉿kali)-[~]
└─$ sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl
                                                                                                                                                                                                                                            
┌──(kali㉿kali)-[~]
└─$ kubectl version --client
Client Version: v1.35.1
Kustomize Version: v5.7.1
```

### kind
```bash
[ $(uname -m) = x86_64 ] && curl -Lo ./kind https://kind.sigs.k8s.io/dl/v0.31.0/kind-linux-amd64
chmod +x ./kind
sudo mv ./kind /usr/local/bin/kind

kind version
```

### Helm
```bash
sudo apt install helm -y

helm version
```
## 🚀 Quick Start (Full Lab Execution)

### Clone the repository:
```bash
git clone https://github.com/your-user/secure-k8s-lab.git
cd secure-k8s-lab
chmod +x scripts/*.sh
```
### Step 0 — Check prerequisites
```bash
./scripts/00_prereqs.sh
```
### Step 1 — Create Kubernetes Cluster

```bash
# It's recommended to run this script with `sudo` to avoid Docker socket permission issues,
# especially after a fresh installation or if your user's `docker` group membership hasn't fully propagated.
# If you run it with `sudo`, the `kubeconfig` will be written to `/root/.kube/config`.
# You will need to copy it to your user's home directory for `kubectl` to work as your user.
# See "Post-cluster Creation" for details.

sudo ./scripts/01_cluster_up.sh
```

This will:

1- Create a kind cluster

2- Install Calico CNI

3- Enable NetworkPolicy enforcement

### Post-cluster Creation (Important for kubectl access)
If you ran `01_cluster_up.sh` with `sudo`, your `kubeconfig` will be in `/root/.kube/config`. To access the cluster with `kubectl` as your regular user, you need to copy it:
```bash
mkdir -p ~/.kube
sudo cp /root/.kube/config ~/.kube/config
sudo chown "$USER":"$USER" ~/.kube/config
chmod 600 ~/.kube/config
kubectl config use-context kind-secure-k8s-lab
```
Verify `kubectl` access:
```bash
kubectl get nodes
```

### Step 2 — Deploy Vulnerable Application

```bash
./scripts/02_deploy_app.sh
```

### Step 3 — Apply Security Controls
```bash
./scripts/03_apply_security.sh
```

This enables:

RBAC minimal permissions

Default deny-all NetworkPolicy

Allow DNS + ingress only

### Step 4 — Install Falco Runtime Detection

Before installing Falco, ensure its configuration is correct by updating `security/falco/values.yaml`.
This addresses common issues with driver loading and configuration.

Replace the *entire content* of `security/falco/values.yaml` with the following:
```yaml
falco:
  grpc:
    enabled: false

driver:
  kind: modern_ebpf

tty: true

falcosidekick:
  enabled: true
  webui:
    enabled: true
```

Then, proceed with the installation:
```bash
./scripts/04_install_falco.sh
```

Falco runs as a DaemonSet and monitors container syscalls.

View Falco logs:

```bash
kubectl -n falco logs -l app.kubernetes.io/name=falco -f
```

### Step 5 — Simulate Attacks + Observe Alerts
```bash
# NOTE: The Juice Shop container image is extremely minimal and does not include common shell utilities like 'sh', 'bash', 'ls', 'id', 'uname', 'curl', or 'wget'.
# The 'kubectl exec' commands within '05_demo_attacks.sh' are therefore expected to fail with "executable file not found in $PATH".
# This failure itself is a demonstration of the container image's hardened nature and its reduced attack surface.
# Falco might still alert on these attempted executions, even if the commands themselves fail within the container.
# If you wish to demonstrate interactive shell access, you might need to use a less hardened container image.

./scripts/05_demo_attacks.sh
```

This demonstrates:

Shell execution inside container (kubectl exec) - *Note: Expected to fail due to minimal image*

Blocked outbound traffic due to NetworkPolicy - *Note: Expected to fail due to minimal image, but still demonstrates network policy*

Falco detection events


## 🔐 Security Controls Summary
Control	Purpose
RBAC Least Privilege	Prevent privilege escalation
ServiceAccount token disabled	Reduce API access risk
Default Deny NetworkPolicy	Zero Trust baseline
DNS Allow Policy	Enable minimal resolution
Falco Runtime Detection	Detect suspicious behavior

## 📚 Key Learnings

During this project I reinforced:

Kubernetes is functional by default, not secure

NetworkPolicies require an enforcing CNI

Least privilege must be explicit (RBAC)

Runtime detection is essential for defense-in-depth

Prevention + Detection must coexist in modern DevSecOps

## 🛣️ Future Improvements

Possible extensions:

Add custom Falco rules for namespace-specific alerts

Enforce Pod Security Standards

Integrate OPA Gatekeeper / Kyverno

Add GitHub Actions CI validation pipeline

| Comando                          | Qué hace            |
| -------------------------------- | ------------------- |
| `kubectl get nodes`              | Lista nodes         |
| `kubectl get pods`               | Lista pods          |
| `kubectl get svc`                | Lista services      |
| `kubectl describe pod <name>`    | Detalle del pod     |
| `kubectl logs <pod>`             | Logs del contenedor |
| `kubectl exec -it <pod> -- bash` | Entrar al pod       |
