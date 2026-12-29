# Habla con la Máquina | Groq AI Chat

## 1. Descripción del proyecto

Aplicación web de chat conversacional basada en inteligencia artificial, desarrollada con React y Next.js e integrada con la API de Groq.

El objetivo del proyecto es construir una interfaz funcional que permita interactuar con un modelo de lenguaje real, monitorizar el consumo de tokens y gestionar la persistencia de las conversaciones.

Proyecto desarrollado como parte del programa de AI Engineering de 4Geeks Academy.

## 2. Objetivos

- Integrar una API externa de inteligencia artificial mediante peticiones HTTP.
- Gestionar el flujo de datos asíncrono mediante `fetch` y `async/await`.
- Gestionar el estado de la aplicación mediante React.
- Monitorizar el consumo acumulado de tokens y las métricas del modelo.
- Implementar la persistencia local de las conversaciones.
- Gestionar errores y credenciales de forma segura.

## 3. Funcionalidades previstas

### Chat conversacional

- Envío de mensajes a un modelo de lenguaje mediante la API de Groq.
- Visualización diferenciada de los mensajes del usuario y de la IA.
- Envío del historial completo para mantener el contexto conversacional.
- Indicador de carga durante la generación de respuestas.
- Gestión de errores de comunicación con la API.

### Monitorización y métricas

- Tokens de entrada acumulados (`prompt_tokens`).
- Tokens de salida acumulados (`completion_tokens`).
- Tokens totales consumidos (`total_tokens`).
- Nombre del modelo utilizado.
- Tiempo de respuesta.
- Número de peticiones realizadas.

### Persistencia

- Almacenamiento del historial mediante `localStorage`.
- Recuperación de la conversación al recargar la página.
- Persistencia de las métricas acumuladas.
- Eliminación manual de la conversación y reinicio de las métricas.

## 4. Stack tecnológico

| Tecnología | Finalidad |
|---|---|
| Next.js | Framework de desarrollo web |
| React | Interfaz y gestión del estado |
| TypeScript | Tipado estático |
| Tailwind CSS | Diseño y estilos |
| v0.dev | Generación de la interfaz inicial |
| Groq API | Inferencia del modelo de lenguaje |
| Fetch API | Comunicación HTTP |
| localStorage | Persistencia de la sesión |
| Git y GitHub | Control de versiones |
| VS Code y GitHub Copilot | Entorno de desarrollo asistido por IA |

## 5. Arquitectura propuesta

La aplicación utilizará una arquitectura sencilla basada en tres capas:

- **Frontend:** interfaz de chat, gestión del estado, métricas y persistencia.
- **Backend:** Route Handler de Next.js encargado de gestionar las peticiones a Groq y proteger las credenciales.
- **Servicio externo:** API de Groq, responsable de generar las respuestas del modelo.

Flujo de comunicación:

Usuario → Frontend React → API interna Next.js → API Groq → Respuesta y métricas → Frontend

La comunicación con Groq se realizará mediante `fetch`, sin utilizar SDK de terceros.

## 6. Seguridad

La clave de acceso a Groq se almacenará en un archivo `.env.local` mediante la variable de entorno `GROQ_API_KEY`.

La clave será accesible únicamente desde el servidor y no se expondrá al navegador.

El archivo que contiene las credenciales quedará excluido del control de versiones mediante `.gitignore`.

## 7. Metodología de desarrollo

El proyecto seguirá un enfoque simplificado de Spec-Driven Development (SDD), basado en:

1. Definición del contexto y los requisitos.
2. Generación de la interfaz inicial con v0.dev.
3. Definición de las especificaciones técnicas.
4. Implementación incremental de funcionalidades.
5. Validación y pruebas.
6. Documentación y entrega.

## 8. Estado del proyecto

- [x] Configuración del entorno de desarrollo local.
- [x] Creación del repositorio GitHub.
- [ ] Generación de la interfaz inicial.
- [ ] Configuración de Next.js.
- [ ] Integración con Groq.
- [ ] Implementación del chat.
- [ ] Monitorización de tokens y métricas.
- [ ] Persistencia de la sesión.
- [ ] Pruebas funcionales.
- [ ] Entrega final.

## 9. Referencias

- [Groq API Documentation](https://console.groq.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [v0](https://v0.dev/)
- [4Geeks Academy](https://4geeksacademy.com/)