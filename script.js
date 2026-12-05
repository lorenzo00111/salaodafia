// Aparecimento suave das seções ao rolar. Com "reduzir movimento" ligado, tudo já aparece parado.
(function () {
  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var itens = document.querySelectorAll('.revela');
  if (reduzir || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('anima');
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  itens.forEach(function (el) { obs.observe(el); });
})();
