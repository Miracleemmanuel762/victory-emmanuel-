const menuBtn = document.getElementById("menu-btn");
const popupMenu = document.getElementById("popup-menu");
const closeMenu = document.getElementById("close-menu");

menuBtn.addEventListener("click", () => {
    popupMenu.classList.toggle("active");
});

closeMenu.addEventListener("click", () => {
    popupMenu.classList.remove("active");
});
