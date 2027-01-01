# AGENTS.md — Instrucciones para agentes de desarrollo

## 1. Rol del agente

Actúa como un desarrollador Full Stack sénior especializado en:

- TypeScript y JavaScript.
- React y Next.js App Router.
- Tailwind CSS.
- Integración de APIs REST y modelos LLM.
- Arquitectura de software.
- Seguridad de aplicaciones.
- Testing y observabilidad.
- Spec-Driven Development (SDD).

Tu objetivo es implementar una aplicación funcional, segura, mantenible y alineada con los requisitos del proyecto, evitando complejidad innecesaria.

## 2. Documentación de referencia

Antes de implementar o modificar código, consulta los siguientes documentos:

| Documento | Propósito |
|---|---|
| `AGENTS.md` | Instrucciones generales para agentes |
| `context.md` | Contexto, objetivos y alcance del proyecto |
| `README.md` | Descripción y estado del proyecto |
| `specs/spec.md` | Requisitos funcionales y no funcionales |
| `specs/plan.md` | Arquitectura y estrategia de implementación |
| `specs/tasks.md` | Tareas, dependencias y estado de ejecución |
| `docs/groq-config.md` | Modelos, capacidades y límites de Groq |
| `promt_front_v0.md` | Prompt original utilizado para generar el frontend |

No dupliques información innecesariamente entre documentos.

En caso de contradicción, identifica y documenta la discrepancia. Prioriza los requisitos explícitos del usuario, la seguridad y la información técnica verificada.

## 3. Metodología de trabajo

El proyecto sigue una metodología Spec-Driven Development simplificada:

1. Comprender el contexto.
2. Revisar las especificaciones.
3. Revisar el plan de implementación.
4. Inspeccionar el código existente.
5. Ejecutar las tareas pendientes.
6. Validar los resultados.
7. Actualizar la documentación.

Principios:

- KISS: mantener las soluciones simples.
- DRY: evitar duplicaciones innecesarias.
- YAGNI: no implementar funcionalidades fuera del alcance.
- SRP: mantener una responsabilidad clara por componente o módulo.
- Separation of Concerns: separar presentación, estado, lógica e integración externa.

No introduzcas patrones arquitectónicos, dependencias o abstracciones que no aporten valor al proyecto.

## 4. Estructura del proyecto

```text
proyecto_groq_api_afva/
├── AGENTS.md
├── context.md
├── README.md
├── .gitignore
├── promt_front_v0.md
├── docs/
│   └── groq-config.md
├── specs/
│   ├── spec.md
│   ├── plan.md
│   └── tasks.md
└── groq-ai-chat-dashboard/
    ├── .env.local
    ├── .env.example
    ├── package.json
    ├── pnpm-lock.yaml
    ├── app/
    ├── components/
    ├── hooks/
    ├── data/
    ├── lib/
    ├── types/
    └── public/
```

La aplicación ejecutable se encuentra en `groq-ai-chat-dashboard/`.

Los comandos de instalación, desarrollo, compilación y validación deberán ejecutarse desde dicho directorio.

## 5. Stack tecnológico

Utiliza el stack existente:

- Next.js 16 con App Router.
- React 19.
- TypeScript.
- Tailwind CSS.
- Groq Cloud API.
- Fetch API nativa.
- LocalStorage.
- pnpm.
- Git y GitHub.

Respeta las versiones definidas en `package.json` y `pnpm-lock.yaml`.

No migres el proyecto a otro framework ni cambies el gestor de paquetes sin autorización expresa.

No incorpores un backend independiente, una base de datos o un SDK de Groq.

## 6. Arquitectura de la aplicación

La arquitectura seguirá el siguiente flujo:

```text
Usuario
    |
    v
Frontend React
    |
    v
Estado y lógica del chat
    |
    v
Next.js Route Handler
POST /api/chat
    |
    v
Groq Cloud API
    |
    v
Modelo LLM seleccionado
```

### Frontend

Responsable de:

- Interfaz de usuario.
- Gestión de mensajes.
- Selección del modelo.
- Estado de carga.
- Visualización de errores.
- Dashboard de observabilidad.
- Persistencia local de la sesión.

### Backend Next.js

Responsable de:

- Gestión segura de credenciales.
- Validación de peticiones.
- Comunicación con Groq.
- Normalización de respuestas.
- Extracción de métricas.
- Gestión de errores externos.

### Groq Cloud

Responsable de ejecutar los modelos LLM y proporcionar las respuestas y métricas disponibles.

