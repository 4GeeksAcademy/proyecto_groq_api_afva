# Plan de implementación — Groq AI Chat & Observability Dashboard

## 1. Información general

| Campo | Descripción |
|---|---|
| Proyecto | Groq AI Chat & Observability Dashboard |
| Versión | 1.0 |
| Metodología | Specification-Driven Development (SDD) |
| Estrategia | Implementación incremental |
| Estado | Pendiente de implementación |

### Documentos de referencia

- `context.md`
- `AGENTS.md`
- `specs/spec.md`
- `specs/tasks.md`

## 2. Objetivo del plan

Definir la estrategia técnica para transformar el prototipo generado mediante v0 en una aplicación conversacional conectada a Groq, manteniendo el diseño existente e incorporando funcionalidades reales de observabilidad y persistencia.

La implementación priorizará los requisitos P0 definidos en `specs/spec.md`, seguida de las ampliaciones P1.

Las funcionalidades P2 quedan fuera del plan inicial.

## 3. Estrategia de implementación

El desarrollo seguirá los siguientes principios:

- Partir de la versión validada y publicada en GitHub.
- Inspeccionar el código existente antes de modificarlo.
- Reutilizar componentes, tipos y hooks cuando sea posible.
- Implementar primero la comunicación real con Groq.
- Sustituir progresivamente los datos simulados.
- Incorporar la persistencia después de estabilizar el flujo conversacional y las métricas.
- Añadir las métricas avanzadas sobre una base funcional.
- Validar cada fase antes de continuar.
- Evitar cambios arquitectónicos innecesarios.

No se reconstruirá el frontend ni se introducirá un backend independiente.

## 4. Arquitectura de la solución

### 4.1. Arquitectura lógica

La aplicación se organizará en cuatro capas:

| Capa | Responsabilidad |
|---|---|
| Presentación | Chat, selector de modelos, dashboard e indicadores |
| Estado y lógica de negocio | Conversación, métricas, persistencia y coordinación de peticiones |
| Integración de servidor | Validación, autenticación, comunicación HTTP y normalización |
| Proveedor externo | Inferencia mediante Groq API |

### 4.2. Flujo general

```text
Usuario
    |
    v
Componentes React
    |
    v
Estado de conversación y métricas
    |
    | POST /api/chat
    v
Next.js Route Handler
    |
    v
Validación de entrada
    |
    | Fetch + Bearer Token
    v
Groq API
    |
    | Respuesta + Usage + Metadatos
    v
Normalización de respuesta
    |
    v
Actualización del estado React
    |
    +--> Historial de conversación
    |
    +--> Dashboard de métricas
    |
    +--> Persistencia en localStorage
```

### 4.3. Decisiones arquitectónicas

| ID | Decisión | Justificación |
|---|---|---|
| DA-01 | Mantener Next.js App Router | Reutilizar la arquitectura existente |
| DA-02 | Route Handler de servidor | Proteger la API Key |
| DA-03 | Fetch nativo | Cumplir los requisitos académicos |
| DA-04 | React useState y useEffect | Gestionar estado y persistencia |
| DA-05 | localStorage | Persistencia sencilla sin infraestructura adicional |
| DA-06 | Configuración centralizada de modelos | Evitar inconsistencias |
| DA-07 | Normalización de respuestas | Desacoplar la interfaz del proveedor |
| DA-08 | Métricas derivadas de registros válidos | Garantizar coherencia y trazabilidad |
| DA-09 | Implementación incremental | Reducir riesgos y facilitar validaciones |
| DA-10 | Mantener pnpm | Respetar el entorno existente |

## 5. Estructura propuesta del repositorio

```text
proyecto_groq_api_afva/
├── AGENTS.md
├── context.md
├── README.md
├── .gitignore
├── specs/
│   ├── spec.md
│   ├── plan.md
│   └── tasks.md
└── groq-ai-chat-dashboard/
    ├── app/
    │   ├── api/
    │   │   └── chat/
    │   │       └── route.ts
    │   ├── page.tsx
    │   ├── layout.tsx
    │   └── globals.css
    ├── components/
    ├── data/
    ├── hooks/
    ├── lib/
    ├── public/
    ├── types/
    ├── .env.local
    ├── .env.example
    ├── package.json
    ├── pnpm-lock.yaml
    ├── next.config.mjs
    └── tsconfig.json
```

La estructura representa la organización objetivo.

