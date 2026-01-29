document.addEventListener("DOMContentLoaded", function () {

  const gallerySwiper = new Swiper(".gallerySwiper", {
    
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    speed: 600,

    
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

  
    grabCursor: true,
    allowTouchMove: true,

    
    a11y: {
      enabled: true,
      prevSlideMessage: "Previous slide",
      nextSlideMessage: "Next slide",
    },

    
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },

  });

});



