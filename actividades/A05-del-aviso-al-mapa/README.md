# A05 · Del aviso al mapa

| | |
|---|---|
| **Temas** | 5 · Fuentes cerradas y dark web · 6 · Threat Intelligence y MITRE ATT&CK |
| **Modalidad** | Individual |
| **Duración** | Unas **2 horas**: 1 h 30 min de trabajo en Navigator, en clase, y unos 30 minutos para el informe breve |
| **Producto** | Capas de ATT&CK Navigator, sus exportaciones y un informe breve con su registro de trabajo |
| **Entrega** | Viernes 18 de diciembre de 2026, antes de las 23:59 |
| **Régimen de IA** | Nivel C · IA de apoyo, con uso obligatoriamente declarado |
| **Guía** | [Guía paso a paso de ATT&CK Navigator](guia-navigator.md) |

---

## 1. Objeto

Vas a convertir un **aviso real** sobre el ransomware Akira en un mapa de técnicas de MITRE ATT&CK con **ATT&CK Navigator**, la aplicación de MITRE para anotar la matriz. Después compararás ese mapa con lo que la propia base de ATT&CK atribuye al grupo y lo usarás para decidir qué defensas priorizar.

La actividad está pensada para recorrer **Navigator completo en una sesión**: abrir una capa, describirla, marcar técnicas, colorearla, actualizarla de versión, combinar capas con expresiones, seleccionar por mitigación y exportar. Para que dé tiempo, recibes una **capa base** con siete de las doce tablas del aviso ya marcadas. Tú completas las otras cinco, que son las que contienen las trampas: una técnica que no es de la matriz Enterprise, técnicas que cambian de identificador y subtécnicas que hay que marcar sin arrastrar las vecinas.

Cada conclusión sale de una capa que has construido tú, que se puede abrir en Navigator y que queda registrada.

## 2. Contexto profesional

Cuando se publica un aviso sobre una amenaza, un equipo de defensa se hace siempre las mismas preguntas: ¿qué hace exactamente este grupo?, ¿lo que dice este aviso coincide con lo que ya sabíamos?, ¿qué medidas cubren la mayor parte de lo que hace? Representar el aviso como una capa de ATT&CK permite responderlas con un lenguaje común y compararlo con otras fuentes.

Ese trabajo tiene trampas que vas a encontrar: avisos que usan una versión antigua de ATT&CK, identificadores que han cambiado, técnicas de otra matriz y colores que parecen decir más de lo que dicen. Además, una parte del comportamiento de estos grupos ocurre fuera de la red de la víctima, en los canales cerrados del Tema 5: el sitio donde publican los datos robados, la negociación por Tor y la compra de accesos. Saber dónde está esa parte, y por qué no se investiga entrando en ella, también forma parte del trabajo.

| Pregunta | Capa que la responde |
|---|---|
| ¿Qué técnicas describe el aviso? | A, en la versión del aviso, y A20, en la versión actual |
| ¿Qué atribuye ATT&CK al grupo? | B |
| ¿En qué coinciden y en qué difieren las dos fuentes? | C |
| ¿Qué parte del comportamiento ocurre en canales cerrados? | Metadatos `Tema 5` en C |
| ¿Qué técnicas quedan sin cubrir con tres medidas del aviso? | M y D |

## 3. El caso

