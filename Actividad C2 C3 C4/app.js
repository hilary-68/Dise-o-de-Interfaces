// Ejercicio 2

//Mostrar mensaje en consola

const mensaje = document.getElementById("mensaje")
const btnMensaje = document.getElementById("btnMensaje")

btnMensaje.addEventListener("click", () => {
    console.log(`${mensaje.value}`)
})

// Cambiar texto y estilo
const texto = document.getElementById("cambioMensaje")
const btnCambio = document.getElementById("btnCambio")

btnCambio.addEventListener("click", () => {
    texto.classList.toggle("cambiar2")
    if (texto.classList == "cambiar2") {
        texto.innerHTML = "Se ha realizado el cambio de texto y de estilo"
    } else {
        texto.innerHTML = " Haz clic sobre el boton para cambiar el texto:"
    }
})

// Evento mouseover

const caja= document.getElementById("caja")

function cambioColor() {
    caja.style.backgroundColor = "rgb(255, 227, 245)"
}
 e
caja.addEventListener("mouseover", cambioColor)

caja.addEventListener("mouseleave", () => {
    caja.style.backgroundColor = "";
});


//Ejercicio 3

const btnMenu = document.getElementById("btn-hamburguesa")
const menu = document.getElementById("menu")

btnMenu.addEventListener("click", () => {
    menu.classList.toggle("abierto");
})


// Ejercicio 4

const preguntas = document.querySelectorAll("details");

preguntas.forEach((p) => {
    p.addEventListener("toggle", () => {
        if (p.open) {
            preguntas.forEach((otra) => {
                if (otra !== p) {
                    otra.open = false;
                }
            });
        }
    });
});

















