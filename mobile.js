// Wait for the page to fully load
window.addEventListener('load', () => {

  const track = document.querySelector('.marquee-track');

  // Small delay so the user "catches" the entrance
  setTimeout(() => {
    track.classList.add('visible');
  }, 5);

});



//fadein screens


window.addEventListener('load', () => {
  const fadeElements = document.querySelectorAll('.fade-element');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.2 }); // triggers when 20% of element is visible

  fadeElements.forEach(el => observer.observe(el));
});
