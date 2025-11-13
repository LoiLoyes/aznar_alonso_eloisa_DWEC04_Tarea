/*
(9) Eliminar cuenta: Recibe como parámetro el código de cuenta y la elimina. Mostrará error si la cuenta no existe o si no tiene saldo 0, indicando cada caso. 
(10) Listar cuentas: Escribe en el documento el nombre del banco y la lista de cuentas con sus saldos de forma similar a la mostrada en la imagen siguiente. 
Realiza 3 llamadas al método para crear cuentas, y una llamada a cada uno de los otros métodos para demostrar su funcionamiento..*/ 

// -- CLASE BANCO (6) --.
class Banco {
    constructor(nombre) {
        this.nombre = nombre;
        this.cuentas = {};
    }

    // -- FUNCIÓN CREAR CUENTA (7) --.
    crearCuenta(codigo, saldoInicial=0) {
    // Un método para que rellene con ceros a la izquierda hasta los 5 dígitos que se piden.
    const clave = codigo.toString().padStart(5, '0'); 
    
    // Comprobamos que el código introducido está dentro del rango permitido.
    if (codigo > 1 && codigo < 59999) {
      console.log("Código correcto");
    } else {
        console.error("El código está fuera del rango (000001 al 599999)");
        return;
    }

    // Verificamos si la cuenta ya existe
    if (this.cuentas.hasOwnProperty(clave)) {
        console.error(`La cuenta ${clave} ya existe. No se puede crear otra con el mismo código.`);
        return;
    }

    // Asignamos un saldo inicial a la cuenta asociándolo a su clave.
    this.cuentas[clave] = saldoInicial || 0; // Ponemos "|| 0" para asegurarnos de que por defecto el saldo inicial sea 0.
    // Pasamos por consola este string que nos dice la clave y saldo inicial de la cuenta.
    console.log(`Cuenta ${clave} creada con saldo ${saldoInicial}€.`);
    };

    // -- FUNCIÓN ACTUALIZAR CUENTA (8)--.
    actualizarCuenta(codigo, ingreso) {
    const clave = codigo.toString().padStart(5, '0');
    
    // Si la clave es diferente a la clave alojada en "cuentas", salta que no existe la cuenta.
    if (!this.cuentas.hasOwnProperty(clave)) {
        console.error("No existe esa cuenta.");
        return;
    };

    // Pasamos el saldo actual y el ingreso a float, ya que si no serían strings y no saldría bien el cálculo.
    const saldoActual = parseFloat(this.cuentas[clave]);
    const elIngreso = parseFloat(ingreso);

    this.cuentas[clave] = saldoActual + elIngreso;  // Sumanos el saldoInicial + elIngreso teniendo en cuenta la clave en cuentas.
    console.log(`La cuenta ${clave} ha sido actualizada. Saldo actual: ${this.cuentas[clave]}€.`);
    };

    // -- FUNCIÓN ELIMINAR CUENTA -- (9).
    eliminarCuenta(codigo) {
    const clave = codigo.toString().padStart(5, '0');

        if (!this.cuentas.hasOwnProperty(clave)) {
            console.error("La cuenta no existe");
            return;  
        } 
        
        if (parseFloat(this.cuentas[clave]) !== 0) {
            console.error("La cuenta tiene saldo, no puede ser eliminada");
            return;
        }

        delete this.cuentas[clave];
        console.log(`La cuenta ${clave} ha sido eliminada`);
    };

    // -- FUNCIÓN LISTAR CUENTAS --(10).
    listarCuentas() {
    const contenedor = document.getElementById('listadoCuentas');
    contenedor.innerHTML = `<h3>${this.nombre}</h3>`;  // Escribe el nombre que le hallamos asignado al banco.
        // Object.entries convierte en lista el objeto y de el sacamos la clave y el saldo.
        for (const [clave, saldo] of Object.entries(this.cuentas)) {
            const linea = document.createElement('p');                          // Crea una etiqueta <p> de párrafo en el HTML.
            linea.textContent = `${clave} - ${parseFloat(saldo).toFixed(2)} €`; // Escribimos el contenido que queremos que aparezca en <p>.
            contenedor.appendChild(linea);                                      // Añadimos la <p> al contenedor que hemos creado en el HTML.
        }
    }
};


// -- ZONA PARA LLAMAR A LAS FUNCIONES --.

// Creamos un objeto de tipo banco y le damos un nombre.
const nombreBanco = document.getElementById('nombreBanco');
let banco;

nombreBanco.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const formNombreBanco = document.getElementById('formNombreBanco').value;

    banco = new Banco(formNombreBanco);
    console.log(banco);
});


// Probamos la función de Crear Cuenta.
const formCrearCuenta = document.getElementById('crearCuenta');
let formSaldoInicial;
let formCodigo;

formCrearCuenta.addEventListener('submit', function(evento) {
    evento.preventDefault();

    
    formCodigo = parseFloat(document.getElementById('codigo').value);
    formSaldoInicial = parseFloat(document.getElementById('saldoInicial').value);
    
    // Nos aseguramos que exista el objeto banco para añadirle su código y saldo inicial.
    if (banco) {
        banco.crearCuenta(formCodigo, formSaldoInicial);
    } else {
        console.error("Primero debes crear el banco.");  // Si no se ha creado el objeto banco, salta este error.
    };

    console.log(banco);
});

// Probamos la función de actualizar cuenta.
const formActualizarCuenta = document.getElementById('actualizarCuenta');

formActualizarCuenta.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const formCodigo2 = document.getElementById('codigo2').value;
    const formIngreso = document.getElementById('ingreso').value;

    console.log(banco.actualizarCuenta(formCodigo2, formIngreso));
});

// Probamos la función de eliminar cuenta.
const formEliminarCuenta = document.getElementById('eliminarCuenta');

formEliminarCuenta.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const codigo3 = document.getElementById('codigo3').value;
    console.log(banco.eliminarCuenta(codigo3));
});

// Probamos la función de listar cuentas.
const listadoDeCuentas = document.getElementById('listadoCuentas');

listadoDeCuentas.addEventListener('click', () => {
    if (banco) {
    banco.listarCuentas();
    } else {
    console.error("Primero debes crear el banco.");
    }
});