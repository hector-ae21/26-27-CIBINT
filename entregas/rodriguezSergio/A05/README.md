# A05 · Del aviso al mapa

## Estudiante

- Nombre: Sergio Rodríguez López
- Carpeta personal: `entregas/rodriguezSergio/A05/`
- Navegador y versión de Navigator: Chromium (sesión automatizada) · MITRE ATT&CK® Navigator v5.3.2
- Fecha de la sesión y zona horaria: 2026-12-09 (Europe/Madrid, UTC+1)

---

## 1. Capas entregadas

| Capa | Archivo | Versión de ATT&CK | Técnicas por puntuación | Referencia |
| --- | --- | ---: | --- | --- |
| A · Aviso | `capas/A05-A-aviso-v18.json` | 18 | Puntuación 1: 52 (52 con comentario; descripción, 4 metadatos y 1 leyenda) | (NAV-03, NAV-05, NAV-06) |
| A20 · Aviso actualizado | `capas/A05-A20-aviso-v20.json` | 20 | Puntuación 1: 52 (52 con comentario; descripción, 5 metadatos y 1 leyenda; 0 `T1562`) | (NAV-07, NAV-08) |
| B · Ficha G1024 | `capas/A05-B-attack-g1024.json` | 20 | Puntuación 2: 17 (17 con comentario; descripción, 4 metadatos y 1 leyenda) | (NAV-09, NAV-10) |
| C · Comparación | `capas/A05-C-comparacion.json` | 20 | Puntuación 1: 40 · Puntuación 2: 5 · Puntuación 3: 12 (total 57; 52 con comentario, 4 con metadatos `Tema 5`; descripción, 4 metadatos y 3 leyendas) | (NAV-11, NAV-12) |
| M · Mitigaciones | `capas/A05-M-mitigaciones.json` | 20 | Puntuación 1: 96 (`M1051`, `M1032`, `M1053`; descripción, 3 metadatos y 1 leyenda) | (NAV-13) |
| D · Prioridades | `capas/A05-D-prioridades.json` | 20 | Puntuación 0: 79 · Puntuación 1: 40 · Puntuación 2: 17 (total 136; suma `1 + 2 = 57`, igual a C; descripción, 4 metadatos y 2 leyendas) | (NAV-14, NAV-15) |

Además se entrega sin modificar la capa oficial `capas/original-G1024-enterprise-layer.json` (ATT&CK v20, 17 técnicas con puntuación 1) (NAV-09). Todos los recuentos han sido comprobados con `contar-capa.mjs --lista` y coinciden exactamente con las comprobaciones de la guía (NAV-15).

---

## 2. Incidencias del aviso

| Incidencia | Identificador | Qué ocurre | Qué has decidido | Referencia |
| --- | --- | --- | --- | --- |
| Técnica fuera de la matriz Enterprise | `T1604` | El aviso la cita como *Proxy Through Victim* en la tabla 14 (*Defense Evasion*), pero `T1604` no existe en ATT&CK Enterprise v18: pertenece a la matriz **ATT&CK for Mobile** (plataforma Android, v1.1). | No se marca ni se sustituye por otra técnica de Enterprise (como `T1090`), para no corregir la fuente en silencio. Por eso de las 22 filas de las cinco tablas se marcan 21. | (AA24-109A, tabla 14; NAV-04) |
| Errata en el título de la técnica | `T1486` | El aviso escribe *Date Encrypted for Impact* en lugar del nombre oficial en ATT&CK, *Data Encrypted for Impact*. | Se marca `T1486` en la capa A porque el identificador y el uso descrito (cifrado de archivos) corresponden inequívocamente a la técnica, dejando constancia de la errata tipográfica. | (AA24-109A, tabla 21; NAV-04) |
| Diferencia menor de formato en el nombre | `T1190` | El aviso escribe *Exploit Public Facing Application* sin guion frente al título oficial *Exploit Public-Facing Application*. | Se marca `T1190` por su identificador exacto en ATT&CK v18 y se registra la diferencia formal. | (AA24-109A, tabla 10; NAV-04) |
| Nombres abreviados/en singular y táctica en el campo *Use* | `T1021.001`, `T1021.004` | La tabla 17 (*Lateral Movement*) los titula *Remote Service: RDP* y *Remote Service: SSH* (frente a *Remote Services: Remote Desktop Protocol* y *Remote Services: SSH*) y el texto de *Use* los describe como vectores de acceso inicial (*initial access*). | Se marcan ambos identificadores exactos en la tabla 17 con su referencia original, sin moverlos de tabla ni alterar el aviso. | (AA24-109A, tabla 17; NAV-04) |
| Posible desajuste entre identificador y uso descrito | `T1550.002` | La tabla 17 asigna *Use Alternate Authentication Material: Pass the Hash* (`T1550.002`), pero el texto *Use* describe el uso de Mimikatz para obtener y guardar *Kerberos tickets* (más cercano a `T1558` o `T1550.003`). | Se marca exactamente `T1550.002` tal como figura en la tabla 17 para no alterar la fuente en silencio, y se documenta la inconsistencia. | (AA24-109A, tabla 17; NAV-04) |

