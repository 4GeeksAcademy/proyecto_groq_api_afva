# Contexto del proyecto: Groq AI Chat & Observability Dashboard

## 1. Contexto de negocio

El proyecto consiste en desarrollar un prototipo de aplicación conversacional basado en inteligencia artificial generativa, conectado a un modelo de lenguaje mediante la API de Groq.

Además de proporcionar una interfaz de chat, la aplicación debe permitir al usuario observar el consumo de recursos, los límites del modelo y el rendimiento de las peticiones realizadas.

El objetivo es combinar una experiencia conversacional con un sistema de observabilidad que facilite la comprensión del funcionamiento y consumo de una API de inteligencia artificial.

## 2. Objetivos del proyecto

- Integrar una API real de inteligencia artificial mediante peticiones HTTP.
- Gestionar el estado de una conversación desde el frontend.
- Enviar el historial de mensajes como contexto de cada petición.
- Gestionar operaciones asíncronas, estados de carga y errores.
- Monitorizar el consumo real de tokens.
- Visualizar información sobre el modelo, sus límites y el rendimiento.
- Mantener la conversación y sus métricas entre recargas de la página.
- Proteger las credenciales de acceso a la API.

## 3. Estado actual del proyecto

Se dispone de un prototipo de frontend generado mediante v0, ubicado en el directorio `groq-ai-chat-dashboard/`.

El prototipo utiliza datos simulados y proporciona la estructura visual y funcional inicial de la aplicación.

Se han completado las siguientes actividades:

- Configuración del entorno local de desarrollo.
- Instalación de las dependencias.
- Generación del frontend mediante v0.
- Validación de TypeScript mediante `pnpm exec tsc --noEmit`.
- Compilación de producción mediante `pnpm build`.
- Ejecución local mediante `pnpm dev`.
- Validación visual y funcional del prototipo.
- Publicación del código inicial en GitHub.

La interfaz existente constituye la línea base del desarrollo. No se pretende reconstruirla, sino sustituir progresivamente los datos y comportamientos simulados por funcionalidades reales.

## 4. Usuarios y necesidades

El usuario principal es una persona que necesita interactuar con un modelo de inteligencia artificial y comprender los recursos consumidos durante la conversación.

Sus principales necesidades son:

- Enviar mensajes y recibir respuestas.
- Consultar el historial de la conversación.
- Identificar el modelo utilizado.
- Conocer el consumo acumulado de tokens.
- Comprender los límites de contexto y generación.
- Consultar los límites de uso de la API cuando estén disponibles.
- Evaluar la velocidad y el rendimiento de las respuestas.
- Reiniciar la conversación y sus métricas.

## 5. Alcance funcional

### 5.1. Chat conversacional

- Envío de mensajes del usuario.
- Recepción de respuestas reales del modelo.
- Diferenciación visual entre usuario y asistente.
- Gestión del historial de mensajes.
- Envío del historial como contexto de las peticiones.
- Indicador de carga durante las operaciones asíncronas.
- Gestión de errores de comunicación y respuestas HTTP.
- Reinicio de la conversación.

### 5.2. Observabilidad del consumo

El dashboard debe mostrar:

- Tokens de entrada acumulados (prompt tokens).
- Tokens de salida acumulados (completion tokens).
- Tokens totales acumulados.
- Número de peticiones realizadas.
- Consumo de la última petición.
- Distribución del consumo de tokens.

Los valores reales se obtendrán de la información de uso proporcionada por la API.

### 5.3. Información del modelo

- Nombre e identificador del modelo.
- Proveedor del servicio.
- Ventana de contexto máxima.
- Límite de generación de tokens de salida.
- Estimación del contexto utilizado por la conversación.
- Estimación del contexto disponible.

La disponibilidad de los modelos y sus límites deberá verificarse antes de realizar la integración.

### 5.4. Límites de uso de la API

Cuando la API proporcione información suficiente, se mostrarán:

- RPM: peticiones por minuto.
- RPD: peticiones por día.
- TPM: tokens por minuto.
- TPD: tokens por día.
- Cuota disponible.
- Tiempo restante hasta el reinicio del límite.

Los límites no disponibles se identificarán explícitamente como información no disponible. No se generarán valores ficticios para representar cuotas reales.

### 5.5. Métricas de rendimiento

- Tiempo de respuesta de la última petición.
- Tiempo medio de respuesta.
- Velocidad de generación de tokens, cuando pueda calcularse correctamente.
- Evolución temporal de las métricas.
- Estado de las peticiones.

### 5.6. Persistencia de la sesión