| Fuente | Qué es | Enlace |
|---|---|---|
| **Aviso AA24-109A** | *#StopRansomware: Akira Ransomware*, publicado el 18 de abril de 2024 por FBI, CISA y organismos de varios países, entre ellos el Centro Europeo de Ciberdelincuencia de Europol. Actualizado el **13 de noviembre de 2025**. Usa ATT&CK **versión 18** | [cisa.gov](https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-109a) |
| **Capa base** | Capa de Navigator en ATT&CK v18 con las 31 técnicas de las tablas 11, 12, 13, 15, 16, 18 y 19 del aviso, cada una con su tabla de origen en el comentario | [datos/A05-base-aviso-v18.json](datos/A05-base-aviso-v18.json) |
| **Ficha G1024 · Akira** | Página del grupo en la base de ATT&CK, en la **versión 20**, con su capa descargable para Navigator | [attack.mitre.org](https://attack.mitre.org/groups/G1024/) |
| **ATT&CK Navigator** | Aplicación web de MITRE. La guía está preparada con la versión 5.3.2 | [Navigator](https://mitre-attack.github.io/attack-navigator/) |

Antes de la sesión, repasa en el Tema 6 el apartado [ATT&CK Navigator: capas y comparación](https://github.com/hector-ae21/CIBINT/blob/main/contenidos/06-threat-intelligence-y-mitre-attck/README.md#attck-navigator-capas-y-comparación) y, en el Tema 5, [Ecosistema delictivo y canales cerrados](https://github.com/hector-ae21/CIBINT/blob/main/contenidos/05-fuentes-cerradas-y-dark-web/README.md#ecosistema-delictivo-y-canales-cerrados). Con diez minutos basta.

## 4. Cómo se organiza la sesión

Sigue la [guía paso a paso](guia-navigator.md) en orden. Cada paso indica un tiempo orientativo y termina con una comprobación; no avances hasta cumplirla.

| Bloque | Pasos de la guía | Tiempo | Resultado | Apartado del informe |
|---|---|---:|---|---|
| Preparación | 0 | 8 min | Carpeta, aviso y Navigator abiertos | 8 |
| Capa A | 1 a 4 | 35 min | `A05-A-aviso-v18.json`: el aviso completo en ATT&CK v18 | 1 y 2 |
| Actualización | 5 | 12 min | `A05-A20-aviso-v20.json` y lista de cambios | 3 |
| Capas B y C | 6 y 7 | 18 min | `A05-B-attack-g1024.json` y `A05-C-comparacion.json`, con los metadatos `Tema 5` | 4 y 5 |
| Capas M y D | 8 | 10 min | `A05-M-mitigaciones.json` y `A05-D-prioridades.json` | 6 |
| Exportación | 9 | 5 min | Excel y SVG en `exportaciones/` | 1 |
| Informe breve | Plantilla | 30 min | `README.md` de tu entrega | Todos |

Si al terminar la clase te falta algún paso, lo completas por tu cuenta antes de la fecha de entrega. Como Navigator no guarda nada, **exporta la capa al final de cada paso**: así puedes retomar el trabajo desde el último JSON.

Para comprobar cada capa, usa el script del curso [contar-capa.mjs](contar-capa.mjs). Cuenta las técnicas distintas por puntuación y comprueba que la capa tiene descripción, metadatos y leyenda:

```bash
node actividades/A05-del-aviso-al-mapa/contar-capa.mjs entregas/apellidoNombre/A05/capas/A05-C-comparacion.json --lista
```

## 5. Qué entregas

```text
A05/
├── README.md                          ← informe, copia de plantilla-respuesta.md
├── registro-ia.md                     ← copia de registro-ia.md
├── capas/
│   ├── A05-A-aviso-v18.json
│   ├── A05-A20-aviso-v20.json
│   ├── original-G1024-enterprise-layer.json
│   ├── A05-B-attack-g1024.json
│   ├── A05-C-comparacion.json
│   ├── A05-M-mitigaciones.json
│   └── A05-D-prioridades.json
├── exportaciones/
│   ├── A05-C-comparacion.xlsx
│   ├── A05-C-comparacion.svg
│   └── A05-D-prioridades.svg
├── evidencias/
│   ├── EV-01.png
│   └── …
└── ia/                                ← evidencias del uso de IA, si las hay
```

Cada capa que construyes debe tener **nombre, descripción con su escala, metadatos de fuente y versión, y leyenda**. Una capa sin descripción no se puede interpretar y se valora como incompleta. La capa original de ATT&CK se entrega sin tocar.

## 6. Evidencias y capturas

Las capturas se guardan en `evidencias/` con el nombre `EV-01.png`, `EV-02.png`… y se citan en el registro de trabajo del informe.

| Captura mínima | Qué debe verse |
|---|---|
| EV-01 | La capa A completa, con las subtécnicas anotadas desplegadas |
| EV-02 | El panel **Layer Upgrade** con el grupo *Changes* o *Revocations* abierto |
| EV-03 | La capa C ordenada por puntuación, con la leyenda visible |
| EV-04 | La capa D con la leyenda visible |

Recorta las capturas a la ventana de Navigator. No deben verse otras pestañas, marcadores ni datos de tu sesión.

## 7. Límites

Se aplican íntegramente las [normas de la asignatura](../../NORMAS.md). En esta actividad se concretan así:

| Puedes | No puedes |
|---|---|
| Leer el aviso de CISA, su versión PDF y las fichas de attack.mitre.org | Visitar las direcciones `.onion` del grupo, su sitio de filtraciones, rastreadores que copien su contenido o foros donde se ofrezcan accesos |
| Abrir en Navigator la capa base y las capas oficiales de ATT&CK | Consultar, abrir o comprobar en servicios externos los indicadores del aviso: direcciones, dominios, URL o hashes |
| Usar la versión pública de Navigator con estos datos, que son públicos | Cargar en la versión pública de Navigator información de una organización real que no sea pública |
| Usar `contar-capa.mjs` para comprobar tus capas | Generar o editar el JSON de las capas a mano, con scripts o con IA: las capas se construyen en Navigator |
| Describir de forma general cómo vigilaría un equipo autorizado los canales cerrados | Descargar herramientas o muestras citadas en el aviso |

### Cuándo parar

Si al seguir un enlace del aviso o de una ficha llegas a contenido publicado por un grupo delictivo, datos de víctimas o una descarga inesperada:

1. cierra la página sin capturar ni descargar nada;
2. anota en el registro de trabajo solo qué enlace seguiste y la categoría de lo que apareció;
3. avisa por el [canal privado de la asignatura](../../SECURITY.md).

## 8. Inteligencia artificial · nivel C

**Nivel C · IA de apoyo.** El uso es obligatoriamente declarado.

| Se permite usar IA para… | No se permite usar IA para… |
|---|---|
| Aclarar un concepto, como qué es una subtécnica o una mitigación de ATT&CK | Extraer las técnicas de las tablas del aviso |
| Entender qué hace un botón u opción de Navigator | Generar o editar el JSON de una capa, o escribir las expresiones de comparación |
| Interpretar un mensaje de error de Navigator o del script | Decidir qué mitigación corresponde a una recomendación del aviso |
| Revisar la ortografía de un texto ya escrito por ti | Redactar el informe, elegir prioridades o sacar conclusiones |

**Nunca se introducen en una IA** el texto de las tablas del aviso, tus capas ni tus capturas. La IA no es una fuente: ningún dato sobre un grupo puede apoyarse en lo que diga un asistente.

**Cómo se declara.** Copia [registro-ia.md](registro-ia.md) en tu carpeta de entrega:

1. por cada uso, copia el bloque «Uso» y rellena herramienta, para qué, en qué paso o apartado, el **prompt tal cual** y qué hiciste con la respuesta;
2. guarda como evidencia una captura o exportación en `ia/` con el número del uso (`uso-01.png`…), o pega el enlace para compartir la conversación;
3. si no has usado IA, borra el modelo y escribe: «No he utilizado inteligencia artificial».

> Sin `registro-ia.md`, o con un registro sin los prompts, la entrega está **incompleta y no se califica**.

## 9. Entrega

| Campo | Valor |
|---|---|
| Código | `A05` |
| Canal | *Pull request* desde tu *fork*, con el título `[A05] Apellido Nombre` |
| Formato | Carpeta `entregas/apellidoNombre/A05/` |
| Fecha límite | Viernes 18 de diciembre de 2026, antes de las 23:59 |

> **Plazo.** Una entrega fuera de plazo se califica con un **0 en la actividad**. Cuenta el estado de la rama a la hora límite: los *commits* posteriores no se tienen en cuenta.

1. Actualiza tu *fork* y crea una rama nueva para esta actividad, por ejemplo `a05-apellidoNombre`.
2. Copia [plantilla-respuesta.md](plantilla-respuesta.md) como `README.md` y [registro-ia.md](registro-ia.md) en la carpeta `A05`. No edites los originales.
3. Sigue la guía y completa la plantilla sin cambiar el orden ni la numeración. Si un apartado no te aplica, explica por qué en lugar de borrarlo.
4. Antes de abrir el *pull request*, pasa `contar-capa.mjs` a todas tus capas y abre cada una en Navigator para confirmar que se carga.
5. El *pull request* solo puede tocar `entregas/apellidoNombre/A05/`.

## 10. Evaluación

### Rúbrica

| Criterio | Peso | Excelente | Notable | Suficiente | Insuficiente |
|---|---:|---|---|---|---|
| **C1 · Capa A**<br>Apartados 1 y 2 · pasos 1 a 4 | 2,5 | **2,25 – 2,5** · La capa está en v18, con las cinco tablas completas, sin subtécnicas de más, con comentario de origen en cada técnica, descripción con la escala, metadatos, enlace y leyenda. Detecta las incidencias del aviso, entre ellas el identificador que no es de Enterprise, y no lo sustituye por otro. | **1,5 – 2,2** · Capa correcta con alguna anotación o metadato incompleto, o con una incidencia sin explicar. | **1,0 – 1,4** · Faltan técnicas, sobran subtécnicas o la capa no tiene descripción. | **0,0 – 0,9** · Capa en otra versión sin justificar, incompleta o que no se abre. |
| **C2 · Actualización de versión**<br>Apartado 3 · paso 5 | 1,5 | **1,35 – 1,5** · Usa el asistente, copia todas las anotaciones de *Changes* y *Revocations*, conserva el identificador antiguo en el comentario y documenta cada cambio. A20 conserva todas las técnicas. | **0,9 – 1,3** · Actualización correcta con algún cambio sin documentar. | **0,6 – 0,8** · Se pierden técnicas al actualizar. | **0,0 – 0,5** · Sin actualizar, o comparación entre versiones distintas. |
| **C3 · Capas B y C**<br>Apartado 4 · pasos 6 y 7 | 2,0 | **1,8 – 2,0** · B conserva la fuente y su fecha, con la puntuación y el color adaptados. C usa una expresión que distingue el origen, tiene leyenda y sus recuentos cuadran con A20 y B. Las diferencias se explican como hipótesis con la forma de comprobarlas. | **1,2 – 1,7** · Comparación correcta con explicaciones genéricas. | **0,8 – 1,1** · Comparación que no distingue de qué fuente viene cada técnica, o recuentos que no cuadran. | **0,0 – 0,7** · Sin comparación o con conclusiones que la capa no sostiene. |
| **C4 · Canales cerrados**<br>Apartado 5 · paso 7 | 1,0 | **0,9 – 1,0** · Señala en la capa C al menos cuatro técnicas que se completan en canales cerrados, distingue lo que afirma el aviso de sus hipótesis y explica cómo se vigilaría de forma legítima. | **0,6 – 0,8** · Correcto con alguna hipótesis presentada como hecho. | **0,3 – 0,5** · Relación superficial con el Tema 5. | **0,0 – 0,2** · Sin metadatos `Tema 5` o con consultas fuera de los límites. |
| **C5 · Prioridades**<br>Apartado 6 · paso 8 | 1,5 | **1,35 – 1,5** · Las tres mitigaciones salen de frases del aviso y están bien emparejadas con ATT&CK. La capa D funciona. Las tres prioridades cruzan D con C y dicen qué no resuelven. | **0,9 – 1,3** · Prioridades razonables con alguna justificación débil. | **0,6 – 0,8** · Prioridades genéricas, válidas para cualquier grupo. | **0,0 – 0,5** · Sin capa D o sin relación con ella. |
| **C6 · Exportaciones, registro y reflexión**<br>Apartados 7 y 8 · paso 9 | 1,5 | **1,35 – 1,5** · Exportaciones y capturas completas, registro de trabajo con cada acción y sus errores, y una reflexión que distingue qué representa una casilla coloreada de lo que no puede decir una capa. | **0,9 – 1,3** · Completo con una reflexión correcta pero genérica. | **0,6 – 0,8** · Falta alguna exportación o el registro es escaso. | **0,0 – 0,5** · Sin registro o sin reflexión. |
| | **10** | | | | |

**Qué separa un 8 de un 10.** Unas capas completas, correctas y bien documentadas son un **8**. Para subir hacen falta, a la vez:

- que cualquiera pueda abrir tus capas y entender cada color sin leer el informe;
- que cada incidencia del aviso esté detectada y explicada, sin corregir la fuente en silencio;
- que las diferencias entre fuentes se expliquen como hipótesis con una forma de comprobarlas;
- que las prioridades digan qué **no** resuelven.

### Penalizaciones e incumplimientos

Las penalizaciones se restan de la suma de la rúbrica. La nota no baja de 0 ni sube de 10.

**Incumplimientos que impiden la evaluación**

| Incumplimiento | Efecto |
|---|---|
| Entregar fuera de plazo | **0 en la actividad** |
| Realizar cualquier acción de la columna «No puedes» o contraria a las normas | Actividad no evaluable y aplicación de las [normas](../../NORMAS.md) |
| Capas que no se abren en Navigator o generadas fuera de Navigator | Actividad no evaluable |
| Falta `registro-ia.md` o no incluye los prompts | Entrega incompleta: **no se califica** |
| Contenido coincidente con otra entrega | Se aplica la normativa académica sobre autoría |
| El *pull request* modifica archivos fuera de `entregas/apellidoNombre/A05/` | Se devuelve sin revisar hasta que se corrija |

**Incumplimiento de indicaciones · −1,0 punto cada una**

| Indicación incumplida |
|---|
| Falta alguna de las capas, exportaciones o capturas mínimas |
| Alguna capa construida por ti no tiene nombre, descripción con la escala, metadatos o leyenda |
| No se respeta la plantilla: encabezados, numeración o bloques de instrucciones sin sustituir |
| Las capturas muestran otras pestañas, marcadores o datos de la sesión |
| El registro de IA está incompleto, le falta la evidencia de algún uso o no corresponde a la entrega |
| Se usa la IA para algo que el nivel C no permite |
| Cualquier otra indicación de este enunciado que no se cumpla |

**Errores de análisis**

| Error | Penalización |
|---|---|
| Afirmar algo sobre una capa sin una fila `NAV` o una referencia al aviso que lo respalde | −0,25 por caso, hasta −1,0 |
| Sustituir una técnica del aviso por otra sin indicarlo | −0,5 por caso, hasta −1,5 |
| Comparar capas de versiones distintas o presentar como coincidencia lo que es un cambio de identificador | −1,0 |
| Presentar la presencia de una técnica en la capa como prueba de riesgo, de frecuencia o de detección | −1,0 |
| Presentar como hecho una relación con canales cerrados que el aviso no afirma | −0,5 por caso, hasta −1,0 |

---

## Antes de entregar

- [ ] He seguido la guía y cada comprobación se cumple.
- [ ] Las siete capas están en `capas/` y se abren en Navigator.
- [ ] He pasado `contar-capa.mjs` a cada capa y los recuentos coinciden con mi informe.
- [ ] He documentado la actualización de versión.
- [ ] Las cuatro capturas mínimas están recortadas, numeradas y citadas.
- [ ] No he visitado sitios de filtraciones, direcciones `.onion` ni foros, ni he consultado indicadores.
- [ ] He incluido `registro-ia.md` con los prompts, o la declaración de no uso.
- [ ] Entrego antes del viernes 18 de diciembre a las 23:59.
- [ ] Solo he modificado `entregas/apellidoNombre/A05/`.
