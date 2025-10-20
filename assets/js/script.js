function pintar(elemento, color = 'green') {
    elemento.style.backgroundColor = color;
}

const ele = document.getElementById("ele1");

// Se aplica el color por defecto al cargar la página
pintar(ele);

// Al hacer clic, se llama a la función pintar pasándole el color amarillo
ele.addEventListener("click", function() {
    pintar(ele, 'yellow');
});