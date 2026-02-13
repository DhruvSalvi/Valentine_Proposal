// Floating hearts animation for .image-container
document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.image-container');
  if (!container) return;

  function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '❤';

    // Random horizontal position (0% - 100%)
    heart.style.left = Math.random() * 100 + '%';

    // Random size (16px - 36px)
    const size = Math.random() * 20 + 16;
    heart.style.fontSize = size + 'px';

    // Random duration for the float animation (3s - 6s)
    const duration = Math.random() * 3 + 3;
    heart.style.animationDuration = duration + 's';

    container.appendChild(heart);

    // Remove after animation completes
    setTimeout(() => heart.remove(), duration * 1000);
  }

  // Spawn a new heart every 300ms
  setInterval(createHeart, 300);
});
