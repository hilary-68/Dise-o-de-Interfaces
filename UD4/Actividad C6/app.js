
const formulario = document.querySelector("form");
const email = document.querySelector("#email");
const errorEmail = document.querySelector("#error-email");

email.addEventListener("invalid", function () {
    event.preventDefault();
    errorEmail.textContent = "Correo invalido el correo debe incluir un @ o un .";
    errorEmail.classList.add("visible");
});

email.addEventListener("input", function () {
    if (email.validity.valid) {
        errorEmail.textContent = "";
        errorEmail.classList.remove("visible");
    }
});