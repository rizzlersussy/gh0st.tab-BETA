const iframe = document.getElementById('hidden-browser');
let visible = false;

document.addEventListener('keydown', (e) => {
  // Toggle iframe visibility with Ctrl + \
  if (e.ctrlKey && e.key === '\\') {
    visible = !visible;
    iframe.hidden = !visible;
  }

  // Emergency hide with Escape key
  if (e.key === 'Escape') {
    visible = false;
    iframe.hidden = true;
  }
});
