function pintar(elementId) {
    const elemento = document.querySelector('#' + elementId);
    elemento.style.backgroundColor = 'black';
}

// Seleccionamos cada uno de los divs por su ID.
const divAzul = document.querySelector('#color-azul');
const divRojo = document.querySelector('#color-rojo');
const divVerde = document.querySelector('#color-verde');
const divAmarillo = document.querySelector('#color-amarillo');

// Se le agrega un "escuchador de eventos" a cada div.
divAzul.addEventListener('click', function() {
    pintar('color-azul');
});

divRojo.addEventListener('click', function() {
    pintar('color-rojo');
});

divVerde.addEventListener('click', function() {
    pintar('color-verde');
});

divAmarillo.addEventListener('click', function() {
    pintar('color-amarillo');
});