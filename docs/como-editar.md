# Cómo cambiar los textos

Casi todo está en `js/datos.js`.

## Agregar una respuesta al ayudante

Copia un renglón de `D.TEMAS` y cámbialo:

```js
{extra:.4, si:['viajar avion','avion'], a:'Aquí va la respuesta.', b:['Otra duda']},
```

- `si`: frases que lo activan. Escríbelas sin acentos y con pocas palabras.
- `p`: la pregunta exacta, si quieres que salga en el menú. Agrégala también en `D.MENU`.
- `a`: la respuesta.
- `b`: botones que salen después.
- `v`: animación (`limpiar`, `filtro`, `pila` o `colocar`).
- `f`: foto (`filtro`, `pila`, `conector`, `gomita`, `mic` o `app`).
- `clinica:1`: muestra el botón del teléfono.

## Enseñarle otra palabra

En `js/ayudante.js`, agrega el sinónimo en `CORTAS`, por ejemplo `hulito:'gomita'`.

## Cambiar un paso

Busca el paso en `D.PASOS`. El orden de los pasos está en `D.PROBLEMAS`.

## Cambiar una foto

Reemplaza el archivo en `fotos/` con el mismo nombre. Si la pieza queda en otro lugar, cambia los números de `D.FOTO`: posición horizontal, posición vertical y tamaño del círculo, en porcentaje.

## Teléfonos de la clínica

Están en `js/datos.js`, `js/ayudante.js` y al final de `index.html`.

## Antes de subirlo

1. Abre `index.html` y pruébalo.
2. Corre `npm test`.
3. Sube los cambios a los dos repositorios.

El sitio es público: no pongas nombres, números de serie ni datos médicos.

## Si cambias los archivos de js/

Sube el número `?v=3` en las dos líneas `<script src=...>` de `index.html`. Así los celulares cargan la versión nueva y no la guardada.
