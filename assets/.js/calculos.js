/**
 * CALCULOS.JS - Lógica de negocio y cálculos del proyecto
 * 
 * Este archivo contiene la función para lanzar el dado y cualquier otro cálculo.
 */

class Calculos {
    /**
     * Lanza un dado virtual de 6 caras
     * @returns {number} - Un número entero aleatorio entre 1 y 6
     */
    static lanzarDado() {
        console.log('Calculos: Lanzando dado...');
        
        // Generar un número aleatorio entre 1 y 6
        const resultado = Math.floor(Math.random() * Config.DADO.CARAS) + Config.DADO.VALOR_MINIMO;
        
        console.log(`Calculos: Resultado del lanzamiento: ${resultado}`);
        return resultado;
    }

    /**
     * Realiza múltiples lanzamientos de dado
     * @param {number} cantidad - Cantidad de lanzamientos a realizar
     * @returns {Array} - Array con los resultados de los lanzamientos
     */
    static lanzarDadoMultiple(cantidad) {
        console.log(`Calculos: Realizando ${cantidad} lanzamientos`);
        
        if (!Validaciones.esNumeroEntero(cantidad) || cantidad <= 0) {
            console.error('Calculos: Cantidad de lanzamientos inválida');
            return [];
        }
        
        const resultados = [];
        
        for (let i = 0; i < cantidad; i++) {
            resultados.push(this.lanzarDado());
        }
        
        console.log(`Calculos: Resultados de los ${cantidad} lanzamientos: [${resultados}]`);
        return resultados;
    }

    /**
     * Calcula la suma de un array de números
     * @param {Array} numeros - Array de números
     * @returns {number} - Suma de los números
     */
    static calcularSuma(numeros) {
        if (!Array.isArray(numeros)) {
            return 0;
        }
        
        const suma = numeros.reduce((acumulador, valor) => {
            return acumulador + (Validaciones.esNumeroEntero(valor) ? valor : 0);
        }, 0);
        
        console.log(`Calculos: Suma calculada: ${suma} para el array [${numeros}]`);
        return suma;
    }

    /**
     * Calcula el promedio de un array de números
     * @param {Array} numeros - Array de números
     * @returns {number} - Promedio de los números
     */
    static calcularPromedio(numeros) {
        if (!Array.isArray(numeros) || numeros.length === 0) {
            return 0;
        }
        
        const suma = this.calcularSuma(numeros);
        const promedio = suma / numeros.length;
        
        console.log(`Calculos: Promedio calculado: ${promedio} para el array [${numeros}]`);
        return promedio;
    }
}

// Exportación para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Calculos;
} else {
    // Para el navegador
    window.Calculos = Calculos;
}

console.log('Calculos.js - Módulo de cálculos cargado correctamente');