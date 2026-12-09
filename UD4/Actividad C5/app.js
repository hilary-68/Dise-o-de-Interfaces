// Pestañas

document.querySelectorAll(".tab").forEach(function (boton) {
    boton.addEventListener("click", () =>  {
        document.querySelectorAll(".tab").forEach(b => b.classList.remove("activa"));
        document.querySelectorAll(".panel-tab").forEach(p => p.classList.remove("visible"));
        boton.classList.add("activa");
        document.getElementById(boton.dataset.tab).classList.add("visible");
    });
});


// Carrusel

const img = ["img/img1.png", "img/img2.jpg", "img/img3.jpg", "img/img4.jpg"];
let i = 0;
const visor = document.getElementById("visor")

function mostrarImagen(index) {
    visor.src = img[i];
}

document.querySelector(".btn-siguiente").addEventListener("click", () => {
    i = (i + 1) % img.length; 
    mostrarImagen(i);
});

document.querySelector(".btn-anterior").addEventListener("click", () =>  {
    i = (i - 1 + img.length) % img.length;
    mostrarImagen(i);
});