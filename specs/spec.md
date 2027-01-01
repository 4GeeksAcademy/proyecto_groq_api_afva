# Especificación funcional y técnica — Groq AI Chat & Observability Dashboard

## 1. Información general

| Campo | Descripción |
|---|---|
| Proyecto | Groq AI Chat & Observability Dashboard |
| Proyecto académico | Habla con la Máquina |
| Versión de la especificación | 1.0 |
| Estado | Pendiente de implementación |
| Framework | Next.js 16 |
| Lenguaje | TypeScript |
| Proveedor de IA | Groq |
| Metodología | Specification-Driven Development (SDD) |

### Documentos relacionados

- `context.md`: contexto, objetivos y alcance.
- `AGENTS.md`: instrucciones para los agentes de desarrollo.
- `specs/plan.md`: estrategia de implementación.
- `specs/tasks.md`: tareas y seguimiento.

## 2. Objetivo

Transformar el prototipo generado mediante v0 en una aplicación conversacional funcional, conectada a la API real de Groq, que permita gestionar conversaciones y monitorizar el consumo, los límites y el rendimiento del servicio.

La implementación deberá preservar el diseño existente y sustituir los datos simulados por información real o estimaciones debidamente identificadas.

## 3. Clasificación de requisitos

Los requisitos se clasifican en tres categorías:

- **P0 — Obligatorio:** requisito académico o condición indispensable de funcionamiento y seguridad.
- **P1 — Ampliación:** funcionalidad adicional incluida en el alcance del dashboard.
- **P2 — Mejora opcional:** funcionalidad que podrá implementarse después de completar P0 y P1.

Los requisitos P0 tendrán prioridad durante la implementación.

## 4. Estado inicial

El frontend generado mediante v0 constituye la línea base del proyecto.

Validaciones realizadas:

- Instalación de dependencias.
- Compilación de producción.
- Validación independiente de TypeScript.
- Ejecución local.
- Validación visual y funcional del prototipo.
- Publicación inicial en GitHub.

La aplicación todavía utiliza datos simulados.

La integración real con Groq, la precisión de las métricas y la persistencia definitiva de la sesión deberán validarse durante la implementación.

## 5. Requisitos funcionales

### RF-01. Configuración de Groq

**Prioridad:** P0.

La aplicación deberá conectarse a una cuenta de Groq mediante una API Key válida.

Requisitos:

- Configurar `GROQ_API_KEY` como variable privada de entorno.
- Verificar la disponibilidad del modelo seleccionado.
- Realizar una petición real de prueba.
- Documentar las variables necesarias en `.env.example`.

Criterios de aceptación:

- Una clave válida permite realizar una petición real.
- Una clave inexistente o inválida produce un error controlado.
- La clave no aparece en el código fuente, navegador ni repositorio.

### RF-02. Comunicación con la API

**Prioridad:** P0.

La aplicación deberá comunicarse con el siguiente endpoint:

`https://api.groq.com/openai/v1/chat/completions`

La comunicación se realizará mediante `fetch` nativo desde un Route Handler de Next.js.

Requisitos:

- Utilizar el método HTTP POST.
- Configurar manualmente la cabecera `Authorization: Bearer`.
- Configurar `Content-Type: application/json`.
- Gestionar la petición mediante `async/await`.
- No utilizar SDK de Groq ni librerías de envoltorio.
- Comprobar el estado HTTP de la respuesta.
- Validar y normalizar los datos recibidos.

Criterios de aceptación:

- La aplicación recibe una respuesta real del modelo.
- La petición incluye las cabeceras requeridas.
- La comunicación autenticada se realiza exclusivamente desde el servidor.
- Las respuestas HTTP incorrectas se gestionan sin provocar el fallo de la aplicación.

### RF-03. Interfaz conversacional

**Prioridad:** P0.

El usuario deberá poder interactuar con el modelo mediante la interfaz de chat existente.

Requisitos:

- Campo de entrada de texto.
- Botón de envío.
- Historial de mensajes.
- Diferenciación visual entre usuario y asistente.
- Actualización automática del historial.
- Desplazamiento hacia los mensajes recientes.
- Bloqueo del envío de mensajes vacíos.

Criterios de aceptación:

