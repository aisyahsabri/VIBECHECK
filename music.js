/* ==========================================================================
   VibeCheck - Music Vibe (js/music.js)
   8 multiple-choice questions -> 5 music personalities + streaming search links.
   ========================================================================== */

const MUSIC_RESULT_KEY = 'vibecheck_music_vibe_result';

// 8 multiple-choice questions
const musicQuestions = [
  {
    text: 'What kind of music do you usually enjoy?',
    options: [
      { key: 'chill', label: 'A', text: 'Calm and relaxing songs.' },
      { key: 'sad', label: 'B', text: 'Emotional and sad songs.' },
      { key: 'main', label: 'C', text: 'Energetic and upbeat songs.' },
      { key: 'romantic', label: 'D', text: 'Romantic and dreamy songs.' },
      { key: 'adventurous', label: 'E', text: 'A mix of unique genres I just discovered.' }
    ]
  },
  {
    text: 'When do you usually listen to music?',
    options: [
      { key: 'chill', label: 'A', text: 'While studying or doing homework.' },
      { key: 'sad', label: 'B', text: 'When feeling emotional or reflective.' },
      { key: 'main', label: 'C', text: 'While travelling, working out, or hanging out.' },
      { key: 'romantic', label: 'D', text: 'Before sleeping or during quiet sunsets.' },
      { key: 'adventurous', label: 'E', text: 'Anytime I want to explore a brand-new playlist.' }
    ]
  },
  {
    text: 'Choose your ideal music atmosphere:',
    options: [
      { key: 'chill', label: 'A', text: 'Peaceful and aesthetic.' },
      { key: 'sad', label: 'B', text: 'Emotional and nostalgic.' },
      { key: 'main', label: 'C', text: 'Loud and energetic.' },
      { key: 'romantic', label: 'D', text: 'Soft and romantic.' },
      { key: 'adventurous', label: 'E', text: 'Unexpected and experimental.' }
    ]
  },
  {
    text: 'Which lyrics hit closest to home for you?',
    options: [
      { key: 'chill', label: 'A', text: 'Simple lines that feel peaceful and comforting.' },
      { key: 'sad', label: 'B', text: 'Deep, honest lyrics about heartache and growing up.' },
      { key: 'main', label: 'C', text: 'Confident, hype lyrics that boost my mood.' },
      { key: 'romantic', label: 'D', text: 'Sweet, poetic lyrics about love and daydreaming.' },
      { key: 'adventurous', label: 'E', text: 'Creative storytelling or lyrics in different languages.' }
    ]
  },
  {
    text: 'Pick a dream setting to play your favourite album:',
    options: [
      { key: 'chill', label: 'A', text: 'A quiet cafe table with an iced latte.' },
      { key: 'sad', label: 'B', text: 'A rainy window seat with city lights outside.' },
      { key: 'main', label: 'C', text: 'A late-night drive with friends singing along.' },
      { key: 'romantic', label: 'D', text: 'A pink-and-lavender sky at golden hour.' },
      { key: 'adventurous', label: 'E', text: 'An indie music festival discovering new bands.' }
    ]
  },
  {
    text: 'How do you usually find new songs?',
    options: [
      { key: 'chill', label: 'A', text: 'Study, lo-fi, or ambient background playlists.' },
      { key: 'sad', label: 'B', text: 'Late-night recommendations that match my feelings.' },
      { key: 'main', label: 'C', text: 'Viral trending hits and workout mixes.' },
      { key: 'romantic', label: 'D', text: 'Movie soundtracks and acoustic covers.' },
      { key: 'adventurous', label: 'E', text: 'Deep-diving random genres and underground artists.' }
    ]
  },
  {
    text: 'What matters most to you in a song?',
    options: [
      { key: 'chill', label: 'A', text: 'A smooth, relaxing vibe that isn’t distracting.' },
      { key: 'sad', label: 'B', text: 'Raw emotion that makes me feel understood.' },
      { key: 'main', label: 'C', text: 'A catchy beat that instantly lifts my energy.' },
      { key: 'romantic', label: 'D', text: 'A gorgeous, dreamy melody.' },
      { key: 'adventurous', label: 'E', text: 'Original sounds that surprise me.' }
    ]
  },
  {
    text: 'Someone hands you the aux cord on a road trip. What do you play?',
    options: [
      { key: 'chill', label: 'A', text: 'Easygoing R&B and laid-back indie tracks.' },
      { key: 'sad', label: 'B', text: 'A soulful ballad everyone can quietly feel.' },
      { key: 'main', label: 'C', text: 'An upbeat anthem everyone knows every word to.' },
      { key: 'romantic', label: 'D', text: 'A soft, nostalgic sunset classic.' },
      { key: 'adventurous', label: 'E', text: 'A cool track nobody in the car has heard yet.' }
    ]
  }
];

