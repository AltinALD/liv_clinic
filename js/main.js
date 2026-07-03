(function () {
  'use strict';

  /* Update with the clinic's real WhatsApp number (country code, no + or spaces) */
  const WHATSAPP_NUMBER = '355691234567';

  const translations = {
    sq: {
      'nav.about': 'Rreth nesh',
      'nav.services': 'Trajtimi',
      'nav.results': 'Rezultatet',
      'btn.whatsapp': 'WhatsApp',
      'btn.book': 'Rezervo Konsultë',
      'hero.badge': 'Qendër e autorizuar @diamondincision',
      'hero.tag1': 'Precizion · Jo-invaziv · Rezultate reale',
      'hero.tag2': 'Celuliti, i trajtuar në burim',
      'hero.tag3': 'Qendër e autorizuar Diamond Incision',
      'hero.subtitle': 'Më në fund… një standard i ri në Shqipëri për trajtimin e celulitit dhe elasticitetit të lëkurës.',
      'trust.authorized': 'Qendër e autorizuar',
      'trust.precision': 'Precizion klinik',
      'trust.noninvasive': 'Jo-invaziv',
      'trust.results': 'Rezultate reale',
      'about.label': 'Rreth nesh',
      'about.title': 'Ekspertizë që krijon besim',
      'about.p1': 'Livv Clinic është qendër e autorizuar Diamond Incision në Shqipëri — një teknologji e avancuar, jo-invazive, që trajton celulitin dhe humbjen e elasticitetit të lëkurës direkt në burim.',
      'about.p2': 'Çdo pacient ka nevoja unike. Ne krijojmë plane të personalizuara, jo standarde të njëjta për të gjithë — sepse rezultatet e vërteta fillojnë me një qasje të saktë.',
      'about.f1': 'Ekip i certifikuar Diamond Incision Academy',
      'about.f2': 'Konsultë dhe plan trajtimi i personalizuar',
      'about.f3': 'Ambient klinik modern dhe i sigurt',
      'video.label': 'Zbulo teknologjinë',
      'video.title': 'Çfarë është Diamond Incision?',
      'video.desc': 'Shikoni videon për të kuptuar si funksionon trajtimi dhe pse pacientët tanë zgjedhin Livv Clinic.',
      'video.fallback': 'Shfletuesi juaj nuk mbështet video.',
      'services.label': 'Trajtimi ynë',
      'services.title': 'Diamond Incision',
      'services.desc': 'Teknologji e certifikuar për lëkurë më të lëmuar, më të tonifikuar dhe më elastike — pa kirurgji, pa kohë rikuperimi.',
      'service.di.title': 'Trajtimi Diamond Incision',
      'service.di.desc': 'Teknikë jo-invazive që synon fibrozën dhe strukturën e lëkurës për reduktim të dukshëm të celulitit dhe përmirësim të konturit të trupit.',
      'service.cellulite.title': 'Celuliti në burim',
      'service.cellulite.desc': 'Nuk maskojmë problemin — e trajtojmë atë ku krijohet, për rezultate që zgjasin dhe që mund t\'i shihni me sy të lirë.',
      'service.elasticity.title': 'Elasticiteti i lëkurës',
      'service.elasticity.desc': 'Ke humbje elasticiteti? Diamond Incision ndihmon në rigjenerimin e strukturës së lëkurës për një pamje më të re dhe më të tonifikuar.',
      'service.plan.title': 'Plan i personalizuar',
      'service.plan.desc': 'Një plan standard nuk funksionon për të gjithë. Ne analizojmë nevojat tuaja dhe krijojmë një protokoll të dedikuar për ju.',
      'myth.label': 'Miti',
      'myth.text': '"Çdo trajtim celuliti jep të njëjtat rezultate për të gjithë."',
      'reality.label': 'Realiteti',
      'reality.text': 'Çdo pacient ka nevoja unike. Teknologjia, eksperienca dhe plani i saktë bëjnë diferencën.',
      'results.label': 'Dëshmi vizuale',
      'results.title': 'Para & Pas',
      'results.desc': 'Rezultate reale nga pacientët tanë — pa filtra, pa manipulime.',
      'results.badge': 'Para & Pas',
      'results.note': 'Përmirësim i dukshëm i teksturës, tonit dhe konturit pas serive të trajtimit Diamond Incision.',
      'results.caption1': 'Procedurë me precizion klinik',
      'results.caption2': 'Besim dhe kënaqësi reale',
      'results.stat1': 'Qendër e autorizuar',
      'results.stat2': 'Jo-invaziv',
      'results.stat3': 'Rezultate të verifikuara',
      'cta.title': 'Gati për një ndryshim real?',
      'cta.desc': 'Rezervoni një konsultë falas dhe zbuloni planin e trajtimit të personalizuar për ju.',
      'footer.tagline': 'Precizion · Jo-invaziv · Rezultate reale',
      'footer.rights': 'Të gjitha të drejtat e rezervuara.'
    },
    en: {
      'nav.about': 'About',
      'nav.services': 'Treatment',
      'nav.results': 'Results',
      'btn.whatsapp': 'WhatsApp',
      'btn.book': 'Book Consultation',
      'hero.badge': 'Authorized center @diamondincision',
      'hero.tag1': 'Precision · Non-invasive · Real results',
      'hero.tag2': 'Cellulite, treated at the source',
      'hero.tag3': 'Authorized Diamond Incision center',
      'hero.subtitle': 'Finally… a new standard in Albania for cellulite treatment and skin elasticity.',
      'trust.authorized': 'Authorized center',
      'trust.precision': 'Clinical precision',
      'trust.noninvasive': 'Non-invasive',
      'trust.results': 'Real results',
      'about.label': 'About us',
      'about.title': 'Expertise that builds trust',
      'about.p1': 'Livv Clinic is an authorized Diamond Incision center in Albania — an advanced, non-invasive technology that treats cellulite and skin elasticity loss at the source.',
      'about.p2': 'Every patient has unique needs. We create personalized plans, not one-size-fits-all standards — because real results start with the right approach.',
      'about.f1': 'Diamond Incision Academy certified team',
      'about.f2': 'Consultation and personalized treatment plan',
      'about.f3': 'Modern and safe clinical environment',
      'video.label': 'Discover the technology',
      'video.title': 'What is Diamond Incision?',
      'video.desc': 'Watch the video to understand how the treatment works and why our patients choose Livv Clinic.',
      'video.fallback': 'Your browser does not support video.',
      'services.label': 'Our treatment',
      'services.title': 'Diamond Incision',
      'services.desc': 'Certified technology for smoother, firmer and more elastic skin — no surgery, no downtime.',
      'service.di.title': 'Diamond Incision Treatment',
      'service.di.desc': 'Non-invasive technique targeting skin fibrosis and structure for visible cellulite reduction and improved body contour.',
      'service.cellulite.title': 'Cellulite at the source',
      'service.cellulite.desc': 'We don\'t mask the problem — we treat it where it starts, for lasting results you can see.',
      'service.elasticity.title': 'Skin elasticity',
      'service.elasticity.desc': 'Lost skin elasticity? Diamond Incision helps regenerate skin structure for a younger, firmer appearance.',
      'service.plan.title': 'Personalized plan',
      'service.plan.desc': 'A standard plan doesn\'t work for everyone. We analyze your needs and create a dedicated protocol for you.',
      'myth.label': 'Myth',
      'myth.text': '"Every cellulite treatment gives the same results for everyone."',
      'reality.label': 'Reality',
      'reality.text': 'Every patient has unique needs. Technology, experience and the right plan make the difference.',
      'results.label': 'Visual proof',
      'results.title': 'Before & After',
      'results.desc': 'Real results from our patients — no filters, no manipulation.',
      'results.badge': 'Before & After',
      'results.note': 'Visible improvement in texture, tone and contour after Diamond Incision treatment sessions.',
      'results.caption1': 'Procedure with clinical precision',
      'results.caption2': 'Trust and genuine satisfaction',
      'results.stat1': 'Authorized center',
      'results.stat2': 'Non-invasive',
      'results.stat3': 'Verified results',
      'cta.title': 'Ready for a real change?',
      'cta.desc': 'Book a free consultation and discover your personalized treatment plan.',
      'footer.tagline': 'Precision · Non-invasive · Real results',
      'footer.rights': 'All rights reserved.'
    }
  };

  let currentLang = localStorage.getItem('livv-lang') || 'sq';

  document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
    link.href = 'https://wa.me/' + WHATSAPP_NUMBER;
  });

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('livv-lang', lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    const toggle = document.getElementById('langToggle');
    if (toggle) {
      const spans = toggle.querySelectorAll('span');
      if (lang === 'sq') {
        spans[0].classList.add('lang-toggle__active');
        spans[2].classList.remove('lang-toggle__active');
      } else {
        spans[0].classList.remove('lang-toggle__active');
        spans[2].classList.add('lang-toggle__active');
      }
    }
  }

  document.getElementById('langToggle').addEventListener('click', function () {
    setLanguage(currentLang === 'sq' ? 'en' : 'sq');
  });

  setLanguage(currentLang);

  /* Hero slider */
  const slides = document.querySelectorAll('.hero__slide');
  const dotsContainer = document.getElementById('heroDots');
  let currentSlide = 0;
  let slideInterval;

  slides.forEach(function (_, i) {
    const dot = document.createElement('button');
    dot.className = 'hero__dot' + (i === 0 ? ' hero__dot--active' : '');
    dot.addEventListener('click', function () {
      goToSlide(i);
      resetInterval();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.hero__dot');

  function goToSlide(index) {
    slides[currentSlide].classList.remove('hero__slide--active');
    dots[currentSlide].classList.remove('hero__dot--active');
    currentSlide = index;
    slides[currentSlide].classList.add('hero__slide--active');
    dots[currentSlide].classList.add('hero__dot--active');
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function resetInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  }

  resetInterval();

  /* Mobile nav */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  navToggle.addEventListener('click', function () {
    const open = nav.classList.toggle('nav--open');
    navToggle.setAttribute('aria-expanded', open);
  });

  nav.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('nav--open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* Header scroll */
  const header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    header.classList.toggle('header--scrolled', window.scrollY > 20);
  }, { passive: true });

  /* Floating CTA visibility */
  const floatingCta = document.getElementById('floatingCta');
  const heroSection = document.getElementById('hero');

  const ctaObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      floatingCta.classList.toggle('floating-cta--hidden', entry.isIntersecting);
    });
  }, { threshold: 0.3 });

  ctaObserver.observe(heroSection);

  /* Fade-in on scroll */
  const fadeEls = document.querySelectorAll(
    '.service-card, .results__showcase, .results__gallery-item, .video-wrapper, .stat, .about__media, .myth-reality__card'
  );
  fadeEls.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const fadeObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(function (el) {
    fadeObserver.observe(el);
  });
})();
