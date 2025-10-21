
document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // Hero Section Fade Up
  gsap.from('.hero-content', {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.hero_container',
      start: 'top center',
      toggleActions: 'restart none restart none'
    }
  });
  gsap.from('.hero_image', {
    opacity: 0,
    scale: 0.8,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.hero_container',
      start: 'top center',
      toggleActions: 'restart none restart none'
    }
  });

  // Services Cards Stagger In
  gsap.from('.section_services_container .services_cards_container', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.section_services',
      start: 'top 75%',
      toggleActions: 'restart none restart none'
    }
  });

  // Gallery Items Scale In
  gsap.from('.gallery_cards', {
    opacity: 0,
    scale: 0.8,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.section_gallery',
      start: 'top 80%',
      toggleActions: 'restart none restart none'
    }
  });

  // About Section Slide
  gsap.from('.section_about_image', {
    x: -100,
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.section_about',
      start: 'top 80%',
      toggleActions: 'restart none restart none'
    }
  });
  gsap.from('.section_about_text', {
    x: 100,
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.section_about',
      start: 'top 80%',
      toggleActions: 'restart none restart none'
    }
  });

  // Footer Fade In
  
});
