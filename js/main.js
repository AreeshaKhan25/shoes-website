(function () {
  // Flash banner dismiss
  const flashClose = document.querySelector('.flash-close');
  if (flashClose) {
    flashClose.addEventListener('click', () => {
      const wrap = flashClose.closest('.flash-wrap');
      if (wrap) wrap.remove();
    });
  }

  // Hero Slider
  const slider = document.getElementById('heroSlider');
  if (slider) {
    const slides = Array.from(slider.querySelectorAll('.slide'));
    const dots = Array.from(slider.querySelectorAll('.slider-dot'));
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');
    const counter = document.getElementById('sliderCounter');
    let currentIndex = 0;
    let autoplayTimer = null;

    function goToSlide(index) {
      const total = slides.length;
      currentIndex = (index + total) % total;

      slides.forEach((slide, idx) => {
        const active = idx === currentIndex;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });

      dots.forEach((dot, idx) => {
        const active = idx === currentIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      if (counter) {
        counter.textContent = `0${currentIndex + 1} / 0${total}`;
      }
    }

    function startAutoplay() {
      stopAutoplay();
      autoplayTimer = setInterval(() => {
        goToSlide(currentIndex + 1);
      }, 5000);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
        startAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
        startAutoplay();
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const targetIndex = Number(dot.dataset.slideTo);
        goToSlide(targetIndex);
        startAutoplay();
      });
    });

    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);

    slider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        goToSlide(currentIndex - 1);
        startAutoplay();
      } else if (e.key === 'ArrowRight') {
        goToSlide(currentIndex + 1);
        startAutoplay();
      }
    });

    startAutoplay();
  }

  // Shoe Detail interactive colorway, size, and Add to Bag feedback
  const colorButtons = document.querySelectorAll('.color-pill');
  const selectedColorLabel = document.getElementById('selectedColorLabel');
  colorButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      colorButtons.forEach((item) => item.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      if (selectedColorLabel) {
        selectedColorLabel.textContent = btn.dataset.color;
      }
    });
  });

  const sizeButtons = document.querySelectorAll('.size-btn');
  const selectedSizeLabel = document.getElementById('selectedSizeLabel');
  sizeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      sizeButtons.forEach((item) => item.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      if (selectedSizeLabel) {
        selectedSizeLabel.textContent = btn.dataset.size;
      }
    });
  });

  const addToBagBtn = document.getElementById('addToBagBtn');
  const bagFeedback = document.getElementById('bagFeedback');
  if (addToBagBtn && bagFeedback) {
    addToBagBtn.addEventListener('click', () => {
      const shoeName = addToBagBtn.dataset.shoeName || 'Shoe';
      const chosenSize = selectedSizeLabel ? selectedSizeLabel.textContent : 'US 9';
      const chosenColor = selectedColorLabel ? selectedColorLabel.textContent : '';
      bagFeedback.textContent = `Added ${shoeName} (${chosenColor}, ${chosenSize}) to your bag.`;
      bagFeedback.hidden = false;
    });
  }
})();
