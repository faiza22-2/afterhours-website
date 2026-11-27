
import './style.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

document.querySelector('#app').innerHTML = `
<div class="intro-loader">
  <h1>AFTERHOURS<span>.</span></h1>
  <p>FASHION WITHOUT BOUNDARIES.</p>
</div>
  <main>
    <section class="hero">

      <div class="hero-background"></div>
      <div class="hero-overlay"></div>

      <header class="navbar">
        <a href="#" class="nav-logo">AFTERHOURS<span>®</span></a>

        <nav class="nav-links">
          <a href="#collections">Collections</a>
          <a href="#lookbook">Lookbook</a>
          <a href="#about">About</a>
          <a href="#shop">Shop</a>
        </nav>

        <a href="#shop" class="cart-link">
          CART <span>(0)</span>
        </a>
      </header>

      <div class="hero-content">

        <div class="hero-label">
          <span class="red-dot"></span>
          INDEPENDENT STREETWEAR — EST. 2026
        </div>

        <h1 class="hero-title">
          AFTER<br />HOURS<span class="title-period">.</span>
        </h1>

        <div class="hero-bottom">
          <p class="hero-tagline">
            FASHION WITHOUT BOUNDARIES.<br />
            IDENTITY WITHOUT LIMITS.
          </p>

          <a href="#collections" class="explore-button">
            EXPLORE COLLECTION <span>↗</span>
          </a>
        </div>

      </div>

      <div class="hero-index">
        <span>001 / 001</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

    </section>

    
<section class="statement" id="about">

  <div class="statement-top">
    <span>01 — THE AFTERHOURS PHILOSOPHY</span>
    <span>INDEPENDENT BY NATURE / 2026</span>
  </div>

  <div class="statement-content">

    <div class="statement-heading">
      <span class="statement-marker">[ OUR IDENTITY ]</span>

      <h2>
        FASHION WITHOUT<br />
        <span>BOUNDARIES.</span>
        IDENTITY WITHOUT<br />
        <span>LIMITS.</span>
      </h2>
    </div>

    <div class="statement-bottom">

      <div class="statement-image">
        <div class="image-caption">
          <span>AFTERHOURS — VISUAL STUDY 001</span>
          <span>EST. 2026</span>
        </div>
      </div>

      <div class="statement-description">
        <span class="description-number">001 / MANIFESTO</span>

        <p>
          Style is not a uniform. It is a statement of identity.
          A reflection of individuality, creativity and the courage
          to create your own direction.
        </p>

        <p>
          AFTERHOURS represents those who refuse to be defined
          by boundaries. We don't follow the rules of fashion.
          We create our own.
        </p>

        <a href="#collections" class="statement-link">
          DISCOVER OUR WORLD <span>↗</span>
        </a>
      </div>

    </div>

  </div>


      <div class="statement-footer">
        <span>NOT HERE TO FOLLOW.</span>
        <span>HERE TO CREATE.</span>
      </div>
    </section>

    <!-- COLLECTION SECTION -->
    <section class="collections" id="collections">
      <div class="collections-top">
        <span>02 — THE COLLECTION</span>
        <span>CURATED FOR THE UNDEFINED</span>
      </div>

      <div class="collections-heading">
        <div>
          <span class="collection-label">[ EXPLORE THE UNEXPECTED ]</span>
          <h2>NOT MADE<br />TO <span>BLEND IN.</span></h2>
        </div>

        <p>
          Distinct silhouettes. Unconventional details.
          Pieces designed for those who create their own identity.
        </p>
      </div>

      <div class="collection-grid">

        <a href="#shop" class="collection-card card-one">
          <div class="collection-image"></div>
          <div class="collection-card-info">
            <div>
              <span>01 / OUTERWEAR</span>
              <h3>BEYOND THE ORDINARY</h3>
            </div>
            <span class="collection-arrow">↗</span>
          </div>
        </a>

        <a href="#shop" class="collection-card card-two">
          <div class="collection-image"></div>
          <div class="collection-card-info">
            <div>
              <span>02 / ESSENTIALS</span>
              <h3>GRAPHIC LANGUAGE</h3>
            </div>
            <span class="collection-arrow">↗</span>
          </div>
        </a>

        <a href="#shop" class="collection-card card-three">
          <div class="collection-image"></div>
          <div class="collection-card-info">
            <div>
              <span>03 / STREET CULTURE</span>
              <h3>BUILT DIFFERENT</h3>
            </div>
            <span class="collection-arrow">↗</span>
          </div>
        </a>

        <a href="#shop" class="collection-card card-four">
          <div class="collection-image"></div>
          <div class="collection-card-info">
            <div>
              <span>04 / EXPERIMENTAL</span>
              <h3>NO FIXED IDENTITY</h3>
            </div>
            <span class="collection-arrow">↗</span>
          </div>
        </a>

      </div>

      <div class="collections-footer">
        <span>AFTERHOURS® — COLLECTION 001</span>
        <span>WEAR YOUR OWN DIRECTION.</span>
      </div>
    </section>

    <!-- LOOKBOOK SECTION -->
    <section class="lookbook" id="lookbook">

      <div class="lookbook-top">
        <span>03 — THE LOOKBOOK</span>
        <span>AFTERHOURS VISUAL ARCHIVE / 2026</span>
      </div>

      <div class="lookbook-heading">
        <span>[ BEYOND THE FRAME ]</span>
        <h2>MORE THAN<br />JUST <span>FASHION.</span></h2>
      </div>

      <div class="lookbook-feature">
        <div class="lookbook-main-image"></div>

        <div class="lookbook-feature-caption">
          <span>VISUAL STUDY — 001</span>
          <span>IDENTITY IN MOTION ↗</span>
        </div>
      </div>

      <div class="lookbook-bottom">

        <div class="lookbook-description">
          <span>THE ART OF INDIVIDUALITY</span>
          <p>
            Fashion is a language. Every silhouette,
            every detail and every decision tells a story.
            This is our interpretation.
          </p>
        </div>

        <div class="lookbook-small-image image-two"></div>

        <div class="lookbook-small-image image-three"></div>

      </div>

      <div class="lookbook-footer">
        <span>AFTERHOURS®</span>
        <span>NO RULES. NO LIMITS. JUST EXPRESSION.</span>
      </div>

    </section>


    <!-- ABOUT / BRAND STORY -->
    <section class="brand-story" id="brand-story">

      <div class="brand-story-top">
        <span>04 — WHO WE ARE</span>
        <span>INDEPENDENT BY NATURE / EST. 2026</span>
      </div>

      <div class="brand-story-main">

        <div class="brand-story-heading">
          <span>[ THE AFTERHOURS MINDSET ]</span>
          <h2>
            WE ARE NOT<br />
            HERE TO <span>FIT IN.</span>
          </h2>
        </div>

        <div class="brand-story-content">
          <div class="brand-story-image"></div>

          <div class="brand-story-text">
            <span>OUR STORY — 001</span>

            <h3>
              CREATED FOR<br />
              THE <span>UNDEFINED.</span>
            </h3>

            <p>
              AFTERHOURS is an independent streetwear concept
              built around individuality, creativity and
              self-expression.
            </p>

            <p>
              We believe clothing is more than appearance.
              It is an extension of identity — a way to
              express who you are without asking for permission.
            </p>

            <p>
              No labels. No limitations. No predefined identity.
              Just the freedom to create your own direction.
            </p>

            <a href="#collections">
              EXPLORE OUR COLLECTIONS <span>↗</span>
            </a>
          </div>
        </div>

      </div>

      <div class="brand-story-footer">
        <span>INDEPENDENT THINKING.</span>
        <span>UNCONVENTIONAL DESIGN.</span>
        <span>AFTERHOURS®</span>
      </div>

    </section>

    <!-- FEATURED PRODUCTS / SHOP -->
    <section class="shop" id="shop">

      <div class="shop-top">
        <span>05 — THE SHOP</span>
        <span>SELECTED PIECES / COLLECTION 001</span>
      </div>

      <div class="shop-heading">
        <div>
          <span>[ THE AFTERHOURS SELECTION ]</span>
          <h2>BUILT TO<br /><span>STAND OUT.</span></h2>
        </div>

        <p>
          Carefully selected pieces.
          Unconventional silhouettes.
          Designed to make a statement.
        </p>
      </div>

      <div class="product-grid">

        <article class="product-card">
          <div class="product-image product-image-one">
            <span class="product-tag">BESTSELLER</span>
            <button class="add-to-cart"
              data-product="Afterhours Utility Jacket"
              data-price="8900">
              ADD TO BAG +
            </button>
          </div>
          <div class="product-info">
            <div>
              <span>OUTERWEAR / 001</span>
              <h3>UTILITY JACKET</h3>
            </div>
            <span class="product-price">PKR 8,900</span>
          </div>
        </article>

        <article class="product-card">
          <div class="product-image product-image-two">
            <span class="product-tag">NEW ARRIVAL</span>
            <button class="add-to-cart"
              data-product="Afterhours Graphic Hoodie"
              data-price="6500">
              ADD TO BAG +
            </button>
          </div>
          <div class="product-info">
            <div>
              <span>ESSENTIALS / 002</span>
              <h3>GRAPHIC HOODIE</h3>
            </div>
            <span class="product-price">PKR 6,500</span>
          </div>
        </article>

        <article class="product-card">
          <div class="product-image product-image-three">
            <span class="product-tag">LIMITED</span>
            <button class="add-to-cart"
              data-product="Afterhours Cargo Pants"
              data-price="5200">
              ADD TO BAG +
            </button>
          </div>
          <div class="product-info">
            <div>
              <span>STREET CULTURE / 003</span>
              <h3>CARGO PANTS</h3>
            </div>
            <span class="product-price">PKR 5,200</span>
          </div>
        </article>

        <article class="product-card">
          <div class="product-image product-image-four">
            <span class="product-tag">EXCLUSIVE</span>
            <button class="add-to-cart"
              data-product="Afterhours Oversized Tee"
              data-price="3200">
              ADD TO BAG +
            </button>
          </div>
          <div class="product-info">
            <div>
              <span>GRAPHICS / 004</span>
              <h3>OVERSIZED TEE</h3>
            </div>
            <span class="product-price">PKR 3,200</span>
          </div>
        </article>

      </div>

      <div class="shop-footer">
        <span>AFTERHOURS® — DROP 001</span>
        <span>WEAR YOUR OWN DIRECTION. ↗</span>
      </div>

    </section>

<!-- FOOTER -->
<footer class="footer" id="footer">

  <div class="footer-top">
    <div class="footer-brand">
      <span class="footer-label">INDEPENDENT STREETWEAR / EST. 2026</span>
      <h2>AFTER<span>HOURS.</span></h2>
      <p>Fashion without boundaries.<br>
      Identity without limits.</p>
    </div>

    <div class="footer-links">
      <div>
        <span class="footer-title">EXPLORE</span>
        <a href="#collections">Collections</a>
        <a href="#lookbook">Lookbook</a>
        <a href="#brand-story">Our Story</a>
        <a href="#shop">Shop</a>
      </div>

      <div>
        <span class="footer-title">FOLLOW US</span>
        <a href="#" target="_blank">Instagram ↗</a>
        <a href="#" target="_blank">Pinterest ↗</a>
        <a href="#" target="_blank">TikTok ↗</a>
      </div>
    </div>
  </div>

  <div class="footer-bottom">
    <span>© 2026 AFTERHOURS®</span>
    <span>BUILT FOR THE UNCONVENTIONAL.</span>
    <a href="#app">BACK TO TOP ↑</a>
  </div>

</footer>
</main>

  </main>
`;


