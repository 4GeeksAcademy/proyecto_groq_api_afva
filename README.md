# Habla con la Máquina | Groq AI Chat & Observability Dashboard

## Descripción

Aplicación web de chat con dashboard de observabilidad, desarrollada con Next.js App Router, React, TypeScript y Tailwind CSS, integrada con Groq Cloud.

Permite conversar con modelos Groq, revisar el usage informado por la API, medir rendimiento, distinguir límites de cuenta documentados de las ventanas de rate limit reportadas por el proveedor y estimar la ocupación del contexto. Mensajes y métricas de sesión se persisten localmente mediante `localStorage`.

Proyecto académico del programa AI Engineering de 4Geeks Academy.

## Funcionalidades

### Chat
- Envío de mensajes y del historial conversacional completo a través de `POST /api/chat`.
- Estados de carga, prevención de envíos duplicados y cancelación de peticiones activas al borrar la conversación.
- Manejo de errores con mensajes normalizados, sin exponer respuestas internas crudas del proveedor.

### Métricas
- Tokens de entrada, salida y total informados por Groq; los datos ausentes o inválidos se presentan como no disponibles.
- Número de peticiones exitosas, tiempo de respuesta, tokens por segundo y gráfica de latencias.
- Estimación local del contexto a partir del historial y una reserva de generación de 2048 tokens. Es aproximada; no es el usage real ni emplea el tokenizador oficial.
- RPM y TPD se mantienen como límites de referencia; las cabeceras de peticiones se asignan a RPD y las de tokens a TPM según la semántica oficial confirmada.
- Las cuotas reportadas por cabeceras pertenecen a la organización de Groq, no a la sesión local. Se muestra la fecha y hora de la última observación y `N/D` cuando no existe información verificable.
- En HTTP 429 se procesa `retry-after`, se devuelve al cliente y se muestra el tiempo recomendado sin reintentos automáticos.

### Modelos
El catálogo configurado incluye cuatro modelos. La disponibilidad indicada se observó en una consulta real a `GET /models` durante la validación y puede cambiar. Las capacidades conocidas provienen de `docs/groq-config.md`.

| Modelo | Contexto | Salida máxima | Estado observado |
|---|---:|---:|---|
| `qwen/qwen3.8-27b` | 131072 | 16384 | Apareció en `/models` |
| `openai/gpt-oss-120b` | 131072 | 65536 | Apareció en `/models` |
| `openai/gpt-oss-20b` | 131072 | 65536 | Apareció en `/models` |
| `allam-2-7b` | N/D | N/D | Apareció en `/models`; capacidades no verificadas |

Qwen es el modelo predeterminado. La capacidad de Allam permanece como N/D, sin inferir límites no documentados.

## Arquitectura y flujo de datos

1. `useGroqChat` agrega el mensaje al historial y envía el historial completo y el modelo a `POST /api/chat`.
2. `app/api/chat/route.ts` valida entradas y el modelo permitido, aplica configuración del servidor y hace proxy a Groq mediante `fetch`.
3. Groq devuelve la respuesta, opcionalmente usage y cabeceras de rate limit.
4. El Route Handler normaliza la respuesta; el hook actualiza mensajes, métricas, ventanas API y persistencia.

La clave de API solo se lee en el servidor desde `GROQ_API_KEY`; no se envía al navegador ni se guarda en `localStorage`.

## Requisitos

- Node.js 18.17 o superior (recomendado 20.x o 22.x).
- pnpm 12.x.
- Cuenta de Groq Cloud y una API Key.

## Instalación y configuración

Ejecuta los comandos desde `groq-ai-chat-dashboard/`:

```powershell
pnpm install
Copy-Item .env.example .env.local
```

Configura localmente `.env.local` con tus valores. No compartas ni versionees ese archivo. Variables esperadas:

```env
GROQ_API_KEY=tu_clave_de_groq
GROQ_MODEL=qwen/qwen3.8-27b
GROQ_TEMPERATURE=0.7
GROQ_MAX_TOKENS=2048
```

El archivo `.env.local` está excluido por `.gitignore`. No reemplaces una configuración local existente al seguir estos pasos.

## Comandos

Ejecutar desde `groq-ai-chat-dashboard/`:

```bash
pnpm dev
pnpm exec tsc --noEmit
pnpm build
pnpm start
```

## Validación y alcance probado

Las comprobaciones automatizadas ejecutadas finalizaron correctamente: `pnpm exec tsc --noEmit` sin errores y `pnpm build` exitosa. La integración real probada de forma acotada incluyó consulta del catálogo, chat con Qwen, historial de varios turnos, cambio a GPT-OSS 20B y rechazos de entrada (modelo fuera de allowlist y `maxTokens: 0`). Las respuestas probadas incluyeron usage real.

Estas llamadas no constituyen una prueba end-to-end visual del navegador ni validan todos los casos de aceptación.

## Limitaciones y pendientes

- Pendiente verificación visual manual de diseño responsive, estado durante peticiones, persistencia tras recargar y borrado de conversación.
- No se simuló una respuesta válida sin usage para comprobar el estado N/D de extremo a extremo.
- No se ejecutaron casos de API Key inválida, HTTP 429 ni fallo/timeout de red.
- Las cuotas de organización reflejan la última respuesta observada; no se presentan como valores continuamente actualizados ni se reconstruyen a partir del consumo de la sesión.
- Las capacidades de contexto/salida de Allam son N/D.
- No hay autenticación de usuarios ni soporte multisesión. Antes de desplegar públicamente se requieren controles de seguridad adicionales.

## Fuentes

- [Groq API Documentation](https://console.groq.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [4Geeks Academy](https://4geeksacademy.com/)

Proyecto académico — 4Geeks Academy. No se declara una licencia específica.
