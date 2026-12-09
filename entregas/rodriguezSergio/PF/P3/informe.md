# Incidente de ciberseguridad en Air Europa (2023-2024): evolución del alcance comunicado y pautas de protección al cliente ante exposición de datos

## Portada y control del documento

| Campo | Contenido |
| --- | --- |
| Autor | Sergio Rodríguez López · Estudiante de Grado en Ingeniería Informática (Ciberinteligencia) |
| Destinatario | Dirección de Atención al Cliente y Prevención de Fraude de una compañía del sector transporte o comercio electrónico (Supuesto académico) |
| Organización o caso estudiado | Air Europa (incidente en el entorno de pagos web de octubre de 2023 y ampliación de alcance sobre datos personales de marzo de 2024) |
| Fecha y versión | 8 de diciembre de 2026, v0.4-borrador (Primer borrador completo PF-P3) |
| Periodo de los hechos | Del 10 de octubre de 2023 al 31 de marzo de 2024 |
| Corte de información | 8 de diciembre de 2026 a las 23:59 (`Europe/Madrid`) |
| Condiciones de difusión | Entrega académica pública mediante repositorio del curso; TLP:CLEAR (información procedente íntegramente de fuentes abiertas e institucionales) |
| Referencia del encargo y alcance aprobado | Propuesta `PF-TEMA` (versión del alcance del 27 de octubre de 2026), aprobada con condiciones el 4 de noviembre de 2026 |

### Historial de versiones

| Versión | Fecha | Cambio principal | Responsable |
| --- | --- | --- | --- |
| 0.1 | 28-10-2026 | Propuesta inicial del tema y delimitación preliminar (`PF-TEMA`) | Sergio Rodríguez López |
| 0.2 | 09-11-2026 | Primer avance (`PF-P1`): incorporación de las 3 condiciones de aprobación, contexto, plan de obtención, evaluación legal/OPSEC, 5 fuentes iniciales y primeras observaciones (revisado el 25-11-2026) | Sergio Rodríguez López |
| 0.3 | 25-11-2026 | Segundo avance (`PF-P2`): correcciones de `PF-P1`, auditoría de dependencias de fuentes, cronología con cuatro fechas, comparación literal de los dos comunicados, análisis provisional con explicaciones alternativas y primera lectura de amenazas (Tema 6) | Sergio Rodríguez López |
| 0.4-borrador | 08-12-2026 | Primer borrador completo de `PF-P3`: redacción de Resumen ejecutivo, evaluación de confianza (Apartado 9), conclusiones y recomendaciones priorizadas (Apartado 10) | Sergio Rodríguez López |

