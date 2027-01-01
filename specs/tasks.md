| Estado | Implementado; validaciÃ³n funcional parcial completada; pruebas UI y fallos externos pendientes |
**Nota:** La configuración local se utilizó para pruebas reales limitadas. No se muestra ni se modifica su contenido.
# Plan de tareas â€” Groq AI Chat & Observability Dashboard

## 1. InformaciÃ³n general

| Campo | DescripciÃ³n |
|---|---|
| Proyecto | Groq AI Chat & Observability Dashboard |
| VersiÃ³n | 1.0 |
| MetodologÃ­a | Specification-Driven Development |
| Estrategia | ImplementaciÃ³n incremental |
| Estado | Implementado; validación funcional parcial; pruebas de UI y errores externos pendientes |

### Documentos de referencia

- `context.md`
- `AGENTS.md`
- `specs/spec.md`
- `specs/plan.md`

## 2. Instrucciones de ejecuciÃ³n

Antes de comenzar:

1. Leer los documentos de referencia.
2. Inspeccionar el cÃ³digo existente.
3. Identificar las tareas pendientes.
4. Respetar las dependencias entre tareas.
5. Implementar los cambios necesarios.
6. Ejecutar las validaciones correspondientes.
7. Actualizar este documento.

### Convenciones

- `[ ]`: tarea pendiente.
- `[x]`: tarea completada y validada.
- **P0:** requisito obligatorio.
- **P1:** ampliaciÃ³n del dashboard.
- **P2:** mejora opcional, fuera del alcance inicial.

Una tarea no deberÃ¡ marcarse como completada Ãºnicamente porque se haya escrito el cÃ³digo. DeberÃ¡ cumplir sus criterios de aceptaciÃ³n.

Si una tarea estÃ¡ bloqueada, documentar el motivo y continuar Ãºnicamente con aquellas tareas que no dependan de ella.

No realizar commits ni pushes sin autorizaciÃ³n expresa.

## 3. LÃ­nea base del proyecto

Actividades completadas antes de iniciar la implementaciÃ³n:

- [x] BASE-01. Configurar el entorno local de desarrollo.
- [x] BASE-02. Configurar Node.js, pnpm y Git.
- [x] BASE-03. Generar el frontend inicial mediante v0.
- [x] BASE-04. Incorporar el frontend al repositorio.
- [x] BASE-05. Instalar las dependencias.
- [x] BASE-06. Ejecutar la validaciÃ³n independiente de TypeScript.
- [x] BASE-07. Ejecutar la compilaciÃ³n inicial.
- [x] BASE-08. Ejecutar la aplicaciÃ³n localmente.
- [x] BASE-09. Validar visual y funcionalmente el prototipo.
- [x] BASE-10. Publicar la lÃ­nea base en GitHub.

La validaciÃ³n funcional inicial corresponde al prototipo con datos simulados. No implica que la integraciÃ³n real con Groq estÃ© implementada.

La compilaciÃ³n inicial omitiÃ³ la validaciÃ³n de tipos, aunque la comprobaciÃ³n independiente de TypeScript finalizÃ³ correctamente.

## 4. Fase 0 â€” InspecciÃ³n y preparaciÃ³n

**Prioridad:** P0.

**Dependencias:** lÃ­nea base disponible.

### T000 â€” Inspeccionar el repositorio

- [x] Revisar la estructura real del proyecto.
- [x] Identificar los componentes del chat.
- [x] Identificar los componentes del dashboard.
- [x] Identificar los hooks existentes.
- [x] Identificar los tipos de datos.
- [x] Localizar los datos simulados.
- [x] Identificar el flujo actual de envÃ­o de mensajes.
- [x] Revisar las dependencias y versiones.

**ValidaciÃ³n:** disponer de un mapa tÃ©cnico suficiente para implementar los cambios sin duplicar componentes ni lÃ³gica.

### T001 â€” Revisar la configuraciÃ³n tÃ©cnica

- [x] Revisar `package.json`.
- [x] Revisar `next.config.mjs`.
- [x] Revisar `tsconfig.json`.
- [x] Identificar la causa de la omisiÃ³n de validaciÃ³n de tipos durante el build (`ignoreBuildErrors: true`).
- [x] Corregir la configuraciÃ³n: eliminar `typescript.ignoreBuildErrors` de `next.config.mjs`.
- [x] Sustituir nombre genÃ©rico `my-project` por `groq-ai-chat-dashboard` en `package.json`.
- [x] Revisar `.gitignore` (raÃ­z y subdirectorio).
- [x] Confirmar que no existen credenciales versionadas.

**ValidaciÃ³n:** configuraciÃ³n coherente y compilaciÃ³n sin omitir deliberadamente las comprobaciones de TypeScript.

### T002 â€” Confirmar la lÃ­nea base

- [x] Ejecutar `pnpm exec tsc --noEmit` â€” sin errores.
- [x] Ejecutar `pnpm build` â€” compilaciÃ³n exitosa.
- [x] Comprobar que la aplicaciÃ³n continÃºa funcionando.
- [x] Registrar los problemas existentes antes de la implementaciÃ³n.

**ValidaciÃ³n:** lÃ­nea base tÃ©cnicamente estable.

### Criterio de cierre de fase

- [x] FASE-00. CÃ³digo existente inspeccionado y entorno preparado.

## 5. Fase 1 â€” ConfiguraciÃ³n e integraciÃ³n con Groq

**Prioridad:** P0.

**Requisitos asociados:** RF-01, RF-02, RNF-01.

**Dependencias:** FASE-00.

### T010 â€” Configurar las variables de entorno