- El usuario puede introducir y enviar un mensaje.
- El mensaje aparece en el historial.
- La respuesta real del modelo aparece correctamente diferenciada.
- Los mensajes anteriores permanecen visibles.
- No se realizan peticiones con mensajes vacíos.

### RF-04. Gestión del historial conversacional

**Prioridad:** P0.

Cada petición deberá incluir el historial completo de los mensajes válidos de la conversación, incluyendo el nuevo mensaje del usuario.

Requisitos:

- Mantener el orden cronológico de los mensajes.
- Diferenciar los roles `user` y `assistant`.
- Enviar el historial completo en cada petición.
- Excluir indicadores de carga, errores y otros elementos exclusivos de la interfaz.
- Evitar duplicaciones de mensajes.

Criterios de aceptación:

- El modelo puede utilizar información proporcionada en turnos anteriores.
- El historial enviado coincide con la conversación válida.
- No se depende de una sesión conversacional mantenida por Groq.
- No se eliminan mensajes silenciosamente para reducir el contexto.

Prueba funcional:

1. Enviar el mensaje «Mi nombre es Alex».
2. Esperar la respuesta.
3. Enviar «¿Cómo me llamo?».
4. Comprobar que el modelo utiliza la información anterior.
5. Verificar que la segunda petición contiene los turnos previos.

### RF-05. Gestión asíncrona y estado de carga

**Prioridad:** P0.

La aplicación deberá informar al usuario mientras se procesa una petición.

Requisitos:

- Gestionar el estado de carga mediante `useState`.
- Mostrar un indicador de procesamiento.
- Impedir envíos simultáneos no deseados.
- Restaurar el estado de la interfaz al finalizar la petición.
- Gestionar correctamente tanto respuestas exitosas como errores.

Criterios de aceptación:

- El indicador aparece durante la petición.
- El botón de envío permanece deshabilitado mientras se procesa.
- El indicador desaparece al finalizar.
- El usuario puede continuar utilizando la aplicación después de un error.
- No se duplican peticiones por pulsaciones repetidas.

### RF-06. Gestión de errores

**Prioridad:** P0.

La aplicación deberá gestionar los errores de manera controlada y comprensible.

Casos contemplados:

| Situación | Comportamiento esperado |
|---|---|
| API Key inexistente | Informar de un problema de configuración |
| HTTP 401 o 403 | Informar de un problema de autenticación o permisos |
| HTTP 400 | Informar de una petición inválida |
| HTTP 429 | Informar de que se ha alcanzado un límite de uso |
| HTTP 5xx | Informar de un problema temporal del servicio |
| Error de red | Informar de un problema de conexión |
| Timeout | Informar de que se ha superado el tiempo de espera |
| Modelo no disponible | Informar de que el modelo no puede utilizarse |
| Respuesta inválida | Informar de que no se ha recibido una respuesta válida |
| Contexto excedido | Informar de que la conversación supera los límites admitidos |

Criterios de aceptación:

- Los errores se muestran mediante mensajes comprensibles.
- La aplicación no queda bloqueada.
- El historial previo se conserva.
- Los errores no se incorporan como respuestas del asistente.
- No se inventan respuestas del modelo.
- No se exponen credenciales ni detalles internos sensibles.
- No se contabiliza consumo ficticio.

### RF-07. Consumo acumulado de tokens

**Prioridad:** P0.

El dashboard deberá registrar y mostrar el consumo real de tokens de la sesión.

Los datos procederán del objeto `usage` devuelto por Groq.

| Métrica | Fuente |
|---|---|
| Tokens de entrada | `usage.prompt_tokens` |
| Tokens de salida | `usage.completion_tokens` |
| Tokens totales | `usage.total_tokens` |

Requisitos:

- Registrar el consumo de cada respuesta válida.
- Acumular independientemente las tres métricas.
- Actualizar el dashboard después de cada respuesta.
- Evitar la contabilización duplicada.
- Mantener el consumo acumulado durante toda la sesión.
- Identificar las respuestas cuya información de uso no esté disponible.

Fórmulas:

- Prompt acumulado = suma de los prompt tokens registrados.
- Completion acumulado = suma de los completion tokens registrados.
- Total acumulado = suma de los total tokens registrados.

Ejemplo de validación con datos de prueba:

