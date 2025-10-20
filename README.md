# Desafío - Funciones en JavaScript

Este repositorio contiene la solución al desafío "Funciones" del módulo "JavaScript para la Web" del bootcamp de Desarrollo Full Stack de Desafío Latam.

El objetivo principal de este proyecto es aplicar y demostrar el uso de diferentes tipos de funciones en JavaScript, la manipulación del DOM y la gestión de eventos.

---

## Ejercicios Desarrollados

El proyecto se compone de una página principal que sirve como menú para acceder a los diferentes ejercicios prácticos.

### 1. Transformar función a función de expresión (`1_funcion.js`)

Se transformó una función declarada tradicionalmente a una función de expresión.

**Antes:**
```javascript
function example(a, b, c){
  return a + b + c;
}
```
**Después:**
```javascript
const example = function(a, b, c) {
  return a + b + c;
};
```

### 2. Transformar función a Arrow Function (`2_arrow.js`)

Se transformó una función de expresión a una arrow function de una sola línea.

**Antes:**
```javascript
suma = function(a, b){
  return a + b;
}
```
**Después:**
```javascript
const suma = (a, b) => a + b;
```

### 3. Pintar un elemento (`3_pintar.html`)

Se crea una página con un `div` que, al ser cargado, se pinta de color verde por defecto utilizando una función. Al hacer clic sobre él, el mismo `div` cambia su color a amarillo. Esto demuestra el uso de **funciones con parámetros por defecto** y la asignación de **eventos `click`**.

### 4. Cuatro colores (`4_colores.html`)

Se presentan 4 `div` de distintos colores. Al hacer clic sobre cualquiera de ellos, su color de fondo cambia a negro. Este ejercicio refuerza la **reutilización de funciones** y la asignación de eventos a múltiples elementos del DOM.

### 5. Eventos de Teclado (`5-eventos-de-teclado.html`)

Este ejercicio avanzado gestiona **eventos de teclado (`keydown`)**:
*   Al presionar las teclas 'a', 's' o 'd', un `div` principal cambia su color a rosa, naranjo o celeste, respectivamente.
*   Al presionar las teclas 'q', 'w' o 'e', se crea dinámicamente un nuevo `div` en la página con un color específico (morado, gris o café). Esto demuestra la **creación de elementos en el DOM** y el uso de sentencias `switch` para manejar múltiples casos de eventos.

---

## ¿Cómo ver el proyecto?

1.  Clona o descarga este repositorio en tu máquina local.
2.  Abre el archivo `index.html` en tu navegador web preferido.
3.  Navega a través de los diferentes enlaces para ver cada uno de los ejercicios en acción.# ElisaOrtiz-Funciones
