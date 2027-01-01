# Groq AI Chat & Observability Dashboard

## 1. Contexto y objetivo

Genera una aplicación web llamada **Groq AI Chat**, que permita interactuar con modelos de lenguaje de inteligencia artificial y monitorizar su consumo de recursos, rendimiento, capacidad y límites de utilización.

La aplicación debe combinar una interfaz de chat conversacional con un dashboard de monitorización de modelos de inteligencia artificial (LLM Observability Dashboard).

En esta primera fase se desarrollará exclusivamente la interfaz visual con datos simulados. Posteriormente se implementará la conexión real con la API de Groq.

## 2. Stack tecnológico

- Next.js 16 con App Router.
- React.
- TypeScript.
- Tailwind CSS.
- npm como gestor de dependencias.
- Lucide React para iconografía, si es necesario.

Minimizar las dependencias externas y evitar librerías innecesarias.

## 3. Diseño visual

Diseñar una aplicación con una estética profesional, tecnológica, moderna y minimalista, inspirada en herramientas como ChatGPT, Groq Console y plataformas de monitorización de aplicaciones.

Características visuales:

- Tema oscuro con fondos azul grisáceo.
- Acentos en azul, naranja y verde.
- Tipografía moderna y legible.
- Tarjetas de métricas con bordes sutiles.
- Jerarquía visual clara.
- Iconografía consistente.
- Espaciado equilibrado.
- Transiciones suaves.
- Diseño responsive para escritorio, tablet y móvil.

Evitar elementos decorativos innecesarios, gradientes excesivos y animaciones que dificulten la utilización de la aplicación.

## 4. Estructura general

La aplicación tendrá tres áreas principales:

### Cabecera superior

- Logotipo o icono de la aplicación.
- Nombre: Groq AI Chat.
- Subtítulo: LLM Observability Dashboard.
- Selector del modelo de inteligencia artificial.
- Indicador de estado de conexión con la API.
- Indicador del modo de demostración mientras se utilicen datos simulados.

### Panel principal de conversación

Ocupará aproximadamente el 65% del ancho disponible en escritorio.

### Panel lateral de monitorización

Ocupará aproximadamente el 35% del ancho disponible en escritorio.

En dispositivos móviles, el panel de monitorización deberá poder mostrarse mediante una sección desplegable o pestaña independiente.

## 5. Panel de conversación

### Historial de mensajes

- Mostrar el historial completo de la conversación.
- Diferenciar visualmente los mensajes del usuario y las respuestas de la IA.
- Mostrar un icono o avatar para cada tipo de participante.
- Mostrar la hora de cada mensaje.
- Permitir visualizar respuestas largas.
- Preparar el diseño para mostrar bloques de código, listas y contenido Markdown.
- Incluir desplazamiento vertical dentro del historial.

### Entrada de mensajes

- Campo de texto multilínea.
- Texto de ayuda: «Escribe tu mensaje...».
- Botón de envío.
- Diseño preparado para enviar mediante Enter y añadir saltos de línea mediante Shift + Enter.
- Estado visual deshabilitado mientras se procesa una petición.

### Estado de carga

- Indicador visual mientras la IA genera una respuesta.
- Mensaje «Generando respuesta...».
- Animación discreta.

### Gestión de errores

- Componente reutilizable para mostrar errores.
- Mensajes claros y comprensibles.
- Diseño preparado para errores de conexión, autenticación, límites de uso y disponibilidad del modelo.

### Gestión de la conversación

- Botón «Borrar conversación».
- Modal de confirmación antes de eliminar el historial.
- Estado vacío cuando no existen mensajes.
- Mensaje de bienvenida y ejemplos de preguntas iniciales.

## 6. Panel de monitorización

Organizar el dashboard en cuatro bloques claramente diferenciados.

### Bloque A. Consumo acumulado de la sesión

Mostrar tarjetas KPI con:

- Tokens de entrada acumulados (Prompt Tokens).
- Tokens de salida acumulados (Completion Tokens).
- Tokens totales acumulados (Total Tokens).
- Número total de peticiones realizadas.

Incluir un gráfico compacto que represente la distribución entre tokens de entrada y salida.

Los datos deben representar el consumo acumulado durante toda la sesión, independientemente de los límites del modelo.

### Bloque B. Modelo activo y capacidad de contexto

Mostrar:

- Nombre comercial del modelo.
- Identificador técnico del modelo.
- Proveedor del modelo.
- Ventana de contexto máxima.
- Estimación de tokens utilizados en el contexto de la conversación actual.
- Capacidad de contexto restante estimada.
- Límite máximo de tokens de salida.
- Porcentaje de utilización de la ventana de contexto.

Incluir una barra de progreso para visualizar la ocupación estimada del contexto.

Diferenciar claramente el consumo acumulado de la sesión del tamaño del contexto enviado al modelo en cada petición.

No calcular la capacidad restante del contexto restando directamente los tokens acumulados de la sesión.

### Bloque C. Límites y disponibilidad de la API

Diseñar tarjetas de monitorización para los siguientes límites, cuando estén disponibles:

- Tokens por minuto (TPM).
- Tokens por día (TPD).
- Peticiones por minuto (RPM).
- Peticiones por día (RPD).

Para cada límite mostrar:

- Límite máximo.
- Consumo actual.
- Capacidad restante.
- Porcentaje de utilización.
- Barra de progreso.
- Tiempo restante hasta el reinicio del límite, cuando esté disponible.

Ejemplo visual con datos exclusivamente simulados:

Tokens por minuto

4.250 / 6.000 tokens