| Petición | Prompt | Completion | Total |
|---|---:|---:|---:|
| 1 | 100 | 50 | 150 |
| 2 | 200 | 80 | 280 |
| 3 | 350 | 120 | 470 |
| Acumulado | 650 | 250 | 900 |

Criterios de aceptación:

- Los valores coinciden con la información recibida.
- Los acumulados se actualizan correctamente.
- Una misma respuesta no se contabiliza dos veces.
- Una respuesta sin información de uso no se interpreta como consumo cero.
- Si existen datos incompletos, el dashboard indica que el acumulado corresponde al consumo registrado.

### RF-08. Métricas adicionales

**Prioridad:** P0.

La aplicación deberá mostrar al menos una métrica adicional al consumo de tokens.

Se establece como requisito mínimo mostrar el identificador del modelo utilizado en la última respuesta válida.

Criterios de aceptación:

- La interfaz muestra el modelo utilizado.
- El valor corresponde a la respuesta real o a información confirmada de la petición.
- No se muestra un modelo ficticio como modelo activo.

Las métricas adicionales de rendimiento se desarrollarán según RF-13.

### RF-09. Persistencia de la sesión

**Prioridad:** P0.

La conversación deberá mantenerse entre recargas de la página.

Requisitos:

- Utilizar `localStorage`.
- Recuperar el historial mediante `useEffect` al montar el componente.
- Sincronizar los cambios del historial mediante `useEffect`.
- Persistir las métricas acumuladas y la información necesaria para reconstruirlas.
- Validar los datos recuperados.
- Gestionar errores de lectura y escritura.
- Evitar sobrescribir los datos existentes antes de completar la recuperación.

Criterios de aceptación:

- Después de recargar la página, el historial permanece disponible.
- Los acumulados de tokens se recuperan correctamente.
- No se duplican mensajes ni métricas.
- Los datos corruptos no provocan el fallo de la aplicación.
- Si el almacenamiento no está disponible, la conversación puede continuar en memoria y se informa de la limitación.
- No se almacenan credenciales.

### RF-10. Reinicio de la conversación

**Prioridad:** P0.

El usuario deberá poder borrar la conversación mediante el control existente.

Requisitos:

- Eliminar el historial.
- Reiniciar las métricas de sesión.
- Eliminar los datos persistidos correspondientes.
- Restablecer el estado inicial de la interfaz.
- Evitar que una respuesta pendiente restaure una conversación eliminada.

Criterios de aceptación:

- El historial queda vacío.
- Los acumulados de sesión se reinician.
- Al recargar la página, la conversación anterior no reaparece.
- No se eliminan datos de otras aplicaciones almacenados en `localStorage`.
- El reinicio no modifica las cuotas reales de Groq.

### RF-11. Selección e información del modelo

**Prioridad:** P1.

El usuario deberá poder seleccionar un modelo disponible entre los modelos permitidos por la aplicación.

Información requerida:

- Nombre del modelo.
- Identificador.
- Proveedor.
- Ventana de contexto.
- Límite máximo de generación.
- Parámetros de generación disponibles en la interfaz.

Requisitos:

- Verificar los modelos mediante fuentes oficiales de Groq.
- Utilizar únicamente modelos disponibles y compatibles.
- Validar el modelo solicitado en el servidor.
- Mantener una configuración centralizada de los modelos.
- Conservar el historial al cambiar de modelo.
- Diferenciar el modelo seleccionado del modelo utilizado en respuestas anteriores.

Criterios de aceptación:

- El selector contiene modelos válidos.
- El modelo seleccionado se utiliza en la siguiente petición.
- Los límites mostrados corresponden al modelo seleccionado.
- Los valores desconocidos aparecen como `N/D`.
- No se presentan identificadores simulados como modelos disponibles.

Nota sobre el enunciado académico:

El documento original menciona `qwen/qwen3.6-27b` en el brief inicial y Llama 3 en las instrucciones de implementación. Antes de seleccionar el modelo definitivo deberá verificarse su disponibilidad y documentarse cualquier sustitución necesaria.

### RF-12. Observabilidad de la ventana de contexto

**Prioridad:** P1.

El dashboard deberá informar sobre la capacidad de contexto del modelo y su utilización.

