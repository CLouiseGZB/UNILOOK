/* ============================================================
   UNILOOK — Script.js (commun à toutes les pages)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Icônes Lucide ---
  lucide.createIcons();

  // --- Burger menu ---
  const burger = document.querySelector('.nav-burger');
  const navLinks = document.getElementById('nav-links');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
    });
  }

  // --- Galerie vignettes (page produit uniquement) ---
  const imgPrincipale = document.getElementById('img-principale');
  const vignettes = document.querySelectorAll('.vignette');
  if (imgPrincipale && vignettes.length) {
    vignettes.forEach(btn => {
      btn.addEventListener('click', () => {
        vignettes.forEach(v => v.classList.remove('active'));
        btn.classList.add('active');
        imgPrincipale.src = btn.dataset.src;
        imgPrincipale.alt = btn.dataset.alt;
      });
    });
  }

});