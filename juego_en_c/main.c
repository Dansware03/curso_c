#include <stdio.h>
#include <stdlib.h>

// Constantes del juego
#define FILAS 10
#define COLUMNAS 10
#define VACIO '.'
#define JUGADOR1 'X'
#define JUGADOR2 'O'

// Prototipos de funciones
void inicializarTablero(char tablero[FILAS][COLUMNAS]);
void imprimirTablero(char tablero[FILAS][COLUMNAS]);
int realizarMovimiento(char tablero[FILAS][COLUMNAS], int columna, char ficha);
int verificarGanador(char tablero[FILAS][COLUMNAS], char ficha);
int tableroLleno(char tablero[FILAS][COLUMNAS]);
void limpiarPantalla();

int main() {
    char tablero[FILAS][COLUMNAS];
    int turno = 1; // 1 para Jugador 1, 2 para Jugador 2
    int juegoTerminado = 0;
    int columna;
    char fichaActual;
    int movimientos = 0;

    inicializarTablero(tablero);

    printf("Bienvenido al Juego 4 en Linea (10x10)\n");
    printf("Jugador 1: %c\n", JUGADOR1);
    printf("Jugador 2: %c\n", JUGADOR2);
    printf("Presione Enter para comenzar...");
    getchar();

    while (!juegoTerminado) {
        limpiarPantalla();
        imprimirTablero(tablero);

        if (turno == 1) {
            fichaActual = JUGADOR1;
            printf("\nTurno del JUGADOR 1 (%c)\n", fichaActual);
        } else {
            fichaActual = JUGADOR2;
            printf("\nTurno del JUGADOR 2 (%c)\n", fichaActual);
        }

        printf("Elige una columna (1-%d): ", COLUMNAS);
        if (scanf("%d", &columna) != 1) {
            // Limpiar buffer de entrada si no es un numero
            while (getchar() != '\n');
            columna = -1; // Valor invalido para forzar repeticion
        }

        // Ajustar a indice 0 (usuario ingresa 1-10)
        int colIndex = columna - 1;

        if (colIndex >= 0 && colIndex < COLUMNAS) {
            if (realizarMovimiento(tablero, colIndex, fichaActual)) {
                movimientos++;
                
                // Verificar victoria
                if (verificarGanador(tablero, fichaActual)) {
                    limpiarPantalla();
                    imprimirTablero(tablero);
                    printf("\n%c FELICIDADES! El JUGADOR %d (%c) ha ganado el juego! %c\n", 
                           (turno == 1 ? 'X' : 'O'), turno, fichaActual, (turno == 1 ? 'X' : 'O'));
                    juegoTerminado = 1;
                } 
                // Verificar empate
                else if (tableroLleno(tablero)) {
                    limpiarPantalla();
                    imprimirTablero(tablero);
                    printf("\nEl juego ha terminado en EMPATE. No hay mas movimientos posibles.\n");
                    juegoTerminado = 1;
                } 
                else {
                    // Cambiar turno
                    turno = (turno == 1) ? 2 : 1;
                }
            } else {
                printf("La columna %d esta llena. Intenta en otra.\n", columna);
                printf("Presione Enter para continuar...");
                while (getchar() != '\n'); getchar();
            }
        } else {
            printf("Columna invalida. Por favor ingresa un numero entre 1 y %d.\n", COLUMNAS);
            printf("Presione Enter para continuar...");
             while (getchar() != '\n'); getchar();
        }
    }

    printf("\nGracias por jugar!\n");
    return 0;
}

// Inicializa el tablero con el caracter VACIO
void inicializarTablero(char tablero[FILAS][COLUMNAS]) {
    for (int i = 0; i < FILAS; i++) {
        for (int j = 0; j < COLUMNAS; j++) {
            tablero[i][j] = VACIO;
        }
    }
}

// Muestra el estado actual del tablero
void imprimirTablero(char tablero[FILAS][COLUMNAS]) {
    printf("\n");
    // Imprimir numeros de columna
    printf(" ");
    for (int j = 1; j <= COLUMNAS; j++) {
        printf(" %2d ", j);
    }
    printf("\n");

    for (int i = 0; i < FILAS; i++) {
        printf(" |");
        for (int j = 0; j < COLUMNAS; j++) {
            printf(" %c |", tablero[i][j]);
        }
        printf("\n");
    }
    
    // Linea inferior
    printf(" ");
    for (int j = 0; j < COLUMNAS; j++) {
        printf("----");
    }
    printf("-\n");
}

// Intenta colocar una ficha en la columna indicada (con gravedad)
// Retorna 1 se tuvo exito, 0 si la columna esta llena
int realizarMovimiento(char tablero[FILAS][COLUMNAS], int columna, char ficha) {
    // Buscar desde la fila mas baja hacia arriba
    for (int i = FILAS - 1; i >= 0; i--) {
        if (tablero[i][columna] == VACIO) {
            tablero[i][columna] = ficha;
            return 1; // Movimiento exitoso
        }
    }
    return 0; // Columna llena
}

// Verifica si hay 4 fichas consecutivas del jugador
int verificarGanador(char tablero[FILAS][COLUMNAS], char ficha) {
    // Horizontal
    for (int i = 0; i < FILAS; i++) {
        for (int j = 0; j <= COLUMNAS - 4; j++) {
            if (tablero[i][j] == ficha && 
                tablero[i][j+1] == ficha && 
                tablero[i][j+2] == ficha && 
                tablero[i][j+3] == ficha) {
                return 1;
            }
        }
    }

    // Vertical
    for (int i = 0; i <= FILAS - 4; i++) {
        for (int j = 0; j < COLUMNAS; j++) {
            if (tablero[i][j] == ficha && 
                tablero[i+1][j] == ficha && 
                tablero[i+2][j] == ficha && 
                tablero[i+3][j] == ficha) {
                return 1;
            }
        }
    }

    // Diagonal Principal (pendiente negativa)
    for (int i = 0; i <= FILAS - 4; i++) {
        for (int j = 0; j <= COLUMNAS - 4; j++) {
            if (tablero[i][j] == ficha && 
                tablero[i+1][j+1] == ficha && 
                tablero[i+2][j+2] == ficha && 
                tablero[i+3][j+3] == ficha) {
                return 1;
            }
        }
    }

    // Diagonal Inversa (pendiente positiva)
    for (int i = 0; i <= FILAS - 4; i++) {
        for (int j = 3; j < COLUMNAS; j++) {
            if (tablero[i][j] == ficha && 
                tablero[i+1][j-1] == ficha && 
                tablero[i+2][j-2] == ficha && 
                tablero[i+3][j-3] == ficha) {
                return 1;
            }
        }
    }

    return 0; // No hay ganador
}

// Verifica si el tablero esta completamente lleno (empate)
int tableroLleno(char tablero[FILAS][COLUMNAS]) {
    for (int j = 0; j < COLUMNAS; j++) {
        // Si hay algun espacio vacio en la fila superior, no esta lleno
        if (tablero[0][j] == VACIO) {
            return 0;
        }
    }
    return 1;
}

// Limpia la consola
void limpiarPantalla() {
    #ifdef _WIN32
        system("cls");
    #else
        system("clear");
    #endif
}
