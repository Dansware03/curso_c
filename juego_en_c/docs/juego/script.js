// Datos del codigo y explicaciones
const codeData = [
    {
        line: 1,
        code: `<span class="keyword">#include</span> &lt;stdio.h&gt;`,
        explanation: "Incluye la librería estándar de entrada/salida. Necesaria para usar `printf` (mostrar texto) y `scanf` (leer texto).",
        concept: { title: "Librerías", desc: "Archivos externos que añaden funcionalidades básicas al lenguaje C." }
    },
    {
        line: 2,
        code: `<span class="keyword">#include</span> &lt;stdlib.h&gt;`,
        explanation: "Incluye la librería estándar. Necesaria para `system` (limpiar pantalla).",
        concept: null
    },
    {
        line: 3,
        code: ``,
        explanation: "",
        concept: null
    },
    {
        line: 4,
        code: `<span class="comment">// Constantes del juego</span>`,
        explanation: "Comentario descriptivo.",
        concept: { title: "Comentarios", desc: "Texto ignorado por el compilador, útil para documentar el código." }
    },
    {
        line: 5,
        code: `<span class="keyword">#define</span> FILAS <span class="number">10</span>`,
        explanation: "Define una constante llamada FILAS con valor 10. Si cambiamos esto, cambia el tamaño del tablero en todo el juego.",
        concept: { title: "Macros (#define)", desc: "Reemplazo de texto simple antes de compilar. Útil para valores fijos (constantes)." }
    },
    {
        line: 6,
        code: `<span class="keyword">#define</span> COLUMNAS <span class="number">10</span>`,
        explanation: "Define el número de columnas del tablero.",
        concept: null
    },
    {
        line: 7,
        code: `<span class="keyword">#define</span> VACIO <span class="string">'.'</span>`,
        explanation: "Carácter que representa una casilla vacía.",
        concept: { title: "char", desc: "Tipo de dato para un solo carácter. Se escribe entre comillas simples." }
    },
    {
        line: 8,
        code: `<span class="keyword">#define</span> JUGADOR1 <span class="string">'X'</span>`,
        explanation: "Carácter para el Jugador 1.",
        concept: null
    },
    {
        line: 9,
        code: `<span class="keyword">#define</span> JUGADOR2 <span class="string">'O'</span>`,
        explanation: "Carácter para el Jugador 2.",
        concept: null
    },
    {
        line: 10,
        code: ``,
        explanation: "",
        concept: null
    },
    {
        line: 11,
        code: `<span class="comment">// Prototipos de funciones</span>`,
        explanation: "Declaraciones adelantadas de las funciones para que el compilador las conozca antes de ver su código completo.",
        concept: { title: "Prototipos", desc: "Indica el nombre, entradas y salida de una función antes de definirla." }
    },
    {
        line: 12,
        code: `<span class="type">void</span> <span class="function">inicializarTablero</span>(<span class="type">char</span> tablero[FILAS][COLUMNAS]);`,
        explanation: "Prepara la función que limpiará el tablero.",
        concept: { title: "void", desc: "Indica que la función no devuelve ningún valor al terminar." }
    },
    {
        line: 13,
        code: `<span class="type">void</span> <span class="function">imprimirTablero</span>(<span class="type">char</span> tablero[FILAS][COLUMNAS]);`,
        explanation: "Prepara la función que dibujará el tablero.",
        concept: null
    },
    {
        line: 14,
        code: `<span class="type">int</span> <span class="function">realizarMovimiento</span>(<span class="type">char</span> tablero[FILAS][COLUMNAS], <span class="type">int</span> columna, <span class="type">char</span> ficha);`,
        explanation: "Prepara la función que pone una ficha. Devuelve int (1 si pudo, 0 si no).",
        concept: { title: "Parámetros", desc: "Variables que recibe la función para trabajar." }
    },
    {
        line: 15,
        code: `<span class="type">int</span> <span class="function">verificarGanador</span>(<span class="type">char</span> tablero[FILAS][COLUMNAS], <span class="type">char</span> ficha);`,
        explanation: "Prepara la función que revisa si alguien ganó.",
        concept: null
    },
    {
        line: 16,
        code: `<span class="type">int</span> <span class="function">tableroLleno</span>(<span class="type">char</span> tablero[FILAS][COLUMNAS]);`,
        explanation: "Prepara la función que revisa empate.",
        concept: null
    },
    {
        line: 17,
        code: `<span class="type">void</span> <span class="function">limpiarPantalla</span>();`,
        explanation: "Prepara la función utilitaria para borrar la consola.",
        concept: null
    },
    {
        line: 18,
        code: ``,
        explanation: "",
        concept: null
    },
    {
        line: 19,
        code: `<span class="type">int</span> <span class="function">main</span>() {`,
        explanation: "Inicio del programa principal.",
        concept: { title: "main()", desc: "Punto de entrada único de todo programa C." }
    },
    {
        line: 20,
        code: `    <span class="type">char</span> tablero[FILAS][COLUMNAS];`,
        explanation: "Declara la matriz de 10x10 que guardará el estado del juego.",
        concept: { title: "Matriz (Array 2D)", desc: "Estructura de datos tipo tabla (filas x columnas)." }
    },
    {
        line: 21,
        code: `    <span class="type">int</span> turno = <span class="number">1</span>; <span class="comment">// 1 para Jugador 1, 2 para Jugador 2</span>`,
        explanation: "Variable entera para controlar de quién es el turno.",
        concept: { title: "Inicialización", desc: "Crear una variable y darle un valor inicial al mismo tiempo." }
    },
    {
        line: 22,
        code: `    <span class="type">int</span> juegoTerminado = <span class="number">0</span>;`,
        explanation: "Bandera (flag) para saber cuándo detener el bucle del juego. 0 = sigue jugando.",
        concept: { title: "Bandera (Flag)", desc: "Variable booleana (verdadero/falso) usada para controlar flujos." }
    },
    {
        line: 23,
        code: `    <span class="type">int</span> columna;`,
        explanation: "Variable donde guardaremos la columna que elija el usuario.",
        concept: null
    },
    {
        line: 24,
        code: `    <span class="type">char</span> fichaActual;`,
        explanation: "Variable para guardar 'X' o 'O' según el turno actual.",
        concept: null
    },
    {
        line: 25,
        code: `    <span class="type">int</span> movimientos = <span class="number">0</span>;`,
        explanation: "Contador de movimientos totales (opcional, pero útil).",
        concept: null
    },
    {
        line: 26,
        code: ``,
        explanation: "",
        concept: null
    },
    {
        line: 27,
        code: `    <span class="function">inicializarTablero</span>(tablero);`,
        explanation: "Llamada a la función para poner todos los puntos '.' en el tablero.",
        concept: { title: "Llamada a función", desc: "Ejecutar el código que está dentro de otra función." }
    },
    {
        line: 28,
        code: ``,
        explanation: "",
        concept: null
    },
    {
        line: 29,
        code: `    <span class="function">printf</span>(<span class="string">"Bienvenido al Juego 4 en Linea (10x10)\\n"</span>);`,
        explanation: "Imprime el mensaje de bienvenida.",
        concept: { title: "\\n", desc: "Carácter especial de 'nueva línea' (Enter)." }
    },
    {
        line: 30,
        code: `    <span class="function">printf</span>(<span class="string">"Jugador 1: %c\\n"</span>, JUGADOR1);`,
        explanation: "Muestra la ficha del Jugador 1 sustituyendo %c por el valor de JUGADOR1.",
        concept: { title: "%c", desc: "Especificador de formato para imprimir un carácter (char)." }
    },
    {
        line: 31,
        code: `    <span class="function">printf</span>(<span class="string">"Jugador 2: %c\\n"</span>, JUGADOR2);`,
        explanation: "Muestra la ficha del Jugador 2.",
        concept: null
    },
    {
        line: 32,
        code: `    <span class="function">printf</span>(<span class="string">"Presione Enter para comenzar..."</span>);`,
        explanation: "Instrucción al usuario.",
        concept: null
    },
    {
        line: 33,
        code: `    <span class="function">getchar</span>();`,
        explanation: "Espera a que el usuario pulse una tecla (Enter) para continuar.",
        concept: null
    },
    {
        line: 34,
        code: ``,
        explanation: "",
        concept: null
    },
    {
        line: 35,
        code: `    <span class="keyword">while</span> (!juegoTerminado) {`,
        explanation: "Bucle principal. Se repite MIENTRAS juegoTerminado sea falso (0).",
        concept: { title: "Bucle While", desc: "Estructura que repite un bloque de código mientras se cumpla una condición." }
    },
    {
        line: 36,
        code: `        <span class="function">limpiarPantalla</span>();`,
        explanation: "Borra la consola para que el tablero se dibuje limpio en cada turno.",
        concept: null
    },
    {
        line: 37,
        code: `        <span class="function">imprimirTablero</span>(tablero);`,
        explanation: "Dibuja el tablero actual.",
        concept: null
    },
    {
        line: 38,
        code: ``,
        explanation: "",
        concept: null
    },
    {
        line: 39,
        code: `        <span class="keyword">if</span> (turno == <span class="number">1</span>) {`,
        explanation: "Si es el turno 1...",
        concept: { title: "If (Si)", desc: "Estructura condicional. Si la condición es verdadera, ejecuta el bloque." }
    },
    {
        line: 40,
        code: `            fichaActual = JUGADOR1;`,
        explanation: "La ficha a usar será 'X'.",
        concept: null
    },
    {
        line: 41,
        code: `            <span class="function">printf</span>(<span class="string">"\\nTurno del JUGADOR 1 (%c)\\n"</span>, fichaActual);`,
        explanation: "Avisa que le toca al jugador 1.",
        concept: null
    },
    {
        line: 42,
        code: `        } <span class="keyword">else</span> {`,
        explanation: "SINO (si no es turno 1, entonces es el 2)...",
        concept: { title: "Else (Sino)", desc: "Alternativa del IF. Se ejecuta si la condición del IF fue falsa." }
    },
    {
        line: 43,
        code: `            fichaActual = JUGADOR2;`,
        explanation: "La ficha a usar será 'O'.",
        concept: null
    },
    {
        line: 44,
        code: `            <span class="function">printf</span>(<span class="string">"\\nTurno del JUGADOR 2 (%c)\\n"</span>, fichaActual);`,
        explanation: "Avisa que le toca al jugador 2.",
        concept: null
    },
    {
        line: 45,
        code: `        }`,
        explanation: "Cierre del bloque if/else.",
        concept: null
    },
    {
        line: 46,
        code: ``,
        explanation: "",
        concept: null
    },
    {
        line: 47,
        code: `        <span class="function">printf</span>(<span class="string">"Elige una columna (1-%d): "</span>, COLUMNAS);`,
        explanation: "Pide al usuario que ingrese la columna.",
        concept: null
    },
    {
        line: 48,
        code: `        <span class="keyword">if</span> (<span class="function">scanf</span>(<span class="string">"%d"</span>, &columna) != <span class="number">1</span>) {`,
        explanation: "Lee un número entero. Si la lectura falla (el usuario escribió letras), entra al IF.",
        concept: { title: "Validación de entrada", desc: "scanf devuelve cuántos datos leyó correctamente. Si devuelve 0, hubo error." }
    },
    {
        line: 49,
        code: `            <span class="comment">// Limpiar buffer de entrada si no es un numero</span>`,
        explanation: " comentario...",
        concept: null
    },
    {
        line: 50,
        code: `            <span class="keyword">while</span> (<span class="function">getchar</span>() != <span class="string">'\\n'</span>);`,
        explanation: "Un truco para vaciar la basura que quedó en la entrada (el texto inválido).",
        concept: null
    },
    {
        line: 51,
        code: `            columna = <span class="number">-1</span>; <span class="comment">// Valor invalido para forzar repeticion</span>`,
        explanation: "Ponemos un valor inválido para que el siguiente IF falle y pida de nuevo.",
        concept: null
    },
    {
        line: 52,
        code: `        }`,
        explanation: "",
        concept: null
    },
    {
        line: 53,
        code: ``,
        explanation: "",
        concept: null
    },
    {
        line: 54,
        code: `        <span class="comment">// Ajustar a indice 0 (usuario ingresa 1-10)</span>`,
        explanation: "Los humanos cuentan desde 1, las computadoras desde 0.",
        concept: null
    },
    {
        line: 55,
        code: `        <span class="type">int</span> colIndex = columna - <span class="number">1</span>;`,
        explanation: "Restamos 1 para convertir la columna 1 en el índice 0.",
        concept: { title: "Índice Base-0", desc: "En C, el primer elemento de un arreglo es el 0, no el 1." }
    },
    {
        line: 56,
        code: ``,
        explanation: "",
        concept: null
    },
    {
        line: 57,
        code: `        <span class="keyword">if</span> (colIndex >= <span class="number">0</span> && colIndex < COLUMNAS) {`,
        explanation: "Verifica si el número está dentro del tablero (entre 0 y 9).",
        concept: { title: "Operadores Lógicos (&&)", desc: "AND lógico. Verdadero solo si AMBAS condiciones son verdaderas." }
    },
    {
        line: 58,
        code: `            <span class="keyword">if</span> (<span class="function">realizarMovimiento</span>(tablero, colIndex, fichaActual)) {`,
        explanation: "Intenta hacer el movimiento. Si devuelve 1 (verdadero), entra aquí.",
        concept: null
    },
    {
        line: 59,
        code: `                movimientos++;`,
        explanation: "Incrementa el contador de movimientos.",
        concept: null
    },
    {
        line: 60,
        code: `                `,
        explanation: "",
        concept: null
    },
    {
        line: 61,
        code: `                <span class="comment">// Verificar victoria</span>`,
        explanation: "",
        concept: null
    },
    {
        line: 62,
        code: `                <span class="keyword">if</span> (<span class="function">verificarGanador</span>(tablero, fichaActual)) {`,
        explanation: "Pregunta: ¿Este movimiento hizo que alguien ganara?",
        concept: null
    },
    {
        line: 63,
        code: `                    <span class="function">limpiarPantalla</span>();`,
        explanation: "Limpia para mostrar el resultado final.",
        concept: null
    },
    {
        line: 64,
        code: `                    <span class="function">imprimirTablero</span>(tablero);`,
        explanation: "Muestra el tablero con la jugada ganadora.",
        concept: null
    },
    {
        line: 65,
        code: `                    <span class="function">printf</span>(<span class="string">"\\n%c FELICIDADES! El JUGADOR %d (%c) ha ganado el juego! %c\\n"</span>, `,
        explanation: "Mensaje de victoria.",
        concept: null
    },
    {
        line: 66,
        code: `                           (turno == <span class="number">1</span> ? <span class="string">'X'</span> : <span class="string">'O'</span>), turno, fichaActual, (turno == <span class="number">1</span> ? <span class="string">'X'</span> : <span class="string">'O'</span>));`,
        explanation: "Argumentos del printf anterior.",
        concept: { title: "Operador Ternario (?:)", desc: "Como un if/else en una línea. (condición ? valor_si_true : valor_si_false)." }
    },
    {
        line: 67,
        code: `                    juegoTerminado = <span class="number">1</span>;`,
        explanation: "Marca el juego como terminado para salir del bucle.",
        concept: null
    },
    {
        line: 68,
        code: `                } `,
        explanation: "",
        concept: null
    },
    {
        line: 69,
        code: `                <span class="comment">// Verificar empate</span>`,
        explanation: "",
        concept: null
    },
    {
        line: 70,
        code: `                <span class="keyword">else</span> <span class="keyword">if</span> (<span class="function">tableroLleno</span>(tablero)) {`,
        explanation: "Si no ganó, revisa si se llenó el tablero.",
        concept: { title: "Else If", desc: "Si la condición anterior falló, prueba esta nueva condición." }
    },
    {
        line: 71,
        code: `                    <span class="function">limpiarPantalla</span>();`,
        explanation: "Limpia.",
        concept: null
    },
    {
        line: 72,
        code: `                    <span class="function">imprimirTablero</span>(tablero);`,
        explanation: "Muestra el tablero final.",
        concept: null
    },
    {
        line: 73,
        code: `                    <span class="function">printf</span>(<span class="string">"\\nEl juego ha terminado en EMPATE. No hay mas movimientos posibles.\\n"</span>);`,
        explanation: "Avisa del empate.",
        concept: null
    },
    {
        line: 74,
        code: `                    juegoTerminado = <span class="number">1</span>;`,
        explanation: "Termina el juego.",
        concept: null
    },
    {
        line: 75,
        code: `                } `,
        explanation: "",
        concept: null
    },
    {
        line: 76,
        code: `                <span class="keyword">else</span> {`,
        explanation: "Si no ganó ni empató, el juego sigue.",
        concept: null
    },
    {
        line: 77,
        code: `                    <span class="comment">// Cambiar turno</span>`,
        explanation: "",
        concept: null
    },
    {
        line: 78,
        code: `                    turno = (turno == <span class="number">1</span>) ? <span class="number">2</span> : <span class="number">1</span>;`,
        explanation: "Si era 1, pasa a 2. Si era 2, pasa a 1.",
        concept: null
    },
    {
        line: 79,
        code: `                }`,
        explanation: "",
        concept: null
    },
    {
        line: 80,
        code: `            } <span class="keyword">else</span> {`,
        explanation: "Este ELSE es del `if (realizarMovimiento)`. Significa que la columna estaba llena.",
        concept: null
    },
    {
        line: 81,
        code: `                <span class="function">printf</span>(<span class="string">"La columna %d esta llena. Intenta en otra.\\n"</span>, columna);`,
        explanation: "Avisa que no cabe.",
        concept: null
    },
    {
        line: 82,
        code: `                <span class="function">printf</span>(<span class="string">"Presione Enter para continuar..."</span>);`,
        explanation: "Pausa.",
        concept: null
    },
    {
        line: 83,
        code: `                <span class="keyword">while</span> (<span class="function">getchar</span>() != <span class="string">'\\n'</span>); <span class="function">getchar</span>();`,
        explanation: "Espera enter.",
        concept: null
    },
    {
        line: 84,
        code: `            }`,
        explanation: "",
        concept: null
    },
    {
        line: 85,
        code: `        } <span class="keyword">else</span> {`,
        explanation: "Este ELSE es del `if (colIndex >= 0...)`. Significa que el número está fuera de rango.",
        concept: null
    },
    {
        line: 86,
        code: `            <span class="function">printf</span>(<span class="string">"Columna invalida. Por favor ingresa un numero entre 1 y %d.\\n"</span>, COLUMNAS);`,
        explanation: "Avisa error de rango.",
        concept: null
    },
    {
        line: 87,
        code: `            <span class="function">printf</span>(<span class="string">"Presione Enter para continuar..."</span>);`,
        explanation: "",
        concept: null
    },
    {
        line: 88,
        code: `             <span class="keyword">while</span> (<span class="function">getchar</span>() != <span class="string">'\\n'</span>); <span class="function">getchar</span>();`,
        explanation: "",
        concept: null
    },
    {
        line: 89,
        code: `        }`,
        explanation: "",
        concept: null
    },
    {
        line: 90,
        code: `    }`,
        explanation: "Fin del while principal.",
        concept: null
    },
    {
        line: 91,
        code: ``,
        explanation: "",
        concept: null
    },
    {
        line: 92,
        code: `    <span class="function">printf</span>(<span class="string">"\\nGracias por jugar!\\n"</span>);`,
        explanation: "Despedida.",
        concept: null
    },
    {
        line: 93,
        code: `    <span class="keyword">return</span> <span class="number">0</span>;`,
        explanation: "Termina el programa exitosamente.",
        concept: { title: "return 0", desc: "Devuelve 0 al sistema operativo para decir 'todo salió bien'." }
    },
    {
        line: 94,
        code: `}`,
        explanation: "Fin del main.",
        concept: null
    },
    {
        line: 95,
        code: ``,
        explanation: "",
        concept: null
    },
    {
        line: 96,
        code: `<span class="comment">// Inicializa el tablero con el caracter VACIO</span>`,
        explanation: "",
        concept: null
    },
    {
        line: 97,
        code: `<span class="type">void</span> <span class="function">inicializarTablero</span>(<span class="type">char</span> tablero[FILAS][COLUMNAS]) {`,
        explanation: "Implementación de la función de inicializar.",
        concept: null
    },
    {
        line: 98,
        code: `    <span class="keyword">for</span> (<span class="type">int</span> i = <span class="number">0</span>; i < FILAS; i++) {`,
        explanation: "Itera sobre cada fila (i).",
        concept: { title: "Bucle For", desc: "Repite código un número específico de veces. for(inicio; condición; paso)." }
    },
    {
        line: 99,
        code: `        <span class="keyword">for</span> (<span class="type">int</span> j = <span class="number">0</span>; j < COLUMNAS; j++) {`,
        explanation: "Itera sobre cada columna (j) dentro de la fila actual.",
        concept: { title: "Bucles Anidados", desc: "Un bucle dentro de otro. Necesario para recorrer matrices (2D)." }
    },
    {
        line: 100,
        code: `            tablero[i][j] = VACIO;`,
        explanation: "Establece la casilla en la fila i, columna j como vacía ('.').",
        concept: null
    },
    {
        line: 101,
        code: `        }`,
        explanation: "Fin del bucle interno.",
        concept: null
    },
    {
        line: 102,
        code: `    }`,
        explanation: "Fin del bucle externo.",
        concept: null
    },
    {
        line: 103,
        code: `}`,
        explanation: "Fin de la función.",
        concept: null
    },
    {
        line: 104,
        code: ``,
        explanation: "resto del archivo...",
        concept: {title: "Nota", desc: "Las siguientes funciones siguen la misma lógica. ¡Explóralas en el código fuente!"}
    }
];

