/* ==========================================================================
   VibeCheck - Mood Checker (js/mood.js)
   5 selectable mood cards, Check My Mood action, and LocalStorage history.
   ========================================================================== */

const MOOD_STORAGE_KEY = 'vibecheck_mood_history';

// EXACTLY 5 mood cards matching the specification
const moodsData = [
  {
    id: 'happy',
    emoji: '😊',
    name: 'Happy',
    shortDesc: 'Feeling good and enjoying the little things.',
    explanation: 'You’re in a bright, positive headspace where small moments feel lighter and easier to enjoy.',
    support: 'Celebrate this good energy today—even tiny wins deserve appreciation!',
    activities: [
      { icon: '📸', text: 'Take aesthetic pictures.' },
      { icon: '💬', text: 'Share your happiness with a friend.' },
      { icon: '🎧', text: 'Listen to your favourite upbeat music.' }
    ],
    quote: '“Happiness looks really good on you—soak it in while it’s here.”'
  },
  {
    id: 'sad',
    emoji: '🥺',
    name: 'Sad',
    shortDesc: 'Having a low-energy day and needing some comfort.',
    explanation: 'It’s completely normal to have slower, quieter days when your energy feels low.',
    support: 'Be gentle with yourself today. You don’t have to force a smile right away—just take things softly.',
    activities: [
      { icon: '🎵', text: 'Listen to comforting music.' },
      { icon: '🎬', text: 'Watch a favourite movie.' },
      { icon: '🛋️', text: 'Take some time to relax.' }
    ],
    quote: '“Rainy days pass too. Take a breath, stay cozy, and give yourself grace.”'
  },
  {
    id: 'stressed',
    emoji: '😵‍💫',
    name: 'Stressed',
    shortDesc: 'Feeling overwhelmed and needing a little break.',
    explanation: 'When tasks pile up, your mind tries to juggle too much at once—which naturally feels heavy.',
    support: 'Pause for a moment. You only need to focus on one small step at a time.',
    activities: [
      { icon: '☕', text: 'Take a short break.' },
      { icon: '🗂️', text: 'Organise your tasks.' },
      { icon: '🌬️', text: 'Try simple breathing exercises.' }
    ],
    quote: '“Slowing down for five minutes can reset your whole afternoon.”'
  },
  {
    id: 'bored',
    emoji: '🥱',
    name: 'Bored',
    shortDesc: 'Looking for something interesting to do.',
    explanation: 'Your brain is craving a little novelty, curiosity, or a fun break from the usual routine.',
    support: 'Boredom is actually a great spark for trying something new—let’s switch up your day!',
    activities: [
      { icon: '🎨', text: 'Try a new hobby.' },
      { icon: '⚡', text: 'Complete a random challenge.' },
      { icon: '🎶', text: 'Discover new music.' }
    ],
    quote: '“A small side quest can turn a slow day into a fun story.”'
  },
  {
    id: 'excited',
    emoji: '🤩',
    name: 'Excited',
    shortDesc: 'Feeling energetic and ready for something new.',
    explanation: 'You’ve got a great burst of motivation and enthusiasm ready to go somewhere fun.',
    support: 'Ride that momentum! Put your energy into something that makes you smile even more.',
    activities: [
      { icon: '🌆', text: 'Explore a new place.' },
      { icon: '✨', text: 'Try something creative.' },
      { icon: '📅', text: 'Make plans for something you look forward to.' }
    ],
    quote: '“Good energy is contagious—use it to make today memorable.”'
  }
];

let selectedMoodId = null;

// DOM Elements
const moodSelectArea = document.getElementById('mood-select-area');
const moodResultArea = document.getElementById('mood-result-area');
const moodGrid = document.getElementById('mood-grid');
const checkMoodBtn = document.getElementById('check-mood-btn');
const chooseAnotherBtn = document.getElementById('choose-another-btn');
const moodHistoryEl = document.getElementById('mood-history');
const clearMoodBtn = document.getElementById('clear-mood-btn');

function renderMoodCards() {
  moodGrid.innerHTML = '';

  moodsData.forEach((mood) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mood-card';
    if (selectedMoodId === mood.id) {
      btn.classList.add('selected');
    }
    btn.setAttribute('aria-pressed', String(selectedMoodId === mood.id));
    btn.innerHTML = `
      <span class="mood-card-emoji" aria-hidden="true">${mood.emoji}</span>
      <strong>${mood.name}</strong>
      <small>${mood.shortDesc}</small>
    `;

    btn.addEventListener('click', () => {
      selectedMoodId = mood.id;
      checkMoodBtn.disabled = false;
      renderMoodCards();
    });

    moodGrid.appendChild(btn);
  });
}

function showMoodResult(mood) {
  document.getElementById('res-emoji').textContent = mood.emoji;
  document.getElementById('res-title').textContent = `You’re Feeling ${mood.name}`;
  document.getElementById('res-explanation').textContent = mood.explanation;
  document.getElementById('res-support').textContent = mood.support;
  document.getElementById('res-quote').textContent = mood.quote;

  document.getElementById('res-activities').innerHTML = mood.activities
    .map(
      (item) => `
        <div class="mood-activity-card">
          <span aria-hidden="true">${item.icon}</span>
          <p>${item.text}</p>
        </div>
      `
    )
    .join('');

  // Save to LocalStorage
  const history = loadFromStorage(MOOD_STORAGE_KEY, []);
  history.unshift({
    id: mood.id,
    name: mood.name,
    emoji: mood.emoji,
    date: new Date().toISOString()
  });
  saveToStorage(MOOD_STORAGE_KEY, history.slice(0, 10));
  renderHistory();

  moodSelectArea.hidden = true;
  moodResultArea.hidden = false;
  showToast(`Checked in as ${mood.emoji} ${mood.name}!`);
}

function renderHistory() {
  const history = loadFromStorage(MOOD_STORAGE_KEY, []);
  if (history.length === 0) {
    moodHistoryEl.innerHTML =
      '<div class="empty-state">No mood check-ins yet. Pick how you feel today!</div>';
    clearMoodBtn.hidden = true;
    return;
  }

  moodHistoryEl.innerHTML = history
    .slice(0, 6)
    .map(
      (entry) => `
        <div class="history-item">
          <span class="history-item-emoji" aria-hidden="true">${entry.emoji}</span>
          <div>
            <strong>${entry.name}</strong>
            <small>${formatShortDate(entry.date)}</small>
          </div>
        </div>
      `
    )
    .join('');

  clearMoodBtn.hidden = false;
}

checkMoodBtn.addEventListener('click', () => {
  if (!selectedMoodId) return;
  const mood = moodsData.find((m) => m.id === selectedMoodId);
  if (mood) {
    showMoodResult(mood);
  }
});

chooseAnotherBtn.addEventListener('click', () => {
  selectedMoodId = null;
  checkMoodBtn.disabled = true;
  moodResultArea.hidden = true;
  moodSelectArea.hidden = false;
  renderMoodCards();
});

clearMoodBtn.addEventListener('click', () => {
  saveToStorage(MOOD_STORAGE_KEY, []);
  renderHistory();
  showToast('Mood history cleared.');
});

// Initialize
renderMoodCards();
renderHistory();