Los directorios existentes deberán inspeccionarse antes de crear nuevos archivos.

Los nombres de hooks, tipos y módulos internos se determinarán según las convenciones del código generado mediante v0.

No se crearán módulos duplicados si ya existe una implementación reutilizable.

El archivo `.env.local` será exclusivamente local y no se publicará en GitHub.

## 6. Diseño de la integración con Groq

### 6.1. Configuración del entorno

Crear o verificar el archivo:

`groq-ai-chat-dashboard/.env.local`

Variables previstas:

```dotenv
GROQ_API_KEY=
GROQ_MODEL=
```

La variable `GROQ_MODEL` permitirá configurar el modelo inicial, siempre que corresponda a un modelo disponible y permitido.

Crear `.env.example` con los nombres de las variables y sin credenciales reales.

Verificar que `.gitignore` excluye `.env.local` y permite versionar `.env.example`.

### 6.2. Verificación del proveedor

Antes de implementar la integración definitiva:

- Crear o verificar la cuenta de Groq.
- Generar una API Key válida.
- Consultar la documentación oficial.
- Identificar los modelos disponibles para la cuenta.
- Verificar los identificadores de los modelos.
- Confirmar sus límites de contexto y generación.
- Revisar la estructura del objeto `usage`.
- Revisar las métricas de rendimiento disponibles.
- Revisar las cabeceras de límites de uso.
- Ejecutar una petición real de prueba.

El enunciado académico menciona dos familias de modelos diferentes. Se priorizará el modelo indicado en el brief inicial si está disponible.

Si no está disponible, se documentará la alternativa seleccionada y su justificación.

No se utilizarán identificadores de modelos inventados.

### 6.3. Endpoint interno

Implementar:

`POST /api/chat`

Ubicación prevista:

`app/api/chat/route.ts`

Responsabilidades:

1. Recibir la petición del frontend.
2. Validar el cuerpo de la petición.
3. Validar el modelo solicitado.
4. Validar los mensajes y parámetros de generación.
5. Comprobar la configuración de Groq.
6. Construir la petición externa.
7. Ejecutar la llamada mediante `fetch`.
8. Gestionar errores HTTP y de comunicación.
9. Validar la respuesta recibida.
10. Normalizar los datos.
11. Devolver una respuesta segura al frontend.

El endpoint no mantendrá una sesión conversacional en el servidor.

El historial será gestionado por el cliente.

### 6.4. Contrato de entrada

Ejemplo conceptual:

```json
{
  "model": "IDENTIFICADOR_MODELO_VERIFICADO",
  "messages": [
    {
      "role": "user",
      "content": "Hola"
    },
    {
      "role": "assistant",
      "content": "Hola, ¿en qué puedo ayudarte?"
    },
    {
      "role": "user",
      "content": "Explícame qué es una API"
    }
  ],
  "maxOutputTokens": 1024
}
```

Los valores son ilustrativos.

El parámetro de generación se incluirá cuando esté soportado por el modelo y la API.

El servidor validará:

- Estructura del objeto.
- Existencia de mensajes.
- Roles permitidos.
- Contenido válido.
- Modelo autorizado.
- Tamaño de la petición.
- Parámetros de generación.

Los campos exclusivos de la interfaz, como identificadores visuales y estados de carga, no se enviarán a Groq.

### 6.5. Petición externa

Endpoint:

`https://api.groq.com/openai/v1/chat/completions`

Método:

`POST`

Cabeceras:

```text
Authorization: Bearer API_KEY
Content-Type: application/json
```

La petición se ejecutará mediante `fetch` nativo y `async/await`.

Se utilizará una respuesta no streaming durante esta fase.

Se establecerá un mecanismo de timeout para evitar peticiones bloqueadas indefinidamente.

No se implementarán reintentos automáticos que puedan provocar consumo duplicado sin conocimiento del usuario.

### 6.6. Contrato de respuesta

Ejemplo conceptual de respuesta exitosa:

```json
{
  "requestId": "request-001",
  "message": {
    "role": "assistant",
    "content": "Una API es una interfaz..."
  },
  "model": "IDENTIFICADOR_MODELO_VERIFICADO",
  "usage": {
    "promptTokens": 120,
    "completionTokens": 80,
    "totalTokens": 200
  },
  "performance": {
    "latencyMs": 450,
    "generationTimeMs": null,
    "tokensPerSecond": null
  },
  "rateLimits": []
}
```