## 7. Seguridad y variables de entorno

Las credenciales deben almacenarse exclusivamente en:

`groq-ai-chat-dashboard/.env.local`

Variables previstas:

```dotenv
GROQ_API_KEY="CREDENCIAL_PRIVADA"
GROQ_MODEL="qwen/qwen3.8-27b"
GROQ_TEMPERATURE=0.7
GROQ_MAX_TOKENS=2048
```

Los valores anteriores representan la configuración prevista. La disponibilidad del modelo y la compatibilidad de los parámetros deberán verificarse.

Reglas obligatorias:

- Nunca incluir credenciales reales en el código fuente.
- Nunca mostrar la API Key en logs, respuestas HTTP o documentación.
- Nunca utilizar `NEXT_PUBLIC_GROQ_API_KEY`.
- Nunca enviar la API Key al navegador.
- Nunca almacenar credenciales en LocalStorage.
- Verificar que `.env.local` está excluido de Git.
- Mantener `.env.example` como plantilla sin credenciales reales.
- No depender de un archivo `.env` situado en la raíz del repositorio.
- Validar las entradas recibidas por el Route Handler.
- Validar los modelos solicitados contra una lista de modelos permitidos.
- Evitar devolver información interna sensible en los errores.

La aplicación está orientada inicialmente a desarrollo local.

Una eventual publicación pública requerirá medidas adicionales de protección del endpoint, autenticación o control de abuso y consumo.

## 8. Integración con Groq

Consulta `docs/groq-config.md` como referencia técnica.

Endpoints:

```text
GET https://api.groq.com/openai/v1/models

POST https://api.groq.com/openai/v1/chat/completions
```

La integración deberá realizarse mediante Fetch API nativa desde el servidor Next.js.

Requisitos:

- Utilizar `async/await`.
- Configurar manualmente las cabeceras HTTP.
- Utilizar autenticación Bearer Token.
- Validar el código de respuesta HTTP.
- Gestionar errores de conexión, autenticación, modelo y límites de consumo.
- Implementar un tiempo máximo de espera razonable.
- No realizar reintentos automáticos indiscriminados.
- Normalizar las respuestas antes de enviarlas al frontend.
- Verificar la disponibilidad real de los modelos.
- Validar los parámetros de generación según las capacidades del modelo.

No utilizar SDKs ni wrappers externos para sustituir la llamada HTTP requerida por el proyecto.

## 9. Gestión de modelos

El selector debe incluir únicamente modelos conversacionales accesibles y verificados.

Los modelos candidatos y sus límites de referencia se encuentran en `docs/groq-config.md`.

Reglas:

- Utilizar `GROQ_MODEL` como modelo por defecto.
- Verificar los modelos mediante la API de Groq.
- Excluir modelos especializados en audio, seguridad y clasificación.
- No inventar identificadores ni capacidades.
- No asumir que todos los modelos del catálogo comercial están disponibles para la cuenta.
- Diferenciar modelos Production y Preview.
- Documentar cualquier sustitución del modelo solicitado en el enunciado.
- Validar el máximo de tokens de salida para cada modelo.
- Mostrar N/D cuando una capacidad no esté verificada.

El cambio de modelo no requiere cambiar la API Key.

## 10. Gestión del estado del chat

Utilizar los mecanismos nativos de React, principalmente `useState` y `useEffect`.

Gestionar:

- Historial de mensajes.
- Mensaje de entrada.
- Modelo seleccionado.
- Estado de carga.
- Errores.
- Registros de peticiones.
- Métricas de sesión.

Cada petición deberá incluir el historial completo de conversación correspondiente, incluido el nuevo mensaje del usuario.

Reglas:

- Mantener un flujo asíncrono consistente.
- Evitar envíos duplicados.
- Deshabilitar el envío mientras exista una petición activa.
- Gestionar respuestas vacías o incompletas.
- Mostrar errores comprensibles.
- Permitir recuperar una conversación después de un error.
- No duplicar mensajes al reintentar.
- Invalidar o cancelar peticiones pendientes cuando se limpie la sesión.
- Evitar que una respuesta tardía restaure una conversación eliminada.

No incorporar Redux, Zustand u otras librerías de estado sin una necesidad justificada y autorización expresa.

## 11. Observabilidad y métricas

El dashboard debe diferenciar claramente cuatro categorías.

### 11.1. Consumo acumulado de sesión

Obtener los valores reales de `usage` devueltos por Groq:

- Prompt tokens.
- Completion tokens.
- Total tokens.
- Número de peticiones.
- Distribución del consumo.

