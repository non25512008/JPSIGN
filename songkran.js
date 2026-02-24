// ========== Songkran Popup ==========
(function () {
  const popup = document.getElementById('songkranPopup');
  const closeBtn = document.getElementById('closeSongkranPopup');
  if (!popup || !closeBtn) return;

  // Show popup after a short delay on page load
  setTimeout(() => {
    popup.classList.add('active');
  }, 800);

  // Close button
  closeBtn.addEventListener('click', () => {
    popup.classList.remove('active');
  });

  // Click outside to close
  popup.addEventListener('click', (e) => {
    if (e.target === popup) {
      popup.classList.remove('active');
    }
  });

  // Escape key to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('active')) {
      popup.classList.remove('active');
    }
  });
})();