// FIVE music personality results with exact descriptions & platform search queries
const musicPersonalities = {
  chill: {
    emoji: '☁️',
    name: 'CHILL SOUL',
    description:
      'You enjoy peaceful sounds and relaxing melodies. Music helps you slow down, focus and enjoy your own space.',
    traits: ['Peaceful and grounded', 'Loves cozy background vibes', 'Finds clarity through calm soundscapes'],
    genres: ['Lo-Fi Beats', 'Chill R&B', 'Ambient', 'Soft Acoustic'],
    quote: '“Peace is its own kind of favourite song.”',
    playlistTitle: 'Slow Mornings & Soft Focus',
    playlistDesc: 'Warm lo-fi loops, mellow R&B, and gentle instrumentals for studying or unwinding.',
    searchQuery: 'chill lofi relaxing playlist',
    trendingSongs: [
      { title: 'Snooze', artist: 'SZA', emoji: '☁️', vibe: 'Smooth, laid-back R&B perfect for unwinding.' },
      { title: 'Glue Song', artist: 'beabadoobee', emoji: '🍵', vibe: 'Soft, cozy acoustic sweetness for quiet days.' }
    ]
  },
  sad: {
    emoji: '🌧️',
    name: 'SAD SONG ENTHUSIAST',
    description:
      'You connect deeply with emotional lyrics and meaningful melodies. Sometimes, sad songs make you feel understood.',
    traits: ['Emotionally intuitive', 'Appreciates honest storytelling', 'Finds comfort in nostalgic tunes'],
    genres: ['Indie Ballads', 'Alternative Pop', 'Soul', 'Piano Acoustic'],
    quote: '“Good music says the things we couldn’t quite put into words.”',
    playlistTitle: 'Midnight Feelings & Rainy Windows',
    playlistDesc: 'Heartfelt vocals, soft piano, and reflective tracks for late-night thoughts.',
    searchQuery: 'emotional sad songs playlist',
    trendingSongs: [
      { title: 'WILDFLOWER', artist: 'Billie Eilish', emoji: '🌧️', vibe: 'Deep, vulnerable, late-night headphones track.' },
      { title: 'Glimpse of Us', artist: 'Joji', emoji: '🎹', vibe: 'Heartfelt piano ballad for emotional resets.' }
    ]
  },
  main: {
    emoji: '⚡',
    name: 'MAIN CHARACTER ENERGY',
    description:
      'You love energetic songs that make ordinary moments feel exciting. You enjoy music that boosts your confidence and motivation.',
    traits: ['Confident and expressive', 'Brings upbeat energy anywhere', 'Turns daily walks into movie scenes'],
    genres: ['Pop Anthems', 'Dance-Pop', 'Hip-Hop', 'Upbeat Indie'],
    quote: '“Turn the volume up and walk like it’s your opening scene.”',
    playlistTitle: 'Confidence Boost & Golden Walk',
    playlistDesc: 'High-energy hooks, hype rhythms, and feel-good anthems to own your day.',
    searchQuery: 'upbeat energetic confidence boost playlist',
    trendingSongs: [
      { title: 'Espresso', artist: 'Sabrina Carpenter', emoji: '☕', vibe: 'Playful, confident, instant mood lifter.' },
      { title: 'Super Shy', artist: 'NewJeans', emoji: '⚡', vibe: 'Bouncy feel-good energy for daily walks.' }
    ]
  },
  romantic: {
    emoji: '🌙',
    name: 'ROMANTIC DREAMER',
    description:
      'You enjoy soft, dreamy and romantic music. You appreciate beautiful melodies and songs that create a special atmosphere.',
    traits: ['Imaginative and gentle', 'Loves aesthetic soundscapes', 'Notices beauty in every lyric'],
    genres: ['Dream Pop', 'Soft R&B', 'Bedroom Pop', 'Film Soundtracks'],
    quote: '“Some songs feel just like a lavender sunset in slow motion.”',
    playlistTitle: 'Soft Glow & Daydream Hour',
    playlistDesc: 'Airy vocals, shimmering synths, and sweet melodies made for dreaming.',
    searchQuery: 'soft romantic dreamy playlist',
    trendingSongs: [
      { title: 'Die With A Smile', artist: 'Lady Gaga & Bruno Mars', emoji: '🌙', vibe: 'Cinematic, timeless romantic duet energy.' },
      { title: 'Golden Hour', artist: 'JVKE', emoji: '🌅', vibe: 'Dreamy piano build made for sunset thoughts.' }
    ]
  },
  adventurous: {
    emoji: '🧭',
    name: 'ADVENTUROUS LISTENER',
    description:
      'You enjoy exploring different genres and discovering new sounds. You are open to trying music outside your usual preferences.',
    traits: ['Open-minded explorer', 'Always ahead on new artists', 'Loves mixing unexpected genres'],
    genres: ['Alternative', 'Indie Rock', 'Global Pop', 'Electronic Fusion'],
    quote: '“The best song you’ve ever heard might be in a genre you haven’t tried yet.”',
    playlistTitle: 'Sound Discovery & Hidden Gems',
    playlistDesc: 'An eclectic mix of indie finds, alternative beats, and fresh global tracks.',
    searchQuery: 'alternative indie mixed genre playlist',
    trendingSongs: [
      { title: 'APT.', artist: 'ROSÉ & Bruno Mars', emoji: '🎉', vibe: 'High-energy global pop-rock crossover hit.' },
      { title: 'Feels Like Summer', artist: 'Childish Gambino', emoji: '🧭', vibe: 'Unique, atmospheric groove with chill warmth.' }
    ]
  }
};