---

## 3. Cambios de versión

Al abrir `A05-A-aviso-v18.json` en Navigator y aceptar el asistente **Layer Upgrade** (`ATT&CK v18 → ATT&CK v20`) con el filtro *show annotated techniques only* activado, el asistente mostró **8 técnicas en *Changes***, **0 en *Deprecations*** y revocaciones asociadas a la desaparición de `T1562` (en concreto nuestras **2 subtécnicas `T1562.001` y `T1562.004`**). Además, 40 técnicas anotadas pasaron por *Minor Changes* y 2 (`T1068`, `T1537`) por *Unchanged*, copiándose automáticamente (NAV-07).

| Técnica en v18 | Grupo del asistente | Técnica en v20 | Qué cambia y qué hiciste | Referencia |
| --- | --- | --- | --- | --- |
| `T1036` (*Masquerading*) | Changes | `T1036` (*Masquerading*) | La táctica *Defense Evasion* desaparece y pasa a **Stealth** (`TA0005`). Copié puntuación y comentario con `>` a *Stealth*. | (NAV-07, EV-02) |
| `T1078` (*Valid Accounts*) | Changes | `T1078` (*Valid Accounts*) | Su casilla en *Defense Evasion* pasa a **Stealth**, manteniendo *Initial Access*, *Persistence* y *Privilege Escalation*. Copié la anotación a las cuatro tácticas. | (NAV-07, EV-02) |
| `T1027` (*Obfuscated Files or Information*) | Changes | `T1027` (*Obfuscated Files or Information*) | La táctica cambia de *Defense Evasion* a **Stealth**. Copié puntuación y comentario a *Stealth*. | (NAV-07, EV-02) |
| `T1550.002` (*Pass the Hash*) | Changes | `T1550.002` (*Pass the Hash*) | Se elimina de *Defense Evasion* y queda solo en **Lateral Movement**. Copié la anotación a *Lateral Movement*. | (NAV-07, EV-02) |
| `T1021.004` (*SSH*) | Changes | `T1021.004` (*SSH*) | Cambios de alcance/definición manteniendo **Lateral Movement**. Copié la anotación a *Lateral Movement*. | (NAV-07, EV-02) |
| `T1222.001` (*Windows File and Directory Permissions Modification*) | Changes | `T1222.001` (*Windows Permissions*) | Renombrada a *Windows Permissions* y movida de *Defense Evasion* a **Defense Impairment** (`TA0112`). Copié la anotación a *Defense Impairment*. | (NAV-07, EV-02) |
| `T1059.001` (*PowerShell*) | Changes | `T1059.001` (*PowerShell*) | Cambios de alcance manteniendo **Execution**. Copié la anotación a *Execution*. | (NAV-07, EV-02) |
| `T1027.015` (*Compression*) | Changes | `T1027.015` (*Compression*) | La táctica cambia de *Defense Evasion* a **Stealth**. Copié puntuación y comentario a *Stealth*. | (NAV-07, EV-02) |
| `T1562.001` (*Impair Defenses: Disable or Modify Tools*) | Revocations | `T1685` (*Disable or Modify Tools*) | La antigua subtécnica fue promovida a técnica independiente en **Defense Impairment**. El panel *Revocations* mostró la revocación a nivel de padre (`T1562 → T1685`) y no arrastró la subtécnica; anoté manualmente `T1685` con puntuación `1` y comentario `AA24-109A · tabla 14 (Defense Evasion) (antes T1562.001 en v18)`. | (NAV-07, NAV-08) |
| `T1562.004` (*Impair Defenses: Disable or Modify System Firewall*) | Revocations | `T1686` (*Disable or Modify System Firewall*) | Promovida a técnica independiente en **Defense Impairment**. Como el asistente descartó la subtécnica al cerrar, anoté manualmente `T1686` con puntuación `1` y comentario `AA24-109A · tabla 14 (Defense Evasion) (antes T1562.004 en v18)`. | (NAV-07, NAV-08) |