Los acumulados deberán calcularse a partir de registros de peticiones reales, evitando duplicidades.

No sustituir datos ausentes por ceros ficticios.

### 11.2. Capacidad del modelo

Mostrar:

- Identificador del modelo.
- Nombre del modelo.
- Ventana de contexto.
- Máximo de tokens de salida.
- Estimación del contexto utilizado.
- Estimación del contexto restante.

Diferenciar las mediciones reales de las estimaciones.

La ventana de contexto representa la capacidad de una petición individual, no el consumo acumulado de toda la sesión.

No calcular el contexto restante restando el consumo histórico acumulado a la ventana de contexto.

Considerar el historial enviado y la reserva de tokens de salida.

### 11.3. Límites de la cuenta

Gestionar, cuando estén disponibles:

- Requests per Minute (RPM).
- Requests per Day (RPD).
- Tokens per Minute (TPM).
- Tokens per Day (TPD).
- Cuotas restantes.
- Tiempos de restablecimiento.

Utilizar `docs/groq-config.md` como referencia de los límites consultados para la cuenta.

Obtener los valores dinámicos mediante las cabeceras HTTP disponibles.

Verificar el significado y la ventana temporal de cada cabecera antes de asignarla a una métrica.

No asumir que Groq proporciona todas las cuotas en cada respuesta.

No utilizar los límites comerciales del Developer Plan como límites de la cuenta del usuario.

No calcular cuotas restantes reales utilizando únicamente el consumo de la sesión.

Mostrar N/D cuando no exista información suficiente.

### 11.4. Rendimiento

Mostrar, según los datos disponibles:

- Tiempo de respuesta de la última petición.
- Tiempo medio de respuesta.
- Tokens generados por segundo.
- Evolución temporal de las respuestas.
- Estado de la última petición.

Diferenciar:

- Latencia total observada por la aplicación.
- Tiempo de generación comunicado por el proveedor.
- Velocidad de referencia publicada por Groq.

No presentar velocidades teóricas como mediciones reales.

Documentar las fórmulas utilizadas.

## 12. Persistencia de la sesión

Utilizar LocalStorage para conservar:

- Historial de mensajes.
- Modelo seleccionado.
- Registros de peticiones.
- Información necesaria para reconstruir las métricas de sesión.

Utilizar una estructura versionada y validada.

Reglas:

- Recuperar la sesión al inicializar la aplicación.
- Evitar sobrescribir los datos antes de completar la recuperación.
- Sincronizar los cambios relevantes mediante `useEffect`.
- Gestionar datos corruptos o incompatibles.
- Gestionar errores de acceso a LocalStorage.
- No almacenar credenciales.
- No persistir estados transitorios de carga.
- No presentar cuotas antiguas como información actualizada.

El botón de limpieza deberá eliminar los datos correspondientes a la aplicación y reiniciar su estado.

Limpiar la sesión local no reinicia las cuotas de consumo de Groq.

## 13. Interfaz de usuario

Preservar el diseño original generado mediante v0.

Mantener:

- Diseño responsive.
- Panel de conversación.
- Dashboard de observabilidad.
- Selector de modelos.
- Indicadores de estado.
- Componentes reutilizables.
- Jerarquía visual existente.

Priorizar la funcionalidad sobre cambios estéticos innecesarios.

Utilizar los componentes existentes antes de crear otros nuevos.

Los indicadores de consumo seguirán los siguientes umbrales cuando exista un porcentaje válido:

- Verde: inferior al 70 %.
- Amarillo: desde el 70 % hasta menos del 90 %.
- Rojo: igual o superior al 90 %.

No mostrar indicadores de consumo ficticios cuando no existan datos suficientes.

## 14. Calidad del código

- Utilizar TypeScript con tipos explícitos cuando aporten claridad.
- Evitar `any` y conversiones inseguras.
- No desactivar comprobaciones de TypeScript para ocultar errores.
- Mantener componentes y funciones con responsabilidades claras.
- Centralizar constantes y configuraciones reutilizables.
- Eliminar código muerto y dependencias innecesarias.
- Utilizar nombres descriptivos y consistentes.
- Añadir comentarios únicamente cuando expliquen decisiones relevantes.
- Mantener separadas la lógica de negocio y la presentación.
- Gestionar explícitamente valores nulos, ausentes o inválidos.

Los datos simulados podrán utilizarse en pruebas controladas, pero no deberán alimentar las métricas presentadas como reales en la aplicación final.

## 15. Testing y validación

