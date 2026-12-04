(() => {
  const video = document.querySelector('.home-feature-video video');
  if (!video) return;
  // Attempt audible autoplay; browser policy may require muted playback.
  const attempt = video.play();
  if (attempt) attempt.catch(error => {
    if (error.name !== 'NotAllowedError') return;
    video.muted = true;
    const fallback = video.play();
    if (fallback) fallback.catch(() => {
      // Native controls remain available if all autoplay is blocked.
    });
  });
})();
