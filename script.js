window.addEventListener("scroll", () => {

const nav = document.querySelector("nav");

if(window.scrollY > 50){
nav.style.background = "#061c49";
}else{
nav.style.background = "#0B2C6B";
}

});