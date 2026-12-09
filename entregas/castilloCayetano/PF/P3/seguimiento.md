# PF · Seguimiento del proyecto

- **Estudiante:** Cayetano Castillo Ruiz
- **Caso y título:** Análisis de las vulnerabilidades PHP2Shell y el rol documentado de la IA (`CVE-2026-109618`, `CVE-2026-109619` y `CVE-2026-115560`)
- **Hito:** P3 (Avance 3 · Borrador completo del informe para revisión)
- **Fecha y versión del informe:** 9 de diciembre de 2026, `v0.4`
- **Alcance aprobado:** Propuesta `PF-TEMA` (`v0.2`) aprobada condicionalmente el 23/11/2026 y subsanada en `P1` (`v0.2`, 27/11/2026): caso de vulnerabilidades públicas, recolección exclusivamente pasiva en fuentes abiertas (`TLP:CLEAR`), exclusión de escaneos activos y de descarga/apertura de código PoC, y corte de información el 30 de noviembre de 2026 a las 23:59 (`Europe/Madrid`).
- **Canal autorizado:** Pull request público en el repositorio de la asignatura.
- **Número de palabras del cuerpo y método de recuento:** 7.707 palabras en el cuerpo (apartados 1 a 10; resumen ejecutivo incluido en el cuerpo: 533 palabras), medido con `node proyecto-final/contar-palabras.mjs entregas/castilloCayetano/PF/P3/informe.md` (máximo en P3: 8.000 palabras; resumen ejecutivo ≤ 600 palabras).
- **Referencia de la entrega y versión:** Rama `pf-p3` · Borrador completo `v0.4` (`entregas/castilloCayetano/PF/P3/`).

## Estado de las preguntas

| Pregunta | Qué puede responderse ya | Evidencias | Información pendiente | Próximo paso permitido |
|---|---|---|---|---|
| **PI-01** | **Respondida y cerrada:** El uso de IA (*Wiz Atlas*, *Gemini 4 Argon*, *GPT-5.6 Sol*) en el descubrimiento de `CVE-2026-109618` y `CVE-2026-109619` procede de una única cadena trazable (`F-06`, citada por `F-05`), con autoría humana/organizativa corroborada por `F-01` (`@sagitzadik-wiz`, `@amyb-oai`), pero sin auditoría externa ni trazas reproducibles (`Confianza Media`). En cambio, `CVE-2026-115560` es un desajuste de serializador de sesión reportado por siete investigadores distintos sin vínculo documental con IA (`Confianza Alta`). | `H-03`, `H-04` (`F-01`, `F-04`, `F-05`, `F-06`; `EV-01`, `EV-05`, `EV-06`, `EV-07`) | No existen auditorías independientes de los modelos citados por `F-06` ni declaraciones de los siete reportadores de `CVE-2026-115560` hasta el corte del 30/11/2026; esta limitación queda explícita en `V-04`. | Revisión en clase y consolidación final en `FINAL/informe.md` (`v1.0`). |
| **PI-02** | **Respondida y cerrada:** Explotación activa confirmada para `CVE-2026-109618` y `CVE-2026-109619` por inclusión en CISA KEV (`F-02`, 26/10/2026) y tráfico de ataque observado (`F-05`), con mayor exposición demostrada en `Apache mod_php` frente a `PHP-FPM` (`F-01`, `F-05`). No consta explotación activa ni inclusión en KEV para `CVE-2026-115560`. | `H-02`, `H-05` (`F-01`, `F-02`, `F-05`, `F-06`; `EV-01`, `EV-02`, `EV-03`, `EV-06`, `EV-07`) | Ausencia de telemetría real de porcentaje de servidores comprometidos y de IoCs de red verificados (`V-01`, `V-05`), suplida mediante detección comportamental en proceso, HTTP y registros (`B-01` a `B-05`). | Revisión en clase y consolidación final en `FINAL/informe.md` (`v1.0`). |
| **PI-03** | **Respondida y cerrada:** Actualizar PHP (`>= 8.2.36`, `8.3.37`, `8.4.28`, `8.5.13` o `8.6.0`) es la única solución completa (`F-01`, `F-02`, `F-04`, `F-05`). Las directivas `php.ini` (`memory_limit=-1`, `session.upload_progress.enabled=0`) y los filtros WAF son contención parcial con riesgos operativos (agotamiento de RAM, fallo `mmap()` con `RLIMIT_AS`/`RLIMIT_DATA` y bypass si hay acceso directo al origen). | `H-01`, `H-06` (`F-01`, `F-02`, `F-04`, `F-05`; `EV-01`, `EV-05`, `EV-06`) | Cuantificación específica del impacto en memoria de `memory_limit=-1` según la carga de trabajo de cada aplicación, tratada mediante validación previa en `R-02`. | Revisión en clase y consolidación final en `FINAL/informe.md` (`v1.0`). |

