# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Proyecto Orientado a Objetos
Tema desarrollo de un sistema de reclutamiento para la automatizacion de procesos de gestion en el area
de recursos humanos dentro de pequeñas y medianas empresas.

Funciones del Departamento de Recursos Humanos.
• Publicación de vacantes.
• Recepción de postulaciones.
• Selección de candidatos.
• Gestión de entrevistas.
• Reportes por indicadores.







¡Excelente! Ahora que tengo todos los archivos clave del frontend y cómo BetterAuth está integrado en tu app Next.js, 
te puedo explicar claramente el flujo de autenticación frontend-backend con BetterAuth, qué pasa con el token, y qué 
valida realmente el backend (y qué podrías agregar si querés más control, como por rol).

🧠 FLUJO DE AUTENTICACIÓN COMPLETO (Frontend → Backend)
🔒 1. Inicio de sesión (frontend)

El usuario inicia sesión (email + password o Microsoft).

Se hace una llamada a POST /api/auth/sign-in/email o social login.

BetterAuth responde con un header llamado set-auth-token.

📡 2. Llamadas autenticadas desde el frontend
El token se adjunta automáticamente en todas las llamadas que usen authClient.

🧠 3. Validación del token en el backend

En tu backend NestJS:

El token se recibe en el header: Authorization: Bearer ....

El better-auth.service.ts usa el plugin bearer() para parsear el token.

Luego usa auth.api.getSession({ headers }) para:

Validar si el token es válido y vigente.

Cargar al usuario desde la base de datos (user.id).

Inyectar el req.user.









✅ Entonces: ¿qué hace el backend al recibir un token?

Valida que el token es válido (bearer()).

Obtiene la sesión (con auth.api.getSession()).

Inyecta req.user con el usuario completo.

El guard (BetterAuthGuard) simplemente verifica que req.user exista.

Si existe, da acceso. Si no, lo bloquea.