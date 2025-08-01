// Lista para almacenar los números sorteados
let listaNumerosSorteados = [];
let numeroSecreto;
let intentos = 1;
let numeroMaximo = 10; // Rango máximo de números posibles
let maxIntentos = 5; // Límite de intentos antes de reiniciar el juego

// Función para generar el número secreto de forma aleatoria sin repeticiones
function generarNumeroSecreto() {
    // Verificar si ya se han sorteado todos los números posibles
    if (listaNumerosSorteados.length === numeroMaximo) {
        console.log("¡Ya se sortearon todos los números posibles!");
        asignarTextoElemento('p', "¡Ya se agotaron las opciones de números! El juego ha terminado.");
        document.getElementById('reiniciar').disabled = false; // Habilitar el botón "Nuevo Juego"
        return null; // Retorna null si ya no hay más números disponibles
    }

    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    // Si el número ya ha sido sorteado, generamos otro número
    if (listaNumerosSorteados.includes(numeroGenerado)) {
        console.log("Número repetido: " + numeroGenerado + ". Generando otro...");
        return generarNumeroSecreto(); // Llamada recursiva si el número se repite
    } else {
        // Si el número no está en la lista, lo agregamos a la lista
        listaNumerosSorteados.push(numeroGenerado);
        console.log("Número generado: " + numeroGenerado);
        return numeroGenerado;
    }
}

// Función para manejar los intentos del jugador
window.verificarIntento = function() {
    // Verificar si las variables están inicializadas correctamente
    if (numeroSecreto === undefined || intentos === undefined) {
        console.error("Las variables no están inicializadas correctamente.");
        return;
    }

    let numeroDeusurio = parseInt(document.getElementById('valorUsuario').value);

    // Verificar si el valor ingresado es un número válido
    if (isNaN(numeroDeusurio)) {
        asignarTextoElemento('p', 'Por favor ingresa un número válido entre 1 y 10.');
        return;
    }

    // Compara el número ingresado con el número secreto
    if (numeroDeusurio === numeroSecreto) {
        asignarTextoElemento('p', `¡Acertaste al número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}!`);
        document.getElementById('reiniciar').disabled = false; // Habilita el botón de "Nuevo juego"
    } else {
        // El usuario no acertó
        if (numeroDeusurio > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++; // Aumenta el número de intentos

        // Si el número de intentos ha superado el límite, reiniciar el juego
        if (intentos > maxIntentos) {
            asignarTextoElemento('p', `Se alcanzó el máximo de intentos (${maxIntentos}). ¡El juego ha terminado!`);
            document.getElementById('reiniciar').disabled = false; // Habilitar el botón "Nuevo Juego"
            return;
        }

        limpiarCaja(); // Limpiar la caja de entrada después de cada intento
    }
};

// Función para limpiar la caja de texto
function limpiarCaja() {
    let valorCaja = document.getElementById('valorUsuario');
    if (valorCaja) {
        valorCaja.value = ''; // Limpia el valor del input
    }
}

// Asignar texto a los elementos del HTML
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.getElementById(elemento);
    if (elementoHTML) {
        elementoHTML.innerHTML = texto;
    } else {
        console.error('Elemento no encontrado:', elemento);
    }
}

// Evento DOMContentLoaded donde inicializamos el número secreto y los intentos
document.addEventListener('DOMContentLoaded', function() {
    // Inicialización de las variables
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;  // Inicia los intentos en 1
    console.log('Número secreto generado:', numeroSecreto);

    // Asignar textos a los elementos HTML
    asignarTextoElemento("titulo", 'Juego del número secreto');
    asignarTextoElemento("parrafo", 'Indica un número del 1 al 10');

    // Botón de reiniciar juego
    document.getElementById('reiniciar').addEventListener('click', function() {
        // Limpiar la caja de texto, mostrar el rango de números y reiniciar intentos
        limpiarCaja(); // Limpiar el campo de entrada
        asignarTextoElemento("parrafo", 'Indica un número del 1 al 10');  // Volver a mostrar las instrucciones
        intentos = 1; // Reiniciar intentos

        // Generar un nuevo número secreto
        numeroSecreto = generarNumeroSecreto();
        if (numeroSecreto === null) {
            console.log("El juego ha terminado. No hay más números para sortear.");
            asignarTextoElemento("p", "El juego ha terminado. No hay más números disponibles.");
        } else {
            console.log('Nuevo número secreto generado:', numeroSecreto);
        }

        // Deshabilitar el botón de reiniciar hasta que se adivine el número secreto
        document.getElementById('reiniciar').disabled = true;

        // Volver a mostrar un mensaje de bienvenida o reinicio
        asignarTextoElemento("p", 'Nuevo juego iniciado. ¡Intenta adivinar el número!');
    });
});
