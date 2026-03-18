# Wazuh Home SIEM

## Proposito
Centralizar telemetria de seguridad de equipos reales del laboratorio para deteccion, inventario y analisis de incidentes.

## Arquitectura
- Nodos gestionados: endpoints Windows, Linux y servidores caseros.
- Agentes: Wazuh agent en cada host, Sysmon en Windows y auditoria reforzada en Linux.
- Plano central: Wazuh manager para reglas, correlacion y recepcion de eventos.
- Almacenamiento y busqueda: Wazuh indexer con retencion segun capacidad del lab.
- Visualizacion: Wazuh dashboard para consultas, alertas y paneles.
- Integraciones: ingest de vulnerabilidades, FIM, inventario y posibles feeds externos.

## Flujo de trabajo
1. Desplegar la plataforma central y validar salud del stack.
2. Registrar hosts prioritarios y etiquetarlos por rol.
3. Habilitar telemetria adicional para mejorar fidelidad.
4. Verificar que eventos relevantes lleguen al manager e indexer.
5. Construir dashboards y alertas para casos de uso concretos.
6. Ejecutar simulaciones basicas y confirmar detecciones.
7. Ajustar retencion, reglas y onboarding de nuevos sistemas.

## Componentes recomendados
- Wazuh all-in-one para un laboratorio pequeno.
- Sysmon con una configuracion conocida para Windows.
- Reglas de auditd o journald reforzadas para Linux.
- Dashboards por autenticacion, integridad, procesos y red.

## Criterios de exito
- Dos o mas agentes reportan con datos utiles.
- Los casos de uso elegidos generan alertas verificables.
- Existe un procedimiento reproducible de onboarding y tuning.