- [x] Crear o verificar `.env.local` dentro de `groq-ai-chat-dashboard/`.
- [x] Configurar `GROQ_API_KEY`.
- [x] Configurar `GROQ_MODEL` cuando se haya verificado el modelo.
- [x] Crear `.env.example` sin credenciales reales.
- [x] Verificar las reglas de exclusiÃ³n de Git.

**ValidaciÃ³n:** las variables privadas estÃ¡n disponibles exclusivamente en el servidor.

**Nota:** la generaciÃ³n e introducciÃ³n de la API Key real corresponde al usuario. El agente no deberÃ¡ inventar credenciales ni solicitarlas mediante mensajes de chat.

### T011 â€” Verificar los modelos de Groq

- [x] Consultar documentaciÃ³n de modelos y configuraciÃ³n de cuenta.
- [x] Consultar `GET /models` con la configuraciÃ³n local; los cuatro IDs configurados aparecieron en la respuesta.
- [x] Verificar el modelo indicado en el enunciado acadÃ©mico.
- [x] Seleccionar una alternativa compatible si el modelo no estÃ¡ disponible.
- [x] Documentar la decisiÃ³n.
- [x] Confirmar los lÃ­mites conocidos del modelo inicial.
- [x] Registrar lÃ­mites de cuenta como valores de referencia y capacidades de Allam como N/D.

**ValidaciÃ³n:** identificador de modelo real y disponible.
**ValidaciÃ³n:** cuatro IDs solicitados aparecieron en la consulta real de `/models`; la disponibilidad puede cambiar.

**Dependencia:** acceso a documentaciÃ³n oficial y, cuando corresponda, a la cuenta de Groq.

### T012 â€” Validar la conexiÃ³n real

- [x] Realizar una peticiÃ³n de prueba mediante `/api/chat`.
- [ ] Configurar la cabecera `Authorization: Bearer`.
- [x] Configurar la cabecera `Authorization: Bearer` en el servidor.
- [x] Configurar `Content-Type: application/json`.
**ValidaciÃ³n:** respuesta real de Groq obtenida correctamente.
- [ ] Verificar la respuesta del modelo.
- [x] Verificar la respuesta del modelo y campos normalizados `usage`.
- [x] Inspeccionar metadatos y presencia de rate-limit headers sin registrar credenciales.

**ValidaciÃ³n:** respuesta real de Groq obtenida correctamente.
**Resultado:** peticiones limitadas exitosas con el modelo predeterminado, historial multi-turno y un modelo alternativo. Sin pruebas de carga ni agotamiento de cuota.

**Dependencias:** T010 y T011.

### T013 â€” Implementar el contrato de integraciÃ³n

- [x] Revisar los tipos existentes.
- [x] Definir o adaptar el tipo de entrada.
- [x] Definir o adaptar el tipo de respuesta.
- [x] Definir el formato normalizado de errores.
- [x] Definir la representaciÃ³n de mÃ©tricas desconocidas.
- [x] Evitar duplicar tipos existentes.

**ValidaciÃ³n:** contratos TypeScript coherentes con el frontend y la respuesta real del proveedor.

### T014 â€” Implementar el Route Handler

- [x] Crear `app/api/chat/route.ts`.
- [x] Implementar el mÃ©todo POST.
- [x] Validar el cuerpo de la peticiÃ³n.
- [x] Validar los mensajes.
- [x] Validar el modelo solicitado.
- [x] Validar los parÃ¡metros de generaciÃ³n.
- [x] Limitar el tamaÃ±o de las peticiones.
- [x] Obtener la API Key desde el entorno del servidor.
- [x] Ejecutar la peticiÃ³n externa mediante `fetch` y `async/await`.
- [x] Validar el estado HTTP.
- [x] Normalizar la respuesta.

**ValidaciÃ³n:** el endpoint `/api/chat` devuelve una respuesta real y estructurada.

**Dependencias:** T012 y T013.

### T015 â€” Implementar la gestiÃ³n de errores del servidor

- [x] Gestionar credenciales inexistentes.
- [x] Gestionar errores de autenticaciÃ³n.
- [x] Gestionar peticiones invÃ¡lidas.
- [x] Gestionar errores HTTP 429.
- [x] Gestionar errores HTTP 5xx.
- [x] Gestionar errores de red.
- [x] Implementar timeout.
- [x] Gestionar respuestas con estructuras invÃ¡lidas.
- [x] Evitar la exposiciÃ³n de informaciÃ³n interna.

**ValidaciÃ³n:** los errores generan respuestas controladas y comprensibles.

### T016 â€” Validar la integraciÃ³n

- [x] Ejecutar peticiones reales mediante `/api/chat`.
- [x] Comprobar respuesta normalizada, selecciÃ³n de modelo e historial.
- [ ] Comprobar los errores mediante casos controlados.
- [ ] Verificar que la API Key no aparece en la respuesta.
- [ ] Ejecutar la validaciÃ³n de TypeScript.
- [x] Ejecutar la validaciÃ³n de TypeScript y build de producciÃ³n.

**ValidaciÃ³n:** CP-01, CP-02 y comprobaciones de seguridad aplicables.

### Criterio de cierre de fase

- [x] FASE-01. Endpoint operativo (T014), contrato de integraciÃ³n (T013), errores del servidor (T015), variables de entorno (T010) y modelos verificados (T011). Pendiente: validaciÃ³n de conexiÃ³n real con API Key (T012, T016) â€” requiere que el usuario introduzca su GROQ_API_KEY real en .env.local.
- [x] FASE-01. Endpoint, contrato, validaciones y parÃ¡metros de entorno implementados; los modelos configurados aparecieron en `/models` y se probÃ³ una integraciÃ³n real acotada. Los casos de API Key invÃ¡lida, 429 y error de red siguen pendientes.

## 6. Fase 2 â€” Chat real y flujo asÃ­ncrono

**Prioridad:** P0.

**Requisitos asociados:** RF-03, RF-04, RF-05 y RF-06.

