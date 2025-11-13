/* EJERCICIO1: El archivo script.js contiene un array de objetos, añade al archivo la declaración de las siguientes funciones y al finalizar 
envía a consola una llamada a cada una de ellas para comprobar su funcionamiento, es decir console.log(funcion1(array,..)).
ABRIR CON F12 LA CONSOLA PARA VER SI FUNCIONAN CORRECTAMENTE LOS APARTADOS. */

//  Array de objetos "articulos" aportado en la tarea.
let articulos = [
  { "codigo": 1, "descripcion": "mouse Inalámbrico", "precio": 25.99, "tipo": "Periféricos" },
  { "codigo": 2, "descripcion": "teclado Mecánico", "precio": 49.99, "tipo": "Periféricos" },
  { "codigo": 3, "descripcion": "Monitor 24 pulgadas", "precio": 179.99, "tipo": "Electrónica" },
  { "codigo": 4, "descripcion": "Disco duro externo 1TB", "precio": 89.99, "tipo": "Electrónica" },
  { "codigo": 5, "descripcion": "Auriculares con micrófono", "precio": 34.99, "tipo": "Periféricos" },
  { "codigo": 6, "descripcion": "Cable HDMI 2m", "precio": 12.99, "tipo": "Accesorios" },
  { "codigo": 7, "descripcion": "Cargador USB-C", "precio": 19.99, "tipo": "Accesorios" },
  { "codigo": 8, "descripcion": "Lámpara LED de escritorio", "precio": 29.99, "tipo": "Mobiliario" },
  { "codigo": 9, "descripcion": "Silla ergonómica", "precio": 199.99, "tipo": "Mobiliario" },
  { "codigo": 10, "descripcion": "Webcam Full HD", "precio": 69.99, "tipo": "Electrónica" },
  { "codigo": 11, "descripcion": "Tarjeta de memoria 128GB", "precio": 24.99, "tipo": "Accesorios" },
  { "codigo": 12, "descripcion": "Base para laptop ajustable", "precio": 39.99, "tipo": "Mobiliario" },
  { "codigo": 13, "descripcion": "Router WiFi 6", "precio": 129.99, "tipo": "Electrónica" },
  { "codigo": 14, "descripcion": "Impresora multifuncional", "precio": 249.99, "tipo": "Electrónica" },
  { "codigo": 15, "descripcion": "Smartwatch deportivo", "precio": 59.99, "tipo": "Electrónica" },
  { "codigo": 16, "descripcion": "Cámara de seguridad inalámbrica", "precio": 99.99, "tipo": "Electrónica" },
  { "codigo": 17, "descripcion": "Micrófono de condensador", "precio": 74.99, "tipo": "Periféricos" },
  { "codigo": 18, "descripcion": "Controlador MIDI", "precio": 119.99, "tipo": "Periféricos" },
  { "codigo": 19, "descripcion": "Altavoz Bluetooth portátil", "precio": 45.99, "tipo": "Electrónica" },
  { "codigo": 20, "descripcion": "Kit de herramientas para PC", "precio": 18.99, "tipo": "Accesorios" }
];

// Aquí añadiremos las funciones solicitadas en el ejercicio 1.

/* 1. Escribe una función que reciba como parámetro el array de artículos, un tipo de artículo (por ejemplo, "Electrónica") 
y un precio máximo. La función debe devolver un array con todos los artículos que pertenezcan a ese tipo y tengan un precio 
menor o igual al especificado.*/

function arrayTipoYPrecioMax(articulos, tipo, precio) {
    return articulos.filter(articulos => articulos.tipo == tipo && articulos.precio <= precio)
};

// Ejemplo de llamada a la función:
let formularioTipoYPrecio = document.getElementById('formularioTipoYPrecio');

formularioTipoYPrecio.addEventListener('submit', function(evento) {
  evento.preventDefault(); // evita recarga

  const tipoFormulario = document.getElementById('seleccion').value;
  const precioFormulario = parseFloat(document.getElementById('precio').value);

  const resultado = arrayTipoYPrecioMax(articulos, tipoFormulario, precioFormulario);
  console.log(resultado);
});

/* 2. Escribe una función que reciba como parámetro el array de artículos y modifique las descripciones de los artículos para que todas 
las descripciones comiencen con mayúsculas y el resto de las letras estén en minúsculas. La función debe devolver el array modificado.*/

