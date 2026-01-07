/**
 * APP.JS - Controlador principal de la aplicación
 * 
 * Este archivo orquesta el flujo principal de la aplicación,
 * gestiona eventos y coordina los diferentes módulos.
 */

class App {
    /**
     * Constructor de la aplicación
     */
    constructor() {
        console.log('App: Inicializando aplicación');
        this.historial = [];
        this.contadorLanzamientos = 0;
        this.init();
    }

    /**
     * Inicializa la aplicación configurando event listeners
     */
    init() {
        console.log('App: Configurando event listeners');
        
        // Botón de lanzar dado
        const btnLanzar = document.getElementById('btn-lanzar');
        if (btnLanzar) {
            btnLanzar.addEventListener('click', () => this.lanzarDadoIndividual());
        }
        
        // Botón de lanzar 5 veces
        const btnLanzar5 = document.getElementById('btn-lanzar-5');
        if (btnLanzar5) {
            btnLanzar5.addEventListener('click', () => this.lanzarDadoMultiple());
        }
        
        // Botón de limpiar
        const btnLimpiar = document.getElementById('btn-limpiar');
        if (btnLimpiar) {
            btnLimpiar.addEventListener('click', () => this.limpiarTodo());
        }
        
        // Mostrar mensaje de bienvenida
        setTimeout(() => {
            UI.mostrarAlerta(Config.MENSAJES.BIENVENIDA, 'info');
        }, 1000);
        
        console.log('App: Aplicación inicializada correctamente');
    }

    /**
     * Lanza un dado individualmente
     */
    lanzarDadoIndividual() {
        console.log('App: Lanzando dado individual');
        
        // Mostrar animación
        UI.mostrarAnimacionLanzamiento();
        
        // Deshabilitar botones durante el lanzamiento
        this.toggleBotones(false);
        
        // Simular el tiempo de lanzamiento
        setTimeout(() => {
            try {
                // Lanzar el dado
                const resultado = Calculos.lanzarDado();
                
                // Incrementar contador
                this.contadorLanzamientos++;
                
                // Agregar al historial
                this.historial.push(resultado);
                
                // Actualizar la interfaz
                UI.detenerAnimacionLanzamiento();
                UI.mostrarResultadoLanzamiento(resultado);
                UI.agregarAlHistorial(this.contadorLanzamientos, resultado);
                UI.actualizarEstadisticas(this.historial);
                
                // Mostrar mensaje de éxito
                UI.mostrarAlerta(Config.MENSAJES.LANZAMIENTO_EXITOSO, 'success');
                
                console.log(`App: Lanzamiento individual ${this.contadorLanzamientos} completado: ${resultado}`);
                
            } catch (error) {
                console.error('App: Error durante el lanzamiento individual:', error);
                UI.mostrarAlerta(Config.MENSAJES.ERROR, 'danger');
                UI.detenerAnimacionLanzamiento();
            } finally {
                // Rehabilitar botones
                this.toggleBotones(true);
            }
        }, 1000);
    }

    /**
     * Lanza el dado 5 veces consecutivas
     */
    lanzarDadoMultiple() {
        console.log('App: Lanzando dado 5 veces');
        
        // Mostrar animación
        UI.mostrarAnimacionLanzamiento();
        
        // Deshabilitar botones durante el lanzamiento
        this.toggleBotones(false);
        
        // Simular el tiempo de lanzamiento
        setTimeout(() => {
            try {
                // Realizar 5 lanzamientos
                const resultados = Calculos.lanzarDadoMultiple(Config.LANZAMIENTOS.CANTIDAD_POR_DEFECTO);
                
                // Mostrar resultados
                resultados.forEach((resultado, index) => {
                    // Incrementar contador
                    this.contadorLanzamientos++;
                    
                    // Agregar al historial
                    this.historial.push(resultado);
                    
                    // Agregar al historial en la interfaz
                    UI.agregarAlHistorial(this.contadorLanzamientos, resultado);
                });
                
                // Mostrar el último resultado
                const ultimoResultado = resultados[resultados.length - 1];
                UI.detenerAnimacionLanzamiento();
                UI.mostrarResultadoLanzamiento(ultimoResultado);
                UI.actualizarEstadisticas(this.historial);
                
                // Mostrar mensaje de éxito
                UI.mostrarAlerta(`Se realizaron ${resultados.length} lanzamientos exitosos`, 'success');
                
                console.log(`App: Lanzamientos múltiples completados: ${resultados}`);
                
            } catch (error) {
                console.error('App: Error durante los lanzamientos múltiples:', error);
                UI.mostrarAlerta(Config.MENSAJES.ERROR, 'danger');
                UI.detenerAnimacionLanzamiento();
            } finally {
                // Rehabilitar botones
                this.toggleBotones(true);
            }
        }, 1500);
    }

    /**
     * Limpia todo el historial y restablece la aplicación
     */
    limpiarTodo() {
        console.log('App: Limpiando toda la aplicación');
        
        this.historial = [];
        this.contadorLanzamientos = 0;
        UI.limpiarInterfaz();
    }

    /**
     * Habilita o deshabilita los botones de la aplicación
     * @param {boolean} habilitar - True para habilitar, false para deshabilitar
     */
    toggleBotones(habilitar) {
        const btnLanzar = document.getElementById('btn-lanzar');
        const btnLanzar5 = document.getElementById('btn-lanzar-5');
        const btnLimpiar = document.getElementById('btn-limpiar');
        
        if (btnLanzar) btnLanzar.disabled = !habilitar;
        if (btnLanzar5) btnLanzar5.disabled = !habilitar;
        if (btnLimpiar) btnLimpiar.disabled = !habilitar;
    }
}

// Inicializar la aplicación cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    console.log('App: DOM completamente cargado, iniciando aplicación');
    window.aplicacion = new App();
});

// Exportación para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = App;
}

console.log('App.js - Aplicación principal cargada correctamente');