

// =================================
// REDMASDEV
// Desarrollo y Soluciones Digitales
// =================================

console.log("redmasdev iniciado correctamente.");


// Numero comercial de WhatsApp

const numeroWhatsApp = "5492615946310";


// Formulario de contacto

const formulario = document.getElementById(
    "formulario-contacto"
);

const estado = document.getElementById(
    "estado-formulario"
);


formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();

    const email = document.getElementById("email").value.trim();

    const servicio = document.getElementById("servicio").value;

    const mensaje = document.getElementById("mensaje").value.trim();


    // Validacion de los campos

    if (!nombre || !email || !servicio || !mensaje) {

        estado.textContent =
            "Por favor, completá todos los campos.";

        return;
    }


    // Verificar configuracion de WhatsApp

    if (!/^\d{8,15}$/.test(numeroWhatsApp)) {

        estado.textContent =
            "Formulario validado. WhatsApp aún no está configurado.";

        return;
    }


    // Construccion del mensaje

    const texto =
        "Hola redmasdev!\n\n" +
        "Quiero solicitar un presupuesto.\n\n" +
        "Nombre: " + nombre + "\n" +
        "Email: " + email + "\n" +
        "Servicio: " + servicio + "\n" +
        "Proyecto: " + mensaje;


    // Generacion del enlace

    const enlace =
        "https://wa.me/" +
        numeroWhatsApp +
        "?text=" +
        encodeURIComponent(texto);


    // Abrir WhatsApp

    window.location.href = enlace;

});

// =================================
// BOTON FLOTANTE DE WHATSAPP
// =================================

const botonWhatsApp = document.getElementById(
    "whatsapp-flotante"
);

const mensajeWhatsApp =
    "Hola redmasdev! Quisiera consultar por sus servicios.";


// Configuracion del enlace

if (botonWhatsApp && /^\d{8,15}$/.test(numeroWhatsApp)) {

    botonWhatsApp.href =
        "https://wa.me/" +
        numeroWhatsApp +
        "?text=" +
        encodeURIComponent(mensajeWhatsApp);

    botonWhatsApp.target = "_blank";

    botonWhatsApp.rel = "noopener noreferrer";

}

// =================================
// PIE DE PAGINA
// =================================

// Actualizacion automatica del año

const anioActual = document.getElementById("anio-actual");

if (anioActual) {
    anioActual.textContent = new Date().getFullYear();
}


// WhatsApp del footer

const whatsappFooter = document.getElementById("whatsapp-footer");

if (whatsappFooter && /^\d{8,15}$/.test(numeroWhatsApp)) {

    whatsappFooter.href =
        "https://wa.me/" +
        numeroWhatsApp +
        "?text=" +
        encodeURIComponent(mensajeWhatsApp);

    whatsappFooter.target = "_blank";

    whatsappFooter.rel = "noopener noreferrer";

}

// =================================
// MENU HAMBURGUESA
// =================================

const menuHamburguesa = document.getElementById(
    "menu-hamburguesa"
);

const navegacion = document.getElementById(
    "navegacion"
);

if (menuHamburguesa && navegacion) {

    function cerrarMenu() {

        menuHamburguesa.classList.remove("activo");
        navegacion.classList.remove("activo");

        menuHamburguesa.setAttribute("aria-expanded", "false");
        menuHamburguesa.setAttribute("aria-label", "Abrir menú");

    }

    menuHamburguesa.addEventListener("click", function() {

        const abierto = navegacion.classList.toggle("activo");

        menuHamburguesa.classList.toggle("activo", abierto);

        menuHamburguesa.setAttribute("aria-expanded", abierto);

        menuHamburguesa.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );

    });


    // Cerrar el menu al seleccionar un enlace

    const enlacesMenu = navegacion.querySelectorAll("a");

    enlacesMenu.forEach(function(enlace) {

        enlace.addEventListener("click", cerrarMenu);

    });


    // Cerrar con la tecla Escape

    document.addEventListener("keydown", function(evento) {

        if (evento.key === "Escape" &&
            navegacion.classList.contains("activo")) {

            cerrarMenu();
            menuHamburguesa.focus();

        }

    });


    // Restablecer el menu en escritorio

    window.addEventListener("resize", function() {

        if (window.innerWidth > 900) {
            cerrarMenu();
        }

    });

}
