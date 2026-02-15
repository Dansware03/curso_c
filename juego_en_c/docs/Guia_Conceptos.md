# Guía de Conceptos y Replicación: Juego 4 en Línea en C

Esta guía está diseñada para ayudarte a entender y reconstruir el juego de 4 en Línea (Connect 4) utilizando el lenguaje de programación C. No se requiere experiencia avanzada, pero sí familiaridad con conceptos básicos.

## Conceptos Clave a Estudiar

Para entender y escribir este código, necesitas dominar los siguientes temas de C:

### 1. Arreglos Bidimensionales (Matrices)
El tablero de juego es una cuadrícula de filas y columnas. En C, esto se representa como una matriz:
```c
char tablero[10][10];
```
Imagina esto como una tabla de Excel donde cada celda guarda un carácter ('X', 'O', o '.').

### 2. Bucles (Loops)
Usarás `for` loops extensivamente para:
- Inicializar el tablero (llenarlo de vacíos).
- Imprimir el tablero (recorrer filas y columnas).
- Verificar condiciones de victoria (buscar patrones repetidos).

### 3. Condicionales (If/Else)
Son vitales para la lógica del juego:
- **Validación**: "¿Es la columna válida?", "¿Está la columna llena?".
- **Turnos**: "Si es turno del jugador 1, usa 'X', sino 'O'".
- **Victoria**: "Si hay 4 fichas iguales seguidas, termina el juego".

### 4. Funciones
Dividir el problema en partes pequeñas hace que sea más fácil de programar. En lugar de escribir todo en el `main`, creamos funciones específicas como `imprimirTablero()` o `verificarGanador()`.

---

## Guía Paso a Paso para Replicar el Proyecto

Sigue estos pasos para escribir el juego desde cero:

### Paso 1: Configuración Inicial
Crea un archivo nuevo `main.c`. Incluye las librerías estándar y define las constantes.
- `stdio.h` para entrada/salida.
- `stdlib.h` para funciones como `system("cls")`.
- Define `FILAS` y `COLUMNAS` como 10.

### Paso 2: El Tablero
1. Crea la función `inicializarTablero` que use dos bucles `for` anidados para llenar la matriz con puntos `.` (o espacios).
2. Crea la función `imprimirTablero` que también use bucles anidados para mostrar la matriz en pantalla. Agrega líneas divisorias `|` y `-` para que parezca una rejilla real.

### Paso 3: Mecánica de Juego (Input y Gravedad)
1. En el `main`, crea un bucle `while` que se repita hasta que el juego termine.
2. Pide al usuario un número de columna.
3. Crea la función `realizarMovimiento`. Esta es crucial:
   - Debe recorrer la columna elegida **de abajo hacia arriba** (desde `FILAS-1` hasta `0`).
   - Si encuentra un espacio vacío (`.`), pone la ficha ahí y se detiene (break/return).
   - Esto simula la gravedad: la ficha cae hasta el fondo o hasta chocar con otra.

### Paso 4: Detección de Victoria
Esta es la parte más compleja. Necesitas la función `verificarGanador`.
Debes revisar cuatro casos:
1. **Horizontal**: `tablero[i][j] == ficha` Y las 3 siguientes a la derecha también son iguales.
2. **Vertical**: `tablero[i][j] == ficha` Y las 3 siguientes abajo también son iguales.
3. **Diagonal Principal**: `tablero[i][j]` Y las 3 siguientes en diagonal (i+1, j+1...) son iguales.
4. **Diagonal Inversa**: `tablero[i][j]` Y las 3 siguientes en diagonal inversa (i+1, j-1...) son iguales.

Cuidado con los bordes del arreglo para no acceder a memoria inválida (por ejemplo, no busques 4 a la derecha si estás en la última columna).

### Paso 5: Uniendo Todo
1. En el `main`, alterna una variable `turno` entre 1 y 2.
2. Llama a `imprimirTablero`, luego pide el movimiento, luego valida si ganó.
3. Si alguien gana, felicítalo y rompe el bucle.
4. Si el tablero se llena, declara empate.

¡Y listo! Con estos pasos tendrás un juego funcional de 4 en Línea.
