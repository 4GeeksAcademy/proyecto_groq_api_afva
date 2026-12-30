/**
 * Simulated demo data. None of these models, limits or metrics represent real
 * Groq information. The real model list and limits will come from the API later.
 */
import type { ChatError, ChatErrorType, ChatMessage } from '@/types/chat'
import type { RequestMetrics, ResponseTimePoint, SessionUsage } from '@/types/metrics'
import type { ModelInfo } from '@/types/model'

export const DEMO_MODE = true

export const mockModels: ModelInfo[] = [
  {
    id: 'sim/lightning-8b-instant',
    name: 'Lightning 8B (simulado)',
    provider: 'Proveedor demo A',
    contextWindow: 131072,
    maxOutputTokens: 8192,
    tokensPerSecond: 720,
    rateLimits: [
      { key: 'tpm', label: 'Tokens por minuto', shortLabel: 'TPM', unit: 'tokens', limit: 6000, used: 4250, resetSeconds: 24 },
      { key: 'tpd', label: 'Tokens por día', shortLabel: 'TPD', unit: 'tokens', limit: 500000, used: 182400, resetSeconds: 50400 },
      { key: 'rpm', label: 'Peticiones por minuto', shortLabel: 'RPM', unit: 'peticiones', limit: 30, used: 12, resetSeconds: 24 },
      { key: 'rpd', label: 'Peticiones por día', shortLabel: 'RPD', unit: 'peticiones', limit: 14400, used: 1320, resetSeconds: 50400 },
    ],
  },
  {
    id: 'sim/versatile-70b',
    name: 'Versatile 70B (simulado)',
    provider: 'Proveedor demo B',
    contextWindow: 131072,
    maxOutputTokens: 32768,
    tokensPerSecond: 280,
    rateLimits: [
      { key: 'tpm', label: 'Tokens por minuto', shortLabel: 'TPM', unit: 'tokens', limit: 12000, used: 11050, resetSeconds: 41 },
      { key: 'tpd', label: 'Tokens por día', shortLabel: 'TPD', unit: 'tokens', limit: 100000, used: 38900, resetSeconds: 31200 },
      { key: 'rpm', label: 'Peticiones por minuto', shortLabel: 'RPM', unit: 'peticiones', limit: 30, used: 18, resetSeconds: 41 },
      { key: 'rpd', label: 'Peticiones por día', shortLabel: 'RPD', unit: 'peticiones', limit: 1000, used: null, resetSeconds: null },
    ],
  },
  {
    id: 'sim/reasoning-32k',
    name: 'Reasoning 32K (simulado)',
    provider: 'Proveedor demo C',
    contextWindow: 32768,
    maxOutputTokens: 4096,
    tokensPerSecond: 410,
    rateLimits: [
      { key: 'tpm', label: 'Tokens por minuto', shortLabel: 'TPM', unit: 'tokens', limit: 15000, used: 3200, resetSeconds: 12 },
      { key: 'tpd', label: 'Tokens por día', shortLabel: 'TPD', unit: 'tokens', limit: null, used: null, resetSeconds: null },
      { key: 'rpm', label: 'Peticiones por minuto', shortLabel: 'RPM', unit: 'peticiones', limit: 60, used: 9, resetSeconds: 12 },
      { key: 'rpd', label: 'Peticiones por día', shortLabel: 'RPD', unit: 'peticiones', limit: null, used: null, resetSeconds: null },
    ],
  },
]

