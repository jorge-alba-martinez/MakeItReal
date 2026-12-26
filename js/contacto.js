
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contact-form");
    const success = document.getElementById("contact-success");

    if (!form) return;

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!form.reportValidity()) return;

        const nombre = form.elements.nombre.value.trim();

        success.textContent =
            `¡Gracias, ${nombre}! Tu mensaje se ha validado correctamente.`;

        success.style.display = "block";

        form.reset();

    });

});