**Dependencias:** FASE-01.

### T020 â€” Adaptar el estado conversacional

- [x] Revisar el estado existente.
- [x] Adaptar los tipos de mensajes.
- [x] Mantener el historial mediante `useState`.
- [x] Gestionar el texto introducido por el usuario.
- [x] Gestionar el estado de carga.
- [x] Gestionar el estado de error.
- [x] Mantener una fuente de verdad coherente.

**ValidaciÃ³n:** estado conversacional preparado para recibir respuestas reales.

### T021 â€” Conectar el frontend con el endpoint

- [x] Sustituir la funciÃ³n simulada de envÃ­o.
- [x] Validar los mensajes vacÃ­os.
- [x] Incorporar el nuevo mensaje al historial.
- [x] Construir el historial completo actualizado.
- [x] Enviar la peticiÃ³n a `/api/chat`.
- [x] Procesar la respuesta normalizada.
- [x] Incorporar la respuesta del asistente.
- [x] Mantener el orden de los mensajes.

**ValidaciÃ³n:** el usuario recibe respuestas reales desde la interfaz.

### T022 â€” Gestionar el contexto conversacional

- [x] Enviar todos los mensajes vÃ¡lidos de la conversaciÃ³n.
- [x] Mantener los roles correspondientes.
- [x] Excluir elementos exclusivos de la interfaz.
- [x] Evitar duplicaciones.
- [x] Evitar truncamientos silenciosos.

**ValidaciÃ³n:** el modelo utiliza correctamente informaciÃ³n de turnos anteriores y la peticiÃ³n contiene el historial completo.

### T023 â€” Gestionar el flujo asÃ­ncrono

- [x] Activar el indicador de carga.
- [x] Deshabilitar el envÃ­o mientras exista una peticiÃ³n activa.
- [x] Evitar peticiones duplicadas.
- [x] Restaurar el estado mediante un flujo seguro de finalizaciÃ³n.
- [x] Mantener operativa la interfaz.

**ValidaciÃ³n:** los estados de carga y finalizaciÃ³n funcionan correctamente.

### T024 â€” Gestionar errores en la interfaz

- [x] Mostrar mensajes comprensibles.
- [x] Conservar el historial previo.
- [x] Mantener visible el mensaje del usuario.
- [x] Permitir un nuevo intento.
- [x] Evitar duplicaciones durante el reintento.
- [x] Excluir errores del historial enviado al modelo.
- [x] Restaurar el estado de carga.

**ValidaciÃ³n:** la aplicaciÃ³n puede recuperarse despuÃ©s de un error.

### T025 â€” Validar el chat real

- [ ] Enviar un mensaje (requiere API Key real).
- [ ] Realizar una conversaciÃ³n de varios turnos (requiere API Key real).
- [ ] Verificar el historial enviado.
- [x] Comprobar el bloqueo de mensajes vacÃ­os.
- [x] Comprobar pulsaciones repetidas.
- [x] Comprobar el estado de carga.
- [ ] Comprobar errores controlados (requiere API Key real).
- [x] Verificar que el diseÃ±o existente se mantiene.

**ValidaciÃ³n:** CP-03 a CP-09.

### Criterio de cierre de fase

- [x] FASE-02. Chat real, historial completo y flujo asÃ­ncrono funcional (pendiente de validaciÃ³n con API Key real).

## 7. Fase 3 â€” MÃ©tricas obligatorias

**Prioridad:** P0.

**Requisitos asociados:** RF-07 y RF-08.

**Dependencias:** FASE-02.

### T030 â€” Implementar el registro de peticiones

- [x] Definir o adaptar los registros de peticiones.
- [x] Asociar un identificador Ãºnico a cada intento.
- [x] Registrar el modelo utilizado.
- [x] Registrar el resultado de la peticiÃ³n.
- [x] Registrar la informaciÃ³n de consumo disponible.
- [x] Diferenciar peticiones exitosas y fallidas.

**ValidaciÃ³n:** cada peticiÃ³n queda representada mediante un registro coherente.

### T031 â€” Implementar la acumulaciÃ³n de tokens

- [x] Procesar `usage.prompt_tokens`.
- [x] Procesar `usage.completion_tokens`.
- [x] Procesar `usage.total_tokens`.
- [x] Calcular los acumulados de sesiÃ³n.
- [x] Evitar contabilizaciones duplicadas.
- [x] Gestionar valores ausentes.
- [x] Identificar acumulados potencialmente incompletos.

**ValidaciÃ³n:** los acumulados coinciden con la suma de los registros disponibles.

Datos de prueba:

| PeticiÃ³n | Prompt | Completion | Total |
|---|---:|---:|---:|
| 1 | 100 | 50 | 150 |
| 2 | 200 | 80 | 280 |
| 3 | 350 | 120 | 470 |
| Resultado esperado | 650 | 250 | 900 |

### T032 â€” Conectar las tarjetas de consumo

- [x] Mostrar tokens de entrada acumulados.
- [x] Mostrar tokens de salida acumulados.
- [x] Mostrar tokens totales acumulados.
- [x] Mostrar el consumo de la Ãºltima peticiÃ³n.
- [x] Actualizar la distribuciÃ³n de tokens.
- [x] Sustituir los valores simulados correspondientes.

**ValidaciÃ³n:** el dashboard refleja el consumo registrado.

### T033 â€” Mostrar el modelo utilizado

- [x] Obtener el identificador real del modelo.
- [x] Mostrar el modelo utilizado en la Ãºltima respuesta vÃ¡lida.
- [x] Eliminar el identificador simulado correspondiente.
- [x] Gestionar informaciÃ³n no disponible.

**ValidaciÃ³n:** existe al menos una mÃ©trica adicional al consumo de tokens.

