# PF · Seguimiento del proyecto

**Estudiante:** Sergio Rodríguez López  
**Caso y título:** Incidente de ciberseguridad en Air Europa (2023-2024): evolución del alcance comunicado y pautas de protección al cliente ante exposición de datos  
**Hito:** P3  
**Fecha y versión del informe:** 9 de diciembre de 2026, v0.4  
**Alcance aprobado:** Aprobado con condiciones el 4 de noviembre de 2026 (sobre la versión del alcance del 27 de octubre de 2026). Condiciones: (1) Localizar fuente primaria de Air Europa o justificar su inexistencia y solicitar revisión de viabilidad (**en revisión de viabilidad**); (2) Describir los riesgos de fraude secundario (`PI-03`) como posibilidades justificadas, sin atribuir fraudes concretos (**aplicado**); (3) Limitar el análisis técnico del Tema 4 a la información documental del incidente, sin consultar la infraestructura actual de Air Europa (**aplicado**).

**Canal autorizado:** Pull request público  
**Número de palabras del cuerpo y método de recuento:** 7.835 palabras en el cuerpo de `informe.md` (apartados 1 a 10; límite máximo de `PF-P3`: 8.000 palabras), con 405 palabras en el Resumen ejecutivo (límite máximo: 600 palabras), calculado mediante `node proyecto-final/contar-palabras.mjs entregas/rodriguezSergio/PF/P3/informe.md`.  
**Referencia de la entrega y versión:** Pull request `[PF-P3] rodriguezSergio`, versión v0.4 (`entregas/rodriguezSergio/PF/P3/`).

## Estado de las preguntas

| Pregunta | Qué puede responderse ya | Evidencias | Información pendiente | Próximo paso permitido |
| --- | --- | --- | --- | --- |
| PI-01 | Respondida con cronología de cuatro fechas (`C-01`–`C-07`), comparación literal de comunicados (`H-01`, `H-02`) y evaluación formal de confianza (`V-01` Alta; `V-02` Media). Identificados los hechos sin acreditar (`H-05`). | `F-01`–`F-07`; `EV-01`, `EV-02`, `EV-03` | Confirmación docente sobre la revisión de viabilidad de la Condición 1 (ausencia de publicación primaria pública de Air Europa) y posible resolución futura de la AEPD. | Ajustar redacción o alcance en `PF-FINAL` según respuesta docente. |
| PI-02 | Respondida íntegramente (`H-03`, `V-03` Alta): evolución de revocación bancaria urgente (oct. 2023) a prevención cognitiva ante ingeniería social (mar. 2024), traducida en recomendaciones `R-02` y `R-05`. | `F-01`, `F-03` (`EV-02`), `F-04`–`F-07` (`EV-03`) | Ninguna en fuentes abiertas (el grado de cumplimiento real de los usuarios está fuera del alcance documental). | Revisión final de estilo y claridad para `PF-FINAL`. |
| PI-03 | Respondida con escenarios preventivos corregidos en MITRE ATT&CK Enterprise v20.1 (`T1589`, `T1598`, `T1566.002`, `T1566.004`), límite de analogía Enterprise vs. particulares, confianza (`V-04`) y recomendaciones `R-03`, `R-05` y `R-06`. | `F-01`–`F-07`; `REF-ATT&CK` | Ausencia de IoC/CVE o denuncias vinculadas oficialmente; límite estructural documentado. | Validar en revisión final que no existan expresiones de atribución improcedente. |

## Correcciones y decisiones

