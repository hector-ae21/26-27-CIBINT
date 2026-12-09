# A05 · Del aviso al mapa

> **Cómo usas esta plantilla**
>
> Cópiala como `README.md` en tu carpeta `entregas/apellidoNombre/A05/` y trabaja **sobre esa copia**. No edites este archivo ni la carpeta de nadie más.
>
> Es un informe **breve**: unos 30 minutos después de la sesión. Rellena los apartados sin cambiar su orden ni su numeración y sustituye cada bloque «Qué debe contener» por tu respuesta. Si algo no te aplica, explica por qué en lugar de borrarlo. Borra estas instrucciones antes de entregar.
>
> Cada afirmación sobre tus capas se acompaña de la fila del registro de trabajo de la que sale, por ejemplo `(NAV-07)`, y cada afirmación sobre el aviso, de su tabla o apartado, por ejemplo `(AA24-109A, tabla 15)`.
>
> Enunciado: [A05 · Del aviso al mapa](https://github.com/hector-ae21/26-27-CIBINT/blob/main/actividades/A05-del-aviso-al-mapa/README.md) · Guía: [guia-navigator.md](https://github.com/hector-ae21/26-27-CIBINT/blob/main/actividades/A05-del-aviso-al-mapa/guia-navigator.md)

## Estudiante

- Nombre:
- Carpeta personal:
- Navegador y versión de Navigator:
- Fecha de la sesión y zona horaria:

---

## 1. Capas entregadas

> **Qué debe contener.** Los datos que da `contar-capa.mjs` para cada capa. Si un recuento no coincide con el de la guía, explica por qué.

| Capa | Archivo | Versión de ATT&CK | Técnicas por puntuación | Referencia |
|---|---|---|---|---|
| A · Aviso | `capas/A05-A-aviso-v18.json` | | | |
| A20 · Aviso actualizado | `capas/A05-A20-aviso-v20.json` | | | |
| B · Ficha G1024 | `capas/A05-B-attack-g1024.json` | | | |
| C · Comparación | `capas/A05-C-comparacion.json` | | | |
| M · Mitigaciones | `capas/A05-M-mitigaciones.json` | | | |
| D · Prioridades | `capas/A05-D-prioridades.json` | | | |

---

## 2. Incidencias del aviso

> **Qué debe contener.** Lo que has encontrado al marcar las cinco tablas: identificadores que no están en la matriz Enterprise, nombres que no coinciden con ATT&CK o cualquier otra rareza. Qué has decidido en cada caso.

| Incidencia | Identificador | Qué ocurre | Qué has decidido | Referencia |
|---|---|---|---|---|
| | | | | |

---

## 3. Cambios de versión

> **Qué debe contener.** Todas las técnicas que el asistente mostró en *Changes*, *Revocations* y *Deprecations*, qué indicaba y qué hiciste con tu anotación.

| Técnica en v18 | Grupo del asistente | Técnica en v20 | Qué cambia y qué hiciste | Referencia |
|---|---|---|---|---|
| | | | | |

---

## 4. Comparación entre el aviso y ATT&CK

> **Qué debe contener.** La expresión que usaste y cuántas técnicas tienen cada valor en la capa C. Después, tres diferencias explicadas: dos técnicas que solo están en el aviso y una que solo está en ATT&CK. Cada explicación es una hipótesis (fecha, fuente, nivel de detalle, versión, subtécnica distinta…): dilo así e indica cómo la comprobarías.

**Expresión:**

| Valor | Significado | Técnicas | Referencia |
|---:|---|---:|---|
| 1 | Solo en el aviso | | |
| 2 | Solo en ATT&CK | | |
| 3 | En las dos fuentes | | |

| Técnica | Valor | Explicación posible | Cómo la comprobarías |
|---|---:|---|---|
| | | | |

---

## 5. Lo que ocurre en canales cerrados

> **Qué debe contener.** Las cuatro técnicas con el metadato `Tema 5`. Para cada una, qué parte ocurre en canales cerrados y si lo afirma el aviso o es una hipótesis tuya. Debajo, en dos o tres frases, cómo vigilaría esos canales un equipo de inteligencia autorizado y por qué en esta actividad no se visitan.

| Técnica | Qué ocurre en canales cerrados | Afirmado por el aviso o hipótesis | Referencia |
|---|---|---|---|
| | | | |

**Cómo se vigilaría de forma legítima:**

---

## 6. Prioridades

> **Qué debe contener.** Las tres recomendaciones del aviso con su mitigación de ATT&CK. Después, tres prioridades que salgan de cruzar la capa D con la capa C, cada una con su motivo y lo que **no** resuelve.

| Recomendación del aviso, tal cual | Mitigación de ATT&CK | Referencia |
|---|---|---|
| | | |

| Prioridad | Técnica o mitigación | Por qué | Qué no resuelve |
|---:|---|---|---|
| | | | |

---

## 7. Reflexión

> **Qué debe contener.** Como máximo 150 palabras. Qué representa una casilla coloreada en tus capas y qué no puede decirte una capa, aunque lo parezca.

---

## 8. Registro de trabajo

> **Qué debe contener.** Una fila por acción relevante: abrir o crear una capa, actualizarla, combinarla, exportarla, consultar una ficha. Incluye los errores y lo que no salió a la primera. Fecha y hora en formato `AAAA-MM-DD HH:MM`.

| ID | Acción | Fecha y hora | Resultado | Evidencia |
|---|---|---|---|---|
| | | | | |

---

## 9. Uso de inteligencia artificial

Ver [registro-ia.md](registro-ia.md).

---

## Comprobación

- [ ] Las siete capas están en `capas/` y se abren en Navigator.
- [ ] Cada capa que he construido tiene nombre, descripción con la escala, metadatos y leyenda.
- [ ] El Excel de C y los SVG de C y D están en `exportaciones/`, y las capturas `EV-01` a `EV-04` en `evidencias/`.
- [ ] Cada afirmación lleva su referencia `NAV` o la tabla del aviso.
- [ ] Entrego antes del viernes 18 de diciembre a las 23:59.
- [ ] Solo he modificado `entregas/apellidoNombre/A05/`.
