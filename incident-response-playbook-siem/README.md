# Incident Response Playbook SIEM

## Proposito
Traducir alertas del SIEM en procedimientos operativos claros para reducir tiempos de triage y asegurar respuesta consistente.

## Arquitectura
- Fuente de activacion: reglas y alertas del SIEM.
- Capa de decision: severidad, contexto, criticidad del activo y umbrales.
- Orquestacion humana: analista, responsable tecnico y aprobador de contencion.
- Evidencia: logs, capturas, hashes, lineas de tiempo y tickets.
- Salida: acciones de contencion, recuperacion y lecciones aprendidas.

## Flujo de trabajo
1. Seleccionar escenarios prioritarios de incidente.
2. Mapear alertas del SIEM que disparan cada playbook.
3. Redactar triage inicial con preguntas y evidencia minima.
4. Definir contencion y erradicacion segun riesgo y activo.
5. Establecer criterios de escalamiento y tiempos objetivo.
6. Ejecutar tabletop o simulacion controlada.
7. Ajustar el playbook con hallazgos y nuevos indicadores.

## Componentes recomendados
- Plantillas Markdown versionadas.
- Matriz RACI para roles y aprobaciones.
- Integracion con dashboard o queries guardadas del SIEM.
- Registro de acciones y post-mortem.

## Criterios de exito
- Cada alerta prioritaria tiene un procedimiento asociado.
- Los responsables saben que evidencia reunir y cuando escalar.
- El playbook fue probado al menos una vez.