Los valores anteriores son datos de ejemplo y no representan una respuesta real.

Los campos desconocidos se representarán mediante `null` o ausencia explícita, según el contrato definitivo.

La respuesta no incluirá credenciales, cabeceras sensibles ni información interna innecesaria.

### 6.7. Contrato de error

Ejemplo:

```json
{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Se ha alcanzado un límite de uso de la API."
  }
}
```

Códigos internos previstos:

| Código | Descripción |
|---|---|
| INVALID_REQUEST | Petición inválida |
| INVALID_MODEL | Modelo no permitido |
| CONFIGURATION_ERROR | Configuración incompleta |
| AUTHENTICATION_ERROR | Error de autenticación con Groq |
| RATE_LIMIT_EXCEEDED | Límite de uso alcanzado |
| CONTEXT_LIMIT_EXCEEDED | Contexto excedido |
| NETWORK_ERROR | Error de comunicación |
| REQUEST_TIMEOUT | Tiempo de espera superado |
| PROVIDER_ERROR | Error del proveedor |
| INVALID_RESPONSE | Respuesta no válida |

La clasificación deberá basarse en información disponible y verificable.

No se asignarán causas específicas cuando la respuesta del proveedor no permita identificarlas.

## 7. Gestión del estado del frontend

### 7.1. Estado principal

La aplicación mantendrá la información necesaria para representar:

- Historial de mensajes.
- Texto introducido por el usuario.
- Modelo seleccionado.
- Estado de carga.
- Error actual.
- Registros de peticiones.
- Métricas acumuladas.
- Información disponible de límites de uso.
- Estado de inicialización de la sesión.

Se utilizará `useState` para los estados principales.

Las métricas derivables se calcularán a partir de los registros existentes, evitando duplicar fuentes de verdad.

### 7.2. Organización de la lógica

La lógica conversacional podrá encapsularse en un hook personalizado si la estructura existente lo permite.

Responsabilidades conceptuales:

- Gestionar mensajes.
- Enviar peticiones.
- Procesar respuestas.
- Gestionar errores.
- Actualizar registros de consumo.
- Coordinar la persistencia.
- Reiniciar la conversación.

Los componentes visuales recibirán únicamente los datos y acciones necesarios para su funcionamiento.

No se introducirá Redux, Zustand u otro gestor de estado externo sin necesidad justificada.

### 7.3. Flujo de envío de mensajes

```text
1. Usuario introduce un mensaje.
2. Se valida el contenido.
3. Se comprueba que no existe otra petición activa.
4. Se construye el nuevo historial.
5. Se actualiza el estado de mensajes.
6. Se activa el estado de carga.
7. Se envía el historial actualizado a /api/chat.
8. Se recibe y valida la respuesta.
9. Se incorpora el mensaje del asistente.
10. Se registra el consumo y rendimiento.
11. Se actualiza el dashboard.
12. Se sincroniza la sesión.
13. Se desactiva el estado de carga.
```

El historial enviado deberá construirse utilizando el mensaje nuevo, sin depender de que React haya completado previamente la actualización asíncrona del estado.

### 7.4. Gestión de errores y concurrencia

Si se produce un error:

- Conservar el historial previo.
- Mantener visible el mensaje del usuario.
- Mostrar el error fuera del historial de respuestas válidas.
- Permitir un nuevo intento.
- Evitar duplicar mensajes durante un reintento.
- Registrar el intento fallido cuando corresponda.
- Restaurar el estado de carga.

Se utilizará un mecanismo de control de peticiones activas para evitar envíos duplicados.

Si el usuario reinicia la conversación durante una petición, se cancelará o invalidará la petición pendiente para impedir que sus resultados restauren datos eliminados.

La cancelación local no garantiza que Groq haya detenido el procesamiento ni que no exista consumo asociado.

## 8. Estrategia de observabilidad

### 8.1. Fuente de verdad

Las métricas se obtendrán de tres fuentes diferenciadas:

| Fuente | Información |
|---|---|
| Respuesta de Groq | Consumo real, modelo y metadatos disponibles |
| Configuración verificada | Capacidades y límites publicados del modelo |
| Aplicación | Duraciones medidas, estimaciones y registros de sesión |

Cada métrica deberá conservar su significado, unidad y procedencia.

### 8.2. Consumo acumulado

