document.addEventListener('DOMContentLoaded', () => {
  const mhzCarousel = document.querySelector('[data-mhz-carousel]');
  if (mhzCarousel) {
    mhzCarouselsInit();
  }
})

function mhzCarouselsInit() {
  if (!window.mhzCarouselOptions) {
    return mhzCarouselInit();
  }

  mhzCarouselsAddAssets();
}

function mhzCarouselsAddAssets() {
  const styles = window.mhzCarouselOptions.styles;
  const scripts = window.mhzCarouselOptions.scripts;

  let needInit = true;

  if (styles&&Array.isArray(styles)&&styles.length) {
    for (let index = 0; index < styles.length; index++) {
      const element = styles[index];
      if (!element.href) continue;

      const name = element.name;
      if (name) {
        if (window[name]) continue;

        // if (window.$&&window.$[name]) continue;
      }
      
      const link = document.createElement('link');

      const keys = Object.keys(element);
      for (let index = 0; index < keys.length; index++) {
        const key = keys[index];
        link.setAttribute(key, element[key])
      }

      const headFirstChild = document.head.firstChild;
      document.head.insertBefore(link, headFirstChild);
    }
  }

  if (scripts&&Array.isArray(scripts)&&scripts.length) {
    for (let index = 0; index < scripts.length; index++) {
      const element = scripts[index];
      if (!element.src) continue;

      const name = element.name;
      if (name) {
        if (window[name]) continue;

        // if (window.$&&window.$[name]) continue;
      }
      
      const script = document.createElement('script');

      const keys = Object.keys(element);
      for (let index = 0; index < keys.length; index++) {
        const key = keys[index];
        script.setAttribute(key, element[key])
      }

      if (index === scripts.length - 1) {
        needInit = false;
        script.onload = mhzCarouselInit;
      }

      document.body.appendChild(script);
    }
  }

  if (needInit) {
    mhzCarouselInit();
  }
}

async function mhzCarouselInit(counte) {
  const mhzCarousels = document.querySelectorAll('[data-mhz-carousel]');
  if (!mhzCarousels.length) return;

  let counter = 0;

  if (!window.Splide) {
    return setTimeout(() => {
      counter++
      mhzCarouselInit();
    }, 500);
  }

  for (let index = 0; index < mhzCarousels.length; index++) {
    const element = mhzCarousels[index];
    
    const attr = element.getAttribute('data-mhz-carousel');

    switch (attr) {
      case '1':
        mhzCarouselFirstVarInit(element);
        break;
      case '2':
        mhzCarouselSecondVarInit(element);
        break;
      case '3':
        mhzCarouselThirdVarInit(element);
        break;
    
      default:
        mhzCarouselFirstVarInit(element);
        break;
    }
  }
}

function mhzCarouselFirstVarInit(el) {
  setMhzCarouselColors(el);
  setMhzCarouselSlidesStyles(el);
  if (window.Fancybox) {
    window.Fancybox.bind('[data-fancybox]', {
      Hash: false,
      on: {
        "Carousel.change": onCarouselChange,
      }
    });
  }

  const sliderEl = el.querySelector('[data-mhz-carousel-slider]');
  if (!sliderEl) return;

  const splide = new Splide(sliderEl, {
    perPage: 1,
    gap: 10,
    rewind: true,
  })

  sliderEl.splide = splide;

  splide.mount();
}

function mhzCarouselSecondVarInit(el) {
  setMhzCarouselColors(el);
  const images = [];
  if (window.Fancybox) {
    window.Fancybox.bind('[data-fancybox]', {
      Hash: false,
      on: {
        "Carousel.change": onCarouselChange,
      }
    });
  }
  // $(el).find('[data-fancybox]').fancybox?.();

  const sliderEl = el.querySelector('[data-mhz-carousel-slider]');
  const slides = el.querySelectorAll('[data-mhz-carousel-slide]');
  if (!slides.length||!sliderEl) return;

  slides.forEach(slide => {
    const img = slide.querySelector('img');
    if (img) {
      images.push(img.src);
    }
  });

  const thumbSliderEl = createThumbSlider(images);
  el.appendChild(thumbSliderEl);

  const slidesWidth = images.length * 110;

  let sliderWidth
  if (slidesWidth < el.offsetWidth) {
    sliderWidth = `${slidesWidth}px`;
  }

  const thumbSlider = new Splide(thumbSliderEl, {
    fixedWidth: 100,
    fixedHeight: 60,
    gap: 10,
    rewind: true,
    pagination: false,
    arrows: false,
    width: sliderWidth,
    isNavigation: true,
    breakpoints: {
      600: {
        fixedWidth : 60,
        fixedHeight: 44,
      },
    },
  })

  const mainSlider = new Splide(sliderEl, {
    perPage: 1,
    gap: 10,
    rewind: true,
    pagination: false,
  })

  thumbSliderEl.splide = thumbSlider;
  sliderEl.splide = mainSlider;

  mainSlider.sync(thumbSlider)
  mainSlider.mount();
  thumbSlider.mount();
}