Métricas:

- Ventana máxima de contexto.
- Tokens de entrada de la última petición.
- Estimación de tokens de entrada de la conversación actual.
- Tokens reservados para la generación de salida.
- Contexto disponible estimado.
- Porcentaje de ocupación estimado.

Reglas:

- Diferenciar los tokens reales de la última petición de la estimación de la próxima.
- Considerar las restricciones específicas del modelo.
- No utilizar el consumo acumulado de la sesión como contexto ocupado.
- No presentar una estimación como una medición exacta.

Cuando el modelo utilice una ventana compartida de entrada y salida:

`Contexto disponible estimado = Ventana máxima - Entrada estimada - Reserva de salida`

La fórmula deberá adaptarse cuando existan límites independientes de entrada y salida.

Criterios de aceptación:

- La capacidad mostrada corresponde al modelo seleccionado.
- Las estimaciones están identificadas.
- El indicador se actualiza al cambiar la conversación o el modelo.
- No aparecen porcentajes inválidos ni capacidades disponibles negativas.
- Si se estima que la petición excede el límite, se informa al usuario.
- La validación definitiva del contexto corresponde al proveedor.

### RF-13. Métricas de rendimiento

**Prioridad:** P1.

La aplicación deberá mostrar información sobre el rendimiento de las peticiones.

| Métrica | Descripción |
|---|---|
| Último tiempo de respuesta | Duración de la última petición válida |
| Tiempo medio de respuesta | Media de las duraciones registradas |
| Tokens por segundo | Velocidad de generación, cuando pueda calcularse |
| Peticiones realizadas | Número de intentos registrados durante la sesión |
| Peticiones exitosas | Número de respuestas válidas |
| Peticiones fallidas | Número de intentos fallidos |
| Último consumo | Tokens registrados en la última respuesta |

Requisitos:

- Medir la duración mediante un reloj adecuado.
- Identificar el intervalo medido.
- Diferenciar latencia total y tiempo de generación.
- Calcular la velocidad real de generación únicamente cuando exista un tiempo de generación válido.
- Si se utiliza la duración total, identificar el resultado como rendimiento efectivo de la petición.
- Mantener un historial de observaciones para las gráficas existentes.

Fórmulas:

`Tiempo medio = Suma de duraciones válidas / Número de observaciones válidas`

`Velocidad de generación = Completion tokens / Tiempo de generación en segundos`

Criterios de aceptación:

- Las métricas se actualizan después de cada petición.
- Las unidades son correctas y visibles.
- No se producen divisiones por cero.
- Las métricas no disponibles aparecen como `N/D`.
- Las gráficas representan observaciones registradas y no datos ficticios.

### RF-14. Límites de uso de la API

**Prioridad:** P1.

El dashboard deberá mostrar los límites y cuotas disponibles de Groq cuando exista información verificable.

| Indicador | Descripción |
|---|---|
| RPM | Peticiones por minuto |
| RPD | Peticiones por día |
| TPM | Tokens por minuto |
| TPD | Tokens por día |

Para cada indicador, cuando exista información suficiente:

- Límite máximo.
- Consumo dentro del intervalo.
- Cuota restante.
- Porcentaje utilizado.
- Tiempo hasta el reinicio.
- Momento de la última actualización.

Requisitos:

- Inspeccionar las cabeceras reales de las respuestas de Groq.
- Verificar el significado y la unidad temporal de cada cabecera.
- Utilizar información oficial para los límites estáticos.
- Diferenciar límites generales publicados y cuotas reales de la cuenta.
- No asumir que todas las métricas están disponibles.
- No calcular cuotas reales restando los tokens de la sesión a límites diarios o por minuto.
- Identificar las observaciones que puedan haber quedado desactualizadas.

Cuando se disponga del límite y de la cuota restante para el mismo intervalo:

`Consumo = Límite - Cuota restante`

`Porcentaje utilizado = Consumo / Límite × 100`

Criterios de aceptación:

- Los valores mostrados proceden de información verificable.
- Las unidades temporales son correctas.
- Las cuotas desconocidas aparecen como `N/D`.
- Reiniciar la conversación no reinicia las cuotas de Groq.
- Cambiar de modelo no reutiliza incorrectamente cuotas de otro modelo.
- Una respuesta HTTP 429 se comunica correctamente.

