const demo = document.querySelector('.demo');
const controls = demo.querySelector('button');
const metrics = document.querySelector('#metrics');
demo.hidden = false;
controls.addEventListener('click', () => {
  metrics.hidden = !metrics.hidden;
  controls.setAttribute('aria-pressed', String(!metrics.hidden));
  document.querySelector('.hero').classList.toggle('show-route', !metrics.hidden);
});

const views = document.querySelectorAll('.steps details');
for (const view of views) {
  view.addEventListener('toggle', () => {
    if (!view.open) return;
    for (const other of views) {
      if (other !== view) other.open = false;
      document.getElementById(other.dataset.screen).hidden = other !== view;
    }
  });
}
