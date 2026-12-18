---
name: a11y-review
description: Audita la accesibilidad del sitio Angular con el agente a11y-reviewer y entrega un informe de mejoras con nivel de criticidad. Úsala cuando pidan revisar accesibilidad, WCAG o a11y.
---

# Revisión de accesibilidad

1. Lanza el agente `a11y-reviewer` con la herramienta Agent (`subagent_type: "a11y-reviewer"`). Si el usuario indicó un alcance (archivo o componente), pásalo en el prompt; si no, indica que revise todo `src/`.
2. Pídele que entregue el informe completo en el formato definido en su descripción (resumen con conteo por iconos 🔴🟠🟡🟢, tabla con problema y solución lado a lado, ejemplos, plan de acción).
3. Muestra el informe al usuario tal cual, en español, sin modificar el código del proyecto.
4. Al final ofrece aplicar las correcciones, empezando por las críticas, solo si el usuario lo pide.
