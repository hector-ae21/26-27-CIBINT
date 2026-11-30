# PF · Seguimiento del proyecto

**Estudiante:** Sergio Rodríguez López  
**Caso y título:** Incidente de ciberseguridad en Air Europa (2023-2024): evolución del alcance comunicado y pautas de protección al cliente ante exposición de datos  
**Hito:** P2  
**Fecha y versión del informe:** 25 de noviembre de 2026, v0.3  
**Alcance aprobado:** Aprobado con condiciones el 4 de noviembre de 2026 (sobre la versión del alcance del 27 de octubre de 2026). Condiciones: (1) Añadir al menos una fuente primaria de Air Europa (comunicado o correo a clientes reproducido en fuente verificable); (2) Describir los riesgos de fraude secundario (`PI-03`) como posibilidades justificadas por las fuentes, sin atribuir a esta brecha fraudes posteriores concretos; (3) Limitar el análisis técnico del Tema 4 a la información conocida sobre el incidente, sin consultar la infraestructura actual de Air Europa.

**Canal autorizado:** Pull request público  
**Número de palabras del cuerpo y método de recuento:** 4.428 palabras en el cuerpo de `informe.md` (apartados 1 a 10; límite máximo de P2: 4.500 palabras), calculado mediante `node proyecto-final/contar-palabras.mjs entregas/rodriguezSergio/PF/P2/informe.md`.  
**Referencia de la entrega y versión:** Pull request `[PF-P2] rodriguezSergio`, versión v0.3 (`entregas/rodriguezSergio/PF/P2/`).

## Estado de las preguntas

| Pregunta | Qué puede responderse ya | Evidencias | Información pendiente | Próximo paso permitido |
| --- | --- | --- | --- | --- |
| PI-01 | Se ha establecido la cronología completa con las cuatro fechas (`C-01` a `C-07`) y el contraste literal entre los dos comunicados: en octubre de 2023 Air Europa afirmó literalmente que *«no se ha visto afectado ningún otro dato personal»* fuera de tarjetas (`H-01`), y en marzo de 2024 notificó la exposición adicional de datos identificativos y de contacto tras la *«investigación forense»*, excluyendo contraseñas (`H-02`). | `F-01`, `F-02`, `F-03`, `F-04`, `F-05`, `F-06` | Evaluar formalmente el nivel de confianza (alta/media/baja) de cada conclusión y redactar las recomendaciones definitivas para atención al cliente. | Completar los apartados 9 y 10 en `PF-P3`. |
| PI-02 | Se ha sistematizado la variación de recomendaciones: de anulación/sustitución urgente del instrumento de pago en octubre de 2023 hacia vigilancia cognitiva permanente ante *phishing*, *smishing* y *vishing* en marzo de 2024, motivada por la imposibilidad de revocar datos personales (`H-03`). | `F-01`, `F-03`, `F-04`, `F-05`, `F-06` | Traducir el contraste en prioridades concretas de comunicación escalonada para el destinatario académico (responsable, plazo y criterio de cumplimiento). | Formular la tabla de recomendaciones priorizadas (`R-01` en adelante) en `PF-P3`. |
| PI-03 | Se han acotado los riesgos de fraude secundario como posibilidades preventivas justificadas (cargos *card-not-present* y *spearphishing* `T1566`), constatando la ausencia de fraude probado en ambos comunicados (`H-04`) y la inexistencia de IoC/CVE públicos (`H-05`). | `F-01` a `F-06` | Validar en clase el encaje de los escenarios preventivos de MITRE ATT&CK (Tema 6) y cerrar la valoración de confianza en el apartado 9. | Revisar la lectura de amenazas en clase y consolidar en `PF-P3`. |

## Correcciones y decisiones

