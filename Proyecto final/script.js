/**
 * CALCULADORA DE DETERMINANTES - MÚLTIPLES TAMAÑOS
 * Proyecto de Álgebra Lineal
 * 
 * Características:
 * - Calcula determinantes de matrices 2×2, 3×3, 4×4 y 5×5
 * - Multiplica determinantes de múltiples matrices
 * - Interfaz interactiva y responsiva
 */

// Variables globales
let matrizCount = 0;
let matrizSize = 3;

/**
 * Calcula el determinante de una matriz 2×2
 * Fórmula: det = ad - bc
 */
function calcularDeterminante2x2(matriz) {
    const a = parseFloat(matriz[0][0]) || 0;
    const b = parseFloat(matriz[0][1]) || 0;
    const c = parseFloat(matriz[1][0]) || 0;
    const d = parseFloat(matriz[1][1]) || 0;

    const det = (a * d) - (b * c);
    return Math.round(det * 100) / 100;
}

/**
 * Calcula el determinante de una matriz 3×3 usando la Regla de Sarrus
 * 
 * Fórmula de Sarrus para matriz [[a, b, c], [d, e, f], [g, h, i]]:
 * det = aei + bfg + cdh - ceg - afh - bdi
 * 
 * @param {Array<Array<number>>} matriz - Matriz 3×3
 * @returns {number} El determinante
 */
function calcularDeterminante3x3(matriz) {
    const a = parseFloat(matriz[0][0]) || 0;
    const b = parseFloat(matriz[0][1]) || 0;
    const c = parseFloat(matriz[0][2]) || 0;
    const d = parseFloat(matriz[1][0]) || 0;
    const e = parseFloat(matriz[1][1]) || 0;
    const f = parseFloat(matriz[1][2]) || 0;
    const g = parseFloat(matriz[2][0]) || 0;
    const h = parseFloat(matriz[2][1]) || 0;
    const i = parseFloat(matriz[2][2]) || 0;

    const det = (a * e * i) + (b * f * g) + (c * d * h) 
              - (c * e * g) - (a * f * h) - (b * d * i);

    return Math.round(det * 100) / 100;
}

/**
 * Obtiene la matriz menor eliminando una fila y columna
 */
function obtenerMatrizMenor(matriz, fila, columna) {
    const n = matriz.length;
    const menor = [];
    
    for (let i = 0; i < n; i++) {
        if (i === fila) continue;
        const filaMenor = [];
        for (let j = 0; j < n; j++) {
            if (j === columna) continue;
            filaMenor.push(matriz[i][j]);
        }
        menor.push(filaMenor);
    }
    
    return menor;
}

/**
 * Calcula el determinante por expansión de cofactores (recursivo)
 * Funciona para cualquier tamaño de matriz
 */
function calcularDeterminanteRecursivo(matriz) {
    const n = matriz.length;
    
    if (n === 1) {
        return parseFloat(matriz[0][0]) || 0;
    }
    
    if (n === 2) {
        return calcularDeterminante2x2(matriz);
    }
    
    if (n === 3) {
        return calcularDeterminante3x3(matriz);
    }
    
    // Para 4×4 y 5×5 usar expansión de cofactores
    let det = 0;
    for (let j = 0; j < n; j++) {
        const elemento = parseFloat(matriz[0][j]) || 0;
        const cofactor = Math.pow(-1, j) * elemento;
        const menorDet = calcularDeterminanteRecursivo(obtenerMatrizMenor(matriz, 0, j));
        det += cofactor * menorDet;
    }
    
    return Math.round(det * 100) / 100;
}

/**
 * Calcula el determinante llamando a la función apropiada según tamaño
 */
function calcularDeterminante(matriz) {
    const n = matriz.length;
    
    if (n === 2) {
        return calcularDeterminante2x2(matriz);
    } else if (n === 3) {
        return calcularDeterminante3x3(matriz);
    } else {
        // Para 4×4 y 5×5
        return calcularDeterminanteRecursivo(matriz);
    }
}

/**
 * Obtiene los valores de una matriz desde los inputs
 */
function obtenerMatrizDelDOM(matrizId) {
    const matriz = [];
    for (let i = 0; i < matrizSize; i++) {
        const fila = [];
        for (let j = 0; j < matrizSize; j++) {
            const inputId = `matriz-${matrizId}-${i}-${j}`;
            const input = document.getElementById(inputId);
            if (input) {
                fila.push(parseFloat(input.value) || 0);
            }
        }
        if (fila.length === matrizSize) {
            matriz.push(fila);
        }
    }
    return matriz;
}

/**
 * Cambia el tamaño de las matrices
 */
function cambiarTamañoMatriz() {
    matrizSize = parseInt(document.getElementById('matrix-size').value);
    const container = document.getElementById('matrices-container');
    container.innerHTML = '';
    matrizCount = 0;
    agregarMatriz();
}

/**
 * Genera valores de ejemplo según el tamaño
 */
