# Entrega P3 · Avance 3 del Proyecto Final

- **Estudiante:** Cayetano Castillo Ruiz
- **Caso:** Vulnerabilidades públicas PHP2Shell y el rol documentado de la IA (`CVE-2026-109618`, `CVE-2026-109619`, `CVE-2026-115560`)
- **Versión del informe:** `v0.4` (9 de diciembre de 2026)
- **Recuento oficial (`informe.md`):** 7.707 palabras en el cuerpo (apartados 1 a 10; resumen ejecutivo incluido en el cuerpo: 533 palabras), obtenido con `node proyecto-final/contar-palabras.mjs entregas/castilloCayetano/PF/P3/informe.md` (límite en P3: 8.000 palabras; resumen ejecutivo ≤ 600 palabras)

## Contenido de esta entrega

- [`informe.md`](./informe.md): Borrador completo del informe de inteligencia en versión `v0.4` con Resumen ejecutivo, resolución técnica de los avisos `GHSA` sobre `PHP_SESSION_UPLOAD_PROGRESS`, análisis cerrado (`PI-01` a `PI-03` y explicaciones `E-01`/`E-02`), tabla definitiva de amenazas y MITRE ATT&CK, evaluación de confianza y limitaciones (`V-01` a `V-05`), recomendaciones priorizadas (`R-01` a `R-05`) y Anexos A–E.
- [`seguimiento.md`](./seguimiento.md): Hoja de seguimiento con estado cerrado de las preguntas, correcciones aplicadas, aplicación de los 8 temas y revisión de la entrega.
- [`registro-ia.md`](./registro-ia.md): Declaración de ausencia de uso de IA en `P3`.
- Carpeta [`registros/`](./registros/):
  - [`fuentes.csv`](./registros/fuentes.csv): Registro completo de las seis fuentes (`F-01` a `F-06`), sus dependencias y valoración de fiabilidad y credibilidad.
  - [`bitacora.csv`](./registros/bitacora.csv): Histórico continuo de consultas y contrastes documentales (`P1`–`P3`).
  - [`hallazgos.csv`](./registros/hallazgos.csv): Matriz cerrada de hallazgos `H-01` a `H-06` vinculados a recomendaciones `R-01` a `R-05`.
  - [`integridad.csv`](./registros/integridad.csv): Huellas `SHA-256` y `MD5` de las siete evidencias locales (`EV-01` a `EV-07` conservadas en `P2/recursos/`).