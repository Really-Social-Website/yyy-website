{
  const nav = document.querySelector('.nav');
  const burger = nav && nav.querySelector('.burger');
  if (burger) burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  const cat = nav && nav.querySelector('.cat > button');
  if (cat) cat.addEventListener('click', () => cat.parentElement.classList.toggle('show'));

  document.querySelectorAll('.slider').forEach(s => {
    const track = s.querySelector('.track');
    const go = d => track.scrollBy({ left: d * track.clientWidth, behavior: 'smooth' });
    s.querySelector('.prev').addEventListener('click', () => go(-1));
    s.querySelector('.next').addEventListener('click', () => go(1));
    s.tabIndex = 0;
    s.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
  });
}
{
  // Background Vimeo videos: only injected on the live site (the preview sandbox blocks other sites' frames, so the poster image shows there).
  const live = /^https?:$/.test(location.protocol) && !/claude|anthropic|usercontent|localhost/.test(location.hostname);
  if (live) document.querySelectorAll('.vimeo[data-vimeo]').forEach(v => {
    const f = document.createElement('iframe');
    f.src = 'https://player.vimeo.com/video/' + v.dataset.vimeo + '?background=1&autoplay=1&loop=1&muted=1';
    f.allow = 'autoplay; fullscreen'; f.title = v.dataset.title || '';
    v.appendChild(f);
  });
}