## Índice

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Requerimiento de inteligencia](#2-requerimiento-de-inteligencia)
3. [Alcance, límites y condiciones de trabajo](#3-alcance-límites-y-condiciones-de-trabajo)
4. [Contexto y cronología](#4-contexto-y-cronología)
5. [Fuentes y método](#5-fuentes-y-método)
6. [Resultados y evidencias](#6-resultados-y-evidencias)
7. [Análisis](#7-análisis)
8. [Amenazas, indicadores y comportamientos](#8-amenazas-indicadores-y-comportamientos)
9. [Confianza y limitaciones](#9-confianza-y-limitaciones)
10. [Conclusiones y recomendaciones](#10-conclusiones-y-recomendaciones)
11. [Referencias](#11-referencias)
12. [Anexos](#12-anexos)

## 1. Resumen ejecutivo

Este informe apoya a una Dirección de Atención al Cliente y Prevención de Fraude del sector transporte o comercio electrónico (supuesto académico) en la definición de criterios de comunicación escalonada y pautas de protección cuando el alcance conocido de una brecha evoluciona de datos de pago a datos personales identificativos, sin exceder la evidencia confirmada ni atribuir fraudes posteriores no acreditados.

El estudio documental del incidente de Air Europa (octubre de 2023 a marzo de 2024) establece cinco resultados principales a partir de seis fuentes abiertas (`F-01` a `F-06`). Primero, el 10 de octubre de 2023 la aerolínea notificó la sustracción de datos de tarjetas (número, caducidad y CVV) en su entorno de pagos web y afirmó que ningún otro dato personal se había visto afectado pese a continuar abierta la investigación (`H-01`, **confianza alta** sobre lo difundido). Segundo, cinco meses después, el 21 de marzo de 2024, comunicó que la investigación forense continuada del mismo incidente reveló la exposición adicional de datos personales y de contacto (nombre, apellidos, DNI/pasaporte, fecha de nacimiento, nacionalidad, teléfono, correo electrónico y número SUMA), excluyendo contraseñas y tarjetas adicionales (`H-02`, **confianza alta** sobre lo comunicado; **media** sobre la causa técnica del desfase). Tercero, las recomendaciones preventivas evolucionaron de la cancelación urgente de la tarjeta bancaria a la vigilancia continua ante ingeniería social (*phishing*, *smishing* y *vishing*), al tratarse de datos no revocables (`H-03`, **confianza alta**). Cuarto, en ambas oleadas la compañía declaró no tener constancia de uso fraudulento (`H-04`, **confianza alta** en la declaración; **media** en el impacto posterior), por lo que los riesgos secundarios se encuadran únicamente como escenarios preventivos. Quinto, ninguna fuente abierta publica IoC, CVE ni volumen exacto de afectados (`H-05`, **confianza alta**).

La **limitación principal** es la ausencia de un informe forense público y de indicadores técnicos que permitan explicar el vector de entrada y el desfase de cinco meses. Se recomiendan seis medidas priorizadas (`R-01` a `R-06`): usar fórmulas de alcance provisional mientras la investigación siga abierta, separar protocolos según la revocabilidad del dato, reforzar la verificación de identidad en soporte, publicar avisos versionados, activar guías antiphishing multicanal y fijar criterios internos de no atribución sin evidencia técnica.

## 2. Requerimiento de inteligencia

| Elemento | Definición para este trabajo |
| --- | --- |
| Destinatario y necesidad | Dirección de Atención al Cliente y Prevención de Fraude de una entidad de transporte o comercio electrónico (supuesto académico). Necesita comprender cómo evoluciona la información confirmada en un incidente real de exposición de datos en dos fases para orientar las comunicaciones y pautas de soporte. |
| Decisión que se debe apoyar | Determinar qué criterios de comunicación escalonada y qué recomendaciones de protección trasladar a los usuarios afectados cuando el alcance conocido de una brecha evoluciona de datos de pago a datos identificativos, sin exceder la evidencia confirmada en cada fase ni atribuir fraudes posteriores no demostrados. |
| Objeto | El incidente de ciberseguridad notificado por Air Europa en octubre de 2023 sobre su pasarela de pagos web y la ampliación informativa comunicada en marzo de 2024 relativa a datos personales y de contacto. |
| Plazo | Primer avance (`PF-P1`): 9 de noviembre de 2026. Segundo avance (`PF-P2`): 25 de noviembre de 2026. Borrador completo (`PF-P3`): 9 de diciembre de 2026. Informe definitivo (`PF-FINAL`): 14 de diciembre de 2026. |
| Resultado solicitado | Informe de inteligencia documental en Markdown respaldado por registros trazables (`fuentes.csv`, `hallazgos.csv`, `bitacora.csv`) que responda a las tres preguntas de inteligencia e incorpore recomendaciones priorizadas. |

### Preguntas

| ID | Pregunta de inteligencia | Decisión a la que contribuye |
| --- | --- | --- |
| PI-01 | ¿Qué hechos se dieron por confirmados y qué aspectos quedaron sin acreditar en cada una de las fases de comunicación oficial del incidente de Air Europa entre octubre de 2023 y marzo de 2024? | Definir qué afirmaciones puede sostener un equipo de atención al cliente en cada etapa de una investigación en curso sin especular ni afirmar prematuramente que otros datos están a salvo. |
| PI-02 | ¿Cómo variaron las recomendaciones preventivas dirigidas a los usuarios entre la primera notificación (centrada en medios de pago) y la actualización posterior (ampliada a datos personales y de contacto)? | Priorizar las medidas de protección al cliente según la tipología de información comprometida en cada momento. |
| PI-03 | ¿Qué riesgos de fraude secundario (*spearphishing*, suplantación de identidad o uso de tarjetas) se describen como posibilidades justificadas por las fuentes a partir de los datos expuestos y qué limitaciones existen para atribuir incidentes posteriores a esta brecha? | Orientar los protocolos de verificación de identidad y las alertas antifraude tratando dichos riesgos como posibilidades justificadas, sin atribuir a esta brecha fraudes posteriores concretos. |

## 3. Alcance, límites y condiciones de trabajo

El objeto de estudio se circunscribe exclusivamente a los hechos documentados y a las comunicaciones dirigidas a los clientes de Air Europa entre el **10 de octubre de 2023** (primera notificación pública sobre tarjetas bancarias) y el **31 de marzo de 2024** (cierre del periodo de actualización de avisos tras la segunda notificación de marzo de 2024 sobre datos identificativos). El corte de información se fija el **1 de diciembre de 2026 a las 23:59 (`Europe/Madrid`)**.

La práctica cuenta con aprobación académica con condiciones del **4 de noviembre de 2026** (sobre el alcance del 27 de octubre de 2026), manteniéndose sus tres condiciones:

1. **Fuentes con comunicaciones de Air Europa (`F-03` a `F-06`):** Se integran verificadores, asociaciones de consumidores y agencias que reproducen citas literales o resumen los avisos enviados por Air Europa en octubre de 2023 y marzo de 2024.
2. **Delimitación de `PI-03`:** Los riesgos de fraude secundario se analizan solo como posibilidades preventivas justificadas, sin atribuir fraudes concretos a esta brecha.
3. **Restricción técnica (Tema 4):** El análisis se limita a la información documental del incidente; se excluye consultar la infraestructura actual de Air Europa.

| Dentro del alcance | Fuera del alcance | Motivo |
| --- | --- | --- |
| Avisos e historial de actualizaciones de INCIBE (`F-01`) e INCIBE-CERT (`F-02`) sobre el incidente. | Infraestructura técnica actual de Air Europa (consultas DNS directas, CT logs, Shodan o visitas a servicios actuales). | Condición expresa nº 3 de aprobación del alcance y normas de OPSEC. |
| Citas literales y resúmenes verificables de los comunicados de Air Europa de octubre de 2023 (`F-03`, `F-04`) y marzo de 2024 (`F-05`, `F-06`). | Acceso a foros delictivos, *dark web*, mercados clandestinos o descarga de muestras filtradas. | Restricción legal y ética; trabajo estrictamente documental sobre fuentes abiertas autorizadas. |
| Análisis de asociaciones de consumidores y prensa especializada (`F-03` a `F-06`) sobre pautas de protección. | Recopilación de datos personales reales de pasajeros (PII), números de tarjetas (PAN/CVV) o identificación de víctimas. | Cumplimiento de normativa RGPD/LOPDGDD y minimización de datos. |
| Estudio de riesgos de fraude derivado como posibilidades preventivas y escenarios MITRE ATT&CK (`PI-03`). | Atribución de campañas de *phishing* o fraudes posteriores concretos a esta brecha o atribución a actores de amenaza sin evidencia oficial. | Condición expresa nº 2 de aprobación del alcance y rigor metodológico. |

### Datos, seguridad y condiciones de parada

* **Datos conservados:** Metadatos de las publicaciones (autor, organización, título, URL, fechas de hecho, publicación, actualización y consulta), citas literales y síntesis de comunicados institucionales, categorías abstractas de datos expuestos y recomendaciones preventivas.
* **Datos excluidos:** Nombres de clientes afectados, correos personales de pasajeros, documentos de identidad y numeraciones de tarjetas.
* **Evaluación legal y de OPSEC:** Consulta pasiva de documentos públicos en organismos oficiales y medios/asociaciones verificadas, sin contacto con la entidad ni reconocimiento técnico sobre activos de red.
* **Condición de parada:** Si apareciese una captura sin censurar con datos personales reales o números de tarjeta, se detendrá la extracción, no se guardará copia y se notificará al docente por el canal privado de la asignatura.

## 4. Contexto y cronología

### Revisión del contexto documentado

El caso corresponde a un incidente en el entorno de pagos web de Air Europa detectado internamente a finales de septiembre de 2023 y comunicado en **dos oleadas separadas por cinco meses** (`F-01` a `F-06`). Respecto a `PF-P1`, la incorporación de `F-06` (Europa Press) permite contrastar citas literales del comunicado de marzo de 2024 y verificar la notificación a la AEPD. Se mantiene la separación entre hechos confirmados (dos comunicados, categorías de datos declaradas y evolución de recomendaciones) y cuestiones no acreditadas públicamente (vector técnico inicial, CVE, actor, volumen exacto de afectados y uso fraudulento confirmado).

### Cronología completa de hechos y publicaciones (cuatro fechas)

La siguiente tabla distingue sistemáticamente las cuatro referencias temporales exigidas para el contraste documental: **fecha del hecho**, **fecha de publicación**, **fecha de actualización** y **fecha de consulta** (todas expresadas en zona horaria `Europe/Madrid`):

| ID | Fecha del hecho (`Europe/Madrid`) | Fecha de publicación | Fecha de actualización | Fecha de consulta | Evento o afirmación atribuida | Fuentes | Limitación |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C-01 | 29-09-2023 | 11-10-2023 | 22-03-2024 | 25-11-2026 | Air Europa detecta internamente un acceso no autorizado en su entorno tecnológico de pagos web, según recoge posteriormente el aviso ciudadano de INCIBE. | `F-01` | No consta públicamente desde qué fecha previa permaneció activo el acceso no autorizado ni cómo se detectó. |
| C-02 | 10-10-2023 | 11-10-2023 | Sin actualización | 25-11-2026 | Air Europa remite un primer correo electrónico a los clientes afectados informando del incidente en el entorno de pagos web, limitando los datos sustraídos a tarjeta, caducidad y CVV, afirmando que no afecta a ningún otro dato personal y solicitando cancelar la tarjeta. | `F-03`, `F-04` | El texto del correo se conoce a través de citas literales entrecomilladas (`F-03`) y resúmenes (`F-04`), no mediante archivo original descargado. |
| C-03 | 10-10-2023 | 10-10-2023 | Sin actualización | 25-11-2026 | Medios nacionales (*El País*, *El Confidencial*, *La Vanguardia*, *Xataka*) difunden la alerta tras confirmarla la aerolínea, cobertura que posteriormente es agregada en la bitácora de INCIBE-CERT. | `F-02` | Cobertura periodística inicial dependiente de las declaraciones de la compañía; no aporta verificación técnica independiente. |
| C-04 | 11-10-2023 | 11-10-2023 | 22-03-2024 | 25-11-2026 | INCIBE publica su aviso ciudadano oficial recomendando identificar la tarjeta empleada en la web de Air Europa, contactar con la entidad bancaria para anularla/sustituirla y vigilar movimientos sospechosos. | `F-01` | Refleja el alcance preliminar comunicado por la empresa mientras la investigación forense seguía en curso. |
| C-05 | 30-10-2023 | 30-10-2023 | 22-03-2024 | 25-11-2026 | INCIBE-CERT incorpora el incidente en su Bitácora de ciberseguridad sintetizando el ataque al entorno de pagos web, la recomendación de cancelar tarjetas y la ausencia de evidencias de uso fraudulento. | `F-02` | Ficha descriptiva sin indicadores de compromiso (IoC) ni detalles de arquitectura interna. |
| C-06 | 21-03-2024 | 21-03-2024 | Sin actualización | 25-11-2026 | Air Europa envía un segundo comunicado a sus clientes (y traslada nota a medios) informando que la investigación forense continuada del incidente de octubre de 2023 reveló la exposición de datos identificativos y de contacto (nombre, DNI/pasaporte, fecha nacimiento, nacionalidad, teléfono, email y número SUMA), excluyendo contraseñas y tarjetas adicionales. | `F-05`, `F-06` | Los titulares secundarios de `F-05` y `F-06` hablan de «nuevo acceso» o «nueva brecha», pero el cuerpo de ambas fuentes aclara que deriva del incidente de octubre de 2023. |
| C-07 | 22-03-2024 | 11-10-2023 (`F-01`) / 30-10-2023 (`F-02`) | 22-03-2024 | 25-11-2026 | INCIBE e INCIBE-CERT actualizan sus respectivas publicaciones añadiendo la relación de datos personales expuestos en marzo de 2024 y reorientando las recomendaciones hacia la prevención de *phishing*, *smishing* y *vishing*. | `F-01`, `F-02` | Mantiene sin publicar el motivo técnico del desfase de cinco meses ni la cifra total de afectados. |

## 5. Fuentes y método

### Registro actualizado de fuentes y auditoría de dependencias

En cumplimiento de la revisión de `PF-P1` y los requisitos de `PF-P2`, se ha auditado la cadena de procedencia de las **seis fuentes registradas (`F-01` a `F-06`)** en [`registros/fuentes.csv`](registros/fuentes.csv), corrigiendo la clasificación previa para distinguir con rigor entre fuente originaria del incidente, organismo institucional dependiente y medio verificador o consumidor:

| ID | Fuente y tipo real | Origen del que depende | Literalidad vs. resumen | Valoración (fiabilidad y credibilidad) |
| --- | --- | --- | --- | --- |
| `F-01` | **INCIBE (Ciudadanía / OSI)** · Secundaria institucional | Depende de las notificaciones oficiales trasladadas por Air Europa (octubre 2023 y marzo 2024) y seguimiento propio. **No es fuente primaria del incidente.** | Sintetiza el alcance comunicado y formula pautas preventivas institucionales propias. | Fiabilidad alta (organismo nacional de referencia); credibilidad alta en hechos notificados y recomendaciones. |
| `F-02` | **INCIBE-CERT (Bitácora)** · Secundaria institucional / agregadora | Depende de la notificación de Air Europa, del aviso ciudadano de INCIBE (`F-01`) y **agrega cobertura de prensa** del 10-10-2023 (*El País*, *El Confidencial*, *La Vanguardia*, *Xataka*). | Resume el incidente y enlaza las referencias periodísticas de origen. | Fiabilidad alta; credibilidad alta, condicionada a la ausencia de verificación forense propia publicada. |
| `F-03` | **Maldita.es (Maldita Tecnología)** · Secundaria con citas literales | Correo electrónico remitido por Air Europa a clientes el 10-10-2023, aviso de INCIBE (`F-01`) y consultas a expertos/ADICAE. | **Cita literalmente** entre comillas fragmentos clave del primer correo de Air Europa (no transcribe el correo íntegro de cabecera a pie). | Fiabilidad media-alta; credibilidad alta en los fragmentos entrecomillados literales y media-alta en análisis contextual. |
| `F-04` | **OCU** · Secundaria (resumen informativo) | Comunicación inicial de Air Europa a clientes (10-10-2023) y aviso de INCIBE (`F-01`). | **Resume** el contenido del comunicado inicial de Air Europa (no lo reproduce literalmente) y añade guía legal bancaria. | Fiabilidad media-alta; credibilidad alta en la síntesis de datos de tarjeta afectados y derechos de reclamación. |
| `F-05` | **FACUA** · Secundaria (resumen con citas parciales) | Segundo comunicado oficial remitido por Air Europa a clientes el 21-03-2024. | **Resume** el segundo comunicado e incorpora **citas parciales** entrecomilladas (sobre la investigación forense y la exclusión de contraseñas y tarjetas). | Fiabilidad media-alta; credibilidad alta en los campos de datos enumerados; media en el encuadre del titular («nuevo acceso»). |
| `F-06` | **Europa Press (Portaltic)** · Secundaria con citas literales | Comunicado oficial de Air Europa del 21-03-2024 y declaraciones directas de la aerolínea a la agencia. | **Cita literalmente** fragmentos del segundo comunicado de Air Europa (investigación forense, refuerzo de seguridad y notificación a la AEPD). | Fiabilidad media-alta; credibilidad alta en las citas atribuidas a la empresa; media en el titular («nueva brecha»). |

### Método de obtención y contraste

Las consultas se realizaron de forma pasiva sin sesión iniciada y con operadores acotados, registrando fecha, hora, zona horaria (`Europe/Madrid`), herramienta y términos exactos en [`registros/bitacora.csv`](registros/bitacora.csv) (incluida una búsqueda sin resultado útil en la web corporativa actual de Air Europa). Varias fuentes que reproducen un mismo comunicado (`F-03`/`F-04` en 2023; `F-05`/`F-06` en 2024) se tratan como un único origen empresarial corroborado en su difusión, no como investigaciones independientes.

## 6. Resultados y evidencias

### Tabla de hallazgos vinculada a preguntas y evidencias

| Hallazgo | Pregunta | Observación verificable | Fuente y fecha | Qué no demuestra |
| --- | --- | --- | --- | --- |
| H-01 | PI-01 | En la comunicación inicial del 10-10-2023, Air Europa informó que el ataque en su entorno de pagos web comprometió datos de tarjetas (número, caducidad y CVV) y afirmó literalmente que *«los datos sustraídos son únicamente los relacionados con las tarjetas bancarias y que no se ha visto afectado ningún otro dato personal»*, pese a señalar que la investigación continuaba abierta. | `F-01`, `F-02`, `F-03` (11-10-2023), `F-04` (11-10-2023) | No demuestra que la compañía ocultara información deliberadamente; acredita lo afirmado antes de concluir el análisis forense. |
| H-02 | PI-01 | El 21-03-2024 (actualizado institucionalmente el 22-03-2024), Air Europa comunicó que, tras continuar la *«investigación forense»* sobre el incidente de octubre de 2023, detectó la exposición adicional de datos identificativos y de contacto (nombre, apellidos, DNI/pasaporte, fecha de nacimiento, nacionalidad, teléfono, correo electrónico y número Air Europa SUMA), excluyendo contraseñas y tarjetas adicionales, y notificó los hechos a la AEPD. | `F-01` (Act. 22-03-2024), `F-02` (Act. 22-03-2024), `F-05` (21-03-2024), `F-06` (21-03-2024) | No demuestra un segundo ciberataque independiente en marzo de 2024; todas las fuentes lo vinculan al análisis forense del incidente de otoño de 2023. |
| H-03 | PI-02 | Las recomendaciones preventivas evolucionaron desde una medida de contención financiera directa en octubre de 2023 (anulación y sustitución de la tarjeta bancaria usada en la web) hacia medidas de vigilancia permanente y verificación de identidad en marzo de 2024 ante posibles engaños dirigidos (*phishing*, *smishing*, *vishing*), dado que los datos identificativos expuestos no son revocables. | `F-01` (11-10-2023 y Act. 22-03-2024), `F-03`, `F-04`, `F-05`, `F-06` | No demuestra qué porcentaje de clientes ejecutó efectivamente la cancelación de su tarjeta ni mide el grado de cumplimiento real. |
| H-04 | PI-03 | En ambas oleadas de notificación (octubre de 2023 y marzo de 2024), las comunicaciones recogen que Air Europa declaraba que *«no tiene evidencias de que la filtración de datos se haya empleado para cometer algún tipo de fraude»*, planteando los riesgos de ingeniería social o cargos no autorizados como posibilidades preventivas derivadas de la tipología de datos comprometidos. | `F-01`, `F-02`, `F-03`, `F-04`, `F-05`, `F-06` | Conforme a la Condición 2 del alcance, no permite atribuir ningún fraude posterior concreto sufrido por clientes a esta brecha ni descartar intentos individuales posteriores. |
| H-05 | PI-01; PI-02 | Ninguna de las seis fuentes consultadas publica el vector técnico de entrada en la pasarela de pago, una vulnerabilidad CVE específica, indicadores de compromiso (IoC) ni el número total exacto de afectados en cada fase. | `F-01` a `F-06` | Impide realizar atribuciones técnicas, asociar el caso a una CVE concreta o auditar la infraestructura actual de la aerolínea (Condición 3 del alcance). |

### Comparación literal de los dos comunicados de Air Europa (núcleo de `PI-01` y `PI-02`)

El contraste directo entre los fragmentos literales y elementos comunicados en octubre de 2023 (`F-03`, `F-04`) y marzo de 2024 (`F-05`, `F-06`) muestra con exactitud cómo varió el mensaje trasladado al cliente:

| Dimensión comparada | Primer comunicado (10 de octubre de 2023) · `F-03`, `F-04` | Segundo comunicado (21 de marzo de 2024) · `F-05`, `F-06` | Variación analítica relevante |
| --- | --- | --- | --- |
| **Origen y naturaleza del suceso** | Comunica un ciberataque detectado en el entorno tecnológico de pagos web, dirigido a *«todos aquellos usuarios que han sido afectados tras el ataque sufrido»* (`F-03`). | Vincula la nueva notificación con la *«investigación forense»* continuada tras el ataque sufrido en octubre de 2023 (`F-05`, `F-06`), descartando que sea un incidente desconectado. | Pasa de una alerta inmediata de contención inicial a una rectificación derivada del cierre o avance del análisis forense. |
| **Datos declarados como afectados** | Afirma que los datos comprometidos son exclusivamente los vinculados al medio de pago utilizado en la web: **número de tarjeta, fecha de caducidad y código CVV** (`F-03`, `F-04`). | Detalla la exposición adicional de ocho categorías identificativas y de contacto: **nombre, apellidos, DNI o pasaporte, fecha de nacimiento, nacionalidad, teléfono, correo electrónico y número de socio Air Europa SUMA** (`F-05`, `F-06`). | Evoluciona de datos financieros revocables (PCI-DSS) a datos personales persistentes (PII) que permiten perfilar e identificar al pasajero. |
| **Exclusiones expresas afirmadas** | Asegura literalmente que *«los datos sustraídos son únicamente los relacionados con las tarjetas bancarias y que no se ha visto afectado ningún otro dato personal»* (`F-03`). | Asegura que en esta ampliación **no se han visto afectadas contraseñas de acceso** ni nuevos datos de tarjetas bancarias (`F-05`, `F-06`). | La exclusión absoluta de octubre de 2023 quedó desmentida cinco meses después; en marzo de 2024 la exclusión se acota a credenciales y nuevas tarjetas. |
| **Constancia de uso fraudulento** | Declara literalmente que la aerolínea *«no tiene evidencias de que la filtración de datos se haya empleado para cometer algún tipo de fraude»* (`F-03`). | Mantiene que no consta evidencia acreditada de que los datos personales expuestos se hayan utilizado de forma efectiva para cometer fraudes (`F-01`, `F-06`). | Constancia invariable de ausencia de fraude probado en el momento de emitir ambos avisos. |
| **Recomendación principal al usuario** | **Acción reactiva e inmediata:** identificar la tarjeta usada en la web y contactar con el banco para proceder a su **bloqueo o cancelación y sustitución**, además de revisar extractos (`F-03`, `F-04`). | **Vigilancia continua y prevención cognitiva:** extremar la precaución ante correos, SMS o llamadas sospechosas (*phishing*, *smishing*, *vishing*) que suplanten a la compañía u otras entidades (`F-01`, `F-05`, `F-06`). | Cambio estructural en la gestión del riesgo: una tarjeta se anula y pierde validez; un DNI, correo o teléfono exige defensa permanente contra ingeniería social. |

## 7. Análisis

### Análisis provisional por preguntas de inteligencia

* **Respecto a `PI-01` (hechos confirmados vs. no acreditados):** El contraste entre `F-01`–`F-06` confirma que la comunicación escalonada de Air Europa adoleció en octubre de 2023 de un cierre prematuro del perímetro de datos afectados (`H-01`). Al afirmar categóricamente que no existía ningún otro dato personal comprometido mientras la investigación seguía abierta, la entidad asumió un riesgo comunicativo elevado que obligó a una rectificación cinco meses después (`H-02`). Para un equipo de atención al cliente, la lección operativa es clara: durante una investigación forense abierta, las comunicaciones iniciales deben ceñirse a los activos confirmados en ese instante sin ofrecer garantías negativas absolutas sobre el resto de bases de datos.
* **Respecto a `PI-02` (evolución de las recomendaciones al usuario):** La evolución de pautas (`H-03`) responde a la naturaleza técnica del activo comprometido. En octubre de 2023, la exposición simultánea de PAN, fecha de caducidad y CVV habilitaba compras no presenciales inmediatas, haciendo imprescindible la revocación del instrumento de pago (`F-01`, `F-04`). En cambio, en marzo de 2024, al tratarse de atributos de identidad estáticos (DNI/pasaporte, fecha de nacimiento, correo, teléfono y número de fidelización SUMA), la mitigación técnica por revocación resulta imposible; por ello, INCIBE y la compañía trasladan el peso de la defensa a la verificación de canales y la desconfianza ante contactos no solicitados (`F-01`, `F-05`, `F-06`).
* **Respecto a `PI-03` (riesgos de fraude secundario y límites de atribución):** Conforme a la Condición 2 del alcance aprobado, los datos expuestos justifican técnicamente dos vectores de riesgo preventivo (`H-04`): en la primera fase, cargos fraudulentos en comercio electrónico (*card-not-present*); en la segunda fase, campañas de *spearphishing* o *vishing* altamente verosímiles al combinar identidad civil completa (nombre, DNI, nacionalidad) con datos de relación comercial (número SUMA). No obstante, la falta de indicadores técnicos y la declaración institucional de ausencia de fraude probado impiden atribuir cualquier intento de estafa posterior recibido por un cliente a esta filtración específica.
* **Organizaciones, publicaciones e infraestructura dentro del alcance (Condición 3):** Se han verificado las publicaciones institucionales y periodísticas dentro del periodo acotado (`F-01` a `F-06`), constatando también la ausencia de notas de prensa permanentes activas en el dominio corporativo actual de Air Europa. En aplicación estricta de la Condición 3 de aprobación del alcance, **no se ha consultado ni analizado la infraestructura técnica actual de Air Europa** (DNS, certificados CT ni índices externos). La única referencia de infraestructura dentro del alcance es la mención documental al «entorno tecnológico de pagos web» afectado en septiembre-octubre de 2023 (`H-05`), justificando la ausencia de datos técnicos adicionales por la falta de publicación del informe forense interno.

### Explicaciones alternativas sobre el desfase de cinco meses entre notificaciones

Para explicar por qué la exposición de datos personales y de contacto se notificó en marzo de 2024 (`H-02`) y no en octubre de 2023 (`H-01`), se plantean tres explicaciones plausibles:

| Explicación plausible | Evidencia a favor | Evidencia en contra | Información pendiente | Valoración provisional |
| --- | --- | --- | --- | --- |
| **EA-01 · Descubrimiento tardío durante la investigación forense continuada:** El acceso inicial en septiembre de 2023 afectó a componentes de la pasarela o sistemas conectados cuya reconstrucción completa de registros (*logs*) llevó meses hasta acreditar la exfiltración de tablas con datos personales. | Tanto `F-01` y `F-02` (actualizaciones del 22-03-2024) como las citas literales de Air Europa en `F-05` y `F-06` atribuyen expresamente el hallazgo a la *«investigación forense»* sobre el incidente de octubre de 2023. | Resulta llamativo que en octubre de 2023 se afirmara con rotundidad que ningún otro dato personal estaba afectado si el análisis forense aún no había descartado otras tablas. | Cronología técnica interna de la investigación forense y alcance de los *logs* conservados en la pasarela de pago. | **Explicación más respaldada** por la convergencia de todas las fuentes institucionales y declaraciones de la entidad. |
| **EA-02 · Detección de indicios externos o aparición posterior de datos en fuentes cerradas:** La empresa pudo tener constancia o sospecha de la exposición de datos personales meses después al detectarse muestras o referencias externas vinculadas al mismo incidente de 2023. | Explicaría por qué la segunda notificación se produce de forma repentina cinco meses después de haber dado por acotado el perímetro a tarjetas bancarias. | Ninguna de las fuentes oficiales (`F-01`, `F-02`) ni periodísticas (`F-05`, `F-06`) menciona la detección de una filtración publicada en foros ni una extorsión externa. | Confirmación o descarte oficial por parte de INCIBE-CERT o la AEPD sobre el detonante exacto de la notificación de marzo de 2024. | **Plausible pero sin evidencia documental directa** en fuentes abiertas dentro del alcance. |
| **EA-03 · Segundo incidente independiente agrupado comunicativamente con el anterior:** Se habría producido un nuevo acceso no autorizado en marzo de 2024 presentado públicamente como continuación del caso de 2023. | Los titulares periodísticos secundarios de `F-05` (*«nuevo acceso ilícito»*) y `F-06` (*«nueva brecha de seguridad»*) utilizan inicialmente esa terminología. | El propio cuerpo de `F-05` y `F-06`, junto con las actualizaciones de `F-01` y `F-02`, desmienten el titular al precisar que se trata de datos comprometidos durante el incidente de octubre de 2023. | Acceso al expediente de notificación remitido por Air Europa a la AEPD el 21-03-2024. | **Explicación debilitada** por la contradicción directa entre los titulares y el contenido verificado de las fuentes. |

### Revisión de sesgos y contradicciones

* **Sesgo de encuadre en titulares periodísticos (`F-05` y `F-06`):** En marzo de 2024, tanto FACUA (`F-05`) como Europa Press (`F-06`) titularon hablando de «nuevo acceso» o «nueva brecha», lo que inducía inicialmente a contabilizar dos ciberataques distintos. El contraste con el cuerpo de ambas noticias y con las actualizaciones de INCIBE (`F-01`, `F-02`) permitió corregir ese sesgo y confirmar que se trataba de un único incidente con ampliación de alcance.
* **Sesgo de confirmación por declaración única (`H-01`):** En octubre de 2023, las fuentes secundarias repitieron la afirmación de Air Europa de que no había otros datos personales afectados (`F-03`, `F-04`). El seguimiento longitudinal hasta marzo de 2024 demuestra que varias repeticiones de un mismo comunicado inicial no convierten una declaración de parte en una certeza definitiva mientras la investigación sigue abierta.

## 8. Amenazas, indicadores y comportamientos

### Primera lectura provisional de amenazas (Tema 6)

De acuerdo con los requisitos de `PF-P2` y las Condiciones 2 y 3 del alcance aprobado, se distingue entre **observaciones técnicas acreditadas**, **escenarios preventivos de comportamiento** y **límites de atribución**:

1. **Indicadores publicados:** Ninguna de las fuentes oficiales (`F-01`, `F-02`) ni las comunicaciones de la entidad (`F-03` a `F-06`) ha publicado indicadores de compromiso (direcciones IP, dominios maliciosos, hashes de artefactos o identificadores CVE). En consecuencia, no se incorporan indicadores sin evidencia.
2. **Comportamientos documentados y escenarios preventivos (MITRE ATT&CK):** Dado que no se conoce el vector técnico de entrada en la pasarela web (`H-05`), no procede asignar técnicas de acceso inicial observadas (como `T1190`) como hechos confirmados. Únicamente pueden fundamentarse como **escenarios preventivos derivados de los datos expuestos** (`PI-03`) las conductas de ingeniería social contra usuarios advertidas por INCIBE (`F-01`):

| Indicador o comportamiento | Fuente y fecha | Relación con el caso | Técnica MITRE ATT&CK (escenario preventivo) | Limitación y condición de alcance |
| --- | --- | --- | --- | --- |
| Compromiso de confidencialidad en entorno de pagos web (datos de tarjeta: PAN, caducidad, CVV) | `F-01` (11-10-2023), `F-02` (30-10-2023), `F-03` (11-10-2023) | Hecho documental observado en la primera fase; habilita teóricamente el uso fraudulento de tarjetas en compras no presenciales. | No se asigna técnica ATT&CK de intrusión por ausencia de evidencia técnica pública sobre el mecanismo de captura en la pasarela. | No se conocen el vector técnico, la CVE ni el actor responsable (`H-05`). |
| Exposición de datos identificativos y de contacto (nombre, DNI/pasaporte, email, teléfono, nº SUMA) | `F-01` (Act. 22-03-2024), `F-05` (21-03-2024), `F-06` (21-03-2024) | Hecho documental observado en la segunda fase; permite elaborar pretextos personalizados creíbles suplantando a la aerolínea o entidades bancarias. | **Escenario preventivo:** `T1566` (*Phishing* / *Spearphishing* dirigido por correo, SMS o llamada, `T1566.002`). | **No acredita que se haya producido una campaña concreta atribuible a esta brecha** (Condición 2); describe exclusivamente el riesgo preventivo justificado por INCIBE (`F-01`). |
| Posible suplantación de identidad o acceso no autorizado a cuentas vinculadas de usuarios | `F-01` (Act. 22-03-2024), `F-03` (11-10-2023) | Riesgo preventivo señalado por INCIBE y verificadores ante la combinación de documento de identidad, fecha de nacimiento y número de fidelización SUMA. | **Escenario preventivo:** `T1078` (*Valid Accounts* — riesgo teórico si un tercero intentara validar identidad ante soporte sin segundo factor). | Air Europa confirmó que **no se filtraron contraseñas** (`F-05`, `F-06`), lo que reduce el riesgo de reutilización directa de credenciales. |

*Nota metodológica:* Esta lectura provisional será revisada en clase antes del tercer avance (`PF-P3`), manteniendo la separación estricta entre hechos observados y escenarios preventivos.

## 9. Confianza y limitaciones

### Evaluación de confianza de las valoraciones principales

La confianza expresa la calidad y suficiencia de la evidencia disponible, separándola de la probabilidad de cada explicación.

| Valoración | Confianza alta, media o baja | Evidencia y razonamiento | Limitación que puede cambiarla |
| --- | --- | --- | --- |
| **V-01 (`PI-01` · Evolución de los dos comunicados):** El 10-10-2023 Air Europa acotó la brecha a tarjetas excluyendo otros datos personales y el 21-03-2024 amplió el alcance a datos identificativos y de contacto (`H-01`, `H-02`). | **Alta** | Convergencia entre avisos de INCIBE/INCIBE-CERT (`F-01`, `F-02`) y citas literales en prensa y asociaciones (`F-03`–`F-06`) sobre un mismo origen empresarial. | La publicación íntegra oficial de ambos correos podría matizar cláusulas secundarias. |
| **V-02 (`PI-01` · Causa del desfase de cinco meses):** La explicación más respaldada es el descubrimiento tardío durante la investigación forense continuada (`EA-01`). | **Media** | Todas las fuentes de marzo de 2024 atribuyen el hallazgo a la investigación forense, pero dependen exclusivamente del relato de la aerolínea. | Una resolución de la AEPD o un informe técnico de INCIBE-CERT podría confirmar un detonante externo (`EA-02`). |
| **V-03 (`PI-02` · Cambio de recomendaciones preventivas):** Las pautas pasaron de anulación urgente de tarjeta (oct. 2023) a prevención continua frente a ingeniería social (mar. 2024) (`H-03`). | **Alta** | Acreditado directamente en las dos fases de `F-01` y en `F-03`–`F-06`. | No mide el grado real de cumplimiento por parte de los usuarios. |
| **V-04 (`PI-03` · Riesgos secundarios y límites de atribución):** Los datos habilitan escenarios preventivos de cargos no autorizados y engaño dirigido, pero no permiten atribuir fraudes concretos (`H-04`). | **Alta** (límite de atribución) / **Media** (impacto real posterior) | Ambas oleadas declaran ausencia de fraude probado, pero no descartan intentos individuales no comunicados. | Denuncias confirmadas oficialmente vinculadas técnicamente a esta filtración. |
| **V-05 (`PI-01`–`PI-03` · Ausencia de datos técnicos públicos):** No constan IoC, CVE ni cifra exacta de afectados (`H-05`). | **Alta** | Verificado en las seis fuentes (`F-01`–`F-06`). | Publicación posterior de expediente de la AEPD o aviso técnico de INCIBE-CERT. |

| Nivel | Orientación aplicada |
| --- | --- |
| **Alta** | Evidencia directa o contraste adecuado sobre el hecho comunicado, sin contradicciones decisivas pendientes. |
| **Media** | Apoyo razonable condicionado por dependencia de un único origen o carencias que pueden modificar la valoración. |
| **Baja** | Apoyo escaso, indirecto o contradictorio; no sostiene conclusiones categóricas. |

## 10. Conclusiones y recomendaciones

### Respuesta al encargo

* **`PI-01`:** En octubre de 2023 se comunicó la exposición de datos de tarjeta y se descartaron otros datos personales (`H-01`); en marzo de 2024 se amplió a datos identificativos y de contacto manteniendo excluidas contraseñas y nuevas tarjetas (`H-02`). Siguen sin acreditarse el vector técnico, CVE, IoC y volumen de afectados (`H-05`).
* **`PI-02`:** Las recomendaciones evolucionaron de revocación bancaria urgente a prevención cognitiva continua ante *phishing*, *smishing* y *vishing* por la naturaleza no revocable de los datos personales (`H-03`).
* **`PI-03`:** Los datos justifican escenarios preventivos de ingeniería social y cargos *card-not-present*, pero sin base para atribuir incidentes posteriores concretos a esta brecha (`H-04`).
* **Decisión apoyada:** Implantar comunicación escalonada con fórmulas de alcance provisional mientras la investigación siga abierta, separar guiones de soporte según revocabilidad del dato y reforzar la verificación de identidad sin atribuir fraudes no probados.

### Prioridades

| ID | Recomendación | Hallazgo que la sostiene | Responsable propuesto | Prioridad y plazo orientativo | Comprobación de cumplimiento |
| --- | --- | --- | --- | --- | --- |
| **R-01** | Sustituir garantías negativas absolutas por cláusulas de alcance provisional en avisos iniciales mientras la investigación siga abierta. | `H-01`, `H-02` | Dirección de Atención al Cliente y Comunicación de Crisis (propuesto) | Alta · 15 días | Plantillas aprobadas y simulacro de comunicación en dos fases sin cierres prematuros. |
| **R-02** | Separar protocolos de atención al cliente entre datos revocables (tarjetas) y no revocables (datos personales). | `H-03` | Jefatura de Operaciones de Atención al Cliente (propuesto) | Alta · 30 días | Dos guiones publicados y validados en auditoría de interacciones de soporte. |
| **R-03** | Reforzar la verificación de identidad en soporte evitando validar clientes únicamente con datos personales potencialmente filtrados (DNI, fecha de nacimiento, teléfono o número de socio). | `H-02`, `H-04` | Prevención de Fraude y Atención al Cliente (propuesto) | Alta · 30–45 días | Procedimiento implantado en *call center* y 100 % de cumplimiento en llamadas de control. |
| **R-04** | Mantener una página pública y versionada de avisos de seguridad con fecha y hora para reducir confusión en titulares. | `H-01`, `H-02`, `H-05` | Comunicación Corporativa y DPD (propuesto) | Media · 45–60 días | Portal de avisos activo con control de versiones verificable. |
| **R-05** | Incluir guías antiphishing multicanal con dominios y teléfonos oficiales en cada aviso de brecha con PII. | `H-03`, `H-04` | Prevención de Fraude y Comunicación al Cliente (propuesto) | Media · 30 días | Guía enlazada en plantillas sin enlaces acortados ni peticiones de credenciales. |
| **R-06** | Formar al equipo de primera línea para registrar reportes de *phishing* como alertas preventivas sin atribuirlos causalmente a una brecha sin confirmación técnica. | `H-04`, `H-05` | Prevención de Fraude y Respuesta a Incidentes (propuesto) | Media-Baja · 60 días | Criterio documentado en manual de fraude y formación impartida. |

### Próxima revisión

El informe deberá revisarse si la AEPD publica una resolución sobre el incidente, si INCIBE-CERT difunde indicadores técnicos (IoC/CVE) o si aparece una copia oficial archivada de los comunicados de Air Europa. Las auditorías sobre la infraestructura actual de la aerolínea quedan fuera de alcance.

## 11. Referencias

| ID | Autor u organización | Título | Fecha de publicación | URL o referencia | Fecha de consulta |
| --- | --- | --- | --- | --- | --- |
| F-01 | INCIBE (Oficina de Seguridad del Internauta / Ciudadanía) | *[Actualización] Air Europa informa de un ciberataque y comunica a sus clientes cancelar su tarjeta* | 11-10-2023 (Act. 22-03-2024) | https://www.incibe.es/ciudadania/avisos/air-europa-informa-de-un-ciberataque-y-comunica-sus-clientes-cancelar-su-tarjeta | 25-11-2026 |
| F-02 | INCIBE-CERT | *Air Europa sufre un ciberataque y pide a sus clientes que cancelen su tarjeta de crédito (Bitácora de ciberseguridad)* | 30-10-2023 (Act. 22-03-2024) | https://www.incibe.es/incibe-cert/publicaciones/bitacora-de-seguridad/air-europa-sufre-un-ciberataque-y-pide-sus-clientes-que-cancelen-su | 25-11-2026 |
| F-03 | Maldita.es (Maldita Tecnología) | *El ciberataque a Air Europa y la filtración de datos personales de los clientes: preguntas y respuestas* | 11-10-2023 | https://maldita.es/malditatecnologia/20231011/air-europa-ciberataque-datos/ | 25-11-2026 |
| F-04 | OCU (Organización de Consumidores y Usuarios) | *Filtración de datos en Air Europa: cancela tu tarjeta* | 11-10-2023 | https://www.ocu.org/tecnologia/internet-telefonia/noticias/ciberataque-air-europa | 25-11-2026 |
| F-05 | FACUA (Consumidores en Acción) | *Air Europa sufre un nuevo acceso ilícito a datos personales de sus clientes, aunque asegura que no hay contraseñas ni tarjetas afectadas* | 21-03-2024 | https://facua.org/noticias/air-europa-sufre-un-nuevo-acceso-ilicito-a-datos-personales-de-sus-clientes-aunque-asegura-que-no-hay-contrasenas-ni-tarjetas-afectadas/ | 25-11-2026 |
| F-06 | Europa Press (Portaltic) | *Air Europa sufre una nueva brecha de seguridad que expone datos personales de sus clientes, aunque no bancarios* | 21-03-2024 | https://www.europapress.es/portaltic/ciberseguridad/noticia-air-europa-sufre-nueva-brecha-seguridad-expone-datos-personales-clientes-no-bancarios-20240321172415.html | 25-11-2026 |

## 12. Anexos

### Anexo A. Evaluación de fuentes y evidencias

El registro estructurado de las seis fuentes (`F-01` a `F-06`), con su dependencia, valoración de fiabilidad y credibilidad, se encuentra en [`registros/fuentes.csv`](registros/fuentes.csv), y el registro de integridad en [`registros/integridad.csv`](registros/integridad.csv). En esta fase `PF-P2` todas las consultas se han efectuado de forma documental sobre URLs públicas verificadas sin descargar volcados ni muestras.

### Anexo B. Bitácora y cambios del alcance

El detalle cronológico de las consultas ejecutadas (incluyendo términos exactos de búsqueda, herramienta, zona horaria y búsquedas sin resultado útil en la web corporativa actual de Air Europa) se documenta en [`registros/bitacora.csv`](registros/bitacora.csv). Se mantienen íntegras las tres condiciones de aprobación del 4 de noviembre de 2026.

### Anexo C. Aplicación de los temas

En `PF-P2` se han aplicado: **Tema 1** (revisión de preguntas y trazabilidad), **Tema 2** (OPSEC y minimización documental), **Tema 3** (auditoría de dependencias de fuentes y contraste literal de comunicaciones), **Tema 4** (acotación documental conforme a la Condición 3), **Tema 5** (evaluación de límites sobre fuentes cerradas y ausencia de fraude probado), **Tema 6** (primera lectura provisional de amenazas y escenarios preventivos ATT&CK), **Tema 7** (comparación de explicaciones plausibles y revisión de sesgos) y **Tema 8** (normalización de registros CSV y verificación de extensión mediante `contar-palabras.mjs`). El desglose completo se incluye en [`seguimiento.md`](seguimiento.md).

### Anexo D. Seguimiento y herramientas

La evolución del proyecto, las correcciones aplicadas tras la revisión de `PF-P1` y las cuestiones previstas para revisar en clase se detallan en [`seguimiento.md`](seguimiento.md).

### Anexo E. Autoría, colaboración y uso de IA

El trabajo es de elaboración individual. La declaración y el registro acumulado de uso de inteligencia artificial conforme al Nivel C de la asignatura se documentan en [`registro-ia.md`](registro-ia.md) y sus evidencias en la carpeta `ia/`.