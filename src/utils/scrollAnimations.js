// Lightweight scroll-triggered animations using IntersectionObserver
// Adds 'in-view' class to elements with data-animate attribute when they enter viewport.
export default function initScrollAnimations() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

  const elems = document.querySelectorAll('[data-animate]');
  if (!elems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const el = entry.target;
      if (entry.isIntersecting) {
        el.classList.add('in-view');
        // If element only needs to animate once, unobserve it
        if (el.dataset.once === 'true') observer.unobserve(el);
      } else {
        // keep animations persistent on entry by default; remove class when out
        if (!el.dataset.once) el.classList.remove('in-view');
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -8% 0px',
    threshold: [0, 0.12, 0.4, 0.8]
  });

  elems.forEach((el) => observer.observe(el));
}