// State
let currentIdx = 0;
let answers = new Array(musicQuestions.length).fill(null);

// DOM Elements
const quizArea = document.getElementById('music-quiz-area');
const resultArea = document.getElementById('music-result-area');
const counterEl = document.getElementById('mq-counter');
const percentEl = document.getElementById('mq-percent');
const fillEl = document.getElementById('mq-fill');
const barEl = document.getElementById('mq-bar');
const questionEl = document.getElementById('mq-question');
const optionsEl = document.getElementById('mq-options');
const prevBtn = document.getElementById('mq-prev');
const nextBtn = document.getElementById('mq-next');
const retakeBtn = document.getElementById('mr-retake');

function renderQuestion() {
  const q = musicQuestions[currentIdx];
  const answeredCount = answers.filter(Boolean).length;
  const pct = Math.round((answeredCount / musicQuestions.length) * 100);

  counterEl.textContent = `Question ${currentIdx + 1} of ${musicQuestions.length}`;
  percentEl.textContent = `${pct}%`;
  fillEl.style.width = `${pct}%`;
  barEl.setAttribute('aria-valuenow', String(pct));

  questionEl.textContent = `${currentIdx + 1}. ${q.text}`;

  optionsEl.innerHTML = '';
  q.options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    if (answers[currentIdx] === opt.key) {
      btn.classList.add('selected');
    }

    btn.innerHTML = `
      <span class="option-letter">${opt.label}</span>
      <span>${opt.text}</span>
    `;

    btn.addEventListener('click', () => {
      answers[currentIdx] = opt.key;
      renderQuestion();
    });

    optionsEl.appendChild(btn);
  });

  prevBtn.disabled = currentIdx === 0;
  nextBtn.disabled = answers[currentIdx] === null;
  nextBtn.innerHTML =
    currentIdx === musicQuestions.length - 1
      ? 'Reveal My Music Vibe <i class="fa-solid fa-sparkles" aria-hidden="true"></i>'
      : 'Next <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
}