function capitalizeDescripciones(articulos) {
    // Utilizamos .map para recorrer el array sin modificarlo.
    return articulos.map(articulo => {
    const desc = articulo.descripcion.toLowerCase();   // Constante para poner en minúsculas toda la descripción
    /* Constante para poner en mayúsculas la primera posición de la variable anterior y le sumamos el resto de la cadena en minuscula que teníamos 
    previamente, para ello usamos .slice(1) (desde la posición 1 del array, segunda letra, en adelante, lo copiará y lo sumará a la primera 
    letra mayúscula*/
    const capitalizada = desc.charAt(0).toUpperCase() + desc.slice(1); 
    return capitalizada // Devolvemos un nuevo array con la primera letra de las descripciones en mayúscula.
  });
};

// Ejemplo de llamada a la función:
const botonApartado2 = document.getElementById('botonApartado2')
botonApartado2.addEventListener('click', () =>
  console.log(capitalizeDescripciones(articulos))
);
  
/* 3. Escribe una función que reciba como parámetro el array de artículos y una cadena. La función debe devolver un array con los artículos que 
tienen esa cadena en la descripción. */ 
function busquedaCadena(articulos, cadena) {
  // Convertimos la cadena que se introduzca a minúsculas y quitamos espacios inciales y finales con trim() para que la busqueda sea óptima.
  const texto = cadena.toLowerCase().trim();  
  // Usamos filter para sacar la descripcion con toLowerCase(ponerla en minúscula) y le decimos que incluya la cadena que se introduce.
  return articulos.filter(articulo =>articulo.descripcion.toLowerCase().includes(texto)) 
};
// De esa forma podemos buscar con una cadena la descripción que nos interese.

// Ejemplo de llamada a la función:
const formularioCadena = document.getElementById('formularioCadena');
formularioCadena.addEventListener('submit', (evento) => {
  evento.preventDefault(); // Evita la recarga.

  let cadena = document.getElementById('cadena').value;

  console.log(busquedaCadena(articulos, cadena));
});

/* 4. Escribe una función que recibe como parámetro el array y un tipo de artículo, y devuelve un objeto con dos atributos; cantidad y preciomedio. 
que contendrán la cantidad y el precio medio de los artículos de ese tipo.*/
function arrayCantidadYPrecio(articulos, tipo) {
  // Filtramos los articulos según un tipo que se pase por parámetro.
  const articulosSegunTipo = articulos.filter(articulos => articulos.tipo === tipo);

  //Para sacar la cantidad la alojamos en una constante usando el .length (longitud del array que se forma, así sacamos la cantidad).
  const cantidadArticulos = articulosSegunTipo.length;

  // Procedemos a hacer los cálculos para poder sacar el precio medio.
  /* Sacamos la suma total usando .reduce (básicamente va sumando cada elemento, como si haces un bucle for y haces un 
  (precioTotal += articulos.precio). El "0" final es desde donde parte la acumulación, partimos desde 0 ya que queremos sumar todo.*/
  const sumaPrecios = articulosSegunTipo.reduce((total, articulosSegunTipo) => total + articulosSegunTipo.precio, 0);
  // Para sacar la media de precios, simplemente dividimos el precio total entre las cantidad de precios que tengamos.
  const precioMedio = (sumaPrecios / cantidadArticulos).toFixed(2); // Redondea dos cifras.

  // Devolvemos el objeto con los dos atributos que se nos pide.
  return {
    cantidad: cantidadArticulos,
    preciomedio: parseFloat(precioMedio)  // toFixed devuelve un string, y lo que queremos es que devuelva un float, por eso se usa parseFloat.
  };
};

// Ejemplo de llamada a la función:
const formularioCantidadYPrecioMedio = document.getElementById('formularioApartado4')

formularioCantidadYPrecioMedio.addEventListener('submit', function(evento) {
  evento.preventDefault();

  let eleccionTipo = document.getElementById('seleccion2').value;

  console.log(arrayCantidadYPrecio(articulos, eleccionTipo));
});

// 5. Escribe una función que reorganice el array de artículos según el precio, en orden ascendente o descendente (según un parámetro de entrada).
function arrayOrganizacion(articulos, orden) {
  // Usamos sort para ordenar un array.
  articulos.sort((a, b) => {
    if (orden === "asc") {
      return a.precio - b.precio; // De mayor a menor.
    } 
    else if (orden === "desc") {
      return b.precio - a.precio; // De menor a mayor.
    }
    else {
      return 0; // Por si acaso da error que no devuelva nada.
    }
  });
  return articulos;  // Retorna el array ordenado según se indique.
};

// Ejemplo de llamada a la función.
const formOrdenPrecio = document.getElementById('ordenPrecio');

formOrdenPrecio.addEventListener('submit', function(evento) {
  evento.preventDefault();

  const elegir = document.getElementById('elegir').value;
  console.log(arrayOrganizacion(articulos, elegir));
});