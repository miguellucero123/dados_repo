/**
 * UI.JS - Capa de presentación e interfaz de usuario
 * 
 * Este archivo contiene todas las funciones relacionadas con la interfaz de usuario,
 * manipulación del DOM y presentación de resultados.
 */

class UI {
    /**
     * Muestra el resultado de un lanzamiento en la interfaz
     * @param {number} resultado - Resultado del lanzamiento (1-6)
     */
    static mostrarResultadoLanzamiento(resultado) {
        console.log(`UI: Mostrando resultado del lanzamiento: ${resultado}`);
        
        const caraDado = document.getElementById('cara-dado');
        const numeroDado = document.getElementById('numero-dado');
        const resultadoLanzamiento = document.getElementById('resultado-lanzamiento');
        
        // Obtener icono correspondiente al número del dado
        const iconosDado = [
            'fas fa-dice-one',
            'fas fa-dice-two',
            'fas fa-dice-three',
            'fas fa-dice-four',
            'fas fa-dice-five',
            'fas fa-dice-six'
        ];
        
        // Actualizar el icono del dado
        caraDado.innerHTML = `<i class="${iconosDado[resultado - 1]} dice-face"></i>`;
        
        // Actualizar el número
        numeroDado.textContent = `Número: ${resultado}`;
        
        // Actualizar el mensaje
        resultadoLanzamiento.innerHTML = `
            <i class="fas fa-check-circle text-success me-2"></i>
            Lanzamiento exitoso
        `;
        
        // Aplicar animación de sacudida
        caraDado.classList.add(Config.CLASES.DADO_SACUDIENDO);
        setTimeout(() => {
            caraDado.classList.remove(Config.CLASES.DADO_SACUDIENDO);
        }, 500);
    }

