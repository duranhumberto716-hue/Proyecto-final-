# Métodos Matemáticos para Cálculo de Determinantes

## 📐 Algoritmos Utilizados

### 1. Determinante 2×2
**Método:** Fórmula directa
```
| a  b |        
| c  d |  = ad - bc
```

**Complejidad:** O(1)

**Ejemplo:**
```
| 4  7 |
| 2  6 | = (4 × 6) - (7 × 2) = 24 - 14 = 10
```

---

### 2. Determinante 3×3
**Método:** Regla de Sarrus

Para una matriz 3×3:
```
| a  b  c |
| d  e  f |
| g  h  i |
```

El determinante se calcula como:
```
det = (aei + bfg + cdh) - (ceg + afh + bdi)
```

**Visualización:**
```
Productos POSITIVOS (+):        Productos NEGATIVOS (-):
a·e·i (diagonal principal)      c·e·g
b·f·g (diagonal arriba)         a·f·h  
c·d·h (diagonal abajo)          b·d·i
```

**Complejidad:** O(1)

**Ejemplo:**
```
| 2  1  3 |
| 0  4  1 | 
| 1  2  5 |

Positivos: (2×4×5) + (1×1×1) + (3×0×2) = 40 + 1 + 0 = 41
Negativos: (3×4×1) + (2×1×2) + (1×0×5) = 12 + 4 + 0 = 16
det = 41 - 16 = 25
```

---

### 3. Determinante 4×4 y 5×5
**Método:** Expansión por Cofactores (método recursivo)

**Fórmula:**
```
det(A) = Σ((-1)^(i+j) × a[i,j] × det(M[i,j]))
```

Donde:
- `i` = índice de fila (expandimos por la primera fila: i=0)
- `j` = índice de columna
- `a[i,j]` = elemento de la matriz
- `M[i,j]` = matriz menor (matriz sin fila i y columna j)
- `det(M[i,j])` = determinante de la matriz menor

**Complejidad:** O(n!) donde n es el tamaño de la matriz

**Ejemplo para Matriz 4×4:**
```
| 1  2  3  4 |
| 5  6  7  8 |
| 9  10 11 12|
| 13 14 15 16|

Se expande por la primera fila:
det = 1×det(M₁) - 2×det(M₂) + 3×det(M₃) - 4×det(M₄)

Donde M₁, M₂, M₃, M₄ son matrices 3×3 menores.
Cada M se calcula recursivamente usando la Regla de Sarrus.
```

---

## 🔄 Optimizaciones Implementadas

1. **Selección de Algoritmo Óptimo**
   - Matriz 2×2 → Fórmula directa (más rápido)
   - Matriz 3×3 → Regla de Sarrus (específica y eficiente)
   - Matriz 4×4/5×5 → Expansión por cofactores (recursiva)

2. **Cálculo en Tiempo Real**
   - Los determinantes se actualizan mientras escribes
   - No hay necesidad de presionar un botón "Calcular"

3. **Redondeo Inteligente**
   - Se redondea a 2 decimales para mejor legibilidad
   - Se evitan errores de precisión floating-point

---

## 📊 Propiedades de Determinantes

### Propiedades Importantes

1. **det(A × B) = det(A) × det(B)**
   - La calculadora aplica esto al multiplicar múltiples determinantes

2. **det(A) ≠ 0 ↔ A es invertible**
   - Una matriz es invertible si su determinante es diferente de cero

3. **det(A) = 0 ↔ A es singular**
   - Filas o columnas linealmente dependientes

4. **det(A^T) = det(A)**
   - El determinante de una matriz es igual al de su transpuesta

5. **det(kA) = k^n × det(A)**
   - Si multiplicamos una matriz por un escalar k, el determinante se multiplica por k^n

---

## 🧪 Casos de Prueba

### Prueba 1: Matriz 2×2 (Determinante = 0)
```
| 2  4 |
| 1  2 | = (2×2) - (4×1) = 0 ✓ Matriz singular
```

### Prueba 2: Matriz 2×2 (Determinante ≠ 0)
```
| 3  8 |
| 4  6 | = (3×6) - (8×4) = 18 - 32 = -14 ✓ Matriz invertible
```

### Prueba 3: Matriz 3×3 (Determinante = 0)
```
| 1  2  3 |
| 2  4  6 | = 0 ✓ Matriz singular (filas proporcionales)
| 3  6  9 |
```

### Prueba 4: Matriz 3×3 (Determinante ≠ 0)
```
| 1  0  2 |
| 3  4  1 | = 18 - 17 = 1 ✓ Matriz invertible
| 2  1  3 |
```

---

## 🎯 Aplicaciones Prácticas

### 1. Resolución de Sistemas de Ecuaciones Lineales
- **Método de Cramer:** x = det(A_x)/det(A)
- Si det(A) ≠ 0, el sistema tiene solución única

### 2. Cálculo de Área/Volumen
- Área de paralelogramo = |det(A)| donde A contiene vectores
- Volumen de paralelepípedo = |det(A)| donde A contiene vectores 3D

### 3. Transformaciones Lineales
- El determinante indica el factor de escala de la transformación

### 4. Análisis de Invertibilidad
- Una matriz es invertible ⟺ det(A) ≠ 0

---

## 📈 Análisis de Complejidad

| Tamaño | Método | Complejidad | Tiempo Estimado |
|--------|--------|-------------|-----------------|
| 2×2 | Fórmula | O(1) | < 1ms |
| 3×3 | Sarrus | O(1) | < 1ms |
| 4×4 | Cofactores | O(4!) = O(24) | < 5ms |
| 5×5 | Cofactores | O(5!) = O(120) | < 50ms |

---

## 🔬 Referencias Matemáticas

- **Determinante (Wikipedia):** https://es.wikipedia.org/wiki/Determinante_(matemática)
- **Regla de Sarrus:** Método específico para matrices 3×3
- **Expansión de Cofactores:** Método general para cualquier tamaño
- **Álgebra Lineal:** Gilbert Strang, MIT

