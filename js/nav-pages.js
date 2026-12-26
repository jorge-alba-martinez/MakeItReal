
document.addEventListener("DOMContentLoaded", () => {

    const menuButton = document.querySelector(".mir-menu");
    const navigation = document.querySelector(".mir-links");

    if (!menuButton || !navigation) return;

    menuButton.addEventListener("click", () => {

        const opened = navigation.classList.toggle("is-open");

        menuButton.setAttribute(
            "aria-expanded",
            String(opened)
        );

        menuButton.textContent = opened ? "✕" : "☰";

    });

});
