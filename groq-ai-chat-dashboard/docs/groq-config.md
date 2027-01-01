# Configuración de Groq Cloud

## 1. Objetivo

Documentar los modelos conversacionales, los límites de consumo de la cuenta y la configuración técnica de la integración con Groq.

## 2. Modelos y límites de la cuenta

Límites consultados en Groq Console el 30/12/2026.

**Última actualización de la semántica de cuotas:** 01/01/2027 17:20 (Europe/Madrid).

| Model ID | RPM | RPD | TPM | TPD |
|---|---:|---:|---:|---:|
| qwen/qwen3.8-27b | 10 | 100 | 8000 | 200000 |
| openai/gpt-oss-120b | 10 | 100 | 8000 | 200000 |
| openai/gpt-oss-20b | 10 | 100 | 8000 | 200000 |
| allam-2-7b | 10 | 100 | 6000 | 500000 |

- RPM: peticiones por minuto.
- RPD: peticiones por día.
- TPM: tokens por minuto.
- TPD: tokens por día.

Estos valores representan los límites consultados para la cuenta, no las cuotas restantes en tiempo real. Pueden cambiar.

## 3. Capacidades de los modelos

| Modelo | Ventana de contexto | Máximo de salida | Velocidad de referencia | Estado |
|---|---:|---:|---:|---|
| Qwen 3.8 27B | 131072 | 16384 | 450 t/s | Preview |
| GPT-OSS 120B | 131072 | 65536 | 500 t/s | Production |
| GPT-OSS 20B | 131072 | 65536 | 1000 t/s | Production |
| Allam 2 7B | Pendiente | Pendiente | Pendiente | Pendiente |

Las velocidades son referencias publicadas por el proveedor, no mediciones reales de la aplicación.

## 4. Configuración por defecto

Archivo: `groq-ai-chat-dashboard/.env.local`

```dotenv
GROQ_API_KEY="CREDENCIAL_PRIVADA"
GROQ_MODEL="qwen/qwen3.8-27b"
GROQ_TEMPERATURE=0.7
GROQ_MAX_TOKENS=2048
```

La credencial real no debe incluirse en documentación, código fuente ni repositorios Git.

## 5. Endpoints

- Modelos disponibles: `GET https://api.groq.com/openai/v1/models`
- Generación de respuestas: `POST https://api.groq.com/openai/v1/chat/completions`

Autenticación mediante Bearer Token desde el servidor Next.js.

## 6. Requisitos de integración

- Verificar los modelos accesibles mediante la API de Groq.
- Actualizar el selector con modelos conversacionales disponibles.
- Eliminar los modelos y las métricas simuladas de la aplicación final.
- Excluir modelos especializados en audio, seguridad y clasificación.
- Diferenciar consumo acumulado, capacidad de contexto y límites de la cuenta.
- Obtener las cuotas restantes reales mediante las cabeceras HTTP disponibles.
- Mostrar N/D cuando una métrica no pueda obtenerse o verificarse.
- No inventar métricas, capacidades ni cuotas restantes.
- Validar los parámetros de generación según el modelo seleccionado.

## 7. Decisión arquitectónica

Se selecciona `qwen/qwen3.8-27b` como modelo por defecto por ser la versión de Qwen presente en el catálogo y en los límites consultados de la cuenta.

La disponibilidad del modelo original solicitado en el enunciado deberá verificarse y cualquier sustitución deberá documentarse.

Qwen 3.8 se encuentra clasificado como Preview, por lo que su disponibilidad futura no está garantizada.

## 8. Referencias

- https://console.groq.com/docs/models
- https://console.groq.com/settings/limits
- https://console.groq.com/keys

## 9. Semántica oficial de los límites de consumo

Fuente: https://console.groq.com/docs/rate-limits

### 9.1. Alcance de los límites

- Los límites de consumo se aplican a nivel de organización, no de usuario individual ni de sesión local.
- Los tokens cacheados no computan en los límites de consumo.
- El consumo acumulado de la sesión no equivale necesariamente al consumo contabilizado en las cuotas de Groq.
- Cualquiera de los límites puede alcanzarse independientemente de los demás.
- Algunas organizaciones pueden disponer de límites adicionales de entrada (ITPM) y salida (OTPM).

### 9.2. Correspondencia de cabeceras HTTP

| Cabecera | Métrica | Descripción |
|---|---|---|
| x-ratelimit-limit-requests | RPD | Límite diario de peticiones |
| x-ratelimit-remaining-requests | RPD | Peticiones diarias restantes |
| x-ratelimit-reset-requests | RPD | Tiempo hasta el restablecimiento |
| x-ratelimit-limit-tokens | TPM | Límite de tokens por minuto |
| x-ratelimit-remaining-tokens | TPM | Tokens restantes por minuto |
| x-ratelimit-reset-tokens | TPM | Tiempo hasta el restablecimiento |
| retry-after | HTTP 429 | Tiempo de espera en segundos |

### 9.3. Representación en el dashboard

- RPM: límite de referencia de la cuenta.
- RPD: límite y cuota restante comunicados por la API.
- TPM: límite y cuota restante comunicados por la API.
- TPD: límite de referencia de la cuenta.
- Mostrar N/D cuando no exista información verificable.
- Identificar visualmente los datos de referencia y los obtenidos mediante la API.
- Registrar la fecha y hora de la última actualización de las cuotas.
- No presentar las cuotas de la última respuesta como mediciones continuamente actualizadas.
- No calcular cuotas restantes de RPM o TPD a partir del consumo acumulado de la sesión.
- Las cabeceras de peticiones se asignan exclusivamente a RPD y las de tokens exclusivamente a TPM; no se reinterpretan como RPM o TPD.
- La fecha y hora mostradas por la aplicación corresponden a la observación de las cabeceras de la última respuesta.

### 9.4. Gestión de errores HTTP 429

Cuando Groq devuelva HTTP 429:

- Mostrar un mensaje comprensible indicando que se ha alcanzado un límite de consumo.
- Extraer retry-after cuando esté disponible.
- Informar al usuario del tiempo de espera recomendado.
- Evitar reintentos automáticos indiscriminados.
- Conservar el historial de conversación.
- Permitir un nuevo intento una vez transcurrido el tiempo indicado.
