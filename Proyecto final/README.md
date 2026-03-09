# Calculadora de Determinantes - Documentación

## 📋 Descripción del Proyecto

Calculadora interactiva para calcular y multiplicar determinantes de matrices de cualquier tamaño (2×2, 3×3, 4×4, 5×5), diseñada como proyecto para la materia de Álgebra Lineal.

## 🧮 Teoría Matemática

### ¿Qué es un Determinante?

El determinante es un número real asociado a una matriz cuadrada que tiene aplicaciones importantes en:
- Resolución de sistemas de ecuaciones lineales
- Cálculo del área/volumen de transformaciones
- Inversión de matrices
- Cambio de variables en integrales

### Métodos de Cálculo según Tamaño

#### 1. Determinante de una Matriz 2×2
Para una matriz:
```
| a  b |
| c  d |
```
**Fórmula:** det = ad - bc

#### 2. Determinante de una Matriz 3×3 (Regla de Sarrus)
Para una matriz:
```
| a  b  c |
| d  e  f |
| g  h  i |
```
**Fórmula:** det = (aei + bfg + cdh) - (ceg + afh + bdi)

#### 3. Determinante de Matrices 4×4 y 5×5 (Expansión por Cofactores)
Para matrices más grandes se utiliza la expansión por cofactores:
```
det(A) = Σ((-1)^(i+j) × a[i,j] × det(M[i,j]))
```
Donde M[i,j] es la matriz menor obtenida al eliminar la fila i y columna j.

## 💻 Características de la Aplicación

### 1. **Interfaz de Usuario**
- Selector de tamaño de matriz (2×2, 3×3, 4×4, 5×5)
- Entrada visual de matrices dinámicas
- Cálculo en tiempo real
- Resultado inmediato de determinantes y su multiplicación

### 2. **Funcionalidades**
- ✅ Seleccionar tamaño de matriz
- ✅ Agregar múltiples matrices del mismo tamaño
- ✅ Calcular determinante automáticamente (cualquier tamaño)
- ✅ Multiplicar todos los determinantes
- ✅ Eliminar matrices individuales
- ✅ Limpiar todo

### 3. **Especificaciones Técnicas**
- Soporta matrices: 2×2, 3×3, 4×4 y 5×5
- Algoritmos optimizados para cada tamaño
- Redondeo a 2 decimales
- Soporta números positivos, negativos y decimales
- Valores por defecto: 0 si no se ingresa nada
- Cálculo en tiempo real sin necesidad de botón "calcular"

## 📊 Ejemplos de Uso

### Ejemplo 1: Matriz 2×2
```
| 4  7 |
| 2  6 |
```
**Cálculo:** det = (4×6) - (7×2) = 24 - 14 = **10**

### Ejemplo 2: Matriz 3×3
```
| 2  1  3 |
| 0  4  1 |
| 1  2  5 |
```
**Cálculo del determinante (Regla de Sarrus):**
- Positivos: (2×4×5) + (1×1×1) + (3×0×2) = 40 + 1 + 0 = 41
- Negativos: (3×4×1) + (2×1×2) + (1×0×5) = 12 + 4 + 0 = 16
- **det = 41 - 16 = 25**

### Ejemplo 3: Multiplicación de Determinantes
Con det₁ = 10 (matriz 2×2) y det₂ = 25 (matriz 3×3):
```
det₁ × det₂ = 10 × 25 = 250
```

## 🚀 Cómo Usar la Aplicación

1. **Abrir el archivo:** Abre `index.html` en tu navegador web
2. **Ingresar datos:** Completa los 9 campos de cada matriz con los valores deseados
3. **Ver resultados:** Los determinantes se calculan automáticamente
4. **Agregar más matrices:** Haz clic en "+ Agregar Matriz" para calcular más determinantes
5. **Ver la multiplicación:** En la sección "Resultados" verás el producto de todos los determinantes

## 📁 Estructura de Archivos

```
Proyecto final/
├── index.html      # Estructura HTML de la aplicación
├── style.css       # Estilos y diseño responsivo
├── script.js       # Lógica de cálculo y funcionalidades
└── README.md       # Esta documentación
```

## 🔧 Funciones Principales del Script

### Funciones de Cálculo

#### `calcularDeterminante2x2(matriz)`
Calcula el determinante de una matriz 2×2 usando la fórmula directa ad - bc.

#### `calcularDeterminante3x3(matriz)`
Calcula el determinante de una matriz 3×3 usando la Regla de Sarrus.

#### `calcularDeterminanteRecursivo(matriz)`
Calcula el determinante de matrices 4×4 y 5×5 usando expansión por cofactores.

#### `calcularDeterminante(matriz)`
Función wrapper que selecciona el método apropiado según el tamaño.

### Funciones de Interfaz

#### `cambiarTamañoMatriz()`
Cambia el tamaño de las matrices y reinicia la calculadora.

#### `agregarMatriz()`
Agrega una nueva matriz con los campos listos para ingresar datos.

#### `removerMatriz(matrizId)`
Elimina una matriz específica del formulario.

#### `actualizarResultados()`
Recalcula todos los determinantes y su multiplicación en tiempo real.

## 🎨 Diseño Visual

- **Colores:** Gradiente púrpura moderno
- **Tipografía:** Segoe UI moderna
- **Layout:** Responsive (funciona en móviles, tablets y desktop)
- **Animaciones:** Suave transiciones y efectos hover

## 📚 Conceptos de Álgebra Lineal Aplicados

1. **Matrices y Operaciones**: Manipulación de datos matriciales
2. **Determinantes**: Cálculo usando la Regla de Sarrus
3. **Propiedades de Determinantes**:
   - det(A × B) = det(A) × det(B)
   - det(A) ≠ 0 → A es invertible
   - det(A) = 0 → A es singular

## 📝 Notas Importantes

- Los cálculos se redondean a 2 decimales para mejor visualización
- La aplicación funciona completamente en el navegador (sin servidor necesario)
- No se guardan datos permanentemente (se limpian al recargar la página)

## 👨‍💻 Desarrollo

Desarrollado como proyecto académico para álgebra lineal.
Lenguajes utilizados: HTML, CSS, JavaScript

---

**Versión:** 1.0  
**Última actualización:** 2026
