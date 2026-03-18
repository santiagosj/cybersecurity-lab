# Threat Intelligence Automation with Python

## Proposito
Automatizar la recoleccion, normalizacion y distribucion de indicadores para que otras plataformas del laboratorio puedan consumirlos sin procesamiento manual.

## Arquitectura
- Ingesta: clientes HTTP hacia APIs, feeds TXT/CSV/JSON o TAXII.
- Normalizacion: modelos Python para convertir datos heterogeneos a un esquema comun.
- Enriquecimiento: scoring, tags, fuente, fechas de expiracion y contexto.
- Persistencia opcional: archivos locales, SQLite o almacenamiento ligero.
- Exportacion: JSON, CSV, listas para firewall o integracion SIEM/MISP.
- Scheduling: cron, systemd timer o ejecucion manual.

## Flujo de trabajo
1. Elegir fuentes y tipos de IOC relevantes.
2. Implementar conectores separados por proveedor.
3. Validar y normalizar a un esquema comun.
4. Deduplicar, puntuar y descartar indicadores vencidos.
5. Exportar en el formato que consuma el siguiente sistema.
6. Ejecutar pruebas con datasets pequenos y revisar calidad.
7. Programar la ejecucion y monitorear fallos operativos.

## Componentes recomendados
- `httpx` o `requests` para integraciones.
- `pydantic` para validacion de esquema.
- Logging estructurado para trazabilidad.
- Archivo de configuracion externo para secretos y toggles.

## Criterios de exito
- El pipeline consume al menos dos fuentes reales.
- Los IOCs salen normalizados y sin duplicados obvios.
- Hay manejo de errores y observabilidad suficiente para operarlo.
