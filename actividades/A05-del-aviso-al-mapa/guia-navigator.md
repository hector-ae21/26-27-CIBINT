# A05 · Guía paso a paso de ATT&CK Navigator

[Enunciado de la A05](README.md) · [Plantilla de respuesta](plantilla-respuesta.md)

Esta guía te lleva de la mano por la A05: convertir un aviso real sobre el ransomware Akira en capas de ATT&CK Navigator, actualizarlas, compararlas con lo que publica MITRE y usar el resultado para priorizar defensas. Está pensada para **una sesión de 1 h 30 min** en Navigator, más unos 30 minutos para el informe.

## Índice

- [Qué vas a construir](#qué-vas-a-construir)
- [Convenciones de esta guía](#convenciones-de-esta-guía)
- [Paso 0 · Preparar el trabajo y conocer la pantalla](#paso-0--preparar-el-trabajo-y-conocer-la-pantalla)
- [Paso 1 · Abrir la capa base en la versión del aviso](#paso-1--abrir-la-capa-base-en-la-versión-del-aviso)
- [Paso 2 · Describir la capa](#paso-2--describir-la-capa)
- [Paso 3 · Completar las cinco tablas que faltan](#paso-3--completar-las-cinco-tablas-que-faltan)
- [Paso 4 · Leyenda, comprobación y exportación de la capa A](#paso-4--leyenda-comprobación-y-exportación-de-la-capa-a)
- [Paso 5 · Actualizar la capa a la versión actual (A20)](#paso-5--actualizar-la-capa-a-la-versión-actual-a20)
- [Paso 6 · Traer la ficha de ATT&CK (capa B)](#paso-6--traer-la-ficha-de-attck-capa-b)
- [Paso 7 · Comparar las dos fuentes (capa C)](#paso-7--comparar-las-dos-fuentes-capa-c)
- [Paso 8 · Priorizar con las mitigaciones (capas M y D)](#paso-8--priorizar-con-las-mitigaciones-capas-m-y-d)
- [Paso 9 · Exportar y comprobar la entrega](#paso-9--exportar-y-comprobar-la-entrega)
- [Después de la sesión · El informe breve](#después-de-la-sesión--el-informe-breve)
- [Problemas frecuentes](#problemas-frecuentes)

## Qué vas a construir

![Capas de la A05](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/26-27-CIBINT/main/actividades/A05-del-aviso-al-mapa/diagramas/capas-de-la-actividad.puml)

| Capa | Qué contiene | De dónde sale | Archivo |
|---|---|---|---|
| **A** | Las técnicas de las doce tablas del aviso, en la versión de ATT&CK que usa el aviso | Capa base con siete tablas, más las cinco que marcas tú | `A05-A-aviso-v18.json` |
| **A20** | La misma capa, actualizada a la versión actual de ATT&CK | Asistente de actualización de Navigator | `A05-A20-aviso-v20.json` |
| **B** | Las técnicas que ATT&CK atribuye al grupo Akira | Ficha G1024 de attack.mitre.org | `A05-B-attack-g1024.json` |
| **C** | Qué técnicas aparecen solo en el aviso, solo en ATT&CK o en ambos | Combinación de A20 y B | `A05-C-comparacion.json` |
| **M** | Las técnicas que reducen tres mitigaciones elegidas por ti | Búsqueda por mitigación | `A05-M-mitigaciones.json` |
| **D** | Qué técnicas de C quedan cubiertas por esas mitigaciones y cuáles no | Combinación de C y M | `A05-D-prioridades.json` |

| Paso | Qué haces | Tiempo | Llevas |
|---|---|---:|---:|
| 0 | Preparar y conocer la pantalla | 8 min | 8 min |
| 1 | Abrir la capa base en v18 | 5 min | 13 min |
| 2 | Describir la capa | 5 min | 18 min |
| 3 | Completar las cinco tablas | 20 min | 38 min |
| 4 | Leyenda y exportación de A | 5 min | 43 min |
| 5 | Actualizar a v20 | 12 min | 55 min |
| 6 | Capa B | 5 min | 60 min |
| 7 | Capa C y canales cerrados | 13 min | 73 min |
| 8 | Capas M y D | 10 min | 83 min |
| 9 | Exportar y comprobar | 5 min | 88 min |
| | Informe breve, después de la sesión | 30 min | ≈ 2 h |

Si vas por detrás del tiempo, **no te saltes las comprobaciones**: un error en la capa A se arrastra a todas las demás. Termina en casa lo que te falte a partir del último JSON exportado.

## Convenciones de esta guía

- Los textos de botones y menús de Navigator están en inglés, tal como aparecen en pantalla, y se escriben en **negrita**: **Open Existing Layer**, **layer settings**.
- Si no ves el nombre de un botón, pasa el ratón por encima: Navigator muestra su nombre en un recuadro. También puedes abrir el engranaje de cada grupo de botones y activar **Show Control Labels** para que los nombres aparezcan siempre.
- Cada paso termina con una **comprobación**. No avances hasta que se cumpla.
- Anota cada acción relevante en el **registro de trabajo** del informe (`NAV-01`, `NAV-02`…), con fecha, hora y zona horaria, también cuando algo falla. Durante la sesión basta con una línea por acción; la completas después.
- Navigator **no guarda nada por sí solo**. Si cierras la pestaña del navegador, pierdes la capa. Descarga el JSON al terminar cada paso.

## Paso 0 · Preparar el trabajo y conocer la pantalla

⏱ **8 minutos**

1. Actualiza tu *fork*, crea la rama `a05-apellidoNombre` y la carpeta `entregas/apellidoNombre/A05/` con las subcarpetas `capas/`, `exportaciones/` y `evidencias/`. Copia en ella [plantilla-respuesta.md](plantilla-respuesta.md) como `README.md` y [registro-ia.md](registro-ia.md).
2. Abre el aviso **[#StopRansomware: Akira Ransomware (AA24-109A)](https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-109a)** y baja hasta el apartado **MITRE ATT&CK Tactics and Techniques**. Contiene las tablas 10 a 21, una por táctica, con el nombre de cada técnica, su identificador y el uso que describe. Comprueba en *Version History* que la última versión es la del **13 de noviembre de 2025**.
3. Abre [ATT&CK Navigator](https://mitre-attack.github.io/attack-navigator/) en un navegador de escritorio actualizado. En la pestaña de ayuda (**?**) figura la versión de Navigator; anótala. La guía se ha preparado con la 5.3.2.

Al abrir Navigator aparece una pestaña con tres paneles desplegables. **Create New Layer** crea una capa vacía; **Open Existing Layer** abre una capa guardada en tu equipo (**Upload from local**) o en una dirección web (**Load from URL**); **Create Layer from Other Layers** crea una capa nueva combinando las puntuaciones de capas ya abiertas.

Con una capa abierta, la matriz ocupa la pantalla y encima aparece una barra de botones. Estos son los que vas a usar:

| Grupo | Botón (nombre al pasar el ratón) | Qué hace |
|---|---|---|
| **Selection Controls** | **search & multiselect** | Abre un panel lateral para buscar técnicas, grupos, software o mitigaciones y seleccionar las técnicas relacionadas |
| | **deselect N techniques** | Quita la selección actual; el número indica cuántas hay seleccionadas |
| | **selection behavior** | Decide qué más se selecciona cuando pulsas una técnica |
| **Layer Controls** | **layer settings** | Nombre, descripción, metadatos y enlaces de la capa |
| | **export** | Descargar la capa como JSON, exportarla a Excel o dibujarla en SVG |
| | **sorting** | Ordenar las técnicas de cada táctica por nombre o por puntuación |
| | **color setup** | Degradado de colores de las puntuaciones |
| | **expand annotated subtechniques** | Desplegar las subtécnicas que tienen anotaciones |
| **Technique Controls** | **scoring**, **comment**, **metadata**, **background color**, **clear annotations on selected** | Anotar las técnicas seleccionadas. Solo se activan si hay alguna seleccionada |

Abajo a la derecha está la barra **legend**, que abre la leyenda. Con el botón derecho sobre una técnica aparece un menú con **select annotated**, que selecciona todo lo anotado, y **view technique**, que abre la ficha oficial de la técnica.

> **Comprobación.** Tienes la carpeta creada, el aviso abierto en las tablas de técnicas y Navigator cargado. Las filas `NAV-01` y `NAV-02` del registro recogen la consulta del aviso y la versión de Navigator.

## Paso 1 · Abrir la capa base en la versión del aviso

⏱ **5 minutos**

El aviso dice: *«This advisory uses the MITRE ATT&CK® Matrix for Enterprise framework, version 18»*. Navigator ya trabaja con la **versión 20**, publicada el 13 de octubre de 2026. Entre una y otra, la versión 19 dividió la táctica *Defense Evasion* en dos (**Stealth** y **Defense Impairment**) y cambió el identificador de varias técnicas. Si marcases el aviso directamente en la versión 20, algunos identificadores no aparecerían y no sabrías si el error es tuyo o del cambio de versión. Por eso la capa A se construye **en la versión del aviso** y se actualiza después, en el paso 5.

Para ahorrar tiempo, la capa base [datos/A05-base-aviso-v18.json](datos/A05-base-aviso-v18.json) ya tiene marcadas en v18 las 31 técnicas de las tablas 11, 12, 13, 15, 16, 18 y 19, cada una con puntuación 1 y su tabla de origen en el comentario.

1. En Navigator, despliega **Open Existing Layer** y pulsa **Upload from local**.
2. Elige el archivo `actividades/A05-del-aviso-al-mapa/datos/A05-base-aviso-v18.json` de tu copia del repositorio.
3. Aparece el aviso **Upgrade layer version?**: la capa está en una versión antigua de ATT&CK (v18) y Navigator te ofrece actualizarla a la v20. Pulsa **No**. La capa se abre en v18, que es lo que quieres ahora; la actualización llegará en el paso 5.
4. Pulsa **selection behavior** y comprueba sus opciones:

   | Opción | Cómo debe estar | Por qué |
   |---|---|---|
   | **select techniques across tactics** | **Activada** | `T1078` (*Valid Accounts*) aparece en cuatro tácticas. El aviso describe la técnica, no una casilla concreta |
   | **select sub-techniques with parent** | **Desactivada** | Si el aviso cita una técnica y solo una de sus subtécnicas, no quieres marcar las demás |
   | **select only visible techniques** | Desactivada | No vas a filtrar la matriz |

> **Comprobación.** La matriz tiene **14 tácticas**, una de ellas **Defense Evasion**, y se ven técnicas coloreadas en *Execution*, *Credential Access* y *Discovery*. Si ves **Stealth** y **Defense Impairment**, pulsaste **Yes**: cierra la pestaña y repite el paso.

## Paso 2 · Describir la capa

⏱ **5 minutos**

Una capa sin descripción es un dibujo: nadie sabe qué significa un color. Pulsa **layer settings** y sustituye el nombre y la descripción de la capa base:

| Campo | Contenido |
|---|---|
| **Name** | `A05-A · Akira · AA24-109A (ATT&CK v18)` |
| **Description** | `Técnicas de las tablas 10 a 21 del aviso AA24-109A (versión del 13 de noviembre de 2025). Puntuación 1 = técnica citada en una tabla del aviso. Sin puntuación = el aviso no la cita en sus tablas. No indica frecuencia, gravedad ni detección.` |
| **Metadata** | Una fila por dato: `fuente` = `CISA y otros, AA24-109A`; `versión de ATT&CK` = `18`; `autor de la capa` = tu nombre; `fecha de la capa` = la fecha en que la creas |
| **Links** | `AA24-109A` → `https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-109a` |

> **Comprobación.** El nombre nuevo aparece en la pestaña de la capa. Al volver a abrir **layer settings**, la descripción, los cuatro metadatos y el enlace siguen ahí.

## Paso 3 · Completar las cinco tablas que faltan

⏱ **20 minutos**

Te faltan las tablas **10** (*Initial Access*), **14** (*Defense Evasion*), **17** (*Lateral Movement*), **20** (*Exfiltration*) y **21** (*Impact*): **22 filas** en total. Trabaja **una tabla cada vez**, para que cada grupo de técnicas reciba a la vez su puntuación y su comentario con la referencia exacta.

1. Pulsa **search & multiselect**. Se abre un panel lateral con un buscador y listas de resultados: **Techniques**, **Threat Groups**, **Software** y **Mitigations**.
2. Escribe el primer identificador de la tabla 10. En la lista **Techniques**, busca la fila cuyo identificador coincide **exactamente** y pulsa su botón **select**. Cuidado: al buscar `T1566` salen también `T1566.001`, `T1566.002`… Selecciona solo la fila exacta que cita el aviso.
3. Repite con el resto de identificadores de esa tabla. Cada **select** se suma a la selección anterior.
4. Con toda la tabla seleccionada, pulsa **scoring** y escribe `1`.
5. Pulsa **comment** y escribe la referencia con el mismo formato que la capa base: `AA24-109A · tabla 10 (Initial Access)`.
6. Pulsa **deselect** y pasa a la tabla siguiente.

Mientras marcas, **compara el nombre** que da el aviso a cada técnica con el que muestra Navigator. Si alguno no coincide, anótalo: decidir si es una errata o un cambio de nombre forma parte del trabajo.

**Si un identificador no aparece.** Comprueba primero que lo has escrito bien. Si está bien escrito y no aparece, no es un fallo tuyo: pulsa sobre el identificador en el aviso o búscalo en attack.mitre.org y averigua **a qué matriz pertenece**. Anótalo como incidencia en el apartado 2 del informe. No lo sustituyas por otra técnica parecida: estarías corrigiendo la fuente sin decirlo.

**Si una técnica aparece en otra táctica.** El aviso coloca cada técnica en una tabla, pero ATT&CK puede situarla en varias tácticas. Con **select techniques across tactics** activada, la puntuación se aplica a todas sus casillas. No pasa nada: lo que cuentas son técnicas, no casillas.

> **Comprobación.** De las 22 filas, has marcado **21**. Una no existe en la matriz Enterprise y está anotada como incidencia.

## Paso 4 · Leyenda, comprobación y exportación de la capa A

⏱ **5 minutos**

1. Pulsa **color setup**. La capa base ya trae el **Scoring Gradient** de blanco a rojo, con **low value** `0` y **high value** `1`: las técnicas con puntuación 1 se ven en rojo y las demás quedan sin color. No lo cambies.
2. Abre **legend**, pulsa **Add Item** y crea un elemento de color rojo con la etiqueta `Citada en las tablas de AA24-109A`.
3. Pulsa **expand annotated subtechniques** para ver las subtécnicas marcadas dentro de su técnica principal y haz la captura `evidencias/EV-01.png`.
4. Pulsa **export** → **download single layer as json**. Guarda el archivo en `capas/` con el nombre `A05-A-aviso-v18.json`.
5. Desde la carpeta del curso, ejecuta el script de recuento:

   ```bash
   node actividades/A05-del-aviso-al-mapa/contar-capa.mjs entregas/apellidoNombre/A05/capas/A05-A-aviso-v18.json --lista
   ```

   El script cuenta **identificadores distintos**, no casillas, y te dice si la capa tiene descripción, metadatos y leyenda.

> **Comprobación.** El script indica ATT&CK `18`, **52 técnicas con puntuación 1** (31 de la base y 21 tuyas), descripción, metadatos y leyenda, y todas las técnicas con comentario. Si te salen más de 52, has marcado alguna subtécnica de más: selecciónala y pulsa **clear annotations on selected**.

## Paso 5 · Actualizar la capa a la versión actual (A20)

⏱ **12 minutos**

Para comparar la capa A con la ficha de ATT&CK, las dos tienen que estar en la misma versión: Navigator **no combina capas de versiones distintas**. Su asistente de actualización te enseña técnica por técnica qué ha cambiado.

1. Abre una pestaña nueva (**+**) → **Open Existing Layer** → **Upload from local** y elige tu `A05-A-aviso-v18.json`.
2. En el aviso **Upgrade layer version?**, esta vez pulsa **Yes**.
3. Se abre la matriz de la versión 20 y, a la izquierda, el panel **Layer Upgrade** (*ATT&CK v18 → ATT&CK v20*). El panel tiene seis grupos. Marca **show annotated techniques only** para ver solo tus técnicas:

   | Grupo | Qué contiene | Qué haces |
   |---|---|---|
   | **Additions** | Técnicas nuevas en v20 | Nada: no estaban en tu capa |
   | **Changes** | Técnicas que han cambiado de forma relevante | **Copiar tus anotaciones a mano** |
   | **Minor Changes** | Cambios menores | Navigator copia las anotaciones solo; revisa |
   | **Revocations** | Técnicas retiradas y sustituidas por otra | **Copiar tus anotaciones a la técnica que la sustituye** |
   | **Deprecations** | Técnicas retiradas sin sustituta | Anotar qué se pierde |
   | **Unchanged** | Sin cambios | Navigator copia las anotaciones solo |

4. **Antes de copiar nada**, anota en una línea los identificadores que aparecen en **Changes**, **Revocations** y **Deprecations**. La tabla del apartado 3 del informe la completas después de la sesión, pero el panel no se puede volver a abrir.
5. En **Changes**, despliega cada técnica. Verás tu anotación en la versión antigua y la técnica en la nueva, con sus tácticas. Copia la anotación con el botón **>** que hay junto a cada táctica. Si una táctica ha desaparecido, como *Defense Evasion*, cópiala a la táctica que conserve la técnica en la versión nueva.
6. En **Revocations**, Navigator indica qué técnica sustituye a la retirada. Copia la anotación a la nueva y añade en su comentario `(antes TXXXX.XXX en v18)`.
7. Haz la captura `EV-02.png` con *Changes* o *Revocations* abierto y pulsa **Done**. A partir de aquí **no podrás volver al asistente**: si te has dejado algo, repite este paso desde el archivo de la capa A.
8. En **layer settings**, cambia el nombre a `A05-A20 · Akira · AA24-109A (ATT&CK v20)`, cambia el metadato `versión de ATT&CK` a `20` y añade `actualizada desde` = `v18 con el asistente de Navigator`.
9. Exporta la capa como `capas/A05-A20-aviso-v20.json` y pásale el script.

> **Comprobación.** El asistente mostró **ocho técnicas** de tu capa en **Changes** y **dos** en **Revocations**. La capa A20 está en ATT&CK `20`, tiene **52 técnicas con puntuación 1** y ningún identificador `T1562`. La matriz tiene **15 tácticas**. Si te salen menos de 52, alguna anotación de **Changes** o **Revocations** no se copió.

## Paso 6 · Traer la ficha de ATT&CK (capa B)

⏱ **5 minutos**

1. Abre la ficha **[G1024 · Akira](https://attack.mitre.org/groups/G1024/)**. Anota en el registro su **Version**, su fecha **Last Modified** y los nombres asociados (*Associated Groups*). Fíjate en que el aviso usa además el nombre Storm-1567, que la ficha no recoge.
2. Baja hasta **ATT&CK® Navigator Layers**, descarga la capa **Enterprise Layer** y guárdala sin modificar en `capas/original-G1024-enterprise-layer.json`.
3. En Navigator, pestaña nueva → **Open Existing Layer** → **Upload from local** y elige ese archivo. No aparece el aviso de actualización, porque ya está en la versión 20.
4. La capa trae **puntuación 1** y un **color manual** azul. Para poder compararla, la puntuación debe ser distinta de la de A20:
   - botón derecho sobre una técnica coloreada → **select annotated**;
   - **scoring** → `2`;
   - **background color** → **no color**. El color manual tiene prioridad sobre el degradado: si no lo quitas, no verás los colores de la puntuación;
   - **deselect**.
5. En **layer settings**, nombre `A05-B · Akira · ATT&CK G1024 (v20)`, descripción `Puntuación 2 = técnica atribuida al grupo G1024 en la ficha de ATT&CK` con la fecha *Last Modified*, y metadatos de fuente, versión y fecha de descarga.
6. Exporta como `capas/A05-B-attack-g1024.json` y pásale el script.

> **Comprobación.** La capa B está en ATT&CK `20` y tiene **17 técnicas con puntuación 2**. Si el script cuenta más, has puntuado también técnicas principales que en la capa original solo estaban desplegadas: quítales la puntuación.

## Paso 7 · Comparar las dos fuentes (capa C)

⏱ **13 minutos**

Ahora combinas las puntuaciones. Conviene entender la regla antes de pulsar:

| Técnica | Puntuación en A20 (`a`) | Puntuación en B (`b`) | `a + b` | Significa |
|---|---:|---:|---:|---|
| Solo en el aviso | 1 | sin puntuación | 1 | El aviso la cita y la ficha de ATT&CK no |
| Solo en ATT&CK | sin puntuación | 2 | 2 | La ficha la recoge y el aviso no |
| En las dos | 1 | 2 | 3 | Coinciden ambas fuentes |
| En ninguna | sin puntuación | sin puntuación | sin puntuación | Queda vacía |

Navigator trata una técnica sin puntuación como `0` **solo si la otra capa sí la puntúa**. Por eso usas el 1 y el 2: con dos unos no sabrías de qué fuente viene un 2.

1. Deja abiertas las pestañas de A20 y B y cierra las de A y la capa original. Navigator admite como máximo diez capas a la vez.
2. Abre una pestaña nueva y despliega **Create Layer from Other Layers**. Cada pestaña muestra en amarillo la letra que le corresponde (`a`, `b`…). **Anota qué letra tiene cada capa**: puede no coincidir con el orden que esperas.
3. En **domain**, elige **Enterprise** en la versión 20.
4. En **score expression**, escribe la suma con las letras de A20 y B, por ejemplo `a + b`.
5. En **comments**, elige la letra de A20 para conservar las referencias a las tablas del aviso. Deja el resto en **none** y pulsa **Create layer**.
6. En **color setup** → **Scoring Gradient**, pon **low value** `1`, **high value** `3` y **tres colores**, uno por valor: por ejemplo azul claro, amarillo y rojo.
7. En **legend**, crea tres elementos con esos colores: `1 · Solo en el aviso AA24-109A`, `2 · Solo en la ficha G1024 de ATT&CK` y `3 · En las dos fuentes`.
8. En **layer settings**, nombre `A05-C · Akira · aviso frente a ATT&CK (v20)`, la expresión y el significado de cada valor en la descripción, y metadatos con las dos capas de origen.

**Lo que pasa en canales cerrados.** Parte del comportamiento de un grupo de ransomware se completa fuera de la red de la víctima, en los canales cerrados del Tema 5: el **sitio de filtraciones** donde se publican los datos de quien no paga, la **negociación por Tor** y la compra de **accesos o credenciales**. Vas a señalarlo en la capa sin salir del aviso.

9. Selecciona en la capa C **cuatro técnicas** cuya finalidad se completa en esos canales. Piensa en cómo se consigue el acceso, en la exfiltración y en el impacto económico.
10. Con cada una seleccionada, pulsa **metadata** y añade una fila con nombre `Tema 5` y un valor breve, por ejemplo `extorsión: publicación en sitio de filtraciones (Tor)`. Si la relación **no la afirma el aviso**, escríbelo: `hipótesis: acceso comprado a un intermediario`.
11. Pulsa **sorting** hasta ver **sorting by score descending**, pulsa **expand annotated subtechniques** y haz la captura `EV-03.png` con la leyenda visible.
12. Exporta como `capas/A05-C-comparacion.json` y pásale el script con `--lista`.

> **Límite de esta actividad.** No visites la dirección `.onion` de Akira ni su sitio de filtraciones, ni rastreadores que copien su contenido, ni foros donde se ofrezcan accesos. No hace falta para responder y lo prohíben las [normas de la asignatura](../../NORMAS.md).

> **Comprobación.** El script muestra técnicas con puntuación 1, 2 y 3, y al menos cuatro «con metadatos». Haz dos sumas: **1 + 3 debe dar 52**, las técnicas de A20, y **2 + 3 debe dar 17**, las de B. Si no cuadran, revisa las letras de la expresión. Si Navigator muestra *Layer operation error: cannot apply operations to layers of different domains*, una de las dos capas no está en la versión 20.

## Paso 8 · Priorizar con las mitigaciones (capas M y D)

⏱ **10 minutos**

El aviso termina con una lista de mitigaciones: *«Prioritize remediating known exploited vulnerabilities»*, *«Maintain offline backups of data»*, *«Segment networks»*… ATT&CK tiene su propio catálogo de mitigaciones (identificadores `M####`) y sabe qué técnicas reduce cada una.

**Capa M · Mitigaciones elegidas**

1. Elige **tres recomendaciones** del aviso y busca en [la lista de mitigaciones de ATT&CK](https://attack.mitre.org/mitigations/enterprise/) la que corresponde a cada una. Por ejemplo, la segmentación corresponde a **M1030 · Network Segmentation**. Anota la frase del aviso y la mitigación para el apartado 6 del informe.
2. Pestaña nueva → **Create New Layer** → **Enterprise ATT&CK**, que crea una capa vacía en la versión actual.
3. **search & multiselect** → busca la primera mitigación → en la lista **Mitigations**, pulsa su **select**. Navigator selecciona todas las técnicas que esa mitigación reduce según ATT&CK. Repite con las otras dos: la selección se acumula.
4. **scoring** → `1` y **deselect**.
5. Nombra la capa `A05-M · Mitigaciones M####, M####, M####`, describe la escala y expórtala como `capas/A05-M-mitigaciones.json`.

**Capa D · Prioridades**

6. Con C y M abiertas, crea una capa con **Create Layer from Other Layers**. Si C tiene la letra `a` y M la `b`, escribe en **score expression**:

   ```text
   a > 0 ? (b > 0 ? 2 : 1) : 0
   ```

   Se lee así: «si la técnica está en C, pon 2 si alguna mitigación la cubre y 1 si no; si no está en C, pon 0». Cambia las letras si en tu pantalla son otras. En **comments**, hereda los de C.
7. En **color setup**, **low value** `0`, **high value** `2` y tres colores: blanco para 0, rojo para 1 y verde para 2. En la leyenda: `1 · Técnica del caso sin ninguna de las tres mitigaciones` y `2 · Técnica del caso cubierta por al menos una`.
8. Nombra la capa `A05-D · Akira · prioridades`, pon la expresión en la descripción, haz la captura `EV-04.png` con la leyenda visible y exporta como `capas/A05-D-prioridades.json`.

> **Comprobación.** El script muestra puntuaciones 0, 1 y 2, y la suma de las técnicas con 1 y con 2 es **57**, el número de técnicas de la capa C.

**Cómo pasar del mapa a las prioridades.** La capa D no prioriza por ti: te muestra huecos. Las técnicas en rojo de D que además tenían **valor 3 en C** (las citan las dos fuentes) son las candidatas más sólidas. Una mitigación de ATT&CK «reduce» una técnica; no garantiza que la impida.

## Paso 9 · Exportar y comprobar la entrega

⏱ **5 minutos**

1. Con la capa C abierta, **export** → **export single layer to excel** y guárdala como `exportaciones/A05-C-comparacion.xlsx`.
2. **export** → **render layer to SVG**. En la vista previa, comprueba en **Display Settings** que se muestran la cabecera y la leyenda y pulsa **download svg**. Guárdalo como `exportaciones/A05-C-comparacion.svg`.
3. Repite el SVG con la capa D (`exportaciones/A05-D-prioridades.svg`).
4. Pasa el script a cada capa y comprueba que todas tienen nombre, descripción, metadatos y leyenda.

> **Comprobación final.** En `capas/` tienes `A05-A-aviso-v18.json`, `A05-A20-aviso-v20.json`, `original-G1024-enterprise-layer.json`, `A05-B-attack-g1024.json`, `A05-C-comparacion.json`, `A05-M-mitigaciones.json` y `A05-D-prioridades.json`. En `exportaciones/`, el Excel de C y los SVG de C y D. En `evidencias/`, de `EV-01` a `EV-04`.

## Después de la sesión · El informe breve

⏱ **30 minutos**

Completa tu copia de la [plantilla](plantilla-respuesta.md). Casi todo sale de lo que ya has hecho: los recuentos del script, tus notas del asistente de actualización y las capas abiertas en Navigator. Antes de escribir una explicación, vuelve a la capa y compruébala: pulsa con el botón derecho sobre una técnica con valor 2 → **view technique** y busca en su ficha el procedimiento atribuido a Akira, con su fuente y su fecha.

Algunas preguntas que ayudan a explicar la capa C:

- ¿Es razonable que un aviso basado en investigaciones recientes del FBI y de empresas de respuesta a incidentes describa más técnicas que una ficha que resume informes publicados?
- ¿Alguna técnica del aviso tiene en B una **subtécnica distinta** de la misma técnica principal? La suma no las une: son identificadores distintos.
- ¿Qué habría pasado con las técnicas sustituidas en el paso 5 si hubieras comparado sin actualizar?

## Problemas frecuentes

| Síntoma | Causa probable | Qué hacer |
|---|---|---|
| Al abrir la capa base veo **Stealth** y **Defense Impairment** | Pulsaste **Yes** en *Upgrade layer version?* | Cierra la pestaña, vuelve a abrir la base y pulsa **No** |
| Un identificador del aviso no aparece en la búsqueda | Está mal escrito, pertenece a otra matriz o no existe en esa versión | Ábrelo en attack.mitre.org y comprueba su matriz. Regístralo como incidencia |
| Al pulsar una técnica se marcan también sus subtécnicas | **select sub-techniques with parent** está activada | Desactívala, selecciona las técnicas afectadas y pulsa **clear annotations on selected**. Vuelve a anotarlas |
| Los colores no cambian al cambiar el degradado | Las técnicas tienen un color manual, que tiene prioridad | Selecciónalas y elige **background color** → **no color** |
| La capa C da error al crearla | Las capas son de versiones distintas | Comprueba con el script la versión de A20 y de B: las dos deben decir `20` |
| La capa C tiene valores que no esperas | Has confundido las letras `a` y `b` | Mira las letras amarillas de las pestañas y repite la operación |
| Cerraste el asistente de actualización antes de terminar | El asistente no se puede reabrir | Vuelve a abrir `A05-A-aviso-v18.json` y repite el paso 5 |
| He perdido una capa | Navigator no guarda en el servidor | Vuelve a abrir el último JSON exportado. Por eso se exporta al final de cada paso |
| Un botón no está donde dice la guía | La barra cambia con el ancho de la ventana | Amplía la ventana o activa **Show Control Labels** en el engranaje del grupo |

Para cualquier otra duda de uso, la [guía oficial de Navigator](https://github.com/mitre-attack/attack-navigator/blob/master/USAGE.md) describe cada función. Si un problema te impide avanzar, regístralo con su captura y pregunta en el foro de la asignatura: una incidencia bien documentada no penaliza.

[Volver al enunciado](README.md)
