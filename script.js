// script.js
// Simple parallax + reveal + progress animation
(function(){
  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
        // animate progress bars inside revealed element
        entry.target.querySelectorAll('.progress-bar').forEach(pb=>{
          const target = pb.dataset.target || pb.getAttribute('aria-valuenow') || 0;
          pb.style.width = target + '%';
          pb.textContent = target + '%';
        });
      }
    });
  },{threshold:0.15});
  reveals.forEach(r=>observer.observe(r));

  // Parallax background effect (subtle)
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  window.addEventListener('scroll', ()=>{
    parallaxEls.forEach(el=>{
      const speed = parseFloat(el.getAttribute('data-parallax')) || 0.5;
      const y = window.scrollY * speed;
      el.style.backgroundPosition = `center calc(50% + ${y * -0.15}px)`;
    });
  });

  // Modal project details population
  const projectModal = document.getElementById('projectModal');
  projectModal && projectModal.addEventListener('show.bs.modal', function(e){
    const btn = e.relatedTarget;
    const title = btn.getAttribute('data-title') || 'Project';
    const desc = btn.getAttribute('data-desc') || '';
    this.querySelector('.modal-title').textContent = title;
    this.querySelector('.modal-body p').textContent = desc;
  });

  // Contact form (demo): prevent actual submit and show a toast-like alert
  const form = document.getElementById('contactForm');
  form && form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = this.querySelector('#name').value;
    alert('Makasih ' + (name||'Teman') + '! Pesanmu sudah terkirim (demo).');
    this.reset();
  });

  // Small improvement: close navbar on link click (mobile)
  document.querySelectorAll('.nav-link').forEach(link=>{
    link.addEventListener('click', ()=>{
      const bsCollapse = document.querySelector('.navbar-collapse');
      if(bsCollapse && bsCollapse.classList.contains('show')){
        new bootstrap.Collapse(bsCollapse).hide();
      }
    });
  });
})();
