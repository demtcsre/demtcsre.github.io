var root = document.documentElement;

document.querySelector('.theme').addEventListener('click', function () {
  var now = root.style.colorScheme ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  var next = now === 'dark' ? 'light' : 'dark';

  root.style.colorScheme = next;
  try { localStorage.theme = next; } catch (e) {}
});
