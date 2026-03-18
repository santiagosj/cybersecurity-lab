# AWS Free Tier Hardening

## Proposito
Levantar un entorno AWS de laboratorio con una base segura de identidad, red y logging, manteniendo control de costos.

## Arquitectura
- Identidad: root protegido, usuarios y roles con minimo privilegio.
- Logging: CloudTrail multi-region y almacenamiento seguro de logs.
- Configuracion: AWS Config o controles manuales para compliance basico.
- Red: VPC simple con subredes y security groups restrictivos.
- Workloads: instancias o servicios minimamente expuestos y etiquetados.
- Supervision: hallazgos de configuracion y revisiones periodicas de costo.

## Flujo de trabajo
1. Proteger la cuenta root y crear identidades administrativas separadas.
2. Habilitar logging y definir bucket/retencion.
3. Desplegar la red base y reglas de acceso minimas.
4. Crear workloads de prueba y revisar exposicion real.
5. Auditar IAM, cifrado, puertos y configuraciones inseguras.
6. Corregir hallazgos y documentar remediaciones.
7. Revisar consumo mensual para no salir de Free Tier.

## Componentes recomendados
- IAM con MFA y roles.
- CloudTrail y, si aplica, Config.
- Terraform para dejar infraestructura reproducible.
- Checklist de costos y alarmas de billing.

## Criterios de exito
- No se usa root para operaciones diarias.
- Los logs de auditoria quedan habilitados y protegidos.
- La red y los permisos se mantienen en minimo privilegio.