### RF-15. Indicadores visuales y gráficas

**Prioridad:** P1.

Se conservarán los elementos de visualización del prototipo existente.

Requisitos:

- Tarjetas de consumo acumulado.
- Distribución de tokens de entrada y salida.
- Barras de utilización de contexto.
- Barras de utilización de cuotas disponibles.
- Gráficas de rendimiento.
- Indicadores de estado.

Para indicadores de utilización con datos válidos:

| Utilización | Estado |
|---|---|
| Inferior al 70 % | Normal — verde |
| Desde el 70 % hasta menos del 90 % | Advertencia — amarillo |
| Desde el 90 % | Crítico — rojo |
| Sin información | No disponible — neutro |

Los umbrales constituyen convenciones visuales de la aplicación, no límites adicionales establecidos por Groq.

Criterios de aceptación:

- Las gráficas reflejan datos reales o estimaciones identificadas.
- Los porcentajes se calculan correctamente.
- La ausencia de información no se representa como utilización cero.
- El diseño permanece legible en dispositivos móviles y escritorio.
- El color no es el único mecanismo para comunicar el estado.

### RF-16. Estado de conexión

**Prioridad:** P1.

La interfaz deberá comunicar el estado conocido de la integración con Groq.

Estados posibles:

- Sin verificar.
- Procesando petición.
- Última petición exitosa.
- Error de configuración.
- Error de comunicación.
- Límite de uso alcanzado.

Criterios de aceptación:

- No se muestra una conexión exitosa antes de verificarla.
- El estado se actualiza según los resultados de las peticiones.
- Una respuesta anterior exitosa no se presenta como garantía de disponibilidad permanente.
- Los datos simulados no se muestran como conexión real.

### RF-17. Mejoras opcionales

**Prioridad:** P2.

Una vez completados los requisitos P0 y P1, podrán evaluarse:

- Exportación del historial de conversación.
- Exportación de métricas.
- Comparación de rendimiento entre modelos.
- Configuración avanzada de parámetros de generación.
- Modo de demostración independiente de la API.

Estas funcionalidades no son necesarias para la entrega académica.

No deberán implementarse sin autorización expresa.

## 6. Requisitos no funcionales

### RNF-01. Seguridad

- Mantener las credenciales exclusivamente en el servidor.
- Utilizar `.env.local` para la configuración privada.
- Excluir los archivos sensibles del repositorio.
- Validar las entradas del usuario.
- Validar modelos y parámetros de generación.
- Establecer límites razonables de tamaño de petición.
- No exponer detalles internos mediante respuestas HTTP.
- No almacenar credenciales en `localStorage`.

El prototipo está orientado a ejecución local. Un despliegue público requerirá medidas adicionales de autenticación, control de acceso y limitación de peticiones.

### RNF-02. Mantenibilidad

- Reutilizar los componentes existentes.
- Mantener responsabilidades claramente separadas.
- Centralizar la configuración del proveedor.
- Evitar duplicación de lógica.
- Evitar dependencias innecesarias.
- Mantener nombres descriptivos y tipado consistente.

### RNF-03. Rendimiento

- Evitar peticiones duplicadas.
- Evitar renderizados y efectos innecesarios.
- Mantener la interfaz operativa durante las peticiones.
- Gestionar tiempos de espera.
- No establecer objetivos de latencia que dependan de garantías inexistentes del proveedor.

### RNF-04. Usabilidad

- Preservar el diseño validado.
- Mantener la adaptación a dispositivos móviles y escritorio.
- Proporcionar mensajes de error comprensibles.
- Diferenciar estados de carga, éxito y error.
- Mostrar las unidades de las métricas.
- Diferenciar datos reales, estimaciones e información no disponible.

### RNF-05. Integridad de los datos

- No inventar métricas.
- Evitar contabilizaciones duplicadas.
- Mantener coherencia entre historial y consumo.
- Diferenciar métricas de sesión, modelo y proveedor.
- Validar datos externos antes de utilizarlos.
- No ocultar información incompleta.

### RNF-06. Compatibilidad técnica

- Next.js 16 con App Router.
- React 19.
- TypeScript.
- Tailwind CSS.
- pnpm.
- Compatibilidad con el entorno local Windows y PowerShell.

