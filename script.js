const menu = document.querySelector(".menu");
const horarios = document.querySelector(".horarios");
const ubicacion = document.querySelector(".ubicacion");


const men = document.querySelector(".M-contenido")
const hor = document.querySelector(".H-contenido")
const ubi = document.querySelector(".U-contenido")

 menu.addEventListener("click", () => {
 men.classList.add("active");
 hor.classList.remove("active");
 ubi.classList.remove("active");
 })
 horarios.addEventListener("click", () => {
 hor.classList.add("active");
 men.classList.remove("active");
 ubi.classList.remove("active");
 })
 ubicacion.addEventListener("click", () => {
 ubi.classList.add("active");
 hor.classList.remove("active");
 men.classList.remove("active");
 })
