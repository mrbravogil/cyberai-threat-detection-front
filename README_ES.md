# cyberAI Threat Detection Dashboard — Frontend

Este repositorio contiene el frontend de cyberAI Threat Detection Dashboard, una aplicación web desarrollada como proyecto académico para la detección de posibles ataques en tráfico de red utilizando un modelo de machine learning.
La aplicación permite visualizar resultados de predicciones generadas por un modelo de IA, mostrando métricas, gráficos y alertas relacionadas con el análisis de flujos de red.

El frontend está desarrollado con:
- Angular
- TailwindCSS
- DaisyUI
- Chart.js 

## Arquitectura del proyecto

El sistema está compuesto por tres partes:

**Frontend** 

Aplicación web desarrollada en Angular encargada de la visualización de datos y la interacción con el usuario.

**Backend**  
**API REST** desarrollada con Spring Boot que gestiona:

- Autenticación de usuarios
- Procesamiento de datasets CSV
- Ejecución del modelo de predicción
- Almacenamiento de resultados

**Servicio de Inferencia de Datos** con FastAPI que gestiona:

- Ejecución del modelo de machine learning
- Envio de datos de predicción a la API


## Backend del proyecto

Descarga el repositorio: [cyberAI Backend](https://github.com/mrbravogil/cyberai-threat-detection-backend).

## Requisitos

- Node.js
- Angular CLI

## Instalación

Clona el repositorio:

```bash
git clone https://github.com/mrbravogil/cyberai-threat-detection-front.git
```

Instala las dependencias:

```bash
npm install
```

## Ejecución del proyecto

Inicia el servidor:

```bash
ng serve
```

La aplicación estará disponible en: *http://localhost:4200*

## Ejecución completa del sistema

Para utilizar todas las funcionalidades de la aplicación:
1. Clona y ejecuta el backend del proyecto
2. Asegúrate de que la API esté disponible
3. Inicia el frontend con `ng serve`
4. Dirigete a la página Docs

El frontend se conectará automáticamente a la API para:
- Autenticación de usuarios
- Subida de datasets
- Obtención de predicciones
- Visualización de resultados

## Dataset de prueba

El proyecto incluye un dataset de ejemplo que puede utilizarse para probar el sistema.

Este archivo permite generar predicciones sin necesidad de disponer de datos propios de tráfico de red.

## Nota

Este proyecto ha sido desarrollado como parte de un Trabajo de Fin de Máster (TFM) por **María Rosa Bravo Gil** con fines académicos y de demostración.