No hubo técnicas en *Deprecations*, por lo que `A05-A20-aviso-v20.json` conserva las **52 técnicas** originales sin pérdidas y sin ningún identificador `T1562` (NAV-08).

---

## 4. Comparación entre el aviso y ATT&CK

**Expresión:** `a + b` (donde `a` es `A05-A20 · Akira · AA24-109A (ATT&CK v20)` con puntuación 1 y `b` es `A05-B · Akira · ATT&CK G1024 (v20)` con puntuación 2; comentarios heredados de `a`) (NAV-11).

| Valor | Significado | Técnicas | Referencia |
| ---: | --- | ---: | --- |
| 1 | Solo en el aviso | 40 | (NAV-11, NAV-15, EV-03) |
| 2 | Solo en ATT&CK | 5 | (NAV-11, NAV-15, EV-03) |
| 3 | En las dos fuentes | 12 | (NAV-11, NAV-15, EV-03) |

Comprobación de recuentos: `40 + 12 = 52` técnicas de A20 y `5 + 12 = 17` técnicas de B, sumando **57 técnicas distintas** en la capa C (NAV-15). Gracias a la actualización previa de versión, `T1685` (*antes `T1562.001` en v18*) coincide con G1024 y obtiene valor `3`; comparar sin actualizar habría ocultado esta coincidencia (NAV-08, NAV-11).

| Técnica | Valor | Explicación posible | Cómo la comprobarías |
| --- | ---: | --- | --- |
| `T1190` (*Exploit Public-Facing Application*) | 1 | **Hipótesis (fuentes y cobertura temporal):** El aviso AA24-109A actualizado el 13/11/2025 incorpora investigaciones directas del FBI, CISA y terceros sobre explotación de CVEs recientes en dispositivos perimetrales y servidores Veeam (p. ej., CVE-2024-40766 en SonicWall o CVE-2024-40711), mientras que la ficha G1024 (v2.0, *Last Modified* 31/07/2026) se apoya sobre todo en informes públicos previos (Secureworks, Cisco Talos oct. 2024, BushidoToken) donde el acceso inicial se recoge mediante cuentas/servicios VPN (`T1133`, `T1078`). | Revisando el listado de *References* y el historial de cambios de la ficha `G1024` en `attack.mitre.org` para comprobar si cita la actualización del 13/11/2025 de AA24-109A o informes sobre la explotación de CVE-2024-40766. |
| `T1490` (*Inhibit System Recovery*) | 1 | **Hipótesis (separación Grupo vs. Software en ATT&CK):** En la base de ATT&CK las acciones propias del binario de cifrado —como borrar copias Shadow Copy mediante `w.exe`, PowerShell o `vssadmin.exe` (AA24-109A, tabla 21)— suelen atribuirse a la ficha del *Software* (el ransomware Akira) en lugar de repetirse necesariamente en la del *Group* (`G1024`), mientras que el aviso conjunto agrupa técnicas del operador y del cifrador en las mismas tablas. | Abriendo en `attack.mitre.org` la ficha del *Software* asociado a `G1024` (Akira) y comprobando si `T1490` aparece registrada allí como comportamiento del cifrador. |
| `T1027.001` (*Obfuscated Files or Information: Binary Padding*) | 2 | **Hipótesis (diferencia de granularidad / subtécnica distinta):** La ficha G1024 atribuye la subtécnica específica `T1027.001` citando *Cisco Akira Ransomware OCT 2024*, mientras que el aviso AA24-109A registra la técnica padre genérica `T1027` y la subtécnica `T1027.015` (*Compression*, tabla 14). Como `a + b` compara identificadores exactos, la técnica padre y la subtécnica no se suman (lo mismo ocurre entre `T1036` en el aviso y `T1036.005` en G1024). | Consultando el informe *Cisco Akira Ransomware OCT 2024* citado en la ficha de `T1027.001` y comparando el procedimiento descrito (*binary padding*) con los ejemplos de ofuscación listados en la tabla 14 del aviso AA24-109A. |