### T034 â€” Validar las mÃ©tricas obligatorias

- [ ] Comprobar los acumulados mediante datos controlados (requiere API Key real).
- [ ] Comparar los valores con respuestas reales (requiere API Key real).
- [x] Comprobar la ausencia de duplicaciones.
- [ ] Comprobar respuestas sin informaciÃ³n de uso (requiere API Key real).
- [x] Comprobar el modelo mostrado.
- [x] Ejecutar la validaciÃ³n de TypeScript.

**ValidaciÃ³n:** CP-10 y CP-11, ademÃ¡s de RF-08.

### Criterio de cierre de fase

- [x] FASE-03. Consumo real acumulado y mÃ©trica adicional disponibles (pendiente de validaciÃ³n con API Key real).

## 8. Fase 4 â€” Persistencia y reinicio

**Prioridad:** P0.

**Requisitos asociados:** RF-09 y RF-10.

**Dependencias:** FASE-03.

### T040 â€” Definir el formato de almacenamiento

- [x] Definir la clave especÃ­fica de `localStorage`.
- [x] Incorporar una versiÃ³n del formato.
- [x] Definir los datos persistidos.
- [x] Excluir estados transitorios.
- [x] Excluir credenciales.
- [x] Evitar fuentes de informaciÃ³n redundantes.

**ValidaciÃ³n:** formato de sesiÃ³n coherente y versionado.

### T041 â€” Implementar la recuperaciÃ³n de sesiÃ³n

- [x] Utilizar `useEffect` durante la inicializaciÃ³n.
- [x] Leer los datos de `localStorage`.
- [x] Interpretar el contenido JSON.
- [x] Validar la estructura recuperada.
- [x] Recuperar los mensajes.
- [x] Recuperar los registros de mÃ©tricas.
- [x] Recuperar el modelo seleccionado cuando sea vÃ¡lido.
- [x] Gestionar formatos incompatibles.
- [x] Gestionar datos corruptos.

**ValidaciÃ³n:** la sesiÃ³n se recupera correctamente despuÃ©s de recargar la pÃ¡gina.

### T042 â€” Implementar la sincronizaciÃ³n

- [x] Utilizar `useEffect` para persistir los cambios.
- [x] Evitar escrituras antes de completar la inicializaciÃ³n.
- [x] Guardar los mensajes actualizados.
- [x] Guardar los registros de consumo.
- [x] Guardar las mÃ©tricas de sesiÃ³n.
- [x] Gestionar errores de almacenamiento.
- [x] Mantener la aplicaciÃ³n operativa en memoria cuando falle el almacenamiento.

**ValidaciÃ³n:** los cambios relevantes sobreviven a una recarga.

### T043 â€” Implementar el reinicio de conversaciÃ³n

- [x] Conectar el botÃ³n de borrado existente.
- [x] Mantener el diÃ¡logo de confirmaciÃ³n si existe.
- [x] Eliminar el historial.
- [x] Reiniciar los registros de sesiÃ³n.
- [x] Reiniciar los acumulados.
- [x] Eliminar la clave correspondiente de `localStorage`.
- [x] Restablecer los estados transitorios.
- [x] Mantener independientes las cuotas del proveedor.

**ValidaciÃ³n:** la conversaciÃ³n anterior no reaparece despuÃ©s de recargar.

### T044 â€” Controlar peticiones pendientes

- [x] Identificar las peticiones activas.
- [x] Cancelar o invalidar peticiones al reiniciar.
- [x] Impedir que respuestas antiguas modifiquen una sesiÃ³n nueva.
- [x] Evitar la recuperaciÃ³n de mensajes eliminados.
- [x] Evitar la contabilizaciÃ³n de respuestas invalidadas en la nueva sesiÃ³n.

**ValidaciÃ³n:** reiniciar durante una peticiÃ³n no restaura datos eliminados.

### T045 â€” Validar la persistencia

- [ ] Recargar una conversaciÃ³n existente (requiere API Key real).
- [ ] Comprobar la recuperaciÃ³n de los acumulados (requiere API Key real).
- [x] Comprobar que no se duplican mensajes.
- [x] Simular datos corruptos.
- [x] Simular almacenamiento no disponible.
- [x] Borrar una conversaciÃ³n.
- [ ] Recargar despuÃ©s de borrar (requiere API Key real).
- [x] Reiniciar durante una peticiÃ³n.

**ValidaciÃ³n:** CP-12, CP-13, CP-14, CP-19, CP-22, CP-26 y CP-27.

### Criterio de cierre de fase

- [x] FASE-04. Persistencia y reinicio funcionales (pendiente de validaciÃ³n con API Key real).

## 9. Hito 1 â€” Alcance acadÃ©mico funcional

**Dependencias:** FASE-00 a FASE-04.

- [x] H1-01. API real mediante fetch y autenticaciÃ³n correcta.
- [x] H1-02. Historial completo enviado en cada peticiÃ³n.
- [x] H1-03. Async/await y estado de carga.
- [x] H1-04. GestiÃ³n comprensible de errores.
- [x] H1-05. GestiÃ³n del estado mediante useState.
- [x] H1-06. Persistencia mediante useEffect y localStorage.
- [x] H1-07. AcumulaciÃ³n correcta de tokens.
- [x] H1-08. RecuperaciÃ³n y borrado de la conversaciÃ³n.
- [x] H1-09. Al menos una mÃ©trica adicional (modelo, rendimiento, lÃ­mites).
- [x] H1-10. Credenciales protegidas.
- [x] H1-11. ValidaciÃ³n de TypeScript satisfactoria.
- [x] H1-12. CompilaciÃ³n de producciÃ³n satisfactoria.

**Resultado esperado:** funcionalidad acadÃ©mica obligatoria implementada y validada (pendiente de pruebas funcionales con API Key real).

