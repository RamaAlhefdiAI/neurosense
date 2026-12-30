// Switch active screen from sidebar navigation
function showScreen(id, btn) {
  const target = document.getElementById(id);
  if (!target) return;

  document.querySelectorAll('.screen').forEach(section => {
    section.classList.remove('active');
  });
  target.classList.add('active');

  document.querySelectorAll('.nav').forEach(navBtn => {
    navBtn.classList.remove('active');
  });
  const activeBtn = btn || document.querySelector('.nav[data-screen="' + id + '"]');
  if (activeBtn) {
    activeBtn.classList.add('active');
  }
}

document.querySelectorAll('.nav[data-screen]').forEach(btn => {
  btn.addEventListener('click', () => showScreen(btn.dataset.screen, btn));
});