    /**
     * Agrega un lanzamiento al historial
     * @param {number} lanzamiento - Número del lanzamiento (ej: 1, 2, 3...)
     * @param {number} resultado - Resultado del lanzamiento (1-6)
     */
    static agregarAlHistorial(lanzamiento, resultado) {
        console.log(`UI: Agregando lanzamiento ${lanzamiento} al historial: ${resultado}`);
        
        const historialContainer = document.getElementById('historial-lanzamientos');
        
        // Si es el primer lanzamiento, limpiar el mensaje inicial
        if (historialContainer.innerHTML.includes('No hay lanzamientos')) {
            historialContainer.innerHTML = '';
        }
        
        // Crear elemento para el lanzamiento
        const lanzamientoItem = document.createElement('div');
        lanzamientoItem.className = Config.CLASES.LANZAMIENTO_ITEM;
        
        // Obtener icono correspondiente
        const iconosDado = [
            'fas fa-dice-one',
            'fas fa-dice-two',
            'fas fa-dice-three',
            'fas fa-dice-four',
            'fas fa-dice-five',
            'fas fa-dice-six'
        ];
        
        lanzamientoItem.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <i class="${iconosDado[resultado - 1]} me-2"></i>
                    <strong>Lanzamiento ${lanzamiento}:</strong> 
                    <span class="badge bg-primary fs-6">${resultado}</span>
                </div>
                <small class="text-muted">${new Date().toLocaleTimeString()}</small>
            </div>
        `;
        
        // Agregar al inicio del historial
        historialContainer.insertBefore(lanzamientoItem, historialContainer.firstChild);
        
        // Limitar el historial a 10 elementos
        const items = historialContainer.getElementsByClassName(Config.CLASES.LANZAMIENTO_ITEM);
        if (items.length > Config.LANZAMIENTOS.HISTORIAL_MAXIMO) {
            historialContainer.removeChild(items[items.length - 1]);
        }
    }

    /**
     * Actualiza las estadísticas en la interfaz
     * @param {Array} historial - Array con todos los resultados
     */
    static actualizarEstadisticas(historial) {
        console.log(`UI: Actualizando estadísticas para ${historial.length} lanzamientos`);
        
        const totalLanzamientos = document.getElementById('total-lanzamientos');
        const sumaTotal = document.getElementById('suma-total');
        const promedio = document.getElementById('promedio');
        
        // Calcular estadísticas
        const total = historial.length;
        const suma = Calculos.calcularSuma(historial);
        const prom = Calculos.calcularPromedio(historial);
        
        // Actualizar la interfaz
        totalLanzamientos.textContent = total;
        sumaTotal.textContent = suma;
        promedio.textContent = Validaciones.formatearNumero(prom, 2);
    }

    /**
     * Muestra una animación de lanzamiento
     */
    static mostrarAnimacionLanzamiento() {
        console.log('UI: Mostrando animación de lanzamiento');
        
        const caraDado = document.getElementById('cara-dado');
        const resultadoLanzamiento = document.getElementById('resultado-lanzamiento');
        
        // Cambiar a icono de dado genérico
        caraDado.innerHTML = `<i class="fas fa-dice dice-face" style="color: #6c757d;"></i>`;
        
        // Aplicar animación de giro
        caraDado.classList.add(Config.CLASES.DADO_GIRANDO);
        
        // Actualizar mensaje
        resultadoLanzamiento.innerHTML = `
            <i class="fas fa-spinner fa-spin me-2"></i>
            ${Config.MENSAJES.LANZANDO}
        `;
    }

    /**
     * Detiene la animación de lanzamiento
     */
    static detenerAnimacionLanzamiento() {
        const caraDado = document.getElementById('cara-dado');
        caraDado.classList.remove(Config.CLASES.DADO_GIRANDO);
    }

    /**
     * Limpia la interfaz y el historial
     */
    static limpiarInterfaz() {
        console.log('UI: Limpiando interfaz');
        
        // Restablecer el dado
        const caraDado = document.getElementById('cara-dado');
        caraDado.innerHTML = `<i class="fas fa-dice" style="font-size: 8rem; color: #6c757d;"></i>`;
        
        // Restablecer el número
        document.getElementById('numero-dado').textContent = 'Número: -';
        
        // Restablecer el mensaje
        document.getElementById('resultado-lanzamiento').textContent = 'Presiona el botón para lanzar el dado';
        
        // Limpiar historial
        document.getElementById('historial-lanzamientos').innerHTML = 
            '<p class="text-muted">No hay lanzamientos registrados aún.</p>';
        
        // Restablecer estadísticas
        document.getElementById('total-lanzamientos').textContent = '0';
        document.getElementById('suma-total').textContent = '0';
        document.getElementById('promedio').textContent = '0.00';
        
        // Mostrar mensaje de confirmación
        this.mostrarAlerta(Config.MENSAJES.HISTORIAL_LIMPIADO, 'info');
    }

    /**
     * Muestra un mensaje de alerta en la interfaz
     * @param {string} mensaje - Mensaje a mostrar
     * @param {string} tipo - Tipo de alerta (success, danger, warning, info)
     */
    static mostrarAlerta(mensaje, tipo = 'info') {
        console.log(`UI: Mostrando alerta: ${mensaje}`);
        
        // Crear elemento de alerta
        const alertaDiv = document.createElement('div');
        alertaDiv.className = `alert alert-${tipo} alert-dismissible fade show`;
        alertaDiv.setAttribute('role', 'alert');
        
        alertaDiv.innerHTML = `
            <i class="fas fa-${tipo === 'success' ? 'check-circle' : tipo === 'danger' ? 'exclamation-triangle' : 'info-circle'} me-2"></i>
            ${mensaje}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        
        // Insertar al inicio del contenedor principal
        const container = document.querySelector('.container');
        container.insertBefore(alertaDiv, container.firstChild);
        
        // Auto-eliminar después de 5 segundos
        setTimeout(() => {
            if (alertaDiv.parentNode) {
                alertaDiv.remove();
            }
        }, 5000);
    }
}

// Exportación para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UI;
} else {
    // Para el navegador
    window.UI = UI;
}

console.log('UI.js - Módulo de interfaz de usuario cargado correctamente');