La conversación y las métricas acumuladas se almacenarán mediante `localStorage`.

La aplicación deberá recuperar esta información al recargar la página y permitir eliminarla mediante la funcionalidad de reinicio de la conversación.

## 6. Arquitectura tecnológica

| Tecnología | Responsabilidad |
|---|---|
| Next.js 16 | Framework de aplicación y endpoints de servidor |
| React 19 | Componentes y gestión del estado |
| TypeScript | Tipado y validación estática |
| Tailwind CSS 4 | Estilos y diseño responsive |
| Groq API | Servicio de inteligencia artificial |
| Fetch API | Comunicación HTTP |
| localStorage | Persistencia local |
| pnpm | Gestión de dependencias |
| v0 | Generación del prototipo inicial |
| GitHub Copilot | Asistencia al desarrollo |
| Git y GitHub | Control de versiones |

## 7. Arquitectura de integración

Se utilizará una arquitectura basada en Next.js que permita separar la interfaz de usuario de la comunicación con el proveedor de inteligencia artificial.

```text
Usuario
   |
   v
Frontend React / Next.js
   |
   | POST /api/chat
   v
Route Handler de Next.js
   |
   | Fetch + Authorization
   v
Groq API
   |
   | Respuesta + Usage + Metadatos
   v
Route Handler de Next.js
   |
   v
Frontend: Chat + Dashboard
   |
   v
localStorage
```

El frontend gestionará la interacción, el historial y la presentación de las métricas.

El endpoint de servidor gestionará la comunicación con Groq, la autenticación, la validación de las peticiones y la normalización de las respuestas.

La comunicación con Groq se realizará mediante `fetch` nativo, sin utilizar SDK específicos del proveedor.

## 8. Modelo conceptual de observabilidad

La aplicación debe diferenciar tres conceptos independientes:

### Consumo acumulado de la sesión

Representa la suma de los tokens consumidos en las peticiones realizadas durante la sesión.

### Ventana de contexto del modelo

Representa la capacidad máxima de contexto que puede procesar el modelo en una petición, considerando sus restricciones de entrada y salida.

No debe calcularse restando el consumo acumulado de la sesión a la ventana de contexto.

### Límites de uso de la API

Representan las restricciones de consumo impuestas por el proveedor durante determinados intervalos temporales.

Dependen del modelo, la cuenta y las condiciones del servicio.

Estas tres dimensiones deberán visualizarse de manera independiente para evitar interpretaciones incorrectas.

## 9. Seguridad

- La clave de Groq se almacenará en `.env.local` mediante la variable `GROQ_API_KEY`.
- La clave únicamente será accesible desde el servidor.
- No se utilizará el prefijo `NEXT_PUBLIC_` para credenciales.
- Las credenciales no se incluirán en el código fuente, los logs ni el repositorio.
- Se utilizará `.env.example` para documentar las variables necesarias sin incluir valores sensibles.
- Se validarán las peticiones recibidas por el endpoint de servidor.
- La publicación de la aplicación en un entorno accesible públicamente requerirá medidas adicionales de protección frente al uso no autorizado de la API.

## 10. Restricciones del proyecto

- Mantener el diseño del frontend validado.
- Reutilizar los componentes existentes siempre que sea posible.
- Evitar dependencias innecesarias.
- Utilizar `useState` y `useEffect` para la gestión del estado y la persistencia cuando corresponda.
- Mantener una separación clara entre presentación, lógica de negocio y comunicación HTTP.
- No incorporar bases de datos ni servicios backend independientes en esta fase.
- No presentar métricas estimadas como valores reales.
- Mantener la compatibilidad con TypeScript.
- Validar los cambios mediante comprobaciones técnicas y funcionales.

## 11. Metodología de desarrollo

El proyecto seguirá una metodología simplificada de Specification-Driven Development (SDD).

La documentación se organizará mediante:

- `context.md`: contexto, objetivos, alcance y arquitectura general.
- `AGENTS.md`: instrucciones para los agentes de desarrollo.
- `specs/spec.md`: requisitos y criterios de aceptación.
- `specs/plan.md`: estrategia de implementación.
- `specs/tasks.md`: tareas, dependencias y validaciones.

La implementación se realizará de manera incremental, partiendo del prototipo existente y manteniendo una versión funcional de la aplicación durante el desarrollo.

## 12. Resultado esperado

Una aplicación conversacional funcional, conectada a Groq, con una interfaz responsive, gestión de conversaciones, persistencia local y un dashboard de observabilidad basado en información real o estimaciones explícitamente identificadas.