export const mockConversation: ChatMessage[] = [
  {
    id: 'm1',
    role: 'user',
    content: '¿Qué diferencia hay entre la ventana de contexto y los tokens consumidos en la sesión?',
    timestamp: '2026-12-30T09:41:00.000Z',
  },
  {
    id: 'm2',
    role: 'assistant',
    content:
      'Son dos métricas distintas:\n\n- **Ventana de contexto**: el máximo de tokens que el modelo puede procesar en *una* petición (historial + prompt + respuesta).\n- **Consumo de la sesión**: la suma de todos los tokens de entrada y salida de *todas* las peticiones realizadas.\n\nPor eso la capacidad restante del contexto no se calcula restando el consumo acumulado: cada petición vuelve a enviar la conversación completa.',
    timestamp: '2026-12-30T09:41:04.000Z',
  },
  {
    id: 'm3',
    role: 'user',
    content: '¿Cómo estimarías los tokens de un texto en TypeScript?',
    timestamp: '2026-12-30T09:42:10.000Z',
  },
  {
    id: 'm4',
    role: 'assistant',
    content:
      'Una aproximación rápida es dividir los caracteres entre 4. Para valores exactos conviene usar el tokenizador del modelo o el campo `usage` que devuelve la API:\n\n```ts\nexport function estimateTokens(text: string): number {\n  return Math.ceil(text.length / 4)\n}\n```\n\nTen en cuenta que el resultado es solo una estimación.',
    timestamp: '2026-12-30T09:42:13.000Z',
  },
]

export const mockSessionUsage: SessionUsage = {
  promptTokens: 3842,
  completionTokens: 2915,
  totalTokens: 6757,
  requestCount: 7,
}

export const mockLastRequest: RequestMetrics = {
  responseTimeMs: 842,
  tokensPerSecond: 615,
  promptTokens: 412,
  completionTokens: 518,
  totalTokens: 930,
  status: 'success',
}

export const mockResponseTimes: ResponseTimePoint[] = [612, 905, 740, 1180, 698, 1020, 842].map(
  (responseTimeMs, index) => ({ id: `rt-${index}`, responseTimeMs }),
)

export const examplePrompts: string[] = [
  'Explica qué es una ventana de contexto',
  'Escribe una función que valide un email',
  'Resume las ventajas de la inferencia de baja latencia',
  'Dame una lista de buenas prácticas para prompts',
]

export const mockReplies: string[] = [
  'Esta es una **respuesta simulada** generada en modo demostración. Cuando se conecte la API real, aquí aparecerá la respuesta del modelo seleccionado.\n\nMientras tanto, el panel de monitorización se actualiza con valores estimados:\n\n- Tokens de entrada y salida\n- Tiempo de respuesta\n- Ocupación de la ventana de contexto',
  'Ejemplo de respuesta con código (simulada):\n\n```ts\nfunction isValidEmail(value: string): boolean {\n  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)\n}\n```\n\nRecuerda validar siempre también en el servidor.',
  'Algunas buenas prácticas (respuesta simulada):\n\n1. Define el rol y el objetivo con claridad.\n2. Proporciona ejemplos del formato esperado.\n3. Limita la longitud de la respuesta cuando sea posible.\n4. Revisa el consumo de tokens en el panel lateral.',
]

export const mockErrors: Record<ChatErrorType, ChatError> = {
  connection: {
    type: 'connection',
    title: 'Error de conexión',
    message: 'No se ha podido contactar con el servicio. Comprueba tu conexión a internet e inténtalo de nuevo.',
  },
  authentication: {
    type: 'authentication',
    title: 'Error de autenticación',
    message: 'La clave de la API no es válida o ha caducado. Revisa la configuración del servidor.',
  },
  rate_limit: {
    type: 'rate_limit',
    title: 'Límite de uso alcanzado',
    message: 'Se ha superado el límite de peticiones o tokens por minuto. Espera unos segundos antes de reintentar.',
  },
  model_unavailable: {
    type: 'model_unavailable',
    title: 'Modelo no disponible',
    message: 'El modelo seleccionado no está disponible en este momento. Prueba con otro modelo.',
  },
}

export const errorOptions: { value: ChatErrorType; label: string }[] = [
  { value: 'connection', label: 'Conexión' },
  { value: 'authentication', label: 'Autenticación' },
  { value: 'rate_limit', label: 'Límite de uso' },
  { value: 'model_unavailable', label: 'Modelo no disponible' },
]