## Correcciones y decisiones

| Hito o fecha | Observación recibida o problema detectado | Cambio realizado y motivo | Apartado o registro | Estado |
|---|---|---|---|---|
| `P1` · 23/11/2026 | Siete observaciones de revisión sobre `P1` (`v0.1`): enlaces simulados, registros faltantes, exportaciones IA locales, condición de parada, exclusión de PoCs, separación de Snyk/Sygnia y uso de `contar-palabras.mjs`. | Aplicados los siete ajustes en `P1` (`v0.2`, 27/11/2026) y arrastrados a `P2` y `P3`. | `TEMA/propuesta.md`, `P1/`, `P2/` y `P3/` | Aplicado |
| `P2` · 27/11/2026 | Discrepancia aparente entre fuentes secundarias (`F-04`, `F-05`, `F-06`) sobre el papel del parámetro `PHP_SESSION_UPLOAD_PROGRESS` en `CVE-2026-109618` frente a `CVE-2026-109619`. | Resuelta en `P3` (`v0.4`) contrastando los textos íntegros de `GHSA-w8hw-w9fx-j79w` (OOM multipart sin `upload_progress`), `GHSA-6wmf-4rv5-p3rp` (dos consumidores: INI y `upload_progress`) y `GHSA-658j-r8rw-q6mx` (desajuste de serializador en `upload_progress`). | `P3/informe.md` (Apartados 6 y 7) | Aplicado |
| `P3` · 09/12/2026 | Primer borrador completo de `P3/informe.md` (`v0.4`) alcanzaba 8.302 palabras en el cuerpo, superando en 302 palabras el tope de 8.000 de P3. | Sintetizadas repeticiones internas entre tablas y texto en los Apartados 7 y 10 sin eliminar datos ni evidencias, reduciendo el cuerpo a 7.707 palabras (resumen ejecutivo: 533 palabras). | `P3/informe.md` (Apartados 7 y 10) | Aplicado |

## Cambios de alcance

| Fecha | Cambio propuesto | Por qué hace falta | Aprobación y condiciones | Versión a la que se aplica |
|---|---|---|---|---|
| 09/11/2026 → 23/11/2026 | Delimitar el objeto a las vulnerabilidades públicas PHP2Shell y su ciclo, fijar modalidad *caso de vulnerabilidades públicas*, establecer corte el 30/11/2026 23:59 (`Europe/Madrid`) y excluir acceso a repositorios PoC. | Adecuar la investigación a los requisitos metodológicos, legales y OPSEC de la asignatura. | Aprobado condicionalmente el 23/11/2026 y subsanado el 27/11/2026. | `v0.2` (`P1`), `v0.3` (`P2`), `v0.4` (`P3`) |

*Un cambio pendiente de aprobación no se ejecuta.*

## Trabajo realizado en clase y entre sesiones

