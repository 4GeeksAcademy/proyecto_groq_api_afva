# Groq AI Chat — Frontend Design

## 1. Descripción

Propuesta inicial de interfaz visual para Groq AI Chat & Observability Dashboard, generada mediante v0 de Vercel.

El objetivo de esta interfaz es proporcionar una base visual y estructural para el desarrollo de una aplicación de chat conversacional integrada con la API de Groq, incluyendo un dashboard de monitorización del consumo, capacidad y rendimiento de modelos de inteligencia artificial.

Esta versión corresponde a la fase de diseño y prototipado del proyecto.

## 2. Objetivos del diseño

- Proporcionar una experiencia de chat intuitiva y funcional.
- Facilitar la visualización del consumo de tokens.
- Monitorizar la capacidad del modelo seleccionado.
- Visualizar los límites de utilización de la API.
- Facilitar la interpretación de las métricas de rendimiento.
- Proporcionar una interfaz responsive, modular y reutilizable.
- Separar la presentación visual de la lógica de negocio.

## 3. Stack tecnológico previsto

| Tecnología | Finalidad |
|---|---|
| v0 | Generación del prototipo visual |
| Next.js | Framework de desarrollo |
| React | Componentes de interfaz |
| TypeScript | Tipado de datos y componentes |
| Tailwind CSS | Diseño y estilos |
| Lucide React | Iconografía, cuando sea necesaria |

Las versiones y dependencias definitivas deberán verificarse en el archivo `package.json` generado por v0.

## 4. Estructura funcional de la interfaz

### 4.1. Cabecera

- Identidad visual de la aplicación.
- Selector del modelo de inteligencia artificial.
- Indicador de conexión con la API.
- Indicador del modo de demostración.

### 4.2. Panel de conversación

- Historial de mensajes.
- Diferenciación visual entre usuario y asistente.
- Campo de entrada de mensajes.
- Botón de envío.
- Indicador de carga.
- Visualización de errores.
- Eliminación de la conversación.
- Estado inicial sin mensajes.

### 4.3. Dashboard de monitorización

El dashboard se divide conceptualmente en cuatro bloques.

#### A. Consumo acumulado de la sesión

- Prompt tokens.
- Completion tokens.
- Total tokens.
- Número de peticiones.
- Distribución del consumo de tokens.

#### B. Capacidad del modelo

- Nombre e identificador del modelo activo.
- Proveedor.
- Ventana de contexto máxima.
- Utilización estimada del contexto.
- Capacidad de contexto restante.
- Límite máximo de tokens de salida.

#### C. Límites de la API

- Tokens por minuto (TPM).
- Tokens por día (TPD).
- Peticiones por minuto (RPM).
- Peticiones por día (RPD).
- Capacidad restante.
- Porcentaje de utilización.
- Tiempo hasta el reinicio del límite.

Las métricas dependerán de la disponibilidad de información proporcionada por Groq.

#### D. Rendimiento

- Tiempo de respuesta de la última petición.
- Tiempo medio de respuesta.
- Velocidad de generación en tokens por segundo.
- Consumo de tokens de la última petición.
- Evolución de los tiempos de respuesta.
- Estado de las peticiones.

## 5. Sistema de diseño

### Identidad visual

- Estética tecnológica, profesional y minimalista.
- Tema oscuro.
- Fondos azul grisáceo.
- Acentos en azul, naranja y verde.
- Tarjetas de métricas con jerarquía visual clara.
- Iconografía consistente.

### Indicadores de utilización

| Utilización | Color | Estado |
|---|---|---|
| Inferior al 70% | Verde | Normal |
| Desde el 70% hasta menos del 90% | Amarillo | Advertencia |
| Igual o superior al 90% | Rojo | Crítico |

Los indicadores deberán incluir información textual y numérica para evitar depender exclusivamente del color.

### Diseño responsive

- Escritorio: panel de conversación y dashboard simultáneos.
- Tablet: distribución adaptable y panel de métricas contraíble.
- Móvil: conversación como vista principal y acceso independiente a las métricas.

## 6. Arquitectura conceptual de componentes

La interfaz se organizará siguiendo el principio de responsabilidad única.

| Grupo | Responsabilidad |
|---|---|
| Layout | Cabecera y distribución general |
| Chat | Mensajes, entrada de texto y estados de conversación |
| Dashboard | Visualización de métricas |
| Models | Selección y características del modelo |
| UI | Componentes visuales reutilizables |
| Types | Interfaces y estructuras TypeScript |
| Data | Datos simulados del prototipo |

La estructura definitiva de archivos deberá verificarse tras revisar el código exportado por v0.

## 7. Datos simulados

Durante la fase de prototipado, los datos utilizados para representar mensajes, modelos, métricas y límites serán simulados.

Estos datos tienen como finalidad validar:

- La distribución visual.
- La legibilidad de las métricas.
- Los estados de la interfaz.
- El comportamiento responsive.
- La reutilización de componentes.

Los datos simulados no representan los límites reales de Groq ni garantizan la disponibilidad de los modelos mostrados.

## 8. Principios de monitorización

La aplicación deberá diferenciar tres conceptos independientes:

### Consumo acumulado de la sesión

Suma de los tokens consumidos en todas las peticiones realizadas durante la sesión.

### Capacidad de contexto

Cantidad máxima de tokens que puede procesar el modelo en una petición, considerando las restricciones de entrada y salida correspondientes.

### Límites de utilización de la API

Restricciones de consumo y frecuencia establecidas por el proveedor para un modelo y una cuenta determinados.

No se deberá calcular la capacidad de contexto restante utilizando directamente el consumo acumulado de la sesión.

## 9. Alcance del prototipo

El prototipo está destinado exclusivamente a servir como referencia visual y estructural.

Quedan fuera del alcance de esta fase:

- Integración real con Groq.
- Gestión de credenciales.
- Peticiones HTTP reales.
- Persistencia mediante localStorage.
- Contabilización real de tokens.
- Monitorización real de límites.
- Autenticación.
- Bases de datos.
- Lógica de negocio definitiva.

Estas funcionalidades se implementarán posteriormente en la aplicación principal.

## 10. Criterios para la integración

Durante la incorporación del prototipo al proyecto principal se deberá:

1. Revisar la estructura y las dependencias generadas.
2. Identificar los componentes reutilizables.
3. Mantener la identidad visual del diseño.
4. Eliminar dependencias y funcionalidades innecesarias.
5. Sustituir progresivamente los datos simulados por datos reales.
6. Centralizar los tipos y estructuras de datos.
7. Implementar la lógica de negocio de forma independiente de la presentación.
8. Validar el comportamiento responsive.
9. Mostrar «N/D» cuando una métrica real no esté disponible.

## 11. Estado del desarrollo

- [x] Definición de los requisitos visuales.
- [x] Elaboración del prompt de generación.
- [x] Generación del prototipo mediante v0.
- [ ] Revisión del código generado.
- [ ] Validación de dependencias.
- [ ] Validación visual y responsive.
- [ ] Integración con la aplicación principal.
- [ ] Sustitución de datos simulados por datos reales.

## 12. Referencias

- [v0](https://v0.app/)
- [Groq Console](https://console.groq.com/)
- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)