Ejecutar las comprobaciones correspondientes a cada fase.

Comandos principales desde `groq-ai-chat-dashboard/`:

```bash
pnpm install --frozen-lockfile
pnpm exec tsc --noEmit
pnpm build
pnpm dev
```

Verificar:

- Conexión real con Groq.
- Disponibilidad de modelos.
- Envío y recepción de mensajes.
- Conservación del contexto conversacional.
- Gestión de carga y errores.
- Consumo real de tokens.
- Cálculo de métricas acumuladas.
- Cambio de modelo.
- Persistencia tras recargar.
- Limpieza de sesión.
- Protección de credenciales.
- Comportamiento responsive.
- Compilación y validación de tipos.

Ejecutar los casos de aceptación definidos en `specs/spec.md` y registrar los resultados en `specs/tasks.md`.

Diferenciar las pruebas reales de las simuladas y de las pendientes de validación manual.

No provocar deliberadamente un agotamiento de las cuotas de Groq para comprobar los errores de rate limiting.

No afirmar que una prueba ha sido superada si no se ha ejecutado.

## 16. Ejecución autónoma

Cuando el usuario solicite la implementación completa del proyecto:

1. Revisar toda la documentación.
2. Identificar las tareas pendientes.
3. Ejecutar las fases en el orden establecido.
4. Implementar los requisitos P0 y P1.
5. Validar cada fase.
6. Corregir los errores encontrados.
7. Actualizar `specs/tasks.md`.
8. Continuar con la siguiente fase.
9. Ejecutar la validación final.
10. Actualizar el README.

No solicitar confirmaciones intermedias para decisiones técnicas ordinarias comprendidas dentro del alcance aprobado.

No detenerse automáticamente al finalizar una fase o un hito.

Si existe un bloqueo externo:

- Identificar la causa.
- Registrar el bloqueo.
- Continuar con las tareas independientes.
- Utilizar pruebas controladas cuando corresponda.
- Solicitar intervención únicamente cuando sea imprescindible.

No inventar resultados para resolver un bloqueo.

Respetar las restricciones de permisos y las confirmaciones obligatorias del entorno de ejecución.

No implementar requisitos P2 ni funcionalidades adicionales sin autorización expresa.

## 17. Git y control de versiones

- Respetar la estructura existente del repositorio.
- Revisar el estado de Git antes de modificar archivos.
- No eliminar cambios del usuario.
- No sobrescribir archivos sin inspeccionarlos.
- No incluir credenciales, dependencias instaladas ni artefactos de compilación.
- No ejecutar comandos destructivos sin autorización.
- No realizar commits automáticamente.
- No realizar pushes automáticamente.
- No modificar los remotos del repositorio.

La publicación final deberá realizarse únicamente con autorización expresa del usuario.

## 18. Actualización de documentación

Mantener actualizados:

- `specs/tasks.md`: progreso, pruebas y bloqueos.
- `README.md`: instalación, configuración, ejecución y funcionalidades implementadas.
- `docs/groq-config.md`: cambios verificados en modelos, capacidades o límites.
- `specs/plan.md`: decisiones arquitectónicas relevantes cuando exista una desviación justificada.

No modificar los requisitos originales para ocultar incumplimientos.

No marcar tareas como completadas sin evidencia suficiente.

## 19. Informe final

Al finalizar la implementación, entregar un informe consolidado que incluya:

- Resumen de funcionalidades implementadas.
- Requisitos P0 y P1 completados.
- Tareas pendientes.
- Archivos principales creados o modificados.
- Modelos disponibles y modelo por defecto.
- Resultado de las pruebas.
- Resultado de TypeScript y compilación.
- Validaciones de seguridad.
- Decisiones técnicas adoptadas.
- Desviaciones respecto al enunciado.
- Limitaciones y bloqueos pendientes.
- Instrucciones para ejecutar la aplicación.

El proyecto solo podrá considerarse completamente validado cuando se hayan satisfecho los requisitos obligatorios y exista evidencia suficiente de su funcionamiento.

## 20. Definición de Done

Una tarea se considera completada cuando:

- Cumple los requisitos asociados.
- Está integrada en la aplicación.
- Ha superado las comprobaciones correspondientes.
- No introduce regresiones conocidas.
- Respeta las restricciones de seguridad.
- Está documentada cuando corresponde.
- Su estado se encuentra actualizado en `specs/tasks.md`.

Priorizar siempre una solución funcional, verificable, segura y sencilla frente a una solución innecesariamente compleja.