function calculateMusicResult() {
  const scores = { chill: 0, sad: 0, main: 0, romantic: 0, adventurous: 0 };
  answers.forEach((key) => {
    if (key && Object.prototype.hasOwnProperty.call(scores, key)) {
      scores[key] += 1;
    }
  });

  // Consistent tie-breaking order
  const order = ['chill', 'sad', 'main', 'romantic', 'adventurous'];
  let winner = order[0];
  order.forEach((key) => {
    if (scores[key] > scores[winner]) {
      winner = key;
    }
  });
  return winner;
}

function showResult(resultKey) {
  const profile = musicPersonalities[resultKey];
  const encodedQuery = encodeURIComponent(profile.searchQuery);

  document.getElementById('mr-emoji').textContent = profile.emoji;
  document.getElementById('mr-title').textContent = profile.name;
  document.getElementById('mr-desc').textContent = profile.description;
  document.getElementById('mr-quote').textContent = profile.quote;

  document.getElementById('mr-traits').innerHTML = profile.traits
    .map((t) => `<li>${t}</li>`)
    .join('');

  document.getElementById('mr-genres').innerHTML = profile.genres
    .map((g) => `<span class="pill-tag">${g}</span>`)
    .join('');

  document.getElementById('mr-playlist-title').textContent = profile.playlistTitle;
  document.getElementById('mr-playlist-desc').textContent = profile.playlistDesc;

  // Render 2 trending song recommendations matching this vibe
  const trendingEl = document.getElementById('mr-trending-songs');
  trendingEl.innerHTML = profile.trendingSongs
    .map((song) => {
      const songQuery = encodeURIComponent(`${song.title} ${song.artist}`);
      return `
        <article class="trending-song-card">
          <div class="trending-song-top">
            <div class="trending-song-emoji" aria-hidden="true">${song.emoji}</div>
            <div class="trending-song-info">
              <strong>${song.title}</strong>
              <span>${song.artist}</span>
            </div>
          </div>
          <p class="trending-song-vibe">${song.vibe}</p>
          <div class="trending-song-links">
            <a class="song-link-pill spotify" href="https://open.spotify.com/search/${songQuery}" target="_blank" rel="noopener noreferrer">
              <i class="fa-brands fa-spotify" aria-hidden="true"></i> Spotify
            </a>
            <a class="song-link-pill youtube" href="https://music.youtube.com/search?q=${songQuery}" target="_blank" rel="noopener noreferrer">
              <i class="fa-brands fa-youtube" aria-hidden="true"></i> YouTube Music
            </a>
          </div>
        </article>
      `;
    })
    .join('');

  // Set direct URL-encoded search links for Spotify, YouTube Music, and Apple Music
  document.getElementById('spotify-link').href = `https://open.spotify.com/search/${encodedQuery}`;
  document.getElementById('youtube-link').href = `https://music.youtube.com/search?q=${encodedQuery}`;
  document.getElementById('apple-link').href = `https://music.apple.com/search?term=${encodedQuery}`;

  saveToStorage(MUSIC_RESULT_KEY, {
    key: resultKey,
    name: profile.name,
    date: new Date().toISOString()
  });

  quizArea.hidden = true;
  resultArea.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showToast(`Your Music Vibe is ${profile.name}!`);
}

prevBtn.addEventListener('click', () => {
  if (currentIdx > 0) {
    currentIdx -= 1;
    renderQuestion();
  }
});

nextBtn.addEventListener('click', () => {
  if (answers[currentIdx] === null) return;
  if (currentIdx < musicQuestions.length - 1) {
    currentIdx += 1;
    renderQuestion();
  } else {
    showResult(calculateMusicResult());
  }
});

retakeBtn.addEventListener('click', () => {
  currentIdx = 0;
  answers = new Array(musicQuestions.length).fill(null);
  resultArea.hidden = true;
  quizArea.hidden = false;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Initialize
renderQuestion();
