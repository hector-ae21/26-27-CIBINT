# PF · Seguimiento del proyecto

**Estudiante:** Sergio Rodríguez López  
**Caso y título:** Incidente de ciberseguridad en Air Europa (2023-2024): evolución del alcance comunicado y pautas de protección al cliente ante exposición de datos  
**Hito:** P3 (primer borrador completo previo a revisión final)  
**Fecha y versión del informe:** 8 de diciembre de 2026, v0.4-borrador  
**Alcance aprobado:** Aprobado con condiciones el 4 de noviembre de 2026 (sobre el alcance del 27 de octubre de 2026).

**Canal autorizado:** Entrega por Campus Virtual (bloqueo de cuenta de GitHub) / rama `pf-p3-rodriguezSergio`  
**Número de palabras del cuerpo y método de recuento:** Calculado con `node proyecto-final/contar-palabras.mjs entregas/rodriguezSergio/PF/P3/informe.md` (dentro del límite de 8.000 palabras de `PF-P3`).  
**Referencia de la entrega y versión:** Rama `pf-p3-rodriguezSergio`, versión `v0.4-borrador` (`entregas/rodriguezSergio/PF/P3/`).

## Estado de las preguntas

| Pregunta | Qué puede responderse ya | Evidencias | Información pendiente | Próximo paso permitido |
| --- | --- | --- | --- | --- |
| PI-01 | Completada en borrador con cronología, comparación literal (`H-01`, `H-02`) y evaluación formal de confianza (`V-01`, `V-02`). | `F-01`–`F-06` | Pendiente incorporar observaciones docentes de `PF-P1`/`PF-P2` cuando se publiquen. | Revisión final de `PF-P3` el 09-12-2026. |
| PI-02 | Respondida con contraste de recomendaciones (`H-03`, `V-03`) y medidas `R-02` y `R-05`. | `F-01`, `F-03`–`F-06` | Ninguna en fuentes abiertas. | Revisión de estilo y coherencia con registros. |
| PI-03 | Respondida con lectura preventiva de amenazas (`H-04`, `V-04`) y recomendaciones `R-03`, `R-05`, `R-06`. | `F-01`–`F-06` | Validar el encaje de MITRE ATT&CK con el docente. | Ajustar tras recibir retroalimentación de `PF-P2`. |

## Correcciones y decisiones

| Hito o fecha | Observación recibida o problema detectado | Cambio realizado y motivo | Apartado o registro | Estado |
| --- | --- | --- | --- | --- |
| 04-11-2026 | Condiciones 1, 2 y 3 de aprobación de `PF-TEMA`. | Mantenidas las condiciones de fuentes verificables, acotación preventiva de `PI-03` y exclusión de infraestructura actual. | Apartados 3, 5, 6, 7 y 8 | Aplicado |
| 08-12-2026 | Apartados 1, 9 y 10 pendientes desde `PF-P2`. | Redactados Resumen ejecutivo, evaluación formal de confianza (`V-01`–`V-05`), conclusiones y recomendaciones priorizadas (`R-01`–`R-06`) para completar el borrador de `PF-P3`. | Apartados 1, 9 y 10 de `informe.md` | Aplicado |

## Trabajo realizado en clase y entre sesiones

| Fecha | Trabajo realizado | Resultado propio que se puede revisar | Archivo o referencia |
| --- | --- | --- | --- |
| 04-11-2026 | Análisis de condiciones de aprobación de `PF-TEMA`. | Actualización de alcance y exclusiones OPSEC. | `P1/seguimiento.md` |
| 06-11-2026 | Búsqueda de fuentes verificables sobre ambos comunicados. | Incorporación de `F-03`, `F-04` y `F-05`. | `P1/registros/fuentes.csv` |
| 25-11-2026 | Auditoría de dependencias, cronología, comparación literal, explicaciones alternativas y primera lectura Tema 6. | Entrega `PF-P2` (v0.3). | `P2/informe.md` |
| 08-12-2026 | Redacción del borrador inicial completo de los apartados pendientes de `PF-P3` (Resumen ejecutivo, evaluación de confianza `V-01`–`V-05`, conclusiones y recomendaciones `R-01`–`R-06`). | Primer borrador completo `v0.4-borrador` listo para revisión final antes del cierre del 9 de diciembre. | `P3/informe.md` |

## Revisión de esta entrega

- **Qué ha cambiado desde la anterior:** Se han completado los apartados pendientes de `PF-P2` (Resumen ejecutivo, Apartado 9 de confianza y Apartado 10 de conclusiones y recomendaciones priorizadas).
- **Limitación más importante:** Ausencia de informe forense público y de indicadores técnicos (IoC/CVE) que expliquen el vector inicial y el desfase de cinco meses (`H-05`).
- **Trabajo previsto hasta el cierre de `PF-P3` (09-12-2026):** Incorporar la retroalimentación docente de `PF-P1` y `PF-P2`, revisar `registro-ia.md`, comprobar vigencia/preservación de fuentes y cerrar el recuento final.

[Volver a proceso y entregas](../../../../proyecto-final/02-proceso-y-entregas.md)
