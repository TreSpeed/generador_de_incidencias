# Tasks

## 1. Generación por categoría

- [ ] 1.1 Separar las gramáticas de Hardware, Red y Software en `incidencias.js`, conectar el selector a la categoría de generación y mantener `Aventura` genérico; verificar en el navegador que cada categoría produce tickets de su tipo, que `Todas` permite las tres y que cambiar el selector no genera un ticket.
- [ ] 1.2 Publicar esta unidad ejecutando `git add .`, `git commit -m "Add incident category generation"` y `git push origin main`; verificar que el commit existe y que la publicación termina correctamente.

## 2. Historial de sesión

- [ ] 2.1 Añadir en `index.html` la lista del historial y la acción para limpiarlo, e implementar en `incidencias.js` el historial en memoria limitado a cinco; verificar en el navegador el orden, la eliminación de la sexta incidencia más antigua, el estado vacío al limpiar y el reinicio tras recargar.
- [ ] 2.2 Publicar esta unidad ejecutando `git add .`, `git commit -m "Add recent incident history"` y `git push origin main`; verificar que el commit existe y que la publicación termina correctamente.

## 3. Verificación integrada

- [ ] 3.1 Recorrer el flujo completo de generación y limpieza con cada categoría y `Todas`; verificar que la salida actual se conserva, el historial nunca supera cinco entradas, recargar lo vacía y la consola del navegador no muestra errores.
- [ ] 3.2 Publicar esta unidad ejecutando `git add .`, `git commit -m "Verify incident category and history flow"` y `git push origin main`; verificar que el commit existe y que la publicación termina correctamente.
