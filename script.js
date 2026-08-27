// ======================================================
// CARRITO DE COMPRAS - FRUTOS SECOS
// ======================================================

let carrito = [];
let total = 0;


// ======================================================
// AGREGAR PRODUCTO AL CARRITO
// ======================================================

function agregarCarrito(nombre, precio) {

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    total = total + precio;

    mostrarCarrito();

    calcularDelivery();
}


// ======================================================
// MOSTRAR CARRITO
// ======================================================

function mostrarCarrito() {

    let lista = document.getElementById("listaCarrito");
    let totalHTML = document.getElementById("total");

    // Si todavía no existe el carrito en la página,
    // no hacemos nada.
    if (!lista || !totalHTML) {
        return;
    }

    // Si el carrito está vacío
    if (carrito.length === 0) {

        lista.innerHTML =
            "<p>Tu carrito está vacío.</p>";

        totalHTML.innerText = "0.00";

        calcularDelivery();

        return;
    }


    lista.innerHTML = "";


    carrito.forEach(function(producto, indice) {

        let item = document.createElement("div");

        item.className = "item-carrito";


        item.innerHTML = `

            <span>
                ${producto.nombre}
            </span>

            <strong>
                S/ ${producto.precio.toFixed(2)}
            </strong>

            <button
                onclick="eliminarProducto(${indice})">

                Eliminar

            </button>

        `;


        lista.appendChild(item);

    });


    totalHTML.innerText =
        total.toFixed(2);


    calcularDelivery();
}


// ======================================================
// ELIMINAR PRODUCTO
// ======================================================

function eliminarProducto(indice) {

    total =
        total - carrito[indice].precio;


    carrito.splice(indice, 1);


    mostrarCarrito();

    calcularDelivery();
}


// ======================================================
// CALCULAR DELIVERY
// ======================================================

function calcularDelivery() {

    let tipoDelivery =
        document.getElementById("tipoDelivery");

    let totalFinal =
        document.getElementById("totalFinal");


    // Si todavía no existe la sección delivery
    // no hacemos nada.
    if (!tipoDelivery || !totalFinal) {
        return;
    }


    let costoDelivery =
        Number(tipoDelivery.value);


    let totalConDelivery =
        total + costoDelivery;


    totalFinal.innerText =
        "S/ " + totalConDelivery.toFixed(2);
}


// ======================================================
// ACTUALIZAR DELIVERY CUANDO CAMBIA
// ======================================================

function cambiarDelivery() {

    calcularDelivery();

}


// ======================================================
// ENVIAR PEDIDO POR WHATSAPP
// ======================================================

function enviarPedidoWhatsApp() {

    let nombre =
        document.getElementById("nombreCliente");

    let telefono =
        document.getElementById("telefonoCliente");

    let distrito =
        document.getElementById("distritoCliente");

    let direccion =
        document.getElementById("direccionCliente");

    let tipoDelivery =
        document.getElementById("tipoDelivery");


    // Verificar que exista el formulario

    if (
        !nombre ||
        !telefono ||
        !distrito ||
        !direccion ||
        !tipoDelivery
    ) {

        alert(
            "No se encontró el formulario de pedido."
        );

        return;
    }


    // Verificar que haya productos

    if (carrito.length === 0) {

        alert(
            "Primero debes agregar un producto al carrito."
        );

        return;
    }


    // Verificar datos

    if (nombre.value.trim() === "") {

        alert(
            "Escribe tu nombre."
        );

        nombre.focus();

        return;
    }


    if (telefono.value.trim() === "") {

        alert(
            "Escribe tu número de teléfono."
        );

        telefono.focus();

        return;
    }


    if (distrito.value.trim() === "") {

        alert(
            "Escribe tu distrito."
        );

        distrito.focus();

        return;
    }


    if (direccion.value.trim() === "") {

        alert(
            "Escribe tu dirección."
        );

        direccion.focus();

        return;
    }


    // ==================================================
    // CREAR MENSAJE
    // ==================================================

    let costoDelivery =
        Number(tipoDelivery.value);


    let totalPedido =
        total + costoDelivery;


    let mensaje =
        "Hola, quiero realizar un pedido de Frutos Secos.%0A%0A";


    mensaje +=
        "DATOS DEL CLIENTE%0A";


    mensaje +=
        "Nombre: " +
        encodeURIComponent(nombre.value) +
        "%0A";


    mensaje +=
        "Teléfono: " +
        encodeURIComponent(telefono.value) +
        "%0A";


    mensaje +=
        "Distrito: " +
        encodeURIComponent(distrito.value) +
        "%0A";


    mensaje +=
        "Dirección: " +
        encodeURIComponent(direccion.value) +
        "%0A%0A";


    // ==================================================
    // PRODUCTOS
    // ==================================================

    mensaje +=
        "PRODUCTOS%0A";


    carrito.forEach(function(producto) {

        mensaje +=
            "- " +
            encodeURIComponent(producto.nombre) +
            " - S/ " +
            producto.precio.toFixed(2) +
            "%0A";

    });


    // ==================================================
    // DELIVERY Y TOTAL
    // ==================================================

    mensaje +=
        "%0ADelivery: S/ " +
        costoDelivery.toFixed(2);


    mensaje +=
        "%0ATOTAL: S/ " +
        totalPedido.toFixed(2);


    // ==================================================
    // TU NÚMERO DE WHATSAPP
    // ==================================================

    /*
       IMPORTANTE:

       Cambia 51987654321 por tu número.

       Perú utiliza:

       51 + número celular

       Ejemplo:

       51999111222
    */


    let numeroWhatsApp =
        "51987654321";


    // ==================================================
    // ABRIR WHATSAPP
    // ==================================================

    let url =
        "https://wa.me/" +
        numeroWhatsApp +
        "?text=" +
        mensaje;


    window.open(
        url,
        "_blank"
    );

}


// ======================================================
// CUANDO SE CARGA LA PÁGINA
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        mostrarCarrito();

        calcularDelivery();

    }
);