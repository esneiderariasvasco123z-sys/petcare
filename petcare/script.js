
document.addEventListener("DOMContentLoaded", () => {
    const tipoServicio = document.getElementById("tipoServicio");
    const buscarServicio = document.getElementById("buscarServicio");
    const tarjetas = document.querySelectorAll(".service-card");

    buscarServicio.addEventListener("click", () => {
        const categoria = tipoServicio.value.trim().toLowerCase();

        if (categoria === "") {
            tarjetas.forEach(tarjeta => {
                tarjeta.style.display = "";
            });
            alert("Selecciona un servicio primero.");
            return;
        }

        let encontrados = 0;

        tarjetas.forEach(tarjeta => {
            const nombre = tarjeta.querySelector("h3").textContent
                .trim().toLowerCase();

            if (nombre === categoria) {
                tarjeta.style.display = "";
                encontrados++;
            } else {
                tarjeta.style.display = "none";
            }
        });

        document.getElementById("servicios").scrollIntoView({
            behavior: "smooth"
        });

        if (encontrados === 0) {
            alert("No se encontraron servicios.");
        }
    });
    const botonesPerfil = document.querySelectorAll(".profile-btn");
    console.log("Botones encontrados:", botonesPerfil.length);

botonesPerfil.forEach(boton => {
    boton.addEventListener("click", () => {
        const tarjeta = boton.closest(".provider-card");

        tarjeta.classList.toggle("active");

        if (tarjeta.classList.contains("active")) {
            boton.textContent = "Ocultar perfil ↑";
        } else {
            boton.textContent = "Ver perfil ↓";
        }
    });
  });

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const servicio = document.getElementById("servicio").value;
    const mensaje = document.getElementById("mensaje").value.trim();

    if (nombre.length < 3) {
        alert("El nombre debe tener al menos 3 caracteres.");
        return;
    }

    if (!correo.includes("@") || !correo.includes(".")) {
        alert("Ingresa un correo electrónico válido.");
        return;
    }

    if (servicio === "") {
        alert("Selecciona un servicio.");
        return;
    }

    if (mensaje.length < 10) {
        alert("El mensaje debe tener al menos 10 caracteres.");
        return;
    }

    formMessage.textContent =
        "¡Solicitud registrada correctamente! Esta es una confirmación de demostración.";

    contactForm.reset();
});



});