Se respetarán las versiones instaladas en el proyecto salvo necesidad técnica justificada.

### RNF-07. Calidad del código

La aplicación deberá superar:

- `pnpm exec tsc --noEmit`
- `pnpm build`
- Ejecución mediante `pnpm dev`
- Validación funcional aplicable.

La configuración de producción no deberá omitir deliberadamente la validación de TypeScript.

## 7. Contrato conceptual de datos

Las siguientes entidades representan las necesidades de información de la aplicación.

No constituyen una imposición sobre los nombres o estructuras de los tipos existentes. El agente deberá inspeccionar y reutilizar las definiciones disponibles.

### 7.1. Message

| Campo | Tipo conceptual | Descripción |
|---|---|---|
| id | string | Identificador único |
| role | user / assistant | Rol conversacional |
| content | string | Contenido del mensaje |
| timestamp | string | Fecha y hora |
| model | string o ausente | Modelo utilizado en la respuesta |

### 7.2. TokenUsage

| Campo | Tipo conceptual |
|---|---|
| promptTokens | number o null |
| completionTokens | number o null |
| totalTokens | number o null |

Los valores nulos representan información no disponible.

### 7.3. RequestMetrics

| Campo | Tipo conceptual |
|---|---|
| requestId | string |
| model | string |
| timestamp | string |
| status | success / error |
| latencyMs | number o null |
| generationTimeMs | number o null |
| tokensPerSecond | number o null |
| usage | TokenUsage o null |

### 7.4. ModelConfiguration

| Campo | Tipo conceptual |
|---|---|
| id | string |
| name | string |
| provider | string |
| contextWindow | number o null |
| maxOutputTokens | number o null |
| available | boolean |

### 7.5. RateLimit

| Campo | Tipo conceptual |
|---|---|
| modelId | string |
| type | RPM / RPD / TPM / TPD |
| limit | number o null |
| remaining | number o null |
| resetAt | string o null |
| observedAt | string o null |

### 7.6. SessionState

Información necesaria para reconstruir la sesión:

- Versión del formato de almacenamiento.
- Historial de mensajes.
- Modelo seleccionado.
- Consumo acumulado o registros necesarios para calcularlo.
- Historial de métricas.
- Número de peticiones realizadas.

Se evitará persistir información redundante cuando pueda derivarse de los registros existentes.

No se almacenarán credenciales ni estados de carga transitorios.

## 8. Contrato conceptual de integración

### 8.1. Endpoint interno

`POST /api/chat`

### 8.2. Entrada

- Modelo seleccionado.
- Historial completo de mensajes válidos.
- Parámetros de generación permitidos, cuando corresponda.

### 8.3. Respuesta exitosa

- Contenido de la respuesta del asistente.
- Modelo utilizado.
- Información de uso disponible.
- Métricas de rendimiento disponibles.
- Información verificable sobre límites de uso.

### 8.4. Respuesta de error

- Código de error normalizado.
- Mensaje comprensible.
- Estado HTTP adecuado.
- Información adicional segura cuando sea necesaria.

El contrato definitivo deberá concretarse en `specs/plan.md` tras inspeccionar el código existente y verificar la documentación de Groq.

## 9. Estados principales de la aplicación

| Estado | Comportamiento |
|---|---|
| Inicializando | Recuperar y validar la sesión |
| Disponible | Permitir introducir y enviar mensajes |
| Procesando | Mostrar indicador y evitar envíos duplicados |
| Respuesta recibida | Actualizar historial y métricas |
| Error | Mostrar información y permitir continuar |
| Reinicio | Eliminar historial y métricas de sesión |

La aplicación deberá evitar inconsistencias durante las transiciones entre estados.

## 10. Casos de prueba y criterios de aceptación