// Función para inicializar
document.addEventListener('DOMContentLoaded', () => {
    const codeContainer = document.getElementById('source-code');
    const explanationContent = document.getElementById('explanation-content');
    const conceptBox = document.getElementById('concept-box');
    const conceptTitle = document.getElementById('concept-title');
    const conceptDesc = document.getElementById('concept-desc');

    // Renderizar código
    codeData.forEach((item, index) => {
        const lineDiv = document.createElement('div');
        lineDiv.className = 'code-line';
        lineDiv.innerHTML = `<span style="color:#666; width:30px; display:inline-block; user-select:none;">${item.line}</span> ${item.code}`;
        
        lineDiv.addEventListener('click', () => {
            // Remover clase activa de todos
            document.querySelectorAll('.code-line').forEach(l => l.classList.remove('active'));
            // Añadir a actual
            lineDiv.classList.add('active');
            
            // Actualizar panel
            explanationContent.innerHTML = `<p>${item.explanation}</p>`;
            
            // Mostrar concepto si existe
            if(item.concept) {
                conceptBox.style.display = 'block';
                conceptTitle.textContent = item.concept.title;
                conceptDesc.textContent = item.concept.desc;
            } else {
                conceptBox.style.display = 'none';
            }
        });

        codeContainer.appendChild(lineDiv);
    });
});