function mhzCarouselThirdVarInit(el) {
  setMhzCarouselColors(el);
  const sliderEl = el.querySelector('[data-mhz-carousel-slider]');
  if (!sliderEl) return;
  if (window.Fancybox&&sliderEl.querySelector('[data-fancybox]')) {
    window.Fancybox.bind('[data-fancybox]', {
      Hash: false,
      on: {
        "Carousel.change": onCarouselChange,
      }
    });
  }

  const slider = new Splide(sliderEl, {
    type: 'loop',
    fixedWidth: 200,
    fixedHeight: 120,
    gap: 10,
    rewind: true,
    pagination: false,
    arrows: false,
    wheel: true,
    breakpoints: {
      600: {
        fixedWidth : 60,
        fixedHeight: 44,
      },
    },
  })

  sliderEl.splide = slider;

  slider.mount();
}

function setMhzCarouselColors(el) {
  let colorsObj;
  const attr = el.getAttribute('data-colors');
  if (attr) {
    colorsObj = JSON.parse(attr);
  } else {
    colorsObj = window.mhzCarouselOptions.colors || {};
  }

  colorsObj!=='none' && el.style.setProperty('--title-color', colorsObj.title || '#000');
  colorsObj!=='none' && el.style.setProperty('--text-color', colorsObj.text || '#000');
  colorsObj!=='none' && el.style.setProperty('--pagination-color', colorsObj.pagination || '#000');
  colorsObj!=='none' && el.style.setProperty('--arrows-color', colorsObj.arrows || '#000');
  if (colorsObj!=='none') {
    const contentBg = colorsObj.contentBg;

    let bgString = null;

    if (Array.isArray(contentBg)) {
      if (contentBg?.length === 1) {
        bgString = contentBg[0].color;
      }
      if (contentBg?.length > 1) {
        contentBg.sort((a,b) => parseInt(a.stopPoint) - parseInt(b.stopPoint));
        bgString = 'linear-gradient(0deg,';
        contentBg.forEach((item, index) => {
          bgString += `${item.color} ${item.stopPoint}${index < contentBg.length-1 ? ',' : ''}`
        })
        bgString += ')';
      }
    } else if (typeof contentBg === 'string') {
      bgString = contentBg;
    }

    el.style.setProperty('--content-bg', bgString || 'linear-gradient(0deg,#00000080 50%,#00000000 100%)');
  }
}

function setMhzCarouselSlidesStyles(el) {
  const slides = document.querySelectorAll('[data-mhz-carousel-slide]');
  if (!slides.length) return;

  slides.forEach(slide => {
    const content = slide.querySelector('.mhz-carousel__content');
    if (!content) return;

    slide.style.setProperty('--content-height', `${content.offsetHeight}px`);
  })
}

function createThumbSlider(images) {
  const slider = document.createElement('div');
  slider.classList.add('splide')
  slider.classList.add('mhz-carousel__thumbslider')

  let imagesHtml = '';
  images.forEach(image=>{
    imagesHtml +=`
    <div class="splide__slide mhz-carousel__thumbslide">
      <img src="${image}">
    </div>
    `.trim();
  })

  slider.innerHTML = `
  <div class="splide__track mhz-carousel__thumbtrack">
    <ul class="splide__list mhz-carousel__thumblist">
      ${imagesHtml}
    </ul>
  </div>
  `.trim();

  return slider;
}

function onCarouselChange(instance, carouselInstance) {
  const triggerEl = instance.getOptions()?.triggerEl;
  const sliderInstance = triggerEl?.closest('.splide')?.splide;

  if (!sliderInstance) return;

  const idx = carouselInstance.getPageIndex();
  sliderInstance.Components.Controller.go(idx);
}