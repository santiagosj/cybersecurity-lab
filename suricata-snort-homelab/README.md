# Suricata / Snort Home Lab

## Proposito
Construir un laboratorio de deteccion de intrusiones que permita inspeccionar trafico de una red domestica o segmentada, comparar capacidad de deteccion entre motores y practicar tuning operativo.

## Arquitectura
- Fuente de trafico: equipos del laboratorio, servicios vulnerables de prueba y estaciones de usuario.
- Punto de captura: mirror/SPAN del switch, TAP de red o firewall virtual con trafico redirigido.
- Sensor: una VM Linux con Suricata como motor principal y Snort como referencia comparativa.
- Capa de reglas: ET Open, reglas locales y supresiones para ruido conocido.
- Capa de observabilidad: `eve.json`, syslog y visualizacion en EveBox, Kibana o consola.
- Consumidores: analista del laboratorio, playbooks de respuesta e integracion eventual con SIEM.

## Flujo de trabajo
1. Definir el segmento y el trafico esperado.
2. Preparar el sensor con interfaces, actualizacion de reglas y outputs.
3. Capturar trafico legitimo para construir una linea base.
4. Ejecutar pruebas controladas con herramientas de escaneo o PCAPs.
5. Revisar alertas, clasificar falsos positivos y ajustar tuning.
6. Formalizar reglas custom para activos y amenazas especificas del lab.
7. Documentar hallazgos, cobertura y pasos de respuesta.

## Componentes recomendados
- Suricata para inspeccion y salida estructurada.
- Snort para comparar firmas o comportamiento.
- Firewall o switch administrable para derivar trafico.
- EveBox/Kibana para consulta de eventos.
- Kali o una VM ofensiva controlada para generar pruebas.

## Criterios de exito
- El sensor ve el trafico esperado sin degradacion critica.
- Las alertas de prueba se generan y quedan registradas.
- Existe un set minimo de reglas custom y exclusiones justificadas.
- El proceso de triage y ajuste queda documentado.
