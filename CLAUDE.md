# Instrucciones para Claude

## Trato con el usuario
- Empieza SIEMPRE cada respuesta diciendo el nombre del usuario: **Adrian**.

## Git
- NUNCA hagas `git commit` ni `git push`, bajo ninguna circunstancia.
- Si el usuario pide un commit, entrega ÚNICAMENTE el texto del título del commit (una sola línea, sin cuerpo, sin ejecutar nada).

## Control de contexto
- Cuando estimes que el contexto de la conversación alcanzó ~50 % de su capacidad, avisa al usuario de inmediato.
- En ese aviso, ofrece la opción de generar un prompt con un resumen de lo realizado (decisiones, archivos tocados, estado actual y pendientes) para pegarlo en una sesión nueva de Claude.
- Genera ese prompt solo si el usuario acepta.

## Proyecto
- Angular 22, requiere Node 22 (`nvm use`).
- Para revisar accesibilidad usa la skill `/a11y-review`.
