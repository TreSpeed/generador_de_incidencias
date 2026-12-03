# Spec Delta

## Purpose

Permite generar incidencias de soporte acotadas por categoría y consultar o limpiar un historial breve durante la sesión actual.

## ADDED Requirements

### Requirement: Generar incidencias según la categoría seleccionada
El generador MUST ofrecer las categorías `Todas`, `Hardware`, `Red` y `Software`. Cada incidencia generada MUST pertenecer a una categoría y, salvo cuando se seleccione `Todas`, MUST corresponder a la categoría elegida. Cambiar la selección por sí solo MUST NOT generar una incidencia.

#### Scenario: Generar una incidencia de una categoría concreta
- **WHEN** la persona selecciona `Red` y solicita una nueva incidencia
- **THEN** se genera una incidencia de la categoría `Red`

#### Scenario: Generar una incidencia con todas las categorías disponibles
- **WHEN** la persona selecciona `Todas` y solicita una nueva incidencia
- **THEN** se genera una incidencia que puede pertenecer a cualquiera de las cuatro categorías disponibles

#### Scenario: Cambiar de categoría sin solicitar una incidencia
- **WHEN** la persona cambia la categoría seleccionada
- **THEN** no se genera una incidencia hasta que solicite una nueva

### Requirement: Mostrar un historial limitado de la sesión
El generador MUST mostrar las incidencias generadas durante la sesión actual en orden de más reciente a más antigua, y MUST conservar como máximo las cinco más recientes.

#### Scenario: Consultar las incidencias recientes
- **WHEN** se han generado una o más incidencias en la sesión
- **THEN** el historial las muestra de la más reciente a la más antigua y no muestra más de cinco

#### Scenario: Generar una sexta incidencia
- **WHEN** ya hay cinco incidencias en el historial y se genera otra
- **THEN** la nueva incidencia aparece primero y la más antigua deja de mostrarse

### Requirement: Limpiar el historial visible
El generador MUST permitir limpiar el historial de incidencias de la sesión actual y MUST mostrar el estado vacío después de limpiarlo.

#### Scenario: Limpiar un historial con incidencias
- **WHEN** la persona activa la acción para limpiar el historial
- **THEN** todas las incidencias desaparecen del historial visible

### Requirement: Mantener el historial solo durante la sesión actual
El historial MUST mantenerse solo en la sesión actual de la página y MUST NOT restaurarse después de recargarla.

#### Scenario: Recargar la página
- **WHEN** la página se recarga después de generar incidencias
- **THEN** el historial comienza vacío
