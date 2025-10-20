// Inicia vacía porque al principio no se ha presionado ninguna tecla.
let colorGlobal = '';


// Función para crear un nuevo div.
function crearNuevoDiv(color) {
  
  const container = document.querySelector('main');
  const nuevoDiv = document.createElement('div');

  nuevoDiv.style.width = '200px';
  nuevoDiv.style.height = '200px';
  nuevoDiv.style.backgroundColor = color;
  nuevoDiv.style.border = '5px solid black';
  nuevoDiv.style.margin = '10px';
  
  // Se añade el nuevo div dentro del <main> para que se centre.
  container.appendChild(nuevoDiv);
}


const keyDiv = document.getElementById('key');

//El "escuchador de eventos" para las teclas.
document.addEventListener('keydown', function(event) {

  
  switch (event.key.toLowerCase()) { // .toLowerCase() para que funcione con 'a' y 'A'.
    

    // --- PARTE 1: Cambiar color del div 'key' ---
    case 'a':
      colorGlobal = 'pink';
      keyDiv.style.backgroundColor = colorGlobal;
      break;
    
    case 's':
      colorGlobal = 'orange';
      keyDiv.style.backgroundColor = colorGlobal;
      break;

    case 'd':
      colorGlobal = 'skyblue'; 
      keyDiv.style.backgroundColor = colorGlobal;
      break;

    // --- PARTE 2: Crear nuevos divs ---
    case 'q':
      crearNuevoDiv('purple');
      break;

    case 'w':
      crearNuevoDiv('gray');
      break;

    case 'e':
      crearNuevoDiv('brown');
      break;
  }
});