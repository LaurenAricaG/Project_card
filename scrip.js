// Variables
let sumar = document.getElementById("sumar");
let restar = document.getElementById("restar");
let numero = document.getElementById("contador");
let corazon = document.getElementsByClassName("corazon");
let stock = 5;

// Eventos
sumar.addEventListener("click", aumentar);
restar.addEventListener("click", disminuir);
corazon[0].addEventListener("click", cambiarColor);

// Al cargar la página, revisa si el corazón estaba activo
if (localStorage.getItem("corazonRojo") === "true") {
    corazon[0].classList.add("color_corazon");
}

// Funcion para aumentar el contador
function aumentar() {
    while (parseInt(numero.innerText) >= stock) {

        const Toast = Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.onmouseenter = Swal.stopTimer;
                toast.onmouseleave = Swal.resumeTimer;
            }
        });
        Toast.fire({
            icon: "warning",
            title: "No hay suficiente stock disponible"
        });

        return;
    }
    numero.innerText = parseInt(numero.innerText) + 1;
}

// Funcion para disminuir el contador
function disminuir() {
    if (parseInt(numero.innerText) > 1) {
        numero.innerText = parseInt(numero.innerText) - 1;
    }
}

// Funcion para cambiar el color del corazon
function cambiarColor() {
    corazon[0].classList.toggle("color_corazon");
    localStorage.setItem("corazonRojo", corazon[0].classList.contains("color_corazon"));
}