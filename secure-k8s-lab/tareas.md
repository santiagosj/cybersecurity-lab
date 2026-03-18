
# Actividades

1) Lab educativo: recorrer el flujo completo del lab
   - Validar prerequisitos y levantar el cluster (kind + Calico)
   - Desplegar Juice Shop y verificar acceso web en http://localhost:30080
   - Aplicar RBAC + NetworkPolicies y observar cambios
   - Instalar Falco y revisar eventos básicos

Status: Pending

2) Lab educativo: entender defensa en profundidad
   - Comparar "default allow" vs "default deny" en network policies
   - Probar egress permitido solo para DNS
   - Revisar cómo el ServiceAccount sin token reduce superficie de ataque

Status: Pending

3) Lab recreativo: reto de explotación controlada
   - Completar 3-5 desafíos básicos de Juice Shop
   - Documentar qué vulnerabilidad explotaste y qué impacto tuvo
   - Ver si Falco registra actividad sospechosa

Status: Pending

4) Lab recreativo: simulación de incidente
   - Ejecutar un "kubectl exec" y observar alertas
   - Intentar conexiones externas desde el pod y confirmar bloqueo
   - Tomar notas como si fuera un reporte post-incidente

Status: Pending

  Objetivo del lab
  Construir y documentar un **modelo de amenazas** del stack actual (kind + Calico + Juice Shop + RBAC + NetworkPolicies + Falco), 
  y validarlo con pruebas controladas.

  Estructura recomendada

  1. Crear carpeta para el lab.
     docs/labs/threat-modeling/
Status: Done

  2. Crear estos archivos iniciales.
     docs/labs/threat-modeling/README.md
     docs/labs/threat-modeling/01_scope.md
     docs/labs/threat-modeling/02_dfd.md
     docs/labs/threat-modeling/03_threats.md
     docs/labs/threat-modeling/04_mitigations.md
     docs/labs/threat-modeling/05_validation.md

  Paso a paso del lab

  1. Definir alcance (01_scope.md)
     Incluye:

  - Componentes en scope: cluster kind, namespace juice, Juice Shop, Calico, RBAC, NetworkPolicies, Falco.
  - Fuera de scope: host Kali, Docker daemon, red externa del host.
  - Suposiciones: local-only, sin internet pública, sin usuarios reales.

  2. Inventario de activos (al final de 01_scope.md)
     Lista de activos con impacto si se comprometen:

  - Datos de la app (credenciales demo, sesiones).
  - Cluster API y ServiceAccount.
  - Configuración de red (NetworkPolicies).
  - Logs y alertas Falco.

  3. DFD y límites de confianza (02_dfd.md)
     Describe flujos principales:

  - Usuario → Ingress/Service → Pod Juice Shop.
  - Pod → DNS.
  - Falco DaemonSet → logs.
    Indica límites de confianza:
  - Entre usuario y cluster.
  - Entre namespace juice y falco.
  - Entre Pod y API Server (RBAC).

  4. Identificar amenazas (STRIDE) (03_threats.md)
     Para cada flujo y componente, aplica STRIDE:

  - Spoofing: uso indebido de SA token.
  - Tampering: modificación de políticas o manifests.
  - Repudiation: falta de trazabilidad en logs.
  - Information disclosure: fuga de datos en logs.
  - Denial of Service: saturar DNS o API.
  - Elevation of Privilege: pod con permisos excesivos.

  5. Mapear mitigaciones (04_mitigations.md)
     Relaciona cada amenaza con controles existentes:

  - RBAC mínimo.
  - NetworkPolicies deny-all + DNS allow.
  - Falco para detección runtime.
    Y añade brechas reales:
  - Falta de Pod Security Standards.
  - Falta de OPA/Kyverno.
  - Falta de escaneo de imágenes.

  6. Validación práctica (05_validation.md)
     Diseña pruebas para validar amenazas y controles:

  - Intentar kubectl exec y observar Falco.
  - Intentar salida a red desde Pod (bloqueo NetworkPolicy).
  - Intentar acceso a API Server con SA (limitado por RBAC).
    Cada prueba debe indicar:
  - Comando.
  - Resultado esperado.
  - Evidencia (log Falco o error kubectl).

  Plantillas cortas para arrancar rápido

  docs/labs/threat-modeling/README.md

  # Lab: Modelado de Amenazas

  Objetivo: aplicar STRIDE al stack del laboratorio y validar controles con pruebas prácticas.

  Orden recomendado:
  1. 01_scope.md
  2. 02_dfd.md
  3. 03_threats.md
  4. 04_mitigations.md
  5. 05_validation.md

  docs/labs/threat-modeling/01_scope.md

  # Alcance

  En scope:
  - kind cluster
  - namespace juice
  - Juice Shop
  - Calico CNI
  - RBAC
  - NetworkPolicies
  - Falco

  Fuera de scope:
  - host Kali
  - Docker daemon
  - red externa

  Suposiciones:
  - entorno local
  - usuarios de laboratorio

  Activos:
  - datos de la app
  - credenciales demo
  - kubeconfig y API Server
  - políticas de red
  - logs Falco

  Opcional: ejercicio extra
  Agregar una nueva amenaza y mitigación por cada control que no exista todavía (ej: Pod Security Standards).
 