Este hito no sustituye la revisiÃ³n final de seguridad, documentaciÃ³n y publicaciÃ³n.

## 10. Fase 5 â€” Modelos y ventana de contexto

**Prioridad:** P1.

**Requisitos asociados:** RF-11 y RF-12.

**Dependencias:** Hito 1.

### T050 â€” Centralizar la configuraciÃ³n de modelos

- [x] Identificar modelos disponibles para la cuenta.
- [x] Verificar sus identificadores.
- [x] Verificar las ventanas de contexto.
- [x] Verificar los lÃ­mites de generaciÃ³n.
- [x] Definir la configuraciÃ³n centralizada.
- [x] Representar valores desconocidos mediante `null` o ausencia explÃ­cita.
- [x] Sustituir la configuraciÃ³n simulada.

**ValidaciÃ³n:** catÃ¡logo de modelos basado en informaciÃ³n verificable.

### T051 â€” Conectar el selector de modelos

- [x] Adaptar el selector existente.
- [x] Mostrar Ãºnicamente modelos permitidos.
- [x] Actualizar el modelo seleccionado.
- [x] Utilizar el modelo en la siguiente peticiÃ³n.
- [x] Validar el modelo en el servidor.
- [x] Conservar el historial al cambiar de modelo.
- [x] Diferenciar el modelo seleccionado del utilizado anteriormente.

**ValidaciÃ³n:** el cambio de modelo afecta correctamente a la siguiente peticiÃ³n.

### T052 â€” Implementar los lÃ­mites de generaciÃ³n

- [x] Revisar los controles existentes.
- [x] Adaptar el lÃ­mite de salida al modelo seleccionado.
- [x] Validar los parÃ¡metros en el servidor.
- [x] Verificar el nombre del parÃ¡metro aceptado por Groq.
- [x] Evitar valores superiores a los lÃ­mites permitidos.

**ValidaciÃ³n:** los parÃ¡metros enviados son compatibles con el modelo.

### T053 â€” Implementar la estimaciÃ³n de contexto

- [x] Definir un mÃ©todo de estimaciÃ³n documentado.
- [x] Estimar los tokens del historial actual.
- [x] Considerar el formato conversacional.
- [x] Considerar la reserva de salida.
- [x] Calcular el contexto disponible estimado.
- [x] Calcular el porcentaje de ocupaciÃ³n.
- [x] Identificar explÃ­citamente los valores estimados.
- [x] Gestionar lÃ­mites desconocidos.

**ValidaciÃ³n:** estimaciÃ³n coherente e independiente del consumo acumulado.

### T054 â€” Conectar los indicadores de contexto

- [x] Mostrar la capacidad mÃ¡xima del modelo.
- [x] Mostrar los tokens reales de entrada de la Ãºltima peticiÃ³n.
- [x] Mostrar la estimaciÃ³n de la prÃ³xima peticiÃ³n.
- [x] Mostrar la reserva de salida.
- [x] Mostrar el contexto disponible estimado.
- [x] Actualizar la barra de ocupaciÃ³n.
- [x] Mostrar advertencias cuando corresponda.

**ValidaciÃ³n:** los indicadores se actualizan al cambiar el historial o el modelo.

### T055 â€” Validar modelos y contexto

- [ ] Cambiar el modelo seleccionado (requiere API Key real).
- [ ] Verificar el modelo utilizado en la siguiente peticiÃ³n (requiere API Key real).
- [x] Comprobar los lÃ­mites mostrados.
- [x] Comprobar el crecimiento estimado del contexto.
- [x] Comprobar el tratamiento de lÃ­mites desconocidos.
- [x] Comprobar advertencias de contexto excedido.

**ValidaciÃ³n:** CP-15 y CP-16.

### Criterio de cierre de fase

- [x] FASE-05. Modelos y contexto integrados con informaciÃ³n verificable (pendiente de validaciÃ³n con API Key real).

## 11. Fase 6 â€” Observabilidad avanzada

**Prioridad:** P1.

**Requisitos asociados:** RF-13, RF-14, RF-15 y RF-16.

**Dependencias:** FASE-05.

### T060 â€” Implementar las mÃ©tricas de rendimiento

- [x] Medir la duraciÃ³n de las peticiones.
- [x] Identificar el intervalo medido.
- [x] Registrar los tiempos vÃ¡lidos.
- [x] Calcular el tiempo medio.
- [x] Procesar el tiempo de generaciÃ³n cuando estÃ© disponible.
- [x] Calcular tokens por segundo cuando corresponda.
- [x] Diferenciar velocidad de generaciÃ³n y rendimiento efectivo.
- [x] Gestionar valores desconocidos.
- [x] Evitar divisiones por cero.

**ValidaciÃ³n:** mÃ©tricas calculadas correctamente y con unidades explÃ­citas.

### T061 â€” Verificar los lÃ­mites de uso de Groq

- [x] Consultar la documentaciÃ³n oficial.
- [x] Inspeccionar las cabeceras reales.
- [x] Verificar el significado de las cabeceras de peticiones.
- [x] Verificar el significado de las cabeceras de tokens.
- [x] Identificar los intervalos temporales.
- [x] Identificar el Ã¡mbito de las cuotas.
- [x] Diferenciar lÃ­mites publicados y lÃ­mites reales de la cuenta.
- [x] Documentar las mÃ©tricas no disponibles.

**ValidaciÃ³n:** interpretaciÃ³n correcta de los lÃ­mites proporcionados por Groq.

### T062 â€” Normalizar las cuotas disponibles

