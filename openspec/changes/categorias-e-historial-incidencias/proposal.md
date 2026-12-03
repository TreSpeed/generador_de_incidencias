# Proposal

## Why

El generador actual crea incidencias sin permitir orientar el resultado por tipo ni consultar lo generado anteriormente. Añadir categorías y un historial breve hará que la herramienta de soporte sea más útil sin abandonar su implementación ligera en JavaScript vanilla.

## What Changes

- Incorporar un selector `Todas`, `Hardware`, `Red` y `Software` que limite la categoría del próximo ticket generado; cambiar la selección no genera un ticket automáticamente.
- Mostrar los últimos cinco tickets de esta sesión, del más reciente al más antiguo, y ofrecer una acción para limpiar el historial.
- Mantener la generación modular, sin persistir el historial al recargar la página.

## Capabilities

### New Capabilities
- `incident-generation`: Generación de incidencias por categoría e historial temporal de tickets.

### Modified Capabilities
- Ninguna.

## Impact

- `index.html`: controles y zonas visibles para categoría e historial.
- `incidencias.js`: selección de categoría, generación e historial en memoria.
- `aventura.js`: se conserva como motor de expansión gramatical, salvo que el diseño identifique una necesidad concreta.