| Hito o fecha | Observación recibida o problema detectado | Cambio realizado y motivo | Apartado o registro | Estado |
| --- | --- | --- | --- | --- |
| 09-12-2026 (`PF-P1` #1) | La condición de fuente primaria no estaba cumplida (Maldita, OCU y FACUA son secundarias) y no puede marcarse como «Aplicado». | Ejecutadas búsquedas específicas en `aireuropa.com`, `globalia.com` y `@AirEuropa` (`AC-04`, sin resultado); retirada la etiqueta «Aplicado», justificada la limitación y solicitada formalmente la revisión de viabilidad al docente. | Apartados 3 y 5 de `informe.md`, `bitacora.csv`, `seguimiento.md` | Consultado / pendiente de confirmación docente |
| 09-12-2026 (`PF-P1` #2) | El plan de fuentes y consultas era una tabla genérica de grupos, no un plan de acciones concretas. | Sustituido por la tabla de acciones `AC-01`–`AC-06` especificando qué se consulta, dónde, búsqueda exacta y pregunta cubierta, en correspondencia con `bitacora.csv`. | Apartado 5 de `informe.md` | Aplicado |
| 09-12-2026 (`PF-P1` #3) | Descuadre entre `fuentes.csv` y `bitacora.csv` (faltaban consultas del 09-11-2026 y la consulta de `F-03`). | Incorporadas las filas de verificación del 09-11-2026, la consulta de `F-03` y todas las consultas/preservaciones del 09-12-2026 para que cada fecha de `fuentes.csv` tenga fila en `bitacora.csv`. | `registros/bitacora.csv` y `registros/fuentes.csv` | Aplicado |
| 09-12-2026 (`PF-P1` #4) | Incoherencia en el periodo de los hechos (`10-10-2023` a `31-03-2024` vs. inicio el `29-09-2023` y sin respaldo para `31-03-2024`). | Corregido el periodo en portada, Apartado 3 y cronología al rango respaldado por las fuentes: **29-09-2023 a 22-03-2024**. | Portada, Apartados 2, 3 y 4 de `informe.md` | Aplicado |
| 09-12-2026 (`PF-P2` #1) | `P2/registro-ia.md` estaba incompleto (cortado a mitad del prompt del Uso 01, sin respuesta, Uso 02 ni enlaces). | Restaurado el registro acumulado íntegro (`Uso 01` y `Uso 02` con prompts, respuestas completas y enlaces a `ia/uso-01.png` y `ia/uso-02.png`). | `P3/registro-ia.md` y `P3/ia/` | Aplicado |
| 09-12-2026 (`PF-P2` #2) | La cronología usaba «actualización» en lugar de «observación técnica», mezclaba fechas en `C-02`/`C-07` y no indicaba que `29-09-2023` (`C-01`) solo depende de `F-01`. | Sustituida la columna por **Observación técnica** (consignando «No consta» en todas las filas como resultado documentado), separadas fechas de aviso vs. artículo/actualización en `C-02` y `C-07`, y anotada la dependencia exclusiva de `F-01` en `C-01`. | Apartado 4 de `informe.md` | Aplicado |
| 09-12-2026 (`PF-P2` #3) | Contradicciones internas entre `hallazgos.csv` y el informe (`H-01` hablaba de «fuentes independientes» y el CSV ya asignaba confianza cuando el informe la difería a P3). | Corregido `H-01` para reflejar el origen empresarial común (`F-01`–`F-04`) y alineados al 100 % los niveles de confianza y recomendaciones entre `hallazgos.csv` y los Apartados 9 y 10. | `registros/hallazgos.csv` y Apartados 6, 9 y 10 | Aplicado |
| 09-12-2026 (`PF-P2` #4) | El Apartado 7 adelantaba conclusiones y juicios de valor, y en `EA-01` presentaba una inferencia como «evidencia en contra». | Eliminados juicios valorativos del Apartado 7 (trasladados a `V-05` en Apartado 9 con confianza Media y a Apartado 10) y etiquetada explícitamente como «Inferencia analítica (no evidencia documental directa)» en `EA-01`. | Apartados 7, 9 y 10 de `informe.md` | Aplicado |
| 09-12-2026 (`PF-P2` #5) | Identificadores de MITRE ATT&CK imprecisos (`T1566.002` para voz, `T1078` improcedente, falta versión/fecha y límite de analogía). | Corregidos a `T1589`, `T1598`, `T1566.002` (enlace) y `T1566.004` (voz); retirada `T1078`; indicadas versión (**MITRE ATT&CK Enterprise v20.1**) y fecha de consulta (**09-12-2026**), y añadido el límite de analogía Enterprise vs. particulares. | Apartado 8 y 11 de `informe.md` | Aplicado |
| 09-12-2026 (`PF-P2` #6) | Conservar copia local de las fuentes de citas (`F-03`, `F-05`, `F-06`) sin PII y registrar SHA-256 y MD5 en `integridad.csv`. | Preservadas copias textuales limpias sin PII de `F-02` (`EV-01`), `F-03` (`EV-02`) y la nueva fuente activa `F-07` Xataka (`EV-03`) con SHA-256 y MD5 reales. Documentado en `bitacora.csv`, `fuentes.csv` e `integridad.csv` que `F-04`, `F-05` y `F-06` devolvieron HTTP 404 el 09-12-2026. | `recursos/`, `registros/integridad.csv`, `fuentes.csv`, `bitacora.csv` | Aplicado |

## Tabla de cambios respecto al segundo avance (`PF-P2` → `PF-P3`)

| Área | Estado en `PF-P2` (v0.3) | Cambio incorporado en `PF-P3` (v0.4) |
| --- | --- | --- |
| Apartados 1, 9 y 10 | Marcados como pendientes | Redactados íntegramente: Resumen ejecutivo (405 palabras), Confianza (`V-01`–`V-05`), Conclusiones y 6 Recomendaciones priorizadas (`R-01`–`R-06`). |
| Periodo y Condición 1 | `10-10-2023` a `31-03-2024`; Condición 1 marcada como aplicada | Corregido a `29-09-2023` a `22-03-2024`; Condición 1 pasa a **pendiente de revisión de viabilidad** con búsquedas sin resultado registradas. |
| Fuentes e integridad | 6 fuentes sin copias locales (`integridad.csv` en «No aplica») | Incorporada `F-07` (Xataka, activa con citas literales y 9 campos incluyendo dirección postal); preservadas `EV-01`–`EV-03` con SHA-256 y MD5; registrado HTTP 404 en `F-04`, `F-05` y `F-06`. |
| Cronología y Análisis | Columna «actualización», juicios de valor en Apartado 7 | Columna «Observación técnica» = «No consta», fechas separadas en `C-02`/`C-07`, `EA-01` etiquetada como inferencia y juicios movidos a Apartado 9. |
| Amenazas (Tema 6) | `T1566`/`T1566.002` y `T1078` sin versión ni límite de analogía | MITRE ATT&CK Enterprise v20.1 (09-12-2026): `T1589`, `T1598`, `T1566.002`, `T1566.004`; retirada `T1078`; límite de analogía explícito. |
| Anexos y `registro-ia.md` | Anexos breves; `registro-ia.md` cortado | Anexos A–E completos (incluyendo tabla de los 8 temas y tabla de hashes); `registro-ia.md` restaurado íntegramente. |

## Cambios de alcance

| Fecha | Cambio propuesto | Por qué hace falta | Aprobación y condiciones | Versión a la que se aplica |
| --- | --- | --- | --- | --- |
| 04-11-2026 | Incorporación de las 3 condiciones de `PF-TEMA`. | Requerido en la resolución de aprobación. | Aprobado con condiciones el 04-11-2026. | v0.2, v0.3, v0.4 |
| 09-12-2026 | Solicitud de ajuste/revisión de viabilidad sobre Condición 1 (ausencia de publicación primaria pública de Air Europa) y número de fuentes (7 fuentes pertinentes frente a la referencia orientativa de 10/4 primarias). | Las búsquedas en `aireuropa.com`, `globalia.com` y `@AirEuropa` confirman que los avisos fueron correos privados a clientes sin archivo público oficial; añadir más notas de prensa repetitivas no aportaría independencia real. | **Pendiente de confirmación docente** antes de `PF-FINAL`. | v0.4 (`PF-P3`) y propuesta para `PF-FINAL` |

Un cambio pendiente de aprobación no se ejecuta.

## Trabajo realizado en clase y entre sesiones

| Fecha | Trabajo realizado | Resultado propio que se puede revisar | Archivo o referencia |
| --- | --- | --- | --- |
| 04-11-2026 | Análisis de condiciones de aprobación de `PF-TEMA`. | Actualización del alcance y exclusiones OPSEC. | `P1/seguimiento.md` |
| 06-11-2026 | Búsqueda de fuentes verificables sobre ambos comunicados. | Incorporación de `F-03`, `F-04` y `F-05`. | `P1/registros/fuentes.csv` |
| 25-11-2026 | Auditoría de dependencias, cronología, comparación literal, hipótesis alternativas y lectura provisional Tema 6. | Entrega `PF-P2` (v0.3). | `P2/informe.md` |
| 08-12-2026 | Redacción del borrador inicial completo de los apartados pendientes de `PF-P3` (Resumen ejecutivo, evaluación formal de confianza `V-01`–`V-05`, conclusiones, recomendaciones `R-01`–`R-06` y Anexos A–E). | Borrador completo de estructura y valoración inicial previo a la revisión docente de `PF-P1` y `PF-P2`. | `P3/informe.md` (Apartados 1, 9, 10 y 12) |
| 09-12-2026 | Aplicación íntegra de las correcciones de `PF-P1` y `PF-P2`, búsqueda de fuente primaria en canales de Air Europa, preservación documental con hashes (`EV-01`–`EV-03`), incorporación de `F-07` ante HTTP 404 de `F-04`/`F-05`/`F-06`, actualización de MITRE ATT&CK v20.1 y recuento oficial. | Versión definitiva `PF-P3` (v0.4, 7.835 palabras) y registros cerrados. | `P3/informe.md`, `P3/registros/*.csv`, `P3/recursos/*` |

## Aplicación de los temas

| Tema | Aplicación concreta en este caso o limitación justificada | Apartado y evidencia |
| --- | --- | --- |
| 1. Fundamentos y ciclo | Destinatario, decisión, `PI-01`–`PI-03`, ajuste del periodo y trazabilidad completa hasta `R-01`–`R-06`. | Apartados 2, 6, 9 y 10; `hallazgos.csv` |
| 2. Marco legal, ética y OPSEC | Minimización (RGPD/LOPDGDD), consulta pasiva sin sesión, condiciones de parada y verificación de ausencia de PII en `EV-01`–`EV-03`. | Apartado 3; `recursos/*.txt` |
| 3. Personas, organizaciones y SOCMINT | Auditoría de dependencias (`F-01`–`F-07`), citas literales vs. resúmenes y comprobación de canales oficiales de Air Europa sin perfilado personal. | Apartados 4, 5 y 6; `fuentes.csv` |
| 4. Infraestructura y exposición | Limitado por Condición 3: sin consulta de DNS, CT ni infraestructura actual; documentado el límite sobre el entorno de pagos web de 2023 (`H-05`). | Apartados 3, 6 y 7 (`H-05`) |
| 5. Fuentes cerradas y dark web | Sin acceso a foros ni filtraciones; evaluado como límite analítico en `EA-02`. | Apartados 3 y 7 (`EA-02`) |
| 6. Threat Intelligence y ATT&CK | Ausencia de IoC/CVE y mapeo preventivo por analogía en MITRE ATT&CK Enterprise v20.1 (`T1589`, `T1598`, `T1566.002`, `T1566.004`), descartando `T1190` y `T1078`. | Apartado 8; `bitacora.csv` |
| 7. Análisis e informe | Comparación literal, `EA-01`–`EA-03` con etiqueta de inferencia, sesgos, confianza formal (`V-01`–`V-05`) y recomendaciones priorizadas (`R-01`–`R-06`). | Apartados 1, 7, 9 y 10 |
| 8. Herramientas y automatización | Control de extensión con `contar-palabras.mjs`, preservación documental controlada (`curl`/Python) y cálculo de hashes (`sha256sum`/`md5sum`). | Anexo D; `integridad.csv`; `P3/README.md` |

## Revisión de esta entrega

- **Qué ha cambiado desde la anterior:** Se ha completado el borrador íntegro del informe (apartados 1 a 12), corrigiendo las cuatro observaciones de `PF-P1` y las seis observaciones de `PF-P2`, incorporando la fuente activa `F-07` (Xataka) ante el error HTTP 404 de `F-04`/`F-05`/`F-06` y preservando copias locales con SHA-256 y MD5 (`EV-01`–`EV-03`).
- **Limitación más importante:** Ausencia de publicación primaria directa de Air Europa en canales públicos y falta de informe forense o IoC/CVE publicados (`H-05`).
- **Decisión que necesitas consultar:** (1) Confirmación formal de viabilidad sobre la Condición 1 y el conjunto de 7 fuentes pertinentes (evitando fuentes de relleno sin independencia real) antes de cerrar `PF-FINAL`; (2) Validación del ajuste de MITRE ATT&CK v20.1 y de la preservación de `EV-01`–`EV-03` tras la caída (HTTP 404) de `F-04`, `F-05` y `F-06`.
- **Trabajo previsto hasta el siguiente hito (`PF-FINAL`, 14 de diciembre):** Incorporar las observaciones de revisión de `PF-P3`, confirmar si procede añadir alguna fuente secundaria adicional archivada (por ejemplo, Wayback Machine para `F-05`/`F-06` si estuviera disponible sin PII), pulir redacción y comprobar todos los enlaces relativos y el recuento final.

[Volver a proceso y entregas](../../../../proyecto-final/02-proceso-y-entregas.md)
