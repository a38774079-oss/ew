let links = document.querySelectorAll('.header__item');

links.forEach(links => {
    links.addEventListener('click',function finc1() {
        links.forEach(item => item.classList.remove('active'));
        this.classList.add('active')
    })
});

let menu = document.querySelector('.header__menu');
let burger = document.querySelector('.header__burger');

burger.addEventListener('click', () => {
    menu.classList.toggle('active');
});