| ID | Prueba | Resultado esperado |
|---|---|---|
| CP-01 | API Key válida | Respuesta real de Groq |
| CP-02 | API Key inválida | Error controlado |
| CP-03 | Enviar mensaje | Mensaje y respuesta visibles |
| CP-04 | Enviar mensaje vacío | Petición bloqueada |
| CP-05 | Conversación de varios turnos | Historial completo enviado |
| CP-06 | Petición en curso | Indicador de carga visible |
| CP-07 | Pulsaciones repetidas | Sin peticiones duplicadas |
| CP-08 | Error HTTP 429 | Mensaje de límite alcanzado |
| CP-09 | Error de red o timeout | Interfaz recuperable |
| CP-10 | Respuesta con usage válido | Consumo correctamente acumulado |
| CP-11 | Respuesta sin usage | Información no disponible identificada |
| CP-12 | Recargar página | Historial y métricas recuperados |
| CP-13 | Borrar conversación | Historial y métricas eliminados |
| CP-14 | Recargar después de borrar | Conversación anterior no recuperada |
| CP-15 | Cambiar modelo | Siguiente petición utiliza el modelo seleccionado |
| CP-16 | Contexto estimado excedido | Advertencia comprensible |
| CP-17 | Cuota no disponible | Indicador N/D |
| CP-18 | Varias respuestas válidas | Media de rendimiento correcta |
| CP-19 | localStorage corrupto | Recuperación controlada |
| CP-20 | Inspeccionar navegador | API Key no expuesta |
| CP-21 | Visualización móvil y escritorio | Interfaz funcional |
| CP-22 | Reiniciar durante una petición | Sin recuperación de datos eliminados |
| CP-23 | Cambiar modelo | Límites actualizados sin reutilizar cuotas incorrectas |
| CP-24 | Validación TypeScript | Código de salida 0 |
| CP-25 | Compilación de producción | Build exitoso |
| CP-26 | localStorage no disponible | Aplicación operativa en memoria |
| CP-27 | Reiniciar conversación | Cuotas del proveedor no reiniciadas |

Las pruebas de errores podrán realizarse mediante respuestas controladas o simuladas. No será necesario agotar deliberadamente las cuotas reales de Groq.

## 11. Trazabilidad con los requisitos académicos

| Criterio académico | Requisitos asociados |
|---|---|
| API real mediante fetch y cabeceras de autenticación | RF-01, RF-02 |
| Envío del historial completo | RF-03, RF-04 |
| Async/await y estado de carga | RF-02, RF-05 |
| Gestión comprensible de errores | RF-06 |
| useState para mensajes, carga y métricas | RF-03, RF-05, RF-07 |
| useEffect y localStorage | RF-09 |
| Acumulación de tokens mediante usage | RF-07 |
| Persistencia y borrado de conversación | RF-09, RF-10 |
| Al menos una métrica adicional | RF-08 |

Los requisitos RF-11 a RF-16 amplían el alcance académico para aprovechar las funcionalidades del dashboard generado mediante v0.

## 12. Fuera de alcance

No se contempla en esta versión:

- Base de datos.
- Registro y autenticación de usuarios finales.
- Gestión multiusuario.
- Backend independiente mediante FastAPI u otro framework.
- Entrenamiento o fine-tuning de modelos.
- Arquitectura RAG.
- Agentes autónomos.
- Integración con múltiples proveedores de IA.
- Facturación o suscripciones.
- Streaming de respuestas.
- Despliegue público obligatorio.

## 13. Definición de entrega completada

La entrega académica se considerará preparada cuando:

- Todos los requisitos P0 estén implementados.
- Se hayan ejecutado sus pruebas de aceptación.
- La aplicación utilice una conexión real con Groq.
- Las métricas obligatorias sean correctas.
- La conversación persista y pueda eliminarse.
- Las credenciales estén protegidas.
- La aplicación compile correctamente.
- La validación de TypeScript sea satisfactoria.
- El README incluya instrucciones de instalación, configuración y ejecución.
- El código esté publicado en el repositorio de GitHub requerido.

El alcance ampliado del dashboard se considerará completado cuando también se hayan validado los requisitos P1.

Los requisitos P2 no condicionan la entrega.

## 14. Referencias

- Enunciado académico: Habla con la Máquina — Construyendo una Interfaz de Chat con una API de IA Real.
- Documentación oficial de Groq: https://console.groq.com/docs
- Consola de Groq: https://console.groq.com/
- Documentación de Next.js: https://nextjs.org/docs
- Documentación de React: https://react.dev/
- Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
- Repositorio: https://github.com/4GeeksAcademy/proyecto_groq_api_afva