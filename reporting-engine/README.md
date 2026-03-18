# 📊 Reporting Engine

**Automated Executive Reporting System**

Motor modular para generar informes ejecutivos en **PDF**, **Excel** y **PPTX** a partir de fuentes estructuradas (CSV / Excel). Diseñado para ser **reutilizable**, **configurable por cliente** y **extensible** sin tocar el core.

## ✅ Qué resuelve

- Ingesta automática de datos estructurados.
- Validación y limpieza consistente.
- Cálculo de KPIs repetibles.
- Render de artefactos listos para distribución.
- Versionado por ejecución (run_id).

## 🧱 Arquitectura

Capas principales:

- **Core**: pipeline, validación, KPIs, logging.
- **Renderers**: PDF, XLSX, PPTX.
- **Client Layer**: YAML, branding, templates, reportes.
- **Admin UI**: panel de carga y ejecución en navegador.

Cada **reporte** es un módulo aislado que:

- Define datasets.
- Calcula métricas.
- Genera narrativa.
- Llama a renderers.

## 🗂️ Estructura del proyecto

```
reporting-engine/
  src/
    core/
      contracts/
      pipeline/
      util/
    datasources/
    renderers/
  clients/
    <client_id>/
      config/
      templates/
      reports/
  input/
  output/
  ui/
```

## 🧪 Requisitos

- Node.js >= 18
- npm >= 9
- Playwright (Chromium)

Links útiles:

- Node.js: https://nodejs.org/
- Playwright: https://playwright.dev/
- ExcelJS: https://www.npmjs.com/package/exceljs
- Chart.js: https://www.chartjs.org/

## 🚀 Instalación

```bash
npm install
npx playwright install chromium
```

## ▶️ Ejecución por CLI

```bash
npm run report -- --client acme --report sales_monthly --period 2026-02
```

Salida:

```
output/<client>/<report>/<YYYY-MM-DD>_<run_id>/
```

Cada ejecución genera:

- `report.pdf`
- `report.xlsx`
- `report.pptx`
- `charts/*.png`

## 🖥️ Panel Admin (React + Vite)

Modo pensado para uso **offline** en el navegador con descarga clásica.

### 1) Levantar backend

```bash
npm run server
```

Servidor en:

```
http://localhost:4173
```

### 2) Levantar UI en modo dev

```bash
npm run ui:dev
```

UI en:

```
http://localhost:5173
```

### 3) Build de UI (opcional)

```bash
npm run ui:build
```

El backend sirve la UI compilada desde `ui/dist`.

### 4) Modo producción (recomendado)

```bash
npm run start
```

Luego abrir:

```
http://localhost:4173
```

### 5) Script de arranque (no técnico)

Linux/macOS:

```bash
./start.sh
```

Windows:

```bat
start.bat
```

### Inputs del panel

- Archivo CSV/XLSX.
- Reporte.
- Periodo.
- Salidas (`pdf`, `xlsx`, `pptx`).

Los archivos subidos se guardan en:

```
input/<client>/
```

Los reportes se generan en:

```
output/<client>/<report>/<YYYY-MM-DD>_<run_id>/
```

## 🔄 Workflow de trabajo

1. **Crear cliente**
- Carpeta: `clients/<client_id>/`
- Config: `clients/<client_id>/config/report.yaml`
- Templates: `clients/<client_id>/templates/pdf/` y `clients/<client_id>/templates/pptx/`
- Reporte: `clients/<client_id>/reports/<report_id>/report.ts`

2. **Definir datasets y mappings**
- Declarar `datasets` en YAML.
- Mapear columnas crudas a columnas normalizadas.

3. **Definir KPIs y narrativa**
- KPIs declarativos en YAML.
- Narrativa mínima en el reporte (bullets o summary).

4. **Ejecutar**
- CLI o UI con parámetros de cliente, reporte y período.

5. **Validar outputs**
- Revisar `output/<client>/<report>/<run_id>/`.
- Ajustar templates si es necesario.

## 🧩 Esquema de configuración (YAML)

El contrato está definido en `src/core/contracts/reportConfig.ts`.

Ejemplo mínimo:

```yaml
title: Reporte Comercial Mensual
brand:
  company_name: ACME Corp
  primary_color: "#0E4C92"
  logo_path: "clients/acme/templates/assets/logo.png"

datasets:
  sales:
    path: "input/acme/sales_2026_02.csv"
    format: "csv"
    mapping:
      date: ["date", "fecha", "day"]
      amount: ["amount", "monto", "total"]
      customer: ["customer", "cliente"]
      segment: ["segment", "segmento"]

kpis:
  - key: revenue
    label: Ingresos
    op: sum
    field: amount
  - key: orders
    label: Ordenes
    op: count
    field: amount

outputs: ["pdf", "xlsx", "pptx"]
```

## 🧠 Contrato de reporte

Cada reporte implementa un `run` con contexto:

- `clientId`
- `params` (por ejemplo `period`)
- `artifactsDir`
- `config` (YAML validado)

Pipeline recomendado:

- `ingest` → `mapping` → `validate` → `compute` → `render`.

## 🔐 Seguridad (single-tenant)

- **Panel local**: corre en la máquina del cliente.
- **Sin multi‑tenant**: no hay aislamiento entre clientes porque solo existe uno.
- Si se habilita multi‑cliente, es obligatorio:
  - Autenticación y sesiones.
  - Separación estricta de carpetas.
  - Auditoría de accesos.

## 🛠️ Roadmap sugerido

- Scheduler (cron) + notificaciones.
- Cola de trabajos (BullMQ + Redis).
- API REST.
- Multi-tenant real.
- Firma digital de PDF.

## 📜 Licencia

Definir según estrategia:

- MIT (open core)
- Licencia propietaria (SaaS privado)
- Dual license

## 💬 Contacto / Soporte

Definir responsable técnico y proceso de mantenimiento.