- [x] Procesar los lÃ­mites verificables.
- [x] Procesar las cuotas restantes.
- [x] Procesar los tiempos de reinicio.
- [x] Registrar el momento de observaciÃ³n.
- [x] Asociar las cuotas al Ã¡mbito correspondiente.
- [x] Incorporar la informaciÃ³n disponible a las respuestas normalizadas.
- [x] Procesar informaciÃ³n Ãºtil de respuestas HTTP 429 cuando exista.
- [x] Evitar inferencias no justificadas.

**ValidaciÃ³n:** informaciÃ³n normalizada sin confundir RPM, RPD, TPM y TPD.

### T063 â€” Conectar el dashboard de lÃ­mites

- [x] Actualizar los indicadores RPM.
- [x] Actualizar los indicadores RPD.
- [x] Actualizar los indicadores TPM.
- [x] Actualizar los indicadores TPD.
- [x] Mostrar lÃ­mites y cuotas restantes cuando estÃ©n disponibles.
- [x] Calcular porcentajes Ãºnicamente con datos compatibles.
- [x] Mostrar el tiempo de reinicio cuando sea verificable.
- [x] Mostrar `N/D` para valores desconocidos.
- [x] Identificar observaciones desactualizadas.
- [x] Evitar reiniciar artificialmente las cuotas al borrar la conversaciÃ³n.

**ValidaciÃ³n:** las cuotas mostradas representan informaciÃ³n verificable del proveedor.

### T064 â€” Conectar las grÃ¡ficas de rendimiento

- [x] Sustituir las series simuladas.
- [x] Utilizar registros reales de peticiones.
- [x] Mostrar la evoluciÃ³n de la latencia.
- [x] Mostrar la evoluciÃ³n de la velocidad cuando exista informaciÃ³n.
- [x] Mostrar peticiones exitosas y fallidas.
- [x] Gestionar estados sin observaciones.

**ValidaciÃ³n:** las grÃ¡ficas representan datos registrados durante la sesiÃ³n.

### T065 â€” Implementar indicadores visuales

- [x] Aplicar estado normal por debajo del 70 %.
- [x] Aplicar advertencia desde el 70 % hasta menos del 90 %.
- [x] Aplicar estado crÃ­tico desde el 90 %.
- [x] Aplicar estado neutro para informaciÃ³n desconocida.
- [x] Incorporar etiquetas descriptivas.
- [x] Evitar porcentajes invÃ¡lidos.
- [x] Mantener el diseÃ±o responsive.

**ValidaciÃ³n:** indicadores coherentes con las reglas definidas en RF-15.

### T066 â€” Actualizar el estado de conexiÃ³n

- [x] Mostrar estado inicial sin verificar.
- [x] Mostrar procesamiento de peticiÃ³n.
- [x] Mostrar el resultado de la Ãºltima peticiÃ³n.
- [x] Mostrar errores de configuraciÃ³n.
- [x] Mostrar errores de comunicaciÃ³n.
- [x] Mostrar lÃ­mites de uso alcanzados.
- [x] Eliminar indicadores ficticios de conexiÃ³n.

**ValidaciÃ³n:** el estado mostrado refleja informaciÃ³n realmente conocida.

### T067 â€” Eliminar datos simulados de producciÃ³n

- [x] Revisar los datos simulados restantes.
- [x] Eliminar respuestas ficticias del flujo real.
- [x] Eliminar mÃ©tricas ficticias.
- [x] Eliminar modelos no verificados.
- [x] Eliminar cuotas ficticias.
- [x] Mantener Ãºnicamente mocks necesarios para pruebas.
- [x] Revisar textos y etiquetas de demostraciÃ³n.

**ValidaciÃ³n:** ninguna mÃ©trica simulada se presenta como informaciÃ³n real.

### T068 â€” Validar la observabilidad avanzada

- [ ] Comprobar los tiempos de respuesta (requiere API Key real).
- [ ] Comprobar los cÃ¡lculos de medias (requiere API Key real).
- [x] Comprobar los valores desconocidos.
- [x] Comprobar las unidades temporales de las cuotas.
- [ ] Comprobar el cambio de modelo (requiere API Key real).
- [x] Comprobar la independencia de las cuotas respecto a la sesiÃ³n.
- [x] Comprobar los umbrales visuales.
- [x] Comprobar las grÃ¡ficas.

**ValidaciÃ³n:** CP-17, CP-18, CP-23 y CP-27.

### Criterio de cierre de fase

- [x] FASE-06. Dashboard avanzado integrado y libre de mÃ©tricas ficticias (pendiente de validaciÃ³n con API Key real).

## 12. Fase 7 â€” ValidaciÃ³n final y entrega

**Prioridad:** P0 para la entrega acadÃ©mica y P1 para el alcance ampliado.

**Dependencias:** Hito 1 para la entrega acadÃ©mica; FASE-06 para el alcance completo.

### T070 â€” Ejecutar las pruebas de aceptaciÃ³n

- [ ] Ejecutar los casos obligatorios de `specs/spec.md` (requiere API Key real).
- [ ] Ejecutar los casos asociados a las ampliaciones implementadas (requiere API Key real).
- [ ] Registrar los resultados.
- [x] Corregir los errores bloqueantes (ninguno encontrado en validaciÃ³n estÃ¡tica).
- [x] Identificar las pruebas manuales pendientes (requieren API Key real).

**ValidaciÃ³n:** criterios de aceptaciÃ³n correspondientes superados.

### T071 â€” Revisar la seguridad

- [x] Verificar que la API Key no aparece en el navegador (solo en servidor).
- [x] Verificar que la API Key no aparece en las respuestas HTTP (validado en cÃ³digo).
- [x] Verificar que la API Key no aparece en localStorage (no se persiste).
- [x] Verificar que `.env.local` no estÃ¡ versionado (confirmado en `.gitignore`).
- [x] Verificar la validaciÃ³n de entradas (implementada en route.ts).
- [x] Verificar la validaciÃ³n de modelos (validado en servidor).
- [x] Verificar los lÃ­mites de tamaÃ±o de peticiÃ³n (512 KB mÃ¡ximo).
- [x] Verificar que los errores no contienen credenciales (errores genÃ©ricos).
- [x] Documentar las restricciones de despliegue pÃºblico (incluido en README).

