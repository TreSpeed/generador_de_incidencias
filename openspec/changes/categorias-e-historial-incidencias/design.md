# Design

## Context

`index.html` contiene la interfaz y carga `aventura.js` antes de `incidencias.js`. El motor `Aventura` expande una gramática genérica; actualmente `incidencias.js` define una sola gramática que mezcla tipos de equipo y síntomas.

## Goals / Non-Goals

**Goals:**
- Mantener la selección, generación y estado del historial en el módulo de incidencias.
- Reutilizar el motor de expansión existente y conservar JavaScript vanilla.
- Mantener el formato actual del ticket generado.

**Non-Goals:**
- Persistir incidencias fuera de la sesión actual.
- Añadir dependencias, servicios o cambios al motor genérico `aventura.js`.

## Decisions

- **Definir una gramática por categoría en `incidencias.js`.** La categoría seleccionada determina la gramática usada al generar. `Todas` elige primero una de las tres categorías con probabilidad uniforme y luego expande su gramática; así la probabilidad no depende de cuántas frases tenga cada categoría. Una alternativa sería combinar todas las opciones en una gramática, pero eso sesgaría el reparto si las categorías tienen distinto número de opciones.
- **Mantener el historial como estado en memoria del módulo.** Cada generación añade la incidencia al principio y limita la colección a cinco entradas. La acción de limpiar vacía el estado y vuelve a renderizarlo. Una lista del DOM representa el historial y la salida actual del ticket se conserva. `localStorage` se descarta porque el historial debe reiniciarse al recargar.
- **Construir la interfaz en `index.html` y enlazar eventos desde `incidencias.js`.** Se conservan los scripts existentes y no se añade un framework. El texto generado se inserta como texto, no como HTML.

## Risks / Trade-offs

- **Las opciones actuales no están separadas por categoría** → Clasificar y revisar las combinaciones al dividir la gramática para evitar que un síntoma o dispositivo aparezca bajo una categoría incorrecta.
- **La generación sigue siendo aleatoria** → Validar que la categoría elegida siempre se respete; `Todas` permite cualquier categoría, pero no garantiza una distribución observada específica en pocas generaciones.

## Migration Plan

No hay datos persistidos ni migraciones. La reversión consiste en retirar los controles y el historial de la interfaz y restaurar el módulo de incidencias a una sola gramática.
