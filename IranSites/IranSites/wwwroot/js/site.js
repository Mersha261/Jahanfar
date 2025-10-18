// Please see documentation at https://docs.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

// JS
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,  // پیش‌فرض روی موبایل
    spaceBetween: 10,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    // ریسپانسیو با breakpoints
    breakpoints: {
        640: {          // از 640px به بالا
            slidesPerView: 2,
            spaceBetween: 20,
        },
        768: {          // از 768px به بالا
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1024: {         // از 1024px به بالا
            slidesPerView: 4,
            spaceBetween: 40,
        },
    },
});
;
const swiper = new Swiper('.swiper', {
    // Optional parameters
    direction: 'vertical',
    loop: true,

    // If we need pagination
    pagination: {
        el: '.swiper-pagination',
    },

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    // And if we need scrollbar
    scrollbar: {
        el: '.swiper-scrollbar',
    },
});