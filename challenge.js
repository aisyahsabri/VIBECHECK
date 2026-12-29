/* ==========================================================================
   VibeCheck - Random Challenge (js/challenge.js)
   30 exact challenges across 5 categories with Math.random() & LocalStorage counter.
   ========================================================================== */

const COMPLETED_COUNT_KEY = 'vibecheck_challenge_completed_count';

// 30 challenges organized into 5 categories
const challenges = [
  // Photography Challenges (8)
  { id: 1, category: 'Photography Challenges', emoji: '🐦', title: 'Take a picture of a bird today.', desc: 'Pause for a moment outdoors and snap a quick photo of any bird you spot nearby.' },
  { id: 2, category: 'Photography Challenges', emoji: '💙', title: 'Take a picture of something blue.', desc: 'Look around your campus, room, or the sky and capture your favourite shade of blue.' },
  { id: 3, category: 'Photography Challenges', emoji: '✨', title: 'Capture something that looks aesthetic.', desc: 'Find good lighting, interesting shapes, or a pretty corner and frame it nicely.' },
  { id: 4, category: 'Photography Challenges', emoji: '☁️', title: 'Take a picture of a beautiful cloud.', desc: 'Look up today and capture a cloud formation that catches your eye.' },
  { id: 5, category: 'Photography Challenges', emoji: '🫶', title: 'Find and photograph something shaped like a heart.', desc: 'It could be a leaf, shadow, latte art, or a little accidental pattern.' },
  { id: 6, category: 'Photography Challenges', emoji: '🌿', title: 'Take a picture of something green.', desc: 'Spot a plant, tree, notebook, or drink that brings a pop of fresh green.' },
  { id: 7, category: 'Photography Challenges', emoji: '🌤️', title: 'Capture an interesting shadow.', desc: 'Use sunlight through a window, fence, or leaves to snap a creative shadow shot.' },
  { id: 8, category: 'Photography Challenges', emoji: '🛋️', title: 'Take a picture of your favourite corner.', desc: 'Document the cozy spot where you feel most relaxed, focused, or inspired.' },

  // Listening Challenges (5)
  { id: 9, category: 'Listening Challenges', emoji: '🎙️', title: 'Listen to a podcast today.', desc: 'Pick an episode about tech, lifestyle, comedy, or anything that sparks your curiosity.' },
  { id: 10, category: 'Listening Challenges', emoji: '🎶', title: 'Discover a new song.', desc: 'Play a track you have never heard before and see if it earns a spot on your playlist.' },
  { id: 11, category: 'Listening Challenges', emoji: '🎧', title: 'Listen to a song from a genre you rarely explore.', desc: 'Step outside your usual rotation—try jazz, synthwave, indie folk, or bossa nova.' },
  { id: 12, category: 'Listening Challenges', emoji: '💿', title: 'Listen to an entire album without skipping.', desc: 'Pick one album and experience it from the first track to the last as intended.' },
  { id: 13, category: 'Listening Challenges', emoji: '🌍', title: 'Listen to a song in another language.', desc: 'Explore a great song in Korean, Japanese, Spanish, French, Malay, or any new language.' },

  // Social Challenges (4)
  { id: 14, category: 'Social Challenges', emoji: '💬', title: 'Give someone a genuine compliment.', desc: 'Notice something kind, stylish, or impressive about someone and tell them today.' },
  { id: 15, category: 'Social Challenges', emoji: '📩', title: 'Send a message to someone you have not talked to in a while.', desc: 'A simple “Hey! Hope you’ve been doing well!” can brighten someone’s entire day.' },
  { id: 16, category: 'Social Challenges', emoji: '🙏', title: 'Thank someone who helped you recently.', desc: 'Let a friend, classmate, or family member know you genuinely appreciated their help.' },
  { id: 17, category: 'Social Challenges', emoji: '👋', title: 'Have a conversation with someone new.', desc: 'Say hello to a classmate, teammate, or neighbor you haven’t chatted with before.' },

  // Creativity Challenges (5)
  { id: 18, category: 'Creativity Challenges', emoji: '📝', title: 'Write down three things you appreciate today.', desc: 'List three small or big things that brought you comfort, joy, or gratitude.' },
  { id: 19, category: 'Creativity Challenges', emoji: '🎨', title: 'Draw something using only three colours.', desc: 'Doodle on paper or digitally—keep it fun, messy, and strictly three colours.' },
  { id: 20, category: 'Creativity Challenges', emoji: '📻', title: 'Create a simple playlist.', desc: 'Pick 5 songs that capture your exact mood today and give the playlist a cute name.' },
  { id: 21, category: 'Creativity Challenges', emoji: '📖', title: 'Write a short paragraph about your day.', desc: 'Capture one highlight, one feeling, and one tiny detail you want to remember.' },
  { id: 22, category: 'Creativity Challenges', emoji: '🖼️', title: 'Take a photo and give it a creative title.', desc: 'Snap any scene nearby and invent a poetic or funny movie-style title for it.' },

  // Daily Life Challenges (8)
  { id: 23, category: 'Daily Life Challenges', emoji: '💧', title: 'Drink enough water today.', desc: 'Keep a bottle close by and stay hydrated throughout your classes and activities.' },
  { id: 24, category: 'Daily Life Challenges', emoji: '🗂️', title: 'Organise your study table.', desc: 'Clear away clutter and arrange your workspace so your mind feels lighter.' },
  { id: 25, category: 'Daily Life Challenges', emoji: '📵', title: 'Spend 15 minutes away from your phone.', desc: 'Put your screen on silent for 15 minutes and enjoy a calm real-world break.' },
  { id: 26, category: 'Daily Life Challenges', emoji: '🍜', title: 'Try a new food.', desc: 'Order a snack, drink, or meal you haven’t tried before and rate the experience.' },
  { id: 27, category: 'Daily Life Challenges', emoji: '🌅', title: 'Watch the sunset.', desc: 'Take five quiet minutes in the evening to watch the sky change colours.' },
  { id: 28, category: 'Daily Life Challenges', emoji: '📚', title: 'Learn five new words.', desc: 'Pick five interesting words in English or another language and try using one today.' },
  { id: 29, category: 'Daily Life Challenges', emoji: '📰', title: 'Read something interesting for 10 minutes.', desc: 'Read a book chapter, magazine piece, or blog article just for curiosity.' },
  { id: 30, category: 'Daily Life Challenges', emoji: '🚶', title: 'Take a short walk.', desc: 'Get some fresh air, stretch your legs, and clear your head for 10–15 minutes.' }
];