function generarValoresEjemplo(matrizId) {
    const ejemplos = {
        2: [
            [4, 7],
            [2, 6]
        ],
        3: [
            [2, 1, 3],
            [0, 4, 1],
            [1, 2, 5]
        ],
        4: [
            [1, 2, 3, 4],
            [5, 6, 7, 8],
            [9, 10, 11, 12],
            [13, 14, 15, 16]
        ],
        5: [
            [1, 0, 2, 0, 1],
            [0, 2, 1, 0, 0],
            [2, 1, 0, 3, 1],
            [0, 0, 3, 1, 2],
            [1, 0, 1, 2, 3]
        ]
    };
    
    const matriz = ejemplos[matrizSize];
    if (matrizId === 1 && matriz) {
        for (let i = 0; i < matrizSize; i++) {
            for (let j = 0; j < matrizSize; j++) {
                const inputId = `matriz-${matrizId}-${i}-${j}`;
                const input = document.getElementById(inputId);
                if (input) {
                    input.value = matriz[i][j];
                }
            }
        }
    }
}

/**
 * Agrega una nueva matriz al formulario
 */
function agregarMatriz() {
    matrizCount++;
    const container = document.getElementById('matrices-container');
    
    const matrizCard = document.createElement('div');
    matrizCard.className = 'matrix-card';
    matrizCard.id = `matrix-card-${matrizCount}`;
    
    let html = `
        <div class="matrix-card-header">
            <span class="matrix-title">Matriz ${matrizCount} (${matrizSize}×${matrizSize})</span>
            <button class="btn btn-remove" onclick="removerMatriz(${matrizCount})">× Eliminar</button>
        </div>
        <div class="matrix-grid size-${matrizSize}">
    `;
    
    // Crear inputs dinámicamente según el tamaño
    for (let i = 0; i < matrizSize; i++) {
        for (let j = 0; j < matrizSize; j++) {
            html += `
                <input 
                    type="number" 
                    class="matrix-input" 
                    id="matriz-${matrizCount}-${i}-${j}" 
                    placeholder="0"
                    step="0.01"
                    onchange="actualizarResultados()"
                    oninput="actualizarResultados()"
                >
            `;
        }
    }
    
    html += `
        </div>
        <div class="determinante-display">
            <div class="determinante-label">Determinante (det)</div>
            <div class="determinante-value" id="det-${matrizCount}">0</div>
        </div>
    `;
    
    matrizCard.innerHTML = html;
    container.appendChild(matrizCard);
    
    // Agregar valores de ejemplo
    generarValoresEjemplo(matrizCount);
    
    actualizarResultados();
}

/**
 * Remueve una matriz del formulario
 * @param {number} matrizId - ID de la matriz a remover
 */
function removerMatriz(matrizId) {
    const card = document.getElementById(`matrix-card-${matrizId}`);
    if (card) {
        card.remove();
        actualizarResultados();
    }
}

/**
 * Actualiza los resultados (determinantes y multiplicación)
 */
function actualizarResultados() {
    const determinantes = [];
    const determinantesListDiv = document.getElementById('determinantes-list');
    
    // Limpiar lista de determinantes
    determinantesListDiv.innerHTML = '';
    
    // Calcular determinante de cada matriz
    let tieneMatrices = false;
    for (let i = 1; i <= matrizCount; i++) {
        const card = document.getElementById(`matrix-card-${i}`);
        if (card) {
            tieneMatrices = true;
            const matriz = obtenerMatrizDelDOM(i);
            const det = calcularDeterminante(matriz);
            determinantes.push(det);
            
            // Actualizar display del determinante
            document.getElementById(`det-${i}`).textContent = det.toFixed(2);
            
            // Agregar a la lista de resultados
            const item = document.createElement('div');
            item.className = 'determinante-item';
            item.innerHTML = `
                <div class="determinante-item-label">Determinante Matriz ${i}</div>
                <div class="determinante-item-value">${det.toFixed(2)}</div>
            `;
            determinantesListDiv.appendChild(item);
        }
    }
    
    // Calcular multiplicación de determinantes
    const resultadoDiv = document.getElementById('resultado-multiplicacion');
    if (determinantes.length === 0) {
        resultadoDiv.innerHTML = '<span class="placeholder-text">-</span>';
    } else if (determinantes.length === 1) {
        const resultado = determinantes[0];
        resultadoDiv.textContent = resultado.toFixed(2);
    } else {
        const resultado = determinantes.reduce((acc, det) => acc * det, 1);
        resultadoDiv.textContent = resultado.toFixed(2);
    }
    
    if (!tieneMatrices) {
        determinantesListDiv.innerHTML = '<p class="placeholder">Los determinantes aparecerán aquí</p>';
    }
}

/**
 * Limpia todas las matrices y resultados
 */
function limpiarTodo() {
    const container = document.getElementById('matrices-container');
    container.innerHTML = '';
    matrizCount = 0;
    
    const resultadoDiv = document.getElementById('resultado-multiplicacion');
    resultadoDiv.innerHTML = '<span class="placeholder-text">-</span>';
    
    const determinantesListDiv = document.getElementById('determinantes-list');
    determinantesListDiv.innerHTML = '<p class="placeholder">Los determinantes aparecerán aquí</p>';
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    matrizSize = parseInt(document.getElementById('matrix-size').value);
    agregarMatriz();
});
