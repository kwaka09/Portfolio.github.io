document.addEventListener('DOMContentLoaded', () => {
  // Add hover shadow effect to project cards
  document.querySelectorAll('.project').forEach((p) => {
    p.addEventListener('mouseover', () => {
      p.style.boxShadow = '0 4px 16px #90caf994';
    });
    p.addEventListener('mouseout', () => {
      p.style.boxShadow = '';
    });
  });

  // Contact button example interaction
  const contactBtn = document.querySelector('.contact-btn');
  if (contactBtn) {
    contactBtn.addEventListener('click', () => {
      alert('You can link this to your contact form or email!');
    });
  }
});


