let btnAbrirModal = document.getElementById("btnAbrirModal");
let modal = document.getElementById("modal");
let btnCerrarModal = document.getElementById("btnCerrarModal");

btnAbrirModal.addEventListener("click", function (e) {
    e.preventDefault();
    modal.style.display = "flex";
});

btnCerrarModal.addEventListener("click", function () {
    modal.style.display = "none";
});