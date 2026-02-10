let lastState = false;

window.addEventListener('scroll', () => {
  const topBar = document.getElementById('top-bar');
  if (!topBar) return;

  const shouldHide = window.scrollY > 40;

  if (shouldHide !== lastState) {
    topBar.classList.toggle('hide-top-bar', shouldHide);
    lastState = shouldHide;
  }
}, { passive: true });


// NEWS CAROUSEL;
const newsSwiper = new Swiper(".newsSwiper", {
  slidesPerView: 1.2,
  spaceBetween: 20,
  loop: false,

  slidesPerGroup: 1, // ← swipe one card at a time

  breakpoints: {
    768: {
      slidesPerView: 2.2
    },
    992: {
      slidesPerView: 3.2
    }

  },

  navigation: {
    nextEl: "#newsNext",
    prevEl: "#newsPrev"
  }
});


// TEAM CAROUSEL;
const teamSwiper = new Swiper(".teamSwiper", {
  slidesPerView: 1.2,
  spaceBetween: 20,
  loop: false,

  slidesPerGroup: 1, // ← swipe one card at a time

  breakpoints: {
    768: {
      slidesPerView: 2.2
    },
    992: {
      slidesPerView: 3.2
    }

  },

  navigation: {
    nextEl: "#teamNext",
    prevEl: "#teamPrev"
  }
});


// TEAM CAROUSEL;
const aveliontvSwiper = new Swiper(".aveliontvSwiper", {
  slidesPerView: 1.2,
  spaceBetween: 20,
  loop: false,

  slidesPerGroup: 1, // ← swipe one card at a time

  breakpoints: {
    768: {
      slidesPerView: 2.2
    },
    992: {
      slidesPerView: 3.2
    }

  },

  navigation: {
    nextEl: "#aveliontvNext",
    prevEl: "#aveliontvPrev"
  }
});


// TEAM CAROUSEL;
const shopSwiper = new Swiper(".shopSwiper", {
  slidesPerView: 1.2,
  spaceBetween: 20,
  loop: false,

  slidesPerGroup: 1, // ← swipe one card at a time

  breakpoints: {
    768: {
      slidesPerView: 2.2
    },
    992: {
      slidesPerView: 3.2
    }

  },

  navigation: {
    nextEl: "#shopNext",
    prevEl: "#shopPrev"
  }
});



document.addEventListener("DOMContentLoaded", () => {
  const heading = document.querySelector(".typing-heading");

  if (!heading || window.innerWidth < 992) return;

  const text = heading.dataset.text;
  let index = 0;
  let typed = false;

  const typeText = () => {
    if (index < text.length) {
      heading.textContent += text.charAt(index);
      index++;
      setTimeout(typeText, 70);
    }
  };

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !typed) {
          typed = true;
          typeText();
        }
      });
    },
    { threshold: 0.6 }
  );

  observer.observe(heading);
});
