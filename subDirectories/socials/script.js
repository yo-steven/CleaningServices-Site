

import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.mjs';

let swiperConfig;

function initializeSwiper() {
    swiperConfig = new Swiper('.reviewsSlider', {
        loop: true,
        grabCursor: true,
        spaceBetween: 40,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            0: { slidesPerView: 1 },
            620: { slidesPerView: 2 }
        }
    });

    console.log(swiperConfig);
    swiperConfig.update();
}

document.addEventListener('DOMContentLoaded', () => {
    initializeSwiper();
});



document.querySelectorAll('.read-more').forEach(function(button) {
  button.addEventListener('click', function() {
      var reviewItem = button.closest('.reviewItem');
      if (reviewItem.classList.contains('expanded')) {
          reviewItem.classList.remove('expanded');
          button.textContent = 'Read more';
      } else {
          reviewItem.classList.add('expanded');
          button.textContent = 'Read less';
      }
  });
});