Registrar los valores disponibles de:

- `usage.prompt_tokens`
- `usage.completion_tokens`
- `usage.total_tokens`

Cada respuesta se asociará a un identificador de petición.

La acumulación deberá realizarse una única vez por respuesta.

Se recomienda utilizar registros individuales de consumo como fuente de verdad y derivar los acumulados de estos registros, siempre que sea compatible con la estructura existente.

Si una respuesta no incluye información completa de uso:

- Registrar los campos disponibles.
- Identificar los campos desconocidos.
- Indicar que el consumo acumulado registrado puede ser incompleto.

### 8.3. Rendimiento

Medir la duración de la petición mediante `performance.now()` u otro mecanismo monotónico equivalente.

Diferenciar:

- Latencia observada por el cliente.
- Duración de la comunicación con Groq medida en el servidor.
- Tiempo de generación informado por el proveedor, cuando esté disponible.

No mezclar mediciones de intervalos diferentes en una misma media.

La velocidad de generación se calculará únicamente cuando exista un tiempo de generación válido.

Si se utiliza la duración total de la petición, el resultado se identificará como rendimiento efectivo, no como velocidad pura de inferencia.

### 8.4. Ventana de contexto

Centralizar la configuración verificada de los modelos.

Diferenciar:

- Capacidad máxima.
- Tokens reales de entrada de la última petición.
- Estimación de entrada de la próxima petición.
- Reserva de generación.
- Capacidad disponible estimada.

Para la estimación inicial podrá utilizarse una heurística sencilla basada en el contenido de los mensajes.

La estimación deberá incluir, en la medida de lo posible, el coste adicional del formato conversacional.

No se presentará como tokenización exacta.

Si existe un tokenizador compatible y su incorporación está justificada, podrá evaluarse posteriormente.

No se truncará silenciosamente el historial.

### 8.5. Límites de uso de Groq

Inspeccionar las cabeceras disponibles en respuestas reales.

Las posibles cabeceras que deberán verificarse incluyen:

```text
x-ratelimit-limit-requests
x-ratelimit-remaining-requests
x-ratelimit-limit-tokens
x-ratelimit-remaining-tokens
x-ratelimit-reset-requests
x-ratelimit-reset-tokens
```

Estos nombres constituyen candidatos sujetos a confirmación mediante documentación oficial y respuestas reales.

No se asumirá que las cabeceras de peticiones corresponden necesariamente a RPM ni que las de tokens corresponden necesariamente a TPM.

El proceso será:

1. Identificar las cabeceras disponibles.
2. Verificar su significado.
3. Identificar el intervalo temporal.
4. Normalizar sus valores.
5. Asociarlos al modelo y ámbito de cuota correspondiente.
6. Registrar el momento de observación.
7. Actualizar los indicadores del dashboard.

Cuando no exista información suficiente, mostrar `N/D`.

Las cuotas representan observaciones del proveedor y pueden cambiar por actividad externa a la aplicación.

No se simulará una actualización exacta de las cuotas entre peticiones.

### 8.6. Visualización

Reutilizar los componentes existentes para mostrar:

- Consumo acumulado.
- Distribución de tokens.
- Información del modelo.
- Ventana de contexto.
- Límites de uso.
- Métricas de rendimiento.
- Estado de la última petición.

Los gráficos deberán alimentarse de registros válidos.

Los valores estimados deberán identificarse explícitamente.

Los indicadores sin información disponible utilizarán un estado neutro.

## 9. Estrategia de persistencia

### 9.1. Almacenamiento

Utilizar `localStorage` con una clave específica de la aplicación.

Clave propuesta:

`groq-chat-session-v1`

El formato deberá incorporar una versión para facilitar la validación y futuras modificaciones.

### 9.2. Información persistida

- Historial de mensajes.
- Modelo seleccionado.
- Registros de consumo.
- Registros de rendimiento.
- Información necesaria para reconstruir las métricas de sesión.

No persistir:

- API Keys.
- Credenciales.
- Estados de carga.
- Peticiones activas.
- Errores transitorios.
- Cuotas antiguas como si fueran valores actuales.

### 9.3. Inicialización

Utilizar `useEffect` para:

1. Leer los datos almacenados.
2. Interpretar el contenido JSON.
3. Validar la estructura.
4. Recuperar la sesión compatible.
5. Inicializar una sesión vacía si no existen datos válidos.
6. Marcar la inicialización como completada.