// State
let currentChallenge = null;
let currentCompleted = false;

// DOM Elements
const startCard = document.getElementById('challenge-start');
const activeCard = document.getElementById('challenge-active');
const giveChallengeBtn = document.getElementById('give-challenge-btn');
const newChallengeBtn = document.getElementById('new-challenge-btn');
const completeChallengeBtn = document.getElementById('complete-challenge-btn');
const congratsBanner = document.getElementById('congrats-banner');

const chEmoji = document.getElementById('ch-emoji');
const chCategory = document.getElementById('ch-category');
const chTitle = document.getElementById('ch-title');
const chDesc = document.getElementById('ch-desc');

const completedCountEl = document.getElementById('completed-count');
const totalChallengesEl = document.getElementById('total-challenges');
const categoryCountsEl = document.getElementById('category-counts');
const resetCounterBtn = document.getElementById('reset-counter-btn');

function getCompletedCount() {
  return Number(loadFromStorage(COMPLETED_COUNT_KEY, 0)) || 0;
}

function updateCounterUI() {
  const count = getCompletedCount();
  completedCountEl.textContent = String(count);
  totalChallengesEl.textContent = String(challenges.length);
  resetCounterBtn.hidden = count === 0;
}

function renderCategorySummary() {
  const counts = {};
  challenges.forEach((c) => {
    counts[c.category] = (counts[c.category] || 0) + 1;
  });

  categoryCountsEl.innerHTML = Object.entries(counts)
    .map(([name, num]) => `<div class="cat-row">${name} <span>${num}</span></div>`)
    .join('');
}

function generateRandomChallenge() {
  let next = challenges[Math.floor(Math.random() * challenges.length)];
  // Avoid repeating the exact same challenge back-to-back
  if (currentChallenge && challenges.length > 1) {
    while (next.id === currentChallenge.id) {
      next = challenges[Math.floor(Math.random() * challenges.length)];
    }
  }

  currentChallenge = next;
  currentCompleted = false;

  chEmoji.textContent = next.emoji;
  chCategory.textContent = next.category;
  chTitle.textContent = next.title;
  chDesc.textContent = next.desc;

  congratsBanner.hidden = true;
  completeChallengeBtn.disabled = false;
  completeChallengeBtn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> I’ve Completed It!';

  startCard.hidden = true;
  activeCard.hidden = false;

  // Replay pop animation
  activeCard.classList.remove('pop');
  void activeCard.offsetWidth;
  activeCard.classList.add('pop');
}

giveChallengeBtn.addEventListener('click', generateRandomChallenge);
newChallengeBtn.addEventListener('click', generateRandomChallenge);

completeChallengeBtn.addEventListener('click', () => {
  if (!currentChallenge || currentCompleted) return;
  currentCompleted = true;

  const updatedCount = getCompletedCount() + 1;
  saveToStorage(COMPLETED_COUNT_KEY, updatedCount);
  updateCounterUI();

  completeChallengeBtn.disabled = true;
  completeChallengeBtn.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> Completed!';
  congratsBanner.hidden = false;
  showToast('Challenge completed! You’re making today count!');
});

resetCounterBtn.addEventListener('click', () => {
  saveToStorage(COMPLETED_COUNT_KEY, 0);
  updateCounterUI();
  showToast('Completion counter reset.');
});

// Initialize
updateCounterUI();
renderCategorySummary();
