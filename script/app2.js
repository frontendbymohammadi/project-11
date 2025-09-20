"use strict"

const header = document.querySelector(".image_body");

window.addEventListener("scroll", function () {
    header.style.opacity = 1 - +this.window.pageYOffset / 700;
})