const intro = gsap.timeline({
  defaults: { ease: 'power3.out' }
});

intro
  .from('.navbar', {
    y: -30,
    opacity: 0,
    duration: 0.9
  })
  .from('.hero-label', {
    y: 25,
    opacity: 0,
    duration: 0.7
  }, '-=0.3')
  .from('.hero-title', {
    y: 100,
    opacity: 0,
    duration: 1.2
  }, '-=0.3')
  .from('.hero-bottom', {
    y: 30,
    opacity: 0,
    duration: 0.8
  }, '-=0.6')
  .from('.hero-index', {
    opacity: 0,
    duration: 0.7
  }, '-=0.4');

gsap.from('.statement-heading', {
  y: 70,
  opacity: 0,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.statement',
    start: 'top 75%',
    once: true
  }
});

gsap.from('.statement-bottom', {
  y: 50,
  opacity: 0,
  duration: 1,
  ease: 'power3.out',

  scrollTrigger: {
    trigger: '.statement-bottom',
    start: 'top 85%',
    once: true
  }
});

/* =========================================
   LOOKBOOK SCROLL ANIMATIONS
========================================= */

gsap.from('.lookbook-heading', {
  y: 80,
  opacity: 0,
  duration: 1.1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.lookbook-heading',
    start: 'top 80%',
    once: true
  }
});

