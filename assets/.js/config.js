/**
 * CONFIG.JS - Configuración centralizada del proyecto
 * 
 * Este archivo contiene todas las constantes y configuraciones globales
 * para el proyecto del simulador de dados.
 */

// Configuración del sistema
const Config = {
    // Configuración de la aplicación
    APP_NAME: 'Simulador de Lanzamiento de Dados',
    APP_VERSION: '1.0.0',
    
    // Configuración del dado
    DADO: {
        CARAS: 6,
        VALOR_MINIMO: 1,
        VALOR_MAXIMO: 6
    },
    
    // Configuración de lanzamientos
    LANZAMIENTOS: {
        CANTIDAD_POR_DEFECTO: 5,
        HISTORIAL_MAXIMO: 10
    },
    
    // Mensajes del sistema
    MENSAJES: {
        BIENVENIDA: 'Bienvenido al simulador de lanzamiento de dados',
        LANZANDO: 'Lanzando el dado...',
        LANZAMIENTO_EXITOSO: 'Lanzamiento exitoso',
        HISTORIAL_LIMPIADO: 'Historial de lanzamientos limpiado',
        ERROR: 'Ocurrió un error durante el lanzamiento'
    },
    
    // Clases CSS para la interfaz
    CLASES: {
        DADO_GIRANDO: 'girando',
        DADO_SACUDIENDO: 'sacudiendo',
        LANZAMIENTO_ITEM: 'lanzamiento-item'
    }
};

// Exportación para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Config;
} else {
    // Para el navegador
    window.Config = Config;
}

// Log de inicialización
console.log(`${Config.APP_NAME} v${Config.APP_VERSION} - Configuración cargada`);