70,8% utilizado

1.750 tokens disponibles

Reinicio: 24 segundos

Utilizar los siguientes colores en las barras de utilización:

- Verde: inferior al 70%.
- Amarillo: entre el 70% y menos del 90%.
- Rojo: igual o superior al 90%.

Los límites deben depender del modelo seleccionado y de las restricciones de la cuenta del proveedor.

Cuando una métrica no esté disponible, mostrar «N/D» en lugar de inventar un valor.

### Bloque D. Rendimiento del modelo

Mostrar:

- Tiempo de respuesta de la última petición.
- Tiempo medio de respuesta durante la sesión.
- Velocidad de generación en tokens por segundo.
- Tokens de entrada de la última petición.
- Tokens de salida de la última petición.
- Tokens totales de la última petición.
- Estado de la última petición.

Incluir un gráfico compacto de evolución del tiempo de respuesta durante las últimas peticiones.

## 7. Selector de modelos

Incluir un selector desplegable que permita visualizar diferentes modelos de inteligencia artificial.

Cada opción deberá estar preparada para mostrar:

- Nombre del modelo.
- Identificador técnico.
- Proveedor.
- Ventana de contexto.
- Capacidad máxima de salida.

Al seleccionar otro modelo, actualizar visualmente las características y los límites simulados correspondientes.

Utilizar modelos ficticios o ejemplos claramente identificados como simulados. No asumir que determinados modelos están disponibles actualmente en Groq.

La lista real de modelos se configurará posteriormente durante la integración con la API.

## 8. Arquitectura de componentes

Organizar el proyecto mediante componentes funcionales, reutilizables y con una responsabilidad claramente definida.

Utilizar como referencia la siguiente estructura, adaptándola cuando sea necesario:

    app/
        layout.tsx
        page.tsx
        globals.css

    components/
        layout/
            Header.tsx

        chat/
            ChatPanel.tsx
            MessageList.tsx
            ChatMessage.tsx
            ChatInput.tsx
            LoadingIndicator.tsx
            EmptyChat.tsx
            ClearChatDialog.tsx

        dashboard/
            MetricsDashboard.tsx
            SessionMetrics.tsx
            ModelMetrics.tsx
            RateLimitMetrics.tsx
            PerformanceMetrics.tsx

        models/
            ModelSelector.tsx

        ui/
            MetricCard.tsx
            ProgressBar.tsx
            StatusIndicator.tsx
            ErrorMessage.tsx

    types/
        chat.ts
        model.ts
        metrics.ts

    data/
        mockData.ts

### Principios de arquitectura

- Separación entre presentación, datos y lógica.
- Componentes pequeños y reutilizables.
- Interfaces TypeScript para las propiedades de los componentes.
- Datos simulados centralizados en un único módulo.
- Evitar duplicación de código.
- Evitar componentes monolíticos.
- Utilizar Server Components por defecto y Client Components cuando se necesite interactividad.
- Mantener una arquitectura sencilla y fácil de ampliar.

## 9. Datos simulados

Generar datos de demostración para visualizar correctamente todos los componentes.

Incluir:

- Una conversación de ejemplo.
- Diferentes modelos ficticios.
- Consumo acumulado de tokens.
- Métricas de la última petición.
- Límites de utilización.
- Capacidad de contexto.
- Historial de tiempos de respuesta.
- Estados de carga y error.

Identificar claramente los datos simulados mediante un indicador «Demo Mode».

No presentar los límites simulados como información real de Groq.

## 10. Diseño responsive y accesibilidad

### Escritorio

- Conversación y dashboard visibles simultáneamente.
- Cabecera superior.
- Panel de monitorización organizado verticalmente.
- Campo de entrada accesible desde la parte inferior del chat.

### Tablet

- Adaptación proporcional de los paneles.
- Posibilidad de contraer el dashboard.

### Móvil

- Conversación como vista principal.
- Acceso al dashboard mediante pestaña o panel desplegable.
- Campo de entrada fácilmente accesible.
- Sin desbordamiento horizontal.

### Accesibilidad

- Contraste adecuado entre texto y fondo.
- Etiquetas accesibles para los controles.
- Navegación mediante teclado.
- Estados de foco visibles.
- No utilizar exclusivamente colores para comunicar alertas o estados.

## 11. Restricciones de implementación

En esta fase:

- No conectar la aplicación con la API de Groq.
- No utilizar SDK de inteligencia artificial.
- No realizar peticiones a servicios externos.
- No incluir claves API ni credenciales.
- No implementar autenticación.
- No implementar bases de datos.
- No implementar persistencia mediante localStorage.
- No implementar todavía Route Handlers ni endpoints de backend.
- No implementar lógica real de contabilización de tokens.
- No añadir funcionalidades ajenas a las descritas.

Permitir únicamente las interacciones locales necesarias para demostrar el funcionamiento visual de los componentes, utilizando datos simulados.

La integración real se desarrollará posteriormente mediante `fetch`, `async/await`, `useState`, `useEffect`, `localStorage` y un Route Handler de Next.js que protegerá las credenciales de Groq.

## 12. Resultado esperado

Generar un proyecto Next.js completo, funcional, exportable y ejecutable localmente mediante:

    npm install
    npm run dev

El resultado debe ser una interfaz profesional de chat y monitorización de modelos de inteligencia artificial, con componentes reutilizables y una estructura preparada para incorporar posteriormente la lógica de negocio.

Priorizar la claridad, la mantenibilidad, la simplicidad arquitectónica y la correcta diferenciación entre consumo de sesión, capacidad del modelo y límites de la API.