---

## 5. Lo que ocurre en canales cerrados

| Técnica | Qué ocurre en canales cerrados | Afirmado por el aviso o hipótesis | Referencia |
| --- | --- | --- | --- |
| `T1657` (*Financial Theft*) | El modelo de doble extorsión se completa fuera de la red de la víctima: la nota de rescate da un código único y una dirección `.onion` en la red Tor para negociar el pago en Bitcoin, bajo amenaza de publicar los datos robados en el sitio de filtraciones en Tor. | **Afirmado por el aviso** (apartado *Exfiltration and Impact* y tabla 21). | (AA24-109A, Exfiltration and Impact / tabla 21; NAV-12) |
| `T1078` (*Valid Accounts*) | El uso de credenciales VPN comprometidas (p. ej., SonicWall) puede originarse en la compra de credenciales o accesos a intermediarios de acceso inicial (*initial access brokers*, IAB) en mercados cerrados. | **Afirmado por el aviso como posibilidad** (*«potentially by using initial access brokers»*, apartado *Initial Access*). | (AA24-109A, Initial Access / tabla 10; NAV-12) |
| `T1133` (*External Remote Services*) | Los accesos iniciales a servicios remotos expuestos (VPN o RDP sin MFA) pueden haber sido descubiertos y revendidos previamente en foros o mercados cerrados de accesos antes de que los afiliados de Akira entren en la red. | **Hipótesis** (el aviso confirma el abuso de VPN/RDP y menciona posibles IAB para credenciales VPN, pero no afirma explícitamente la compra de accesos RDP en foros concretos). | (AA24-109A, tabla 10; NAV-12) |
| `T1567.002` (*Exfiltration Over Web Service: Exfiltration to Cloud Storage*) | Los archivos exfiltrados a almacenamiento en la nube (p. ej., Mega mediante Rclone) constituyen el material con el que Akira presiona a la víctima amenazando con divulgarlo en su sitio de filtraciones en Tor si no paga el rescate. | **Afirmado por el aviso** (apartado *Exfiltration and Impact* y tabla 20). | (AA24-109A, Exfiltration and Impact / tabla 20; NAV-12) |

**Cómo se vigilaría de forma legítima:** Un equipo de inteligencia autorizado vigila estos canales de manera indirecta mediante proveedores acreditados de ciberinteligencia (plataformas de *threat intelligence* que monitorizan filtraciones y mercados bajo entorno controlado y marco legal), avisos de organismos públicos (CISA, Europol, INCIBE, CCN-CERT) y alertas de exposición de credenciales corporativas, sin interactuar con los actores ni descargar datos de víctimas. En esta actividad no se visitan direcciones `.onion`, sitios de filtraciones ni foros porque lo prohíben las normas de la asignatura, implica riesgos legales y de exposición técnica (acceso a información robada de terceros) y no aporta nada necesario para el mapa de técnicas.

---

## 6. Prioridades

| Recomendación del aviso, tal cual | Mitigación de ATT&CK | Referencia |
| --- | --- | --- |
| *"Prioritize remediating known exploited vulnerabilities and keep all operating systems, software, and firmware up to date, as timely patching is one of the most efficient and cost-effective steps an organization can take to minimize its exposure to cybersecurity threats; prioritize patching known exploited vulnerabilities in internet-facing systems [CPG 1.E]."* | `M1051` · *Update Software* | (AA24-109A, Mitigations; NAV-13) |
| *"Enable and enforce phishing-resistant multifactor authentication (MFA)."* (desarrollada en *Mitigations* como *"require MFA for all services to the extent possible, particularly for webmail, VPNs, and accounts that access critical systems [CPG 2.H]"*) | `M1032` · *Multi-factor Authentication* | (AA24-109A, Actions / Mitigations; NAV-13) |
| *"Maintain regular backups of critical data, ensure backups are stored offline, and regularly test the restoration process."* | `M1053` · *Data Backup* | (AA24-109A, Actions; NAV-13) |

