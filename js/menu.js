let searchForm = document.querySelector('.search-form');
let blur = document.querySelector('.blur');
let blur1 = document.querySelector('.blur1');
let blur2 = document.querySelector('.blur2');
let blur3 = document.querySelector('.blur3');


document.querySelector('#search-btn').onclick = () =>{
    searchForm.classList.toggle('active');
    blur.classList.toggle('active');
    blur1.classList.remove('active');
    blur2.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

let shoppingCart = document.querySelector('.shopping-cart');


document.querySelector('#cart-btn').onclick = () =>{
  blur1.classList.toggle('active');
  blur.classList.remove('active');
  blur2.classList.remove('active');
    shoppingCart.classList.toggle('active');
    searchForm.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

let loginForm = document.querySelector('.login-form');

document.querySelector('#login-btn').onclick = () =>{
    loginForm.classList.toggle('active');
    blur2.classList.toggle('active');
    blur1.classList.remove('active');
    blur.classList.remove('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    navbar.classList.remove('active');
}

let navbar = document.querySelector('.navbar');

document.querySelector('#menu-btn').onclick = () =>{
    navbar.classList.toggle('active');
    blur3.classList.toggle('active');
    blur1.classList.remove('active');
    blur2.classList.remove('active');
    blur.classList.remove('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
}

window.onscroll = () =>{
    searchForm.classList.remove('active');
    blur.classList.remove('active');
    blur3.classList.remove('active');
    blur1.classList.remove('active');
    blur2.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

var swiper = new Swiper(".product-slider", {
    loop:true,
    spaceBetween: 20,
    autoplay: {
        delay: 1300,
        disableOnInteraction: false,
    },
    centeredSlides: true,
    breakpoints: {
      
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      1020: {
        slidesPerView: 3,
      },
    },
});
