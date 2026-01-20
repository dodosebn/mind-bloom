const diaryEntries = {
  sadness: {
    date: "A rainy afternoon",
    title: "Dear Heart,",
    content: `
      <p>Today feels heavy, doesn't it? Like carrying clouds in your chest. That's okay. Sadness isn't weakness—it's proof that you feel deeply, that you care.</p>
      <p>Remember: even the sky cries sometimes, and after the rain comes the rainbow. Your tears water the seeds of tomorrow's joy.</p>
      <p>Be gentle with yourself today. Wrap yourself in comfort, let the tears flow if they need to, and know that brighter days are waiting for you.</p>
    `,
    closing: "With warm hugs, Your Friend 💙"
  },
  tiredness: {
    date: "A quiet evening",
    title: "Dear Weary Soul,",
    content: `
      <p>Your body is speaking to you today, asking for rest. That's not laziness—that's wisdom. You've been carrying so much, working so hard.</p>
      <p>It's okay to pause. The world will wait while you recharge. Even the sun sets to rise again stronger.</p>
      <p>Tonight, give yourself permission to do nothing. Rest isn't earned—it's essential. You deserve soft blankets, gentle thoughts, and peaceful dreams.</p>
    `,
    closing: "Rest well, dear one 🌙"
  },
  anger: {
    date: "A stormy moment",
    title: "Dear Fierce Heart,",
    content: `
      <p>That fire inside you? It's not bad. Anger is a messenger telling you something matters, that a boundary was crossed, that you deserve better.</p>
      <p>Feel it fully, but don't let it burn you. Take deep breaths. Let the storm pass through you, not stay in you.</p>
      <p>Channel this energy into change, into voice, into standing up for what's right. Your anger can be a force for good when guided with wisdom.</p>
    `,
    closing: "You are strong, Your Friend 🔥"
  }
};

const modal = document.getElementById('diary-modal');
const diaryDate = document.getElementById('diary-date');
const diaryTitle = document.getElementById('diary-title');
const diaryContent = document.getElementById('diary-content');
const diaryCosing = document.getElementById('diary-closing');
const closeBtn = document.querySelector('.modal-close');

document.querySelectorAll('.emotion-card').forEach(card => {
  card.addEventListener('click', () => {
    const emotion = card.dataset.emotion;
    const entry = diaryEntries[emotion];
    
    if (entry) {
      diaryDate.textContent = entry.date;
      diaryTitle.textContent = entry.title;
      diaryContent.innerHTML = entry.content;
      diaryCosing.textContent = entry.closing;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });
});

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeModal();
  }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.about-card, .challenge-card, .emotion-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