Al cruzar la capa C (57 técnicas) con la capa M (96 técnicas de `M1051`, `M1032` y `M1053`) mediante `a > 0 ? (b > 0 ? 2 : 1) : 0`, **17 técnicas quedan cubiertas** (valor 2 en D) y **40 quedan sin cubrir** (valor 1 en D) (NAV-14, NAV-15, EV-04). De esas 40 técnicas en rojo, **8 tienen valor 3 en la capa C** (confirmadas por ambas fuentes: `T1018`, `T1059.001`, `T1219`, `T1482`, `T1560.001`, `T1567.002`, `T1657` y `T1685`) (NAV-14). De ese cruce salen las tres prioridades siguientes:

| Prioridad | Técnica o mitigación | Por qué | Qué no resuelve |
| ---: | --- | --- | --- |
| 1 | Control y restricción de software de acceso remoto (`T1219 · Remote Access Software`, C=3, D=1) mediante listas blancas de aplicaciones y filtrado de red (`M1038`, `M1031`) | Confirmada en ambas fuentes (AnyDesk, LogMeIn, RustDesk) y descubierta en D (valor 1): ni parchear (`M1051`), ni el MFA (`M1032`) ni las copias (`M1053`) impiden que el atacante despliegue o use herramientas RMM legítimas para persistencia y control remoto. | No bloquea el movimiento lateral por servicios nativos como RDP o SSH (`T1021.001`, `T1021.004`), ni túneles HTTPS legítimos como Ngrok (`T1572`, `T1090`), ni corrige credenciales válidas ya comprometidas (`T1078`). |
| 2 | Endurecimiento del EDR frente a manipulación/BYOVD y restricción de scripts (`T1685 · Disable or Modify Tools` y `T1059.001 · PowerShell`, ambas C=3, D=1) mediante protección antimanipulación, listas de bloqueo de drivers y políticas de ejecución (`M1042`, `M1038`, `M1026`) | Ambas técnicas tienen valor 3 en C y valor 1 en D: Akira desactiva antivirus/EDR (incluso con drivers vulnerables BYOVD como PowerTool/POORTRY en AA24-109A) y usa PowerShell para post-explotación, cegando la detección si no se refuerzan los endpoints. | No impide la exfiltración silenciosa con binarios legítimos no basados en scripts (`T1567.002` con Rclone o `T1048` con WinSCP) ni evita acciones administrativas destructivas como borrar cuentas (`T1531`) si el atacante ya elevó privilegios. |
| 3 | Control de salida y detección de exfiltración a la nube (`T1567.002 · Exfiltration to Cloud Storage` y `T1560.001 · Archive via Utility`, ambas C=3, D=1) mediante inspección de tráfico saliente/DLP y restricción de destinos cloud (`M1031`, `M1057`) | Ambas técnicas están confirmadas en C (valor 3) y descubiertas en D (valor 1). Las copias offline (`M1053`) reducen el impacto del cifrado (`T1486`), pero no evitan el robo de datos —que AA24-109A sitúa en apenas dos horas en algunos incidentes— ni la doble extorsión (`T1657`). | Bloquear servicios en la nube como Mega no detiene por sí solo la exfiltración por protocolos alternativos como FTP/SFTP (`T1048` con WinSCP o FileZilla) ni impide el cifrado de sistemas (`T1486`) si el atacante ya controla el entorno. |

---

## 7. Reflexión

Una casilla coloreada en estas capas representa únicamente que **una fuente concreta ha documentado o atribuido esa técnica al grupo** (o que ATT&CK la relaciona con una mitigación en M/D), en una versión determinada del marco y según el criterio de mapeo de quien redactó la fuente.

Lo que una capa **no puede decirte**, aunque visualmente lo parezca, es la **frecuencia real** de cada técnica, su **probabilidad o riesgo** en una organización concreta, su **orden temporal** en una intrusión ni el nivel real de **detección o eficacia defensiva**. Una casilla vacía no demuestra que el grupo no use esa técnica (puede simplemente no haberse observado o publicado), y una casilla verde en D solo indica que una mitigación «reduce» teóricamente la técnica en ATT&CK, no que la bloquee si está mal implantada o si el atacante emplea otro vector.

---

## 8. Registro de trabajo