| Hito o fecha | Observación recibida o problema detectado | Cambio realizado y motivo | Apartado o registro | Estado |
| --- | --- | --- | --- | --- |
| 04-11-2026 | Condiciones 1, 2 y 3 de aprobación del alcance (`PF-TEMA`). | Incorporadas fuentes con comunicados de Air Europa (`F-03` a `F-06`), acotado `PI-03` a posibilidades preventivas y excluida toda consulta a la infraestructura actual de Air Europa. | Apartados 3, 5, 6, 7 y 8 de `informe.md` | Aplicado |
| 23-11-2026 | Revisión docente de `PF-P1` (puntos 1 y 2): PR borraba archivos ajenos por fork desactualizado. | Sincronizado el fork con `upstream/main`, restaurados todos los archivos ajenos y creada rama limpia `pf-p2-rodriguezSergio` desde `main` actualizado. | Rama `pf-p2-rodriguezSergio` | Aplicado |
| 23-11-2026 | Revisión docente de `PF-P1` (punto 3): restaurar resolución del 4 de noviembre en `TEMA/propuesta.md`. | Restaurado el apartado 8 de `TEMA/propuesta.md` con la resolución oficial del docente. | `TEMA/propuesta.md` | Aplicado |
| 23-11-2026 | Revisión docente de `PF-P1` (punto 4): utilizar los encabezados exactos de `proyecto-final/plantillas/*.csv`. | Generados los cuatro CSV de `P2/registros/` respetando letra por letra los encabezados de las plantillas oficiales. | `P2/registros/*.csv` | Aplicado |
| 23-11-2026 | Revisión docente de `PF-P1` (punto 5): incluir zona horaria, herramienta y términos exactos de búsqueda en `bitacora.csv`. | Detalladas en cada fila de `bitacora.csv` la fecha/hora con `+01:00 (Europe/Madrid)`, herramienta y consultas literales ejecutadas (incluyendo búsqueda sin resultado en `aireuropa.com`). | `P2/registros/bitacora.csv` | Aplicado |
| 23-11-2026 | Revisión docente de `PF-P1` (punto 6): precisar que INCIBE e INCIBE-CERT dependen de Air Europa (y `F-02` agrega prensa), e indicar si OCU y FACUA resumen o citan literalmente. | Reclasificadas `F-01` y `F-02` como secundarias institucionales dependientes de Air Europa (anotando en `F-02` la agregación de prensa), precisado que `F-04` (OCU) resume y `F-05` (FACUA) resume con citas parciales, y añadida `F-06` (Europa Press) con citas literales. | Apartado 5 de `informe.md` y `P2/registros/fuentes.csv` | Aplicado |
| 23-11-2026 | Revisión docente de `PF-P1` (punto 7): unificar el recuento de palabras usando `node proyecto-final/contar-palabras.mjs`. | Calculada la extensión exacta (4.428 palabras, dentro del límite de 4.500 de `PF-P2`) y unificada en `P2/README.md`, `P2/seguimiento.md` y descripción del PR. | `P2/README.md` y `P2/seguimiento.md` | Aplicado |

## Cambios de alcance

| Fecha | Cambio propuesto | Por qué hace falta | Aprobación y condiciones | Versión a la que se aplica |
| --- | --- | --- | --- | --- |
| 04-11-2026 | Incorporación de las 3 condiciones de la resolución de `PF-TEMA` (inclusión de comunicados de Air Europa reproducidos, acotación preventiva de `PI-03` y exclusión de consultas a infraestructura actual en Tema 4). | Requerido por el docente en la resolución de aprobación de la propuesta. | Aprobado con condiciones el 04-11-2026 sobre el alcance del 27-10-2026. | v0.2 (`PF-P1`), v0.3 (`PF-P2`) y siguientes |

Un cambio pendiente de aprobación no se ejecuta.

## Trabajo realizado en clase y entre sesiones

| Fecha | Trabajo realizado | Resultado propio que se puede revisar | Archivo o referencia |
| --- | --- | --- | --- |
| 04-11-2026 | Análisis de condiciones de aprobación de `PF-TEMA`. | Actualización del plan de obtención y exclusiones OPSEC. | `seguimiento.md`, `registros/bitacora.csv` |
| 06-11-2026 | Localización de fuentes verificables con los comunicados de octubre de 2023 y marzo de 2024. | Incorporación de `F-03`, `F-04` y `F-05`. | `registros/fuentes.csv`, `registros/bitacora.csv` |
| 23-11-2026 | Revisión de observaciones de `PF-P1` y auditoría de dependencias entre fuentes institucionales y prensa. | Reclasificación de `F-01`–`F-05`, detección de agregación de prensa en `F-02` e incorporación de `F-06` (Europa Press). | `informe.md` (Apartado 5), `registros/fuentes.csv` |
| 25-11-2026 | Elaboración de cronología con cuatro fechas, matriz de comparación literal de comunicados, hipótesis alternativas (`EA-01` a `EA-03`) y lectura provisional Tema 6. | Versión v0.3 completa de `informe.md` y registros actualizados de `PF-P2`. | `P2/informe.md`, `P2/registros/*.csv` |