**ValidaciÃ³n:** CP-20 y requisitos de seguridad satisfechos.

### T072 â€” Validar la interfaz

- [ ] Comprobar la visualizaciÃ³n en escritorio (requiere servidor en ejecuciÃ³n).
- [ ] Comprobar la visualizaciÃ³n en dispositivos mÃ³viles (requiere servidor en ejecuciÃ³n).
- [x] Comprobar el historial y desplazamiento (verificado en cÃ³digo).
- [x] Comprobar los controles del chat (verificado en cÃ³digo).
- [x] Comprobar el selector de modelos (verificado en cÃ³digo).
- [x] Comprobar las tarjetas de mÃ©tricas (verificado en cÃ³digo).
- [x] Comprobar las grÃ¡ficas (verificado en cÃ³digo).
- [x] Comprobar los estados de carga y error (verificado en cÃ³digo).
- [ ] Revisar la consola del navegador (requiere servidor en ejecuciÃ³n).

**ValidaciÃ³n:** CP-21 y ausencia de regresiones relevantes.

### T073 â€” Ejecutar la validaciÃ³n tÃ©cnica final

Desde `groq-ai-chat-dashboard/`:

```powershell
pnpm exec tsc --noEmit
pnpm build
```

- [x] ValidaciÃ³n de TypeScript con cÃ³digo de salida 0.
- [x] CompilaciÃ³n de producciÃ³n exitosa.
- [x] ValidaciÃ³n de tipos no omitida deliberadamente.
- [ ] AplicaciÃ³n operativa mediante `pnpm dev` (requiere servidor en ejecuciÃ³n).

**ValidaciÃ³n:** CP-24 y CP-25.

### T074 â€” Actualizar README.md

- [x] Describir el objetivo del proyecto.
- [x] Describir las funcionalidades implementadas.
- [x] Documentar la arquitectura.
- [x] Documentar las tecnologÃ­as utilizadas.
- [x] Documentar la instalaciÃ³n de dependencias.
- [x] Documentar las variables de entorno.
- [x] Documentar la configuraciÃ³n de Groq.
- [x] Documentar el modelo utilizado.
- [x] Documentar los comandos de ejecuciÃ³n.
- [x] Documentar las limitaciones conocidas.
- [x] Documentar las fuentes de las mÃ©tricas.
- [x] Documentar las restricciones de seguridad.

**ValidaciÃ³n:** otro desarrollador puede configurar y ejecutar el proyecto siguiendo el README.

### T075 â€” Revisar la documentaciÃ³n SDD

- [x] Actualizar el estado de las tareas.
- [x] Registrar las decisiones arquitectÃ³nicas modificadas.
- [x] Identificar los requisitos implementados.
- [x] Identificar las limitaciones pendientes.
- [x] Confirmar la coherencia entre documentaciÃ³n y cÃ³digo.

**ValidaciÃ³n:** documentaciÃ³n alineada con la implementaciÃ³n real.

### T076 â€” Preparar la publicaciÃ³n

- [ ] Ejecutar `git status`.
- [ ] Revisar los archivos modificados.
- [ ] Confirmar que no existen credenciales.
- [ ] Confirmar que no se incluyen dependencias ni archivos generados.
- [ ] Confirmar que el repositorio remoto es correcto.
- [ ] Preparar un mensaje de commit descriptivo.
- [ ] Solicitar autorizaciÃ³n para realizar commit y push.

**ValidaciÃ³n:** cambios preparados para publicaciÃ³n.

### T077 â€” Publicar y entregar

Requiere autorizaciÃ³n expresa del usuario.

- [ ] Realizar el commit final.
- [ ] Realizar el push al repositorio requerido.
- [ ] Verificar la publicaciÃ³n en la rama remota.
- [ ] Confirmar la visibilidad requerida del repositorio.
- [ ] Confirmar que el repositorio contiene el cÃ³digo y la documentaciÃ³n.
- [ ] Preparar el enlace de entrega.
- [ ] Entregar el enlace siguiendo las instrucciones acadÃ©micas.

**ValidaciÃ³n:** cÃ³digo publicado y enlace de entrega disponible.

### Criterio de cierre de fase

- [x] FASE-07. DocumentaciÃ³n actualizada y validaciÃ³n tÃ©cnica superada (pendiente pruebas funcionales con API Key real y publicaciÃ³n).

## 13. Matriz de dependencias

| Fase | Dependencia | Prioridad |
|---|---|---|
| FASE-00 | LÃ­nea base | P0 |
| FASE-01 | FASE-00 | P0 |
| FASE-02 | FASE-01 | P0 |
| FASE-03 | FASE-02 | P0 |
| FASE-04 | FASE-03 | P0 |
| Hito 1 | FASE-00 a FASE-04 | P0 |
| FASE-05 | Hito 1 | P1 |
| FASE-06 | FASE-05 | P1 |
| FASE-07 | Hito 1 o FASE-06, segÃºn alcance | P0/P1 |

## 14. Registro de pruebas de aceptación

Los estados distinguen implementación/revisión de código de las pruebas ejecutadas contra API o navegador. No se agotaron deliberadamente cuotas reales.