| ID | Acción | Fecha y hora | Resultado | Evidencia |
| --- | --- | --- | --- | --- |
| NAV-01 | Consulta del aviso CISA AA24-109A (*#StopRansomware: Akira Ransomware*, revisión 13/11/2025, ATT&CK v18) y lectura de tablas 10 a 21 y apartado *Mitigations*. | 2026-12-09 12:52 | Verificada versión del 13/11/2025, 22 filas pendientes en tablas 10, 14, 17, 20 y 21, y texto literal de mitigaciones. | AA24-109A (cisa.gov) |
| NAV-02 | Apertura de ATT&CK Navigator (`mitre-attack.github.io/attack-navigator/`) y comprobación de versión en el icono `?`. | 2026-12-09 12:54 | Confirmada versión `MITRE ATT&CK® Navigator v5.3.2`. Al intentar subir `A05-base-aviso-v18.json` en local falló la ruta del sandbox; se cargó mediante *Load from URL* desde la URL oficial del repositorio del curso. | — |
| NAV-03 | Carga de la capa base `A05-base-aviso-v18.json` eligiendo **No** en *Upgrade layer version?*, verificación de *selection behavior* y edición de *layer settings* (nombre, descripción, 4 metadatos y enlace). | 2026-12-09 12:58 | Matriz abierta en ATT&CK v18 (14 tácticas, con *Defense Evasion*), 31 técnicas base presentes y metadatos configurados. | — |
| NAV-04 | Marcado en *search & multiselect* de las tablas 10, 14, 17, 20 y 21 una a una con puntuación `1` y comentario de tabla. Comprobación de incidencias (`T1604` inexistente en Enterprise → verificada en `attack.mitre.org/techniques/T1604/` como Mobile Android v1.1; errata `T1486`; diferencias de título en `T1190`, `T1021.001`, `T1021.004`; desajuste de descripción en `T1550.002`). | 2026-12-09 13:07 | 21 técnicas añadidas sobre las 31 base (total 52); `T1604` no sustituida y documentada como incidencia. | — |
| NAV-05 | Configuración de leyenda de Capa A, despliegue de subtécnicas anotadas, captura `EV-01.png` y exportación a `capas/A05-A-aviso-v18.json`. | 2026-12-09 13:10 | Archivo exportado y captura limpia obtenida. | `evidencias/EV-01.png`, `capas/A05-A-aviso-v18.json` |
| NAV-06 | Verificación de `A05-A-aviso-v18.json` con `contar-capa.mjs --lista`. | 2026-12-09 13:10 | ATT&CK 18 · 52 técnicas puntuación 1 (52 con comentario), descripción sí, 4 metadatos, 1 elemento de leyenda. | `capas/A05-A-aviso-v18.json` |
| NAV-07 | Apertura de `A05-A-aviso-v18.json` eligiendo **Yes** en *Upgrade layer version?* (v18 → v20), revisión de 8 técnicas en *Changes* (copiadas con `>`), comprobación de 0 *Deprecations* y captura `EV-02.png`. | 2026-12-09 13:24 | Matriz actualizada a 15 tácticas (*Stealth* y *Defense Impairment*). Incidencia: el asistente mostró revocación solo en el padre `T1562 → T1685` y descartó las subtécnicas `T1562.001` y `T1562.004` al cerrar. | `evidencias/EV-02.png` |
| NAV-08 | Anotación manual en Navigator de `T1685` y `T1686` con puntuación `1` y comentarios `(antes T1562.001 en v18)` y `(antes T1562.004 en v18)`, actualización de *layer settings* (v20 + `actualizada desde`), exportación de `A05-A20-aviso-v20.json` y comprobación con `contar-capa.mjs`. | 2026-12-09 13:30 | ATT&CK 20 · 52 técnicas puntuación 1 (52 con comentario), 0 `T1562`, 5 metadatos, 1 leyenda. | `capas/A05-A20-aviso-v20.json` |
| NAV-09 | Consulta de la ficha oficial `G1024 · Akira` en `attack.mitre.org/groups/G1024/` y descarga sin modificar de `original-G1024-enterprise-layer.json`. | 2026-12-09 12:52 | Confirmada versión `2.0`, *Last Modified* `31 July 2026`, *Associated Groups*: `GOLD SAHARA`, `PUNK SPIDER`, `Howling Scorpius` (sin `Storm-1567`); 17 técnicas en v20. | `capas/original-G1024-enterprise-layer.json` |
| NAV-10 | Carga de la capa G1024 en Navigator, cambio de puntuación a `2` únicamente sobre las 17 técnicas puntuadas, eliminación del color manual (*no color*), configuración de *layer settings* y leyenda, exportación de `A05-B-attack-g1024.json` y verificación con `contar-capa.mjs`. | 2026-12-09 13:34 | ATT&CK 20 · 17 técnicas puntuación 2 (sin puntuar padres solo desplegados), 4 metadatos, 1 leyenda. | `capas/A05-B-attack-g1024.json` |
| NAV-11 | Creación de Capa C mediante *Create Layer from Other Layers* (`a + b`, comentarios de `a`, Enterprise v20), degradado `1–3` (azul `#66b1ff`, amarillo `#ffe766`, rojo `#ff6666`), leyenda de 3 elementos y *layer settings*. | 2026-12-09 13:48 | Capa C generada correctamente en v20: 40 técnicas con valor 1, 5 con valor 2 y 12 con valor 3 (total 57). | `capas/A05-C-comparacion.json` |
| NAV-12 | Adición del metadato `Tema 5` a `T1657`, `T1078`, `T1133` y `T1567.002` en Capa C, ordenación descendente por puntuación, despliegue de subtécnicas anotadas, captura `EV-03.png` y exportaciones de C (JSON y Excel). | 2026-12-09 13:58 | 4 técnicas con metadato `Tema 5`, JSON y `.xlsx` exportados. Incidencia inicial: el navegador automatizado bloqueó la descarga de `.svg` (`DOWNLOAD_BLOCKED`); se resolvió exportando los SVG desde Navigator en local (ver NAV-16). | `evidencias/EV-03.png`, `capas/A05-C-comparacion.json`, `exportaciones/A05-C-comparacion.xlsx` |
| NAV-13 | Creación de Capa M vacía en Enterprise v20, selección acumulada por mitigación de `M1051`, `M1032` y `M1053` en *search & multiselect*, puntuación `1`, *layer settings*, leyenda y exportación de `A05-M-mitigaciones.json`. | 2026-12-09 14:04 | ATT&CK 20 · 96 técnicas con puntuación 1, descripción, 3 metadatos y 1 leyenda. | `capas/A05-M-mitigaciones.json` |
| NAV-14 | Creación de Capa D mediante *Create Layer from Other Layers* (`a > 0 ? (b > 0 ? 2 : 1) : 0`, comentarios de `a`, Enterprise v20), degradado `0–2` (blanco `#ffffff`, rojo `#ff6666`, verde `#8ec843`), leyenda de 2 elementos, *layer settings*, captura `EV-04.png` y exportación de `A05-D-prioridades.json`. | 2026-12-09 14:13 | ATT&CK 20 · 79 con valor 0, 40 con valor 1 y 17 con valor 2 (`40 + 17 = 57`). Incidencia inicial de `.svg` resuelta en NAV-16. | `evidencias/EV-04.png`, `capas/A05-D-prioridades.json` |
| NAV-15 | Ejecución final de `contar-capa.mjs --lista` sobre las siete capas JSON y verificación cruzada de recuentos (`40 + 12 = 52`, `5 + 12 = 17`, `40 + 17 = 57`) y consulta de citas originales de G1024 para redactar las hipótesis del informe. | 2026-12-09 14:15 | Las 7 capas pasan el script con descripción, metadatos y leyenda completos; recuentos cuadrados al 100 %. | `capas/*.json` |
| NAV-16 | Exportación desde Navigator en navegador local (*render layer to SVG* con cabecera y leyenda visibles) de las capas C y D y colocación con los nombres de entrega en `exportaciones/`. | 2026-12-09 21:35 | Generados y verificados ambos SVG válidos con cabecera y leyenda (`A05-C-comparacion.svg` y `A05-D-prioridades.svg`). | `exportaciones/A05-C-comparacion.svg`, `exportaciones/A05-D-prioridades.svg` |

---

## 9. Uso de inteligencia artificial

Ver [registro-ia.md](registro-ia.md).

---

## Comprobación

- [x] Las siete capas están en `capas/` y se abren en Navigator.
- [x] Cada capa que he construido tiene nombre, descripción con la escala, metadatos y leyenda.
- [x] El Excel de C y los SVG de C y D están en `exportaciones/`, y las capturas `EV-01` a `EV-04` en `evidencias/`.
- [x] Cada afirmación lleva su referencia `NAV` o la tabla del aviso.
- [x] Entrego antes del viernes 18 de diciembre a las 23:59.
- [x] Solo he modificado `entregas/rodriguezSergio/A05/`.