gsap.from('.lookbook-main-image', {
  scale: 0.92,
  opacity: 0,
  duration: 1.3,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.lookbook-main-image',
    start: 'top 80%',
    once: true
  }
});

gsap.from('.lookbook-bottom > *', {
  y: 60,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.lookbook-bottom',
    start: 'top 85%',
    once: true
  }
});

// ABOUT SECTION REVEAL
gsap.from('.about-content', {
  y: 70,
  opacity: 0,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.about',
    start: 'top 80%',
    once: true
  }
});

// FOOTER REVEAL
gsap.from('.footer-top', {
  y: 60,
  opacity: 0,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.footer',
    start: 'top 85%',
    once: true
  }
});

gsap.from('.footer-bottom', {
  y: 25,
  opacity: 0,
  duration: 0.8,
  delay: 0.2,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '.footer',
    start: 'top 85%',
    once: true
  }
});

// COLLECTION IMAGE REVEAL
gsap.from('.collection-card', {
  clipPath: 'inset(0 0 100% 0)',
  duration: 1.2,
  stagger: 0.2,
  ease: 'power3.inOut',
  scrollTrigger: {
    trigger: '.collection-grid',
    start: 'top 80%',
    once: true
  }
});

// INTRO LOADER ANIMATION
gsap.to('.intro-loader', {
  yPercent: -100,
  duration: 1.2,
  delay: 1.5,
  ease: 'power4.inOut',
  onComplete: () => {
    document.querySelector('.intro-loader').remove();
  }
});