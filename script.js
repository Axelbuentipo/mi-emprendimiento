
// ==================================
// 1. GENERAR ESTRELLAS
// ==================================

const contenedorEstrellas = document.getElementById("estrellas");

for (let i = 0; i < 65; i++) {

    const estrella = document.createElement("span");

    estrella.classList.add("estrella");

    estrella.textContent = "✦";

    estrella.style.left = Math.random() * 100 + "%";
    estrella.style.top = Math.random() * 100 + "%";

    estrella.style.fontSize =
        (Math.random() * 10 + 5) + "px";

    estrella.style.animationDelay =
        Math.random() * 3 + "s";

    estrella.style.animationDuration =
        (Math.random() * 3 + 2) + "s";

    contenedorEstrellas.appendChild(estrella);

}


// ==================================
// 2. ELEMENTOS DEL MODAL
// ==================================

const modal = document.getElementById("modal");

const modalTitulo = document.getElementById("modalTitulo");
const modalDescripcion = document.getElementById("modalDescripcion");
const modalIncluye = document.getElementById("modalIncluye");

const cerrarModal = document.getElementById("cerrarModal");

const modalContacto = document.getElementById("modalContacto");


// ==================================
// 3. ABRIR INFORMACIÓN DE SERVICIOS
// ==================================

const botonesVer = document.querySelectorAll(".boton-ver");

botonesVer.forEach(function(boton) {

    boton.addEventListener("click", function() {

        const titulo = boton.dataset.titulo;
        const descripcion = boton.dataset.descripcion;
        const incluye = boton.dataset.incluye;

        modalTitulo.textContent = titulo;

        modalDescripcion.textContent = descripcion;

        modalIncluye.textContent = incluye;

        modal.classList.remove("oculto");

        document.body.style.overflow = "hidden";

    });

});


// ==================================
// 4. CERRAR EL MODAL
// ==================================

function cerrarVentana() {

    modal.classList.add("oculto");

    document.body.style.overflow = "";

}

cerrarModal.addEventListener("click", cerrarVentana);


// CERRAR AL TOCAR FUERA DE LA VENTANA

modal.addEventListener("click", function(evento) {

    if (evento.target === modal) {
        cerrarVentana();
    }

});


// CERRAR CON LA TECLA ESCAPE

document.addEventListener("keydown", function(evento) {

    if (evento.key === "Escape") {
        cerrarVentana();
    }

});


// ==================================
// 5. IR A CONTACTO
// ==================================

modalContacto.addEventListener("click", function() {

    cerrarVentana();

    document.getElementById("contacto").scrollIntoView({
        behavior: "smooth"
    });

});
// ==================================
// 0. MENÚ MÓVIL (3 LÍNEAS)
// ==================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function() {
        const estaAbierto = navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", estaAbierto ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach(function(enlace) {
        enlace.addEventListener("click", function() {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}