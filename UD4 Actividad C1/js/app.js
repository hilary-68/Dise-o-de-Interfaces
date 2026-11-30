
// Escribe: console.log("app.js conectado"); 
console.log("app.js conectado")

// Selecciona tu <header> con querySelector y guárdalo en una variable. 
const header = document.querySelector("header")

// Selecciona todas tus tarjetas y comprueba en la consola cuántos elementos ha encontrado
const tarjetas = document.querySelectorAll(".tarjeta")
console.log(`Hay ${tarjetas.length} tarjetas`)

//  Selecciona el <h1> de tu página de Inicio y cambia su texto con textContent
const btnTitulo = document.getElementById("btn")
const titulo = document.querySelector("h1")

btnTitulo.addEventListener("click", ()=>{

    if (titulo.textContent === "El titulo se ha Cambiado") {
        titulo.textContent ="Actividad C1 - Javascript y el DOM"
    } else {
        titulo.textContent = "El titulo se ha Cambiado"
    } 
})

// En tu CSS, crea una clase .destacado que cambie el color de fondo de un elemento
const sectionP = document.getElementById("productos")
const btnCOlor = document.getElementById("btn2")

btnCOlor.addEventListener("click", ()=>{
    // Añade esa clase a un elemento con classList.add(). 
    sectionP.classList.add("destacado")
})

// Botón de prueba que, al pulsarlo, alterne esa clase con classList.toggle(). 
const btnToggle = document.getElementById("btn3");

btnToggle.addEventListener("click", () => {
    sectionP.classList.toggle("destacado");
});