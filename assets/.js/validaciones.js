/**
 * VALIDACIONES.JS - Capa de validación del proyecto
 * 
 * Este archivo contiene funciones de validación (aunque en este proyecto
 * no se requieren muchas validaciones, mantenemos la estructura modular).
 */

class Validaciones {
    /**
     * Valida si un valor es un número entero
     * @param {any} valor - Valor a validar
     * @returns {boolean} - True si es un número entero, false en caso contrario
     */
    static esNumeroEntero(valor) {
        if (valor === null || valor === undefined) {
            return false;
        }
        
        return Number.isInteger(Number(valor));
    }

    /**
     * Valida si un número está dentro de un rango
     * @param {number} numero - Número a validar
     * @param {number} min - Valor mínimo del rango
     * @param {number} max - Valor máximo del rango
     * @returns {boolean} - True si está dentro del rango, false en caso contrario
     */
    static estaEnRango(numero, min, max) {
        if (!this.esNumeroEntero(numero)) {
            return false;
        }
        
        return numero >= min && numero <= max;
    }

    /**
     * Formatea un número con la cantidad de decimales especificada
     * @param {number} numero - Número a formatear
     * @param {number} decimales - Cantidad de decimales (por defecto 2)
     * @returns {string} - Número formateado como string
     */
    static formatearNumero(numero, decimales = 2) {
        if (isNaN(numero)) {
            return 'Inválido';
        }
        
        return parseFloat(numero).toFixed(decimales);
    }
}

// Exportación para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Validaciones;
} else {
    // Para el navegador
    window.Validaciones = Validaciones;
}

console.log('Validaciones.js - Módulo de validaciones cargado correctamente');