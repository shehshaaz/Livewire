





  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.count').forEach(el => {
      let target = +el.innerText.replace(/\D/g, '');
      let suffix = el.innerText.replace(/[0-9]/g, '');
      let count = 0;
      let step = Math.ceil(target / 100);

      const update = () => {
        count += step;
        if (count >= target) {
          el.innerText = target + suffix;
        } else {
          el.innerText = count + suffix;
          requestAnimationFrame(update);
        }
      };
      update();
    });
  });






  // slider


  let nextButton = document.getElementById('next');
let prevButton = document.getElementById('prev');
let carousel = document.querySelector('.carousel');
let listHTML = document.querySelector('.carousel .list');
let seeMoreButtons = document.querySelectorAll('.seeMore');
let backButton = document.getElementById('back');

nextButton.onclick = function(){
    showSlider('next');
}
prevButton.onclick = function(){
    showSlider('prev');
}
let unAcceppClick;
const showSlider = (type) => {
    nextButton.style.pointerEvents = 'none';
    prevButton.style.pointerEvents = 'none';

    carousel.classList.remove('next', 'prev');
    let items = document.querySelectorAll('.carousel .list .item');
    if(type === 'next'){
        listHTML.appendChild(items[0]);
        carousel.classList.add('next');
    }else{
        listHTML.prepend(items[items.length - 1]);
        carousel.classList.add('prev');
    }
    clearTimeout(unAcceppClick);
    unAcceppClick = setTimeout(()=>{
        nextButton.style.pointerEvents = 'auto';
        prevButton.style.pointerEvents = 'auto';
    }, 2000)
}
seeMoreButtons.forEach((button) => {
    button.onclick = function(){
        carousel.classList.remove('next', 'prev');
        carousel.classList.add('showDetail');
    }
});
backButton.onclick = function(){
    carousel.classList.remove('showDetail');
}




// counter 

  const counters = document.querySelectorAll('.count');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(counter => {
          const update = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / 200;

            if (count < target) {
              counter.innerText = Math.ceil(count + increment);
              setTimeout(update, 10);
            } else {
              counter.innerText = target;
            }
          };
          update();
        });
        observer.disconnect();
      }
    });
  });

  counters.forEach(counter => {
    observer.observe(counter);
  });



// testimonial 
   const swiper = new Swiper('.testimonial-swiper', {
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    grabCursor: true,
    spaceBetween: 30,

    // 👇 Responsive breakpoints for multiple cards
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  });



  // gallery 


  const items = document.querySelectorAll(".slider .item");
  const total = items.length;
  const next = document.getElementById("next");
  const prev = document.getElementById("prev");

  let active = 0; // Start with first image

  function showSlider() {
    items.forEach((item, i) => {
      item.style.opacity = "0";
      item.style.zIndex = "-1";
      item.style.filter = "blur(5px)";
      item.style.transform = "translateX(-50%) scale(0.8)";
    });

    // Center
    items[active].style.opacity = "1";
    items[active].style.zIndex = "2";
    items[active].style.filter = "none";
    items[active].style.transform = "translateX(-50%) scale(1)";

    // Right
    let r = 0;
    for (let i = active + 1; i < total; i++) {
      r++;
      items[i].style.transform = `translateX(${120 * r}px) scale(${1 - 0.2 * r})`;
      items[i].style.zIndex = -r;
      items[i].style.opacity = r > 2 ? 0 : 0.5;
    }

    // Left
    let l = 0;
    for (let i = active - 1; i >= 0; i--) {
      l++;
      items[i].style.transform = `translateX(${-120 * l}px) scale(${1 - 0.2 * l})`;
      items[i].style.zIndex = -l;
      items[i].style.opacity = l > 2 ? 0 : 0.5;
    }
  }

  function nextSlide() {
    active = (active + 1) % total;
    showSlider();
  }

  function prevSlide() {
    active = (active - 1 + total) % total;
    showSlider();
  }

  next.onclick = nextSlide;
  prev.onclick = prevSlide;

  // Auto slide
  setInterval(nextSlide, 4000);

  // Initial show
  showSlider();
