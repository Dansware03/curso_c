# Reglas del Juego: 4 en Línea (Connect 4)

El **4 en Línea** es un juego de estrategia para dos jugadores. El objetivo es ser el primero en formar una línea de cuatro fichas propias consecutivas.

## Componentes
- **Tablero**: Una cuadrícula de 10 filas por 10 columnas.
- **Fichas**:
  - **Jugador 1**: Utiliza fichas 'X'.
  - **Jugador 2**: Utiliza fichas 'O'.

## Objetivo
Conectar **4 fichas** del mismo tipo en cualquiera de las siguientes direcciones:
1. **Horizontal**: Una fila continua (ej. X-X-X-X).
2. **Vertical**: Una columna apilada.
3. **Diagonal**: Una línea inclinada (ascendente o descendente).

## Cómo Jugar

1. **Inicio**: El tablero comienza vacío.
2. **Turnos**: Los jugadores se alternan para realizar un movimiento. Comienza el Jugador 1.
3. **Movimiento**:
   - El jugador elige una columna válida (1 a 10).
   - La ficha "cae" hasta la posición más baja disponible en esa columna (efecto de gravedad).
   - No se puede colocar una ficha en una columna que ya está llena.
4. **Final del Juego**:
   - **Victoria**: Si un jugador logra alinear 4 fichas, gana inmediatamente.
   - **Empate**: Si el tablero se llena completamente y nadie ha formado una línea de 4, el juego termina en empate.

## Controles en el Programa
- El juego te pedirá que ingreses el número de la columna (1-10) donde quieres soltar tu ficha.
- Ingresa el número y presiona `Enter`.
- Si ingresas un número inválido o una columna llena, el juego te pedirá que intentes de nuevo.
