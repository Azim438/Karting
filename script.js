let burger = document.querySelector('.burger');
let menu = document.querySelector('.menu');
burger.addEventListener('click',st);

function st () {
    burger.classList.toggle('active')
    menu.classList.toggle('show')
}
let header = document.querySelector("header");
let condition = false;
let b = document.querySelector(".button")
b.addEventListener("change", function(){
    if(condition == false){
        header.style.backgroundColor = "red"
        condition = true;}
    else{
        header.style.backgroundColor = "rgb(30, 30, 30)"
        condition = false;}
})




