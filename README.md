# Explicación del Código: Juego 4 en Línea

Este documento detalla el funcionamiento del código fuente en `main.c` para el juego de 4 en Línea.

## Estructura General

El programa sigue una estructura modular, dividiendo las tareas en funciones específicas para mantener el código limpio y fácil de entender.

### Constantes Globales
Se definen constantes para facilitar cambios futuros (por ejemplo, cambiar el tamaño del tablero o los símbolos de los jugadores).

```c
#define FILAS 10       // Alto del tablero
#define COLUMNAS 10    // Ancho del tablero
#define VACIO '.'      // Carácter para casillas vacías
#define JUGADOR1 'X'   // Ficha del Jugador 1
#define JUGADOR2 'O'   // Ficha del Jugador 2
```

## Funciones Principales

### 1. `inicializarTablero`
Prepara el tablero al inicio del juego, llenando todas las casillas con el carácter `VACIO` ('.').

### 2. `imprimirTablero`
Muestra el estado actual del juego en la consola.
- Dibuja una cabecera con los números de las columnas (1-10).
- Recorre la matriz e imprime cada celda rodeada de barras `|` para dar forma a la cuadrícula.
- Imprime una línea inferior decorativa.

### 3. `realizarMovimiento`
Esta función es el corazón de la mecánica de "gravedad".
- **Entrada**: Recibe el índice de la columna seleccionada (0-9).
- **Proceso**: Recorre la columna desde abajo hacia arriba (`FILAS - 1` hasta `0`).
- **Acción**: Encuentra la primera casilla vacía y coloca la ficha del jugador actual.
- **Validación**: Si la columna está llena, retorna `0` (falso) para indicar que el movimiento no fue posible; de lo contrario retorna `1` (verdadero).

### 4. `verificarGanador`
Analiza el tablero completo después de cada turno para buscar 4 fichas consecutivas del mismo tipo. Verifica cuatro direcciones:
1. **Horizontal**: Revisa filas buscando `XXXX` o `OOOO`.
2. **Vertical**: Revisa columnas buscando secuencias verticales.
3. **Diagonal Principal**: Busca diagonales descendentes (izquierda a derecha).
4. **Diagonal Inversa**: Busca diagonales ascendentes (izquierda a derecha).

### 5. `tableroLleno`
Verifica si el juego ha terminado en empate.
- Revisa solo la primera fila (índice 0). Si no hay espacios vacíos en la parte superior de ninguna columna, significa que el tablero está totalmente lleno.

### 6. `main` (Función Principal)
Controla el flujo del juego:
1. Inicializa variables y el tablero.
2. Entra en un bucle `while` que continúa hasta que alguien gana o hay empate.
3. En cada iteración:
   - Limpia la pantalla y muestra el tablero.
   - Solicita al usuario una columna.
   - Valida que la entrada sea un número y esté en rango.
   - Llama a `realizarMovimiento`.
   - Si el movimiento es válido, verifica victoria o empate.
   - Alterna el turno entre Jugador 1 y Jugador 2.

## Conceptos Clave Utilizados
- **Matrices Bidimensionales**: `tablero[10][10]` para representar la rejilla.
- **Bucles Anidados**: `for` dentro de `for` para recorrer el tablero.
- **Lógica Booleana**: Uso de `if`, `else` y operadores lógicos (`&&`, `||`) para las reglas.
- **Entrada/Salida**: `printf` y `scanf` para interactuar con el usuario.

Esta implementación asegura que el juego sea robusto, no permita movimientos ilegales y detecte correctamente cualquier condición de victoria en un tablero expandido de 10x10.