| Fecha | Trabajo realizado | Resultado propio que se puede revisar | Archivo o referencia |
|---|---|---|---|
| 09/11/2026 | Formulación de propuesta inicial y primer avance `v0.1`. | Estructura base de propuesta e informe. | `TEMA/propuesta.md`, `P1/informe.md` (`v0.1`) |
| 27/11/2026 | Subsanación de `P1` (`v0.2`) y desarrollo completo de `P2` (`v0.3`): recolección pasiva en Opera GX, incorporación de Wiz Research (`F-06`), preservación de 7 PDFs locales con huellas SHA-256/MD5 (`EV-01` a `EV-07`), cronología de 4 fechas y análisis provisional. | Entregas `P1` (`v0.2`) y `P2` (`v0.3`, 3.923 palabras) con registros CSV y evidencias preservadas. | `P1/`, `P2/` (`fuentes.csv`, `bitacora.csv`, `hallazgos.csv`, `integridad.csv`, `recursos/`) |
| 09/12/2026 | Cierre del borrador completo `P3` (`v0.4`): redacción del Resumen ejecutivo, resolución técnica de los tres avisos `GHSA`, cierre de análisis y explicaciones alternativas, tabla definitiva de amenazas y MITRE ATT&CK (Apartado 8), evaluación de confianza y limitaciones (Apartado 9), recomendaciones priorizadas `R-01` a `R-05` (Apartado 10) y Anexos A–E con recuento verificado. | Informe completo `P3/informe.md` (`v0.4`, 7.707 palabras), registros actualizados y hoja de seguimiento. | `P3/informe.md`, `P3/registros/*.csv`, `P3/seguimiento.md`, `P3/README.md` |

## Aplicación de los temas

| Tema | Aplicación concreta en este caso o limitación justificada | Apartado y evidencia |
|---|---|---|
| **1. Fundamentos y ciclo** | Definición del ciclo completo de inteligencia: dirección y planificación con destinatario académico (SOC), decisión operativa (ajuste de SLA y contención) y tres preguntas de inteligencia (`PI-01` a `PI-03`) formuladas sin sesgo de confirmación. | Apartado 2 (`PI-01` a `PI-03`) y `TEMA/propuesta.md` (`v0.2`). |
| **2. Marco legal, ética y OPSEC** | Recolección estrictamente pasiva sobre fuentes abiertas (`TLP:CLEAR`), exclusión expresa de escaneos activos, ingeniería inversa y descarga/apertura de código PoC, separación de identidades mediante navegador en ventana privada con VPN y DoH, y protocolo de condición de parada sin captura ni descarga. | Apartado 3 y Anexo B (`bitacora.csv`). |
| **3. Personas, organizaciones y SOCMINT** | **Limitación justificada:** No se aplican técnicas SOCMINT sobre perfiles personales ni atribuciones sobre individuos, dado que el objeto aprobado son vulnerabilidades públicas del motor PHP (`CVE-2026-109618`, `109619` y `115560`). Únicamente se registran las organizaciones emisoras (`F-01` a `F-06`) y los identificadores públicos acreditados en `F-01`. | Apartado 3, Apartado 5 y Apartado 7. |
| **4. Infraestructura y exposición** | **Limitación justificada:** Al quedar excluidos los escaneos activos y la evaluación de activos de terceros, no se recopila telemetría propia de infraestructura ni registros de certificados. El análisis se acota a la arquitectura del software afectado (`Apache mod_php`, `PHP-FPM`, `FrankenPHP`) y a la contextualización crítica de la cuota global de PHP citada por `F-05` y `F-06`. | Apartado 3, Apartado 6 (`H-05`) y Apartado 7 (`PI-02`). |
| **5. Fuentes cerradas y dark web** | **Limitación justificada:** Excluido expresamente del alcance aprobado por razones legales, éticas y OPSEC; toda la base probatoria procede de avisos oficiales y reportes técnicos abiertos contrastados. | Apartado 3 y Apartado 5. |
| **6. Threat Intelligence y ATT&CK** | Diferenciación entre indicadores comportamentales neutralizados, primitivas técnicas y atribución; mapeo justificado a MITRE ATT&CK (`T1190` *Exploit Public-Facing Application* como vector observado en explotación activa y `T1505.003` / `T1059.004` separados explícitamente como escenario preventivo de detección post-explotación). | Apartado 8 (`B-01` a `B-05`) y Apartado 10 (`R-03`, `R-04`). |
| **7. Análisis e informe** | Separación estricta entre observación (`H-01` a `H-06`) e interpretación, trazado de dependencias entre fuentes (`F-05 → F-06`, `F-03 → F-01/F-02`), comparación de explicaciones alternativas rivales (`E-01` y `E-02`), revisión de sesgos, evaluación explícita de niveles de confianza (`V-01` a `V-05`) y recomendaciones accionables (`R-01` a `R-05`). | Apartados 1, 4, 6, 7, 9 y 10. |
| **8. Herramientas y automatización** | Preservación documental con verificación criptográfica (`SHA-256` y `MD5`) generada mediante script local en PowerShell (`Get-FileHash`) sobre los siete PDFs locales (`EV-01` a `EV-07`), y control automatizado de extensión mediante `node proyecto-final/contar-palabras.mjs`. | Anexo A (`integridad.csv`) y Anexo D. |