No ejecutar la sincronización de escritura antes de completar la recuperación inicial.

### 9.4. Sincronización

Utilizar `useEffect` para guardar los cambios relevantes después de la inicialización.

Gestionar posibles excepciones de almacenamiento.

Si `localStorage` no está disponible, mantener la aplicación operativa en memoria e informar al usuario.

### 9.5. Reinicio

Al borrar la conversación:

- Invalidar o cancelar peticiones pendientes.
- Eliminar mensajes.
- Reiniciar los registros y métricas de sesión.
- Eliminar la clave correspondiente de `localStorage`.
- Restablecer los estados transitorios.
- Evitar que los efectos de sincronización recuperen datos anteriores.

No utilizar `localStorage.clear()`, ya que podría eliminar datos ajenos a la sesión.

Las cuotas de Groq no deberán reiniciarse artificialmente.

## 10. Plan de ejecución por fases

### Fase 0. Inspección y preparación

**Objetivo:** comprender el código existente y confirmar la línea base.

Actividades:

- Revisar la estructura del repositorio.
- Identificar los componentes del chat y dashboard.
- Identificar los tipos y hooks existentes.
- Localizar los datos simulados.
- Revisar `package.json`.
- Revisar `.gitignore`.
- Revisar `next.config.mjs`.
- Confirmar el estado de Git.
- Activar la validación de TypeScript durante el build.

Resultado:

Mapa técnico del frontend y entorno preparado.

Criterio de salida:

La aplicación mantiene su funcionamiento y supera las comprobaciones técnicas.

### Fase 1. Configuración y conexión con Groq

**Requisitos:** RF-01, RF-02 y RNF-01.

Actividades:

- Configurar las variables de entorno.
- Verificar la disponibilidad del modelo.
- Consultar la documentación oficial.
- Realizar una petición de prueba.
- Implementar el Route Handler.
- Validar entradas.
- Implementar autenticación.
- Normalizar respuestas y errores.
- Configurar timeout.

Resultado:

Endpoint interno operativo y conectado a Groq.

Criterio de salida:

Una petición real devuelve una respuesta válida sin exponer la API Key.

### Fase 2. Chat real y flujo asíncrono

**Requisitos:** RF-03, RF-04, RF-05 y RF-06.

Actividades:

- Sustituir la lógica simulada de envío.
- Conectar el frontend con `/api/chat`.
- Gestionar el historial completo.
- Gestionar el estado de carga.
- Evitar envíos duplicados.
- Gestionar errores.
- Mantener el comportamiento visual existente.

Resultado:

Chat funcional con respuestas reales y conversaciones de varios turnos.

Criterio de salida:

El usuario puede mantener una conversación y recuperarse de errores sin perder el historial.

### Fase 3. Métricas obligatorias

**Requisitos:** RF-07 y RF-08.

Actividades:

- Procesar el objeto `usage`.
- Registrar las peticiones.
- Acumular tokens de entrada.
- Acumular tokens de salida.
- Acumular tokens totales.
- Mostrar el modelo utilizado.
- Conectar las tarjetas de métricas existentes.
- Eliminar los valores simulados correspondientes.

Resultado:

Dashboard básico alimentado por respuestas reales.

Criterio de salida:

Los valores mostrados coinciden con la información de consumo registrada.

### Fase 4. Persistencia y reinicio

**Requisitos:** RF-09 y RF-10.

Actividades:

- Definir el formato de almacenamiento.
- Implementar la recuperación inicial.
- Implementar la sincronización.
- Validar los datos recuperados.
- Gestionar errores de almacenamiento.
- Implementar el reinicio de la sesión.
- Controlar peticiones pendientes durante el reinicio.

Resultado:

Conversación y métricas persistentes.

Criterio de salida:

La sesión sobrevive a una recarga y puede eliminarse correctamente.

### Hito 1. Alcance académico funcional

Al finalizar las fases 0 a 4:

- La API real está integrada.
- El historial completo se envía en cada petición.
- El flujo asíncrono funciona.
- Los errores se gestionan.
- El consumo real se acumula.
- Existe al menos una métrica adicional.
- La conversación persiste.
- La conversación puede borrarse.

Ejecutar las pruebas P0 antes de continuar.

### Fase 5. Modelos y ventana de contexto

**Requisitos:** RF-11 y RF-12.

Actividades:

