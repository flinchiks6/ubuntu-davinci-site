const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}


// Screenshot lightbox
const screenshotLinks = document.querySelectorAll('[data-lightbox]');
if (screenshotLinks.length) {
  const lightbox = document.createElement('div');
  lightbox.className = 'screenshot-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Screenshot preview');
  lightbox.innerHTML = '<button type="button" aria-label="Close preview">×</button><img alt="">';
  document.body.appendChild(lightbox);
  const preview = lightbox.querySelector('img');
  const closeButton = lightbox.querySelector('button');
  const closePreview = () => {
    lightbox.classList.remove('open');
    preview.removeAttribute('src');
    document.body.style.overflow = '';
  };
  screenshotLinks.forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    preview.src = link.href;
    preview.alt = link.querySelector('img')?.alt || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }));
  closeButton.addEventListener('click', closePreview);
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closePreview();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closePreview();
  });
}