## Revisión de esta entrega

- **Qué ha cambiado desde la anterior (`P2` → `P3`):**
  - Redacción completa del **Apartado 1 (Resumen ejecutivo)** en 533 palabras (≤ 600 palabras) sintetizando pregunta, cuatro valoraciones con confianza, limitación principal y decisión propuesta para el SOC.
  - Ampliación de la cronología (Apartado 4) con el preaviso del 20/10/2026 y detalle técnico de los tres avisos `GHSA` de `F-01`, resolviendo en el Apartado 7 la aparente contradicción sobre `PHP_SESSION_UPLOAD_PROGRESS`.
  - Consolidación definitiva de los **Apartados 7 y 8** (cierre de `PI-01` a `PI-03`, cierre de `E-01` y `E-02`, y tabla definitiva `B-01` a `B-05` con separación explícita entre técnica observada `T1190` y escenarios preventivos `T1505.003` / `T1059.004`).
  - Incorporación completa del **Apartado 9 (Confianza y limitaciones: `V-01` a `V-05`)**, del **Apartado 10 (Conclusiones y recomendaciones priorizadas: `R-01` a `R-05`)** y del **Apartado 12 (Anexos A–E)** con la tabla de cambios respecto a `P2` y la relación de los 8 temas.
  - Actualización de `P3/registros/hallazgos.csv` vinculando cada hallazgo a sus recomendaciones (`R-01` a `R-05`).
- **Limitación más importante:** Ninguna fuente primaria publica IoCs de red verificables, atribución de actores ni telemetría real del porcentaje de servidores comprometidos en producción, y la afirmación sobre el uso de IA en el descubrimiento inicial (`F-06`) carece de auditoría externa o trazas reproducibles.
- **Decisión que necesitas consultar (duda para revisión antes de `FINAL`):** Confirmar si la separación en el Apartado 8 entre la técnica observada `T1190` y los escenarios preventivos post-explotación (`T1505.003` y `T1059.004` basados en la guía de caza de Sygnia `F-05`) resulta suficientemente clara y prudente o si conviene dejar únicamente `T1190` en la tabla y trasladar la monitorización post-explotación exclusivamente a `R-04`.
- **Trabajo previsto hasta el siguiente hito (`FINAL`, 14 de diciembre de 2026):** Incorporar las observaciones de revisión del profesorado sobre `P2` y `P3`, realizar una revisión final de estilo y coherencia de tablas, verificar el renderizado completo en GitHub y consolidar la versión `v1.0` en `PF/FINAL/`.