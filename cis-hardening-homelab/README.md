# CIS Hardening Homelab

## Proposito
Aplicar una linea base de seguridad reproducible sobre los sistemas del laboratorio, priorizando controles CIS que reduzcan superficie de ataque sin romper operacion.

## Arquitectura
- Inventario: lista de activos con sistema operativo, rol y criticidad.
- Fuente normativa: CIS Benchmarks correspondientes a cada plataforma.
- Motor de assessment: Lynis, OpenSCAP u otra herramienta equivalente.
- Automatizacion: Ansible, Bash o PowerShell con configuracion versionada.
- Evidencia: reportes previos y posteriores, excepciones y rollback.

## Flujo de trabajo
1. Inventariar activos y agruparlos por rol.
2. Seleccionar el benchmark aplicable y priorizar controles.
3. Ejecutar una linea base inicial y guardar evidencia.
4. Implementar hardening en bloques pequenos y reversibles.
5. Volver a evaluar, comparar desviaciones y registrar excepciones.
6. Pasar los cambios a automatizacion para reaplicacion futura.
7. Revisar periodicamente el baseline y nuevas incompatibilidades.

## Componentes recomendados
- Benchmarks CIS oficiales.
- OpenSCAP o Lynis para validacion.
- Playbooks Ansible por sistema operativo.
- Matriz de excepciones para controles no aplicables.

## Criterios de exito
- Cada host tiene baseline y estado de cumplimiento visible.
- Los cambios son repetibles y con rollback claro.
- Las excepciones estan justificadas y documentadas.
