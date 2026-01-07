# Simulador de Lanzamiento de Dados

## Descripción
Aplicación web que simula el lanzamiento de un dado de 6 caras, permitiendo lanzamientos individuales o múltiples, con visualización del historial y estadísticas.

## Características
- **Lanzamiento individual** de un dado de 6 caras
- **Lanzamiento múltiple** (5 veces consecutivas)
- **Historial detallado** de todos los lanzamientos
- **Estadísticas** en tiempo real (total, suma, promedio)
- **Animaciones visuales** durante el lanzamiento
- **Interfaz responsive** con Bootstrap 5
- **Arquitectura modular** con separación de responsabilidades

## Estructura del Proyecto
proyecto-dados/
├── .vscode/ # Configuración de VS Code
├── assets/ # Recursos estáticos
│ ├── css/ # Estilos personalizados
│ ├── js/ # Módulos JavaScript
│ └── images/ # Imágenes y favicon
├── index.html # Página principal
└── README.md # Documentación

text

## Módulos JavaScript
1. **config.js** - Configuración centralizada de la aplicación
2. **validaciones.js** - Funciones de validación de datos
3. **calculos.js** - Lógica de negocio (lanzamiento de dados, cálculos)
4. **ui.js** - Manipulación de la interfaz de usuario
5. **app.js** - Controlador principal de la aplicación

## Cómo Usar
1. Abre `index.html` en un navegador web
2. Haz clic en "Lanzar Dado" para un lanzamiento individual
3. Haz clic en "Lanzar 5 Veces" para múltiples lanzamientos consecutivos
4. Observa el historial y las estadísticas que se actualizan en tiempo real
5. Usa "Limpiar" para restablecer la aplicación

## Algoritmo de Lanzamiento
El dado virtual utiliza la función `Math.random()` de JavaScript para generar números aleatorios entre 1 y 6. Cada lanzamiento es independiente y tiene igual probabilidad para cada cara.

## Requisitos
- Navegador web moderno (Chrome 90+, Firefox 88+, Safari 14+)
- Conexión a Internet para cargar Bootstrap y Font Awesome

## Tecnologías Utilizadas
- HTML5, CSS3, JavaScript ES6+
- Bootstrap 5.3.0 para estilos y componentes
- Font Awesome 6.4.0 para iconos
- CSS animations para efectos visuales

## Autor
Proyecto académico desarrollado como demostración de arquitectura modular en JavaScript.

## Licencia
Este proyecto es de uso educativo y académico.