- Centralizar la configuración de modelos.
- Sustituir los modelos simulados.
- Conectar el selector existente.
- Validar los modelos permitidos.
- Mostrar capacidades verificadas.
- Implementar la estimación del contexto.
- Incorporar indicadores y advertencias.

Resultado:

Selector de modelos y observabilidad de contexto funcionales.

Criterio de salida:

La siguiente petición utiliza el modelo seleccionado y los indicadores reflejan sus capacidades verificadas.

### Fase 6. Observabilidad avanzada

**Requisitos:** RF-13, RF-14, RF-15 y RF-16.

Actividades:

- Registrar tiempos de respuesta.
- Calcular medias válidas.
- Procesar tiempos de generación disponibles.
- Calcular velocidades cuando corresponda.
- Inspeccionar y normalizar límites de uso.
- Actualizar las barras de utilización.
- Conectar las gráficas.
- Actualizar el estado de conexión.
- Eliminar los datos simulados restantes de producción.

Resultado:

Dashboard avanzado basado en datos reales y estimaciones identificadas.

Criterio de salida:

Todas las métricas muestran información verificable, estimada explícitamente o no disponible.

### Fase 7. Validación final y entrega

**Requisitos:** todos los requisitos P0 y P1.

Actividades:

- Ejecutar las pruebas de aceptación.
- Revisar la seguridad.
- Verificar la ausencia de credenciales en el navegador.
- Verificar los archivos excluidos de Git.
- Revisar el comportamiento responsive.
- Revisar la consola del navegador.
- Ejecutar la validación de TypeScript.
- Ejecutar la compilación de producción.
- Actualizar README.md.
- Actualizar el estado de las tareas.
- Revisar los cambios finales.
- Publicar el proyecto previa autorización.

Resultado:

Aplicación preparada para su entrega académica y demostración funcional.

Criterio de salida:

Cumplimiento de los criterios de aceptación definidos en `specs/spec.md`.

## 11. Dependencias entre fases

```text
Fase 0: Inspección
        |
        v
Fase 1: Integración Groq
        |
        v
Fase 2: Chat real
        |
        v
Fase 3: Métricas obligatorias
        |
        v
Fase 4: Persistencia
        |
        v
Hito 1: Alcance académico funcional
        |
        v
Fase 5: Modelos y contexto
        |
        v
Fase 6: Observabilidad avanzada
        |
        v
Fase 7: Validación y entrega
```

Las fases se ejecutarán de manera incremental.

No se iniciará una fase dependiente si existen errores bloqueantes en la fase anterior.

La ausencia de una métrica opcional del proveedor no deberá bloquear el funcionamiento del chat.

## 12. Estrategia de pruebas

### 12.1. Validación estática

Desde `groq-ai-chat-dashboard/`:

```powershell
pnpm exec tsc --noEmit
```

Resultado esperado:

Código de salida 0.

### 12.2. Compilación

```powershell
pnpm build
```

Resultado esperado:

Compilación exitosa sin omitir deliberadamente la validación de tipos.

### 12.3. Validación local

```powershell
pnpm dev
```

Utilizar la URL indicada en la terminal.

Si ya existe un servidor de desarrollo para el proyecto, reutilizarlo o detenerlo antes de iniciar otro.

### 12.4. Pruebas de integración

- Petición real con credenciales válidas.
- Petición con historial completo.
- Respuesta con información de consumo.
- Normalización de respuestas.
- Gestión de errores HTTP.
- Gestión de timeout.
- Validación de modelos y parámetros.

### 12.5. Pruebas de lógica

Utilizar datos de prueba controlados para comprobar:

- Acumulación de tokens.
- Prevención de duplicaciones.
- Cálculo de medias.
- Conversión de unidades.
- Cálculo de porcentajes.
- Tratamiento de valores desconocidos.
- Validación de datos persistidos.
- Estimación de contexto.
- Reinicio de sesión.

### 12.6. Pruebas funcionales

Ejecutar los casos CP-01 a CP-27 definidos en `specs/spec.md`.

Utilizar respuestas controladas para reproducir errores difíciles de provocar de manera segura.

No agotar deliberadamente las cuotas reales de Groq.

### 12.7. Pruebas de seguridad

- Verificar que la API Key no aparece en el navegador.
- Verificar que la API Key no se incluye en respuestas HTTP.
- Verificar que `.env.local` no está versionado.
- Verificar la validación de entradas.
- Verificar la validación de modelos.
- Verificar que los errores no contienen credenciales.
- Verificar que localStorage no contiene información de autenticación.

### 12.8. Registro de resultados

Cada prueba deberá clasificarse como:

- Superada.
- Fallida.
- Pendiente.
- No aplicable, con justificación.

No se considerarán ejecutadas las pruebas que únicamente hayan sido descritas.

## 13. Gestión de riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Modelo académico no disponible | Alto | Verificar disponibilidad y documentar alternativa |
| API Key expuesta | Alto | Mantener autenticación en servidor |
| Endpoint público sin protección | Alto | Limitar el alcance a ejecución local |
| Datos simulados mezclados con reales | Alto | Identificar fuentes y eliminar mocks de producción |
| Cuotas interpretadas incorrectamente | Alto | Verificar cabeceras e intervalos temporales |
| Duplicación de consumo | Alto | Identificadores únicos y registros coherentes |
| Contexto excedido | Medio | Estimaciones, advertencias y errores controlados |
| Pérdida de sesión | Medio | Validación y sincronización de localStorage |
| Respuesta posterior al reinicio | Medio | Cancelación o invalidación de peticiones |
| Cambios innecesarios en la interfaz | Medio | Reutilizar componentes y realizar pruebas de regresión |
| Límites del plan gratuito | Medio | Control de errores y pruebas simuladas |
| Errores de TypeScript ocultos | Medio | Activar validación durante el build |
| Problemas con rutas largas en Windows | Medio | Evitar búsquedas recursivas innecesarias en node_modules |

## 14. Estrategia de control de versiones

Mantener la versión inicial del frontend como punto de recuperación.

Se recomienda organizar los cambios mediante commits asociados a hitos funcionales:

```text
chore: prepare application configuration
feat: integrate Groq API
feat: implement real conversational flow
feat: track session token usage
feat: persist conversation and metrics
feat: integrate model and context indicators
feat: implement advanced observability
docs: update project documentation
```

Los mensajes son orientativos.

No es obligatorio crear un commit por cada tarea individual.

El agente no realizará commits ni pushes sin autorización expresa.

Antes de publicar:

- Revisar `git status`.
- Revisar los archivos modificados.
- Confirmar que no existen credenciales.
- Confirmar que no se incluyen dependencias ni archivos generados.
- Ejecutar las validaciones correspondientes.

## 15. Documentación y seguimiento

Mantener los siguientes documentos:

| Documento | Responsabilidad |
|---|---|
| context.md | Contexto general |
| AGENTS.md | Reglas de desarrollo |
| specs/spec.md | Requisitos y aceptación |
| specs/plan.md | Arquitectura y estrategia |
| specs/tasks.md | Ejecución y seguimiento |
| README.md | Instalación, configuración y uso |

Actualizar `specs/tasks.md` después de completar y validar cada tarea.

Documentar cambios arquitectónicos relevantes en este plan.

No generar documentación adicional salvo necesidad justificada.

## 16. Decisiones pendientes de verificación

Antes de cerrar la implementación técnica deberán confirmarse:

- Estructura real de componentes y hooks generados mediante v0.
- Tipos de datos existentes.
- Modelo inicial disponible en Groq.
- Modelos adicionales compatibles con la cuenta.
- Límites de contexto y generación.
- Campos de rendimiento disponibles.
- Cabeceras de límites de uso.
- Significado temporal de cada límite.
- Contrato definitivo de respuestas normalizadas.
- Mecanismo de estimación de tokens.
- Formato definitivo de persistencia.

Estas decisiones se resolverán mediante inspección del código, documentación oficial y pruebas reales.

No se utilizarán datos inventados para completar información desconocida.

## 17. Definición de implementación completada

La implementación se considerará completada cuando:

- Los requisitos P0 y P1 estén implementados.
- Los criterios de aceptación correspondientes estén validados.
- La aplicación utilice respuestas reales de Groq.
- El consumo de tokens sea verificable.
- La conversación y sus métricas persistan.
- Las credenciales permanezcan protegidas.
- Los datos desconocidos estén identificados.
- El frontend conserve su funcionalidad y diseño.
- TypeScript y la compilación de producción sean satisfactorios.
- El README esté actualizado.
- El repositorio esté preparado para su publicación.

Las funcionalidades P2 no condicionarán la finalización del proyecto.