const sections = document.querySelectorAll('.parallax-section');

window.addEventListener('scroll', () => {
  sections.forEach((section, sectionIndex) => {
    const rect = section.getBoundingClientRect();
    const layers = section.querySelectorAll('.parallax-layer');
    layers.forEach((layer, index) => {
      const speed = 0.1 + index * 0.2 + sectionIndex * 0.05;
      layer.style.transform = `translateY(${rect.top * speed}px)`;
    });
  });
});