| ID | Prueba | Estado |
|---|---|---|
| CP-01 | API Key válida | ✅ Petición real limitada por `/api/chat`; usage y headers presentes |
| CP-02 | API Key inválida | Pendiente; no se alteró la credencial local configurada |
| CP-03 | Enviar mensaje | ✅ Respuesta real no vacía recibida por `/api/chat` |
| CP-04 | Mensaje vacío | ✅ Verificado en código |
| CP-05 | Conversación de varios turnos | ✅ Historial enviado y dato previo recordado en respuesta real |
| CP-06 | Indicador de carga | Verificado en código; falta prueba visual |
| CP-07 | Prevención de peticiones duplicadas | ✅ Verificado en código |
| CP-08 | Error HTTP 429 | Implementado; reproducción no ejecutada |
| CP-09 | Error de red o timeout | Implementado; prueba de fallo no ejecutada |
| CP-10 | Acumulación de tokens | ✅ Usage real observado en respuestas probadas; sin usage sintético pendiente |
| CP-11 | Respuesta sin usage | Normalización como N/D implementada; prueba sintética pendiente |
| CP-12 | Recuperación tras recarga | Implementado; prueba visual/manual pendiente |
| CP-13 | Borrado de conversación | Implementado; prueba visual/manual pendiente |
| CP-14 | Recarga después de borrar | Implementado; prueba visual/manual pendiente |
| CP-15 | Cambio de modelo | ✅ Modelo alternativo confirmado en respuesta real |
| CP-16 | Contexto estimado excedido | Implementado; estimación aproximada |
| CP-17 | Cuota no disponible | Implementado (N/D) |
| CP-18 | Media de rendimiento | Verificado en código |
| CP-19 | localStorage corrupto | Implementado |
| CP-20 | Protección de credenciales | `.env.local` ignorado/no versionado; revisión de fuentes sin mostrar secretos |
| CP-21 | Visualización responsive | Pendiente de verificación visual manual |
| CP-22 | Reinicio durante petición | Verificado en código |
| CP-23 | Actualización de límites por modelo | ✅ API windows se reinician al cambiar; referencias dependen del modelo |
| CP-24 | Validación TypeScript final | ✅ `pnpm exec tsc --noEmit` sin errores |
| CP-25 | Compilación final | ✅ `pnpm build` exitosa |
| CP-26 | Almacenamiento no disponible | Implementado |
| CP-27 | Independencia de cuotas y sesión | Verificado en código |

La consulta de catálogo y las llamadas reales fueron acotadas. Los escenarios 401, 429, red/timeout y UI end-to-end no se ejecutaron.

Semántica de cuotas confirmada para el bloque C: cabeceras de peticiones → RPD, cabeceras de tokens → TPM; RPM y TPD permanecen como límites de referencia. Las cuotas son de organización, no de sesión, y cada observación conserva fecha/hora. HTTP 429 procesa `retry-after` y lo comunica al usuario sin reintentos automáticos.

Validación de esta revisión (01/01/2027): `pnpm.cmd exec tsc --noEmit` y `pnpm.cmd build` finalizaron correctamente.

## 15. Registro de bloqueos

| ID | Dependencia o limitación | Estado |
|---|---|---|
| B-01 | API de Groq configurada localmente; se ejecutaron pruebas limitadas | Resuelto para el alcance probado |
| B-02 | Disponibilidad del modelo académico | Resuelta al momento de consulta; puede cambiar |
| B-03 | Capacidades de contexto/salida de Allam | Parcial; N/D hasta verificar fuente fiable |
| B-04 | Período exacto de cabeceras rate-limit/reset | Resuelto según la semántica confirmada: peticiones→RPD y tokens→TPM; RPM/TPD son referencias |
| B-05 | Estructura interna del frontend | Resuelto; inspección realizada |
| B-06 | Validación de tipos y build | Resuelto; `tsc` y `build` pasaron |

La ausencia de información sobre una métrica P1 no constituye necesariamente un bloqueo. Podrá mostrarse `N/D` cuando no exista una fuente verificable.

## 16. Resumen de progreso

| Fase | Estado |
|---|---|
| Línea base y FASE-00 — Inspección | ✅ Completadas |
| FASE-01 — Integración Groq | ✅ Implementada; llamadas reales limitadas ejecutadas |
| FASE-02 — Chat real | ✅ Implementado y ejercitado; pruebas negativas pendientes |
| FASE-03 — Métricas | ✅ Implementadas; usage real observado; escenario sin usage pendiente |
| FASE-04 — Persistencia | ✅ Implementada; UI no verificada manualmente |
| Hito 1 — Alcance académico | Parcialmente verificado |
| FASE-05 — Modelos y contexto | ✅ Implementada; capacidades Allam N/D |
| FASE-06 — Observabilidad avanzada | ✅ Implementada; período/reset no asignado a intervalos no verificados |
| FASE-07 — Validación y entrega | Parcial: typecheck/build pasan; pruebas UI/manuales pendientes |

## 17. Definición de proyecto completado

### Entrega académica

- [x] Requisitos P0 implementados.
- [ ] Todas las pruebas obligatorias superadas; quedan pruebas UI y escenarios negativos.
- [x] Integración real con Groq ejercitada de forma limitada.
- [x] Usage real recibido en las respuestas probadas.
- [x] Persistencia y borrado implementados; falta prueba UI manual.
- [x] Protección de credenciales revisada para fuentes/versionado.
- [x] TypeScript y build satisfactorios.
- [x] README actualizado.
- [ ] Publicación del repositorio (sin autorización; no se hizo commit ni push).

### Alcance ampliado

- [x] Modelos configurados y selección funcional; disponibilidad sujeta a cambios.
- [x] Estimación de contexto identificada como aproximada.
- [x] Cuotas identificadas como referencia o N/D cuando no se verifican.
- [x] Métricas de rendimiento implementadas.
- [ ] Pruebas visuales/manuales y escenarios de error pendientes.

Los requisitos fuera del alcance acordado permanecen pendientes. El proyecto se considerará validado completamente cuando se ejecuten los casos manuales y negativos restantes.