## Aplicación de los temas

| Tema | Aplicación concreta en este caso o limitación justificada | Apartado y evidencia |
| --- | --- | --- |
| 1. Fundamentos y ciclo | Revisión del encargo tras recibir observaciones de `PF-P1` y vinculación explícita de cada hallazgo (`H-01` a `H-05`) con las preguntas `PI-01` a `PI-03`. | Apartados 2 y 6 de `informe.md` |
| 2. Marco legal, ética y OPSEC | Minimización estricta de datos (sin PII ni PAN/CVV), consulta pasiva sin sesión iniciada y respeto de las condiciones de parada. | Apartado 3 de `informe.md` |
| 3. Personas, organizaciones y SOCMINT | Auditoría de independencia y dependencia de fuentes (`F-01` a `F-06`), separando citas literales de resúmenes y verificando la ausencia de notas de prensa permanentes en `aireuropa.com`. | Apartados 4, 5 y 6 de `informe.md` y `registros/fuentes.csv` |
| 4. Infraestructura y exposición | Acotado por la Condición 3 del alcance aprobado: no se consulta la infraestructura actual de Air Europa; se documenta la limitación sobre el entorno de pagos web afectado en 2023 (`H-05`). | Apartados 3, 6 y 7 de `informe.md` |
| 5. Fuentes cerradas y dark web | No se accede a foros ilícitos ni filtraciones; se evalúa la ausencia de evidencia pública sobre filtraciones externas como factor en las hipótesis alternativas (`EA-02`). | Apartados 3 y 7 de `informe.md` |
| 6. Threat Intelligence y ATT&CK | Primera lectura provisional en el Apartado 8: se constata ausencia de IoC/CVE públicos y se encuadran `T1566` (*Phishing*) y `T1078` (*Valid Accounts*) exclusivamente como escenarios preventivos derivados de los datos expuestos. | Apartado 8 de `informe.md` |
| 7. Análisis e informe | Contraste literal de comunicados, comparación de tres explicaciones plausibles (`EA-01` a `EA-03`) con evidencias a favor/en contra y revisión de sesgos en titulares de prensa. | Apartados 6 y 7 de `informe.md` |
| 8. Herramientas y automatización | Normalización de los cuatro registros CSV con esquemas oficiales y control automatizado de extensión mediante `node proyecto-final/contar-palabras.mjs`. | `P2/registros/*.csv` y `P2/README.md` |

## Revisión de esta entrega

- **Qué ha cambiado desde la anterior:** Se han corregido todos los puntos técnicos señalados en `PF-P1` (sincronización del fork, restauración de `TEMA/propuesta.md`, encabezados CSV exactos, consultas literales en `bitacora.csv`, auditoría de dependencias de `F-01`–`F-05` y recuento oficial de palabras), y se han desarrollado los apartados propios de `PF-P2`: cronología con las cuatro fechas (`C-01`–`C-07`), comparación literal de los dos comunicados de Air Europa, análisis provisional por preguntas, tres explicaciones alternativas (`EA-01`–`EA-03`), revisión de sesgos y primera lectura provisional de amenazas (Tema 6).
- **Limitación más importante:** La ausencia de publicación del informe forense interno y de indicadores técnicos (IoC/CVE) impide determinar el vector exacto de compromiso en la pasarela de pago y explicar técnicamente el desfase de cinco meses entre ambas notificaciones (`H-05`).
- **Decisión que necesitas consultar:** Confirmar en clase si la tabla provisional del Apartado 8 (encuadrando `T1566` y `T1078` estrictamente como escenarios preventivos ante la falta de CVE/IoC públicos) responde adecuadamente al criterio del Tema 6 y a la Condición 2 antes de cerrar `PF-P3`.
- **Trabajo previsto hasta el siguiente hito:** Consolidar la lectura de amenazas tras la revisión en clase, asignar y justificar los niveles de confianza en el Apartado 9, redactar las conclusiones y recomendaciones priorizadas en el Apartado 10 y elaborar el Resumen Ejecutivo (máximo 600 palabras) para `PF-P3` (9 de diciembre).

[Volver a proceso y entregas](../../../../proyecto-final/02-proceso-y-entregas.md)