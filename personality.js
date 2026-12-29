/* ==========================================================================
   VibeCheck - Personality Check (js/personality.js)
   20 questions (5 per MBTI dimension) + all 16 personality profiles.
   Tie-breaking rule: E >= I -> E, S >= N -> S, T >= F -> T, J >= P -> J.
   ========================================================================== */

const PERSONALITY_STORAGE_KEY = 'vibecheck_personality_history';

// EXACTLY 20 questions divided into 4 balanced dimensions (5 each)
const quizQuestions = [
  // Questions 1–5: Introversion (I) vs Extraversion (E)
  {
    dimension: 'Introversion (I) vs Extraversion (E)',
    text: 'After a long day, what helps you recharge?',
    options: [
      { letter: 'I', label: 'A', text: 'Spending time alone with my own cozy routine.' },
      { letter: 'E', label: 'B', text: 'Spending time with friends and chatting about the day.' }
    ]
  },
  {
    dimension: 'Introversion (I) vs Extraversion (E)',
    text: 'When meeting new people, you usually:',
    options: [
      { letter: 'I', label: 'A', text: 'Wait until someone starts a conversation first.' },
      { letter: 'E', label: 'B', text: 'Start conversations easily and introduce yourself.' }
    ]
  },
  {
    dimension: 'Introversion (I) vs Extraversion (E)',
    text: 'During a group project discussion, you are more likely to:',
    options: [
      { letter: 'I', label: 'A', text: 'Think quietly first and share once your idea is ready.' },
      { letter: 'E', label: 'B', text: 'Talk your ideas out loud while brainstorming with the group.' }
    ]
  },
  {
    dimension: 'Introversion (I) vs Extraversion (E)',
    text: 'Your ideal weekend plan sounds more like:',
    options: [
      { letter: 'I', label: 'A', text: 'A chill hangout with one close friend or solo me-time.' },
      { letter: 'E', label: 'B', text: 'Going to a lively event, cafe, or outing with a group.' }
    ]
  },
  {
    dimension: 'Introversion (I) vs Extraversion (E)',
    text: 'When something exciting happens to you, what do you do first?',
    options: [
      { letter: 'I', label: 'A', text: 'Enjoy the moment privately before telling a few people.' },
      { letter: 'E', label: 'B', text: 'Share it right away in the group chat or call a friend.' }
    ]
  },

  // Questions 6–10: Sensing (S) vs Intuition (N)
  {
    dimension: 'Sensing (S) vs Intuition (N)',
    text: 'When learning something new, you prefer:',
    options: [
      { letter: 'S', label: 'A', text: 'Clear facts, step-by-step guides, and practical examples.' },
      { letter: 'N', label: 'B', text: 'Exploring big ideas, concepts, and creative possibilities.' }
    ]
  },
  {
    dimension: 'Sensing (S) vs Intuition (N)',
    text: 'What kind of conversations keep you hooked the longest?',
    options: [
      { letter: 'S', label: 'A', text: 'Real-life stories, food spots, travel plans, and daily life.' },
      { letter: 'N', label: 'B', text: '“What if” theories, future dreams, and hidden meanings.' }
    ]
  },
  {
    dimension: 'Sensing (S) vs Intuition (N)',
    text: 'When reading instructions for a new app or assignment, you usually:',
    options: [
      { letter: 'S', label: 'A', text: 'Follow the exact details carefully from start to finish.' },
      { letter: 'N', label: 'B', text: 'Skim the main goal and experiment with your own approach.' }
    ]
  },
  {
    dimension: 'Sensing (S) vs Intuition (N)',
    text: 'People often notice that you are good at:',
    options: [
      { letter: 'S', label: 'A', text: 'Spotting small practical details right in front of you.' },
      { letter: 'N', label: 'B', text: 'Imagining creative angles and seeing the bigger picture.' }
    ]
  },
  {
    dimension: 'Sensing (S) vs Intuition (N)',
    text: 'When choosing a movie, book, or podcast, you are drawn to:',
    options: [
      { letter: 'S', label: 'A', text: 'Relatable, realistic stories based on everyday experiences.' },
      { letter: 'N', label: 'B', text: 'Imaginative worlds, mysteries, or thought-provoking themes.' }
    ]
  },

  // Questions 11–15: Thinking (T) vs Feeling (F)
  {
    dimension: 'Thinking (T) vs Feeling (F)',
    text: 'When making decisions, you usually:',
    options: [
      { letter: 'T', label: 'A', text: 'Focus on logic, facts, and objective reasons.' },
      { letter: 'F', label: 'B', text: 'Consider people’s feelings, values, and situations.' }
    ]
  },
  {
    dimension: 'Thinking (T) vs Feeling (F)',
    text: 'If a friend asks for feedback on their presentation, you tend to:',
    options: [
      { letter: 'T', label: 'A', text: 'Point out what can be improved clearly and honestly.' },
      { letter: 'F', label: 'B', text: 'Highlight what they did well first and keep feedback gentle.' }
    ]
  },
  {
    dimension: 'Thinking (T) vs Feeling (F)',
    text: 'When there is a disagreement in a group chat, you care most about:',
    options: [
      { letter: 'T', label: 'A', text: 'Finding the fairest, most logical solution.' },
      { letter: 'F', label: 'B', text: 'Making sure everyone feels respected and heard.' }
    ]
  },
  {
    dimension: 'Thinking (T) vs Feeling (F)',
    text: 'Which compliment feels better to receive?',
    options: [
      { letter: 'T', label: 'A', text: '“You’re so smart, fair, and great at solving problems.”' },
      { letter: 'F', label: 'B', text: '“You’re so kind, understanding, and easy to talk to.”' }
    ]
  },
  {
    dimension: 'Thinking (T) vs Feeling (F)',
    text: 'When watching a friend make a risky choice, you usually:',
    options: [
      { letter: 'T', label: 'A', text: 'Walk them through the pros, cons, and likely outcomes.' },
      { letter: 'F', label: 'B', text: 'Ask how they feel about it and support them emotionally.' }
    ]
  },

  // Questions 16–20: Judging (J) vs Perceiving (P)
  {
    dimension: 'Judging (J) vs Perceiving (P)',
    text: 'When completing assignments, you prefer:',
    options: [
      { letter: 'J', label: 'A', text: 'Planning everything early and finishing before the deadline.' },
      { letter: 'P', label: 'B', text: 'Working flexibly and adapting your pace along the way.' }
    ]
  },
  {
    dimension: 'Judging (J) vs Perceiving (P)',
    text: 'How does your study desk or digital folder usually look?',
    options: [
      { letter: 'J', label: 'A', text: 'Neatly organized with labels and a place for everything.' },
      { letter: 'P', label: 'B', text: 'A bit messy, but you somehow know where everything is.' }
    ]
  },
  {
    dimension: 'Judging (J) vs Perceiving (P)',
    text: 'When planning a trip with friends, you like to:',
    options: [
      { letter: 'J', label: 'A', text: 'Have a clear itinerary with timings and places confirmed.' },
      { letter: 'P', label: 'B', text: 'Keep things open and decide spontaneously when you arrive.' }
    ]
  },
  {
    dimension: 'Judging (J) vs Perceiving (P)',
    text: 'What stresses you out more during a busy week?',
    options: [
      { letter: 'J', label: 'A', text: 'Last-minute changes to plans you already organized.' },
      { letter: 'P', label: 'B', text: 'Strict schedules that leave zero room for flexibility.' }
    ]
  },
  {
    dimension: 'Judging (J) vs Perceiving (P)',
    text: 'When you have a free afternoon, you usually:',
    options: [
      { letter: 'J', label: 'A', text: 'Check off a short to-do list first so you can relax guilt-free.' },
      { letter: 'P', label: 'B', text: 'Follow whatever sounds fun or interesting in the moment.' }
    ]
  }
];

// Full descriptions for ALL 16 personality types
const personalityTypes = {
  ISTJ: {
    emoji: '📘',
    name: 'The Steady Planner',
    desc: 'You are reliable, grounded, and love having things in order. Friends know they can always count on you to show up and follow through.',
    characteristics: ['Responsible', 'Organized', 'Detail-oriented', 'Calm'],
    strengths: ['Consistent and dependable in group work', 'Strong focus on practical accuracy', 'Stays calm when deadlines get close'],
    weaknesses: ['Can feel stressed by sudden plan changes', 'Sometimes too hard on yourself', 'May hesitate to try untested ideas'],
    social: 'Loyal to a small circle of trusted friends. You prefer honest, straightforward chats over loud small talk.',
    workstyle: 'You learn best with clear syllabi, checklists, structured notes, and realistic timelines.',
    quote: '“Small consistent steps always beat last-minute panic.”'
  },
  ISFJ: {
    emoji: '🌷',
    name: 'The Cozy Supporter',
    desc: 'Warm, thoughtful, and quietly observant. You notice the little things that make other people feel comfortable and appreciated.',
    characteristics: ['Caring', 'Patient', 'Loyal', 'Thoughtful'],
    strengths: ['Remembers meaningful details about friends', 'Creates calm, welcoming spaces', 'Dedicated and thorough with tasks'],
    weaknesses: ['May say “yes” even when tired', 'Tends to avoid conflict', 'Can bottle up stress instead of sharing it'],
    social: 'You thrive in gentle, supportive friendships where kindness and trust come naturally.',
    workstyle: 'Hands-on examples, step-by-step practice, and peaceful study environments help you shine.',
    quote: '“Kindness is never wasted—it always leaves the room brighter.”'
  },
  INFJ: {
    emoji: '🌙',
    name: 'The Insightful Dreamer',
    desc: 'Deep, creative, and quietly empathetic. You like understanding why people feel the way they do and imagining meaningful futures.',
    characteristics: ['Empathetic', 'Reflective', 'Idealistic', 'Creative'],
    strengths: ['Reads people and vibes intuitively', 'Thinks deeply about long-term meaning', 'Gives sincere, thoughtful advice'],
    weaknesses: ['Can overthink conversations late at night', 'Prone to social burnout', 'Sets very high personal standards'],
    social: 'You prefer deep 1-on-1 conversations over big crowds and value authentic connections.',
    workstyle: 'You excel when assignments connect to purpose, storytelling, or independent research.',
    quote: '“Protect your quiet energy—it’s where your clarity lives.”'
  },
  INTJ: {
    emoji: '♟️',
    name: 'The Quiet Strategist',
    desc: 'Independent, curious, and always thinking two steps ahead. You love turning complex challenges into clean, smart plans.',
    characteristics: ['Strategic', 'Analytical', 'Independent', 'Focused'],
    strengths: ['Spots patterns and efficient solutions quickly', 'Self-motivated and disciplined', 'Stays objective under pressure'],
    weaknesses: ['Can seem distant when deep in thought', 'Gets impatient with unclear plans', 'Sometimes forgets to celebrate small wins'],
    social: 'Selective with energy—you click best with people who respect honesty, ideas, and personal space.',
    workstyle: 'Independent study, logical frameworks, and clear long-term goals bring out your best work.',
    quote: '“Work smart, stay curious, and let results speak quietly.”'
  },
  ISTP: {
    emoji: '🛠️',
    name: 'The Cool Improviser',
    desc: 'Chill, observant, and hands-on. You prefer figuring things out in real time rather than reading a 20-page manual.',
    characteristics: ['Practical', 'Resourceful', 'Calm', 'Independent'],
    strengths: ['Great at troubleshooting unexpected issues', 'Adapts quickly in real-world situations', 'Keeps a cool head during chaos'],
    weaknesses: ['Can lose interest in repetitive routines', 'May keep feelings too private', 'Sometimes puts off long-term planning'],
    social: 'Low-maintenance and easygoing—you bond best over shared activities rather than long talks.',
    workstyle: 'Learning by doing, tutorials, labs, and quick experiments keep you fully engaged.',
    quote: '“Stay calm, figure it out, and keep moving forward.”'
  },
  ISFP: {
    emoji: '🎨',
    name: 'The Aesthetic Soul',
    desc: 'Gentle, creative, and deeply in tune with the present moment. You express who you are through style, music, and little details.',
    characteristics: ['Artistic', 'Gentle', 'Authentic', 'Flexible'],
    strengths: ['Natural eye for visuals, music, and vibes', 'Open-minded and accepting of others', 'Lives sincerely in the moment'],
    weaknesses: ['Dislikes rigid rules or heavy criticism', 'Can procrastinate on boring tasks', 'Sometimes struggles to speak up for needs'],
    social: 'Warm and easy to be around. You shine in relaxed settings with friends who let you be yourself.',
    workstyle: 'Visual notes, creative freedom, and working at your own cozy pace work best for you.',
    quote: '“Not every moment needs to be loud to be unforgettable.”'
  },
  INFP: {
    emoji: '🦋',
    name: 'The Gentle Idealist',
    desc: 'Imaginative, empathetic, and true to your heart. You care deeply about authenticity and finding meaning in everyday life.',
    characteristics: ['Imaginative', 'Empathetic', 'Authentic', 'Open-hearted'],
    strengths: ['Strong creativity and storytelling sense', 'Deeply understanding of others’ feelings', 'Stays true to personal values'],
    weaknesses: ['Can get overwhelmed by too many choices', 'Takes criticism personally at times', 'Tends to daydream instead of starting'],
    social: 'You love meaningful late-night chats, shared playlists, and friends who appreciate your real self.',
    workstyle: 'Flexible deadlines, inspiring topics, and quiet creative corners fuel your focus.',
    quote: '“Your softness and imagination are quiet superpowers.”'
  },
  INTP: {
    emoji: '💡',
    name: 'The Curious Thinker',
    desc: 'Always wondering how things work and what else might be possible. Your mind is a tab bar full of fascinating rabbit holes.',
    characteristics: ['Curious', 'Logical', 'Original', 'Open-minded'],
    strengths: ['Connects unusual ideas effortlessly', 'Strong problem-solving mindset', 'Questions assumptions thoughtfully'],
    weaknesses: ['Can jump between projects too quickly', 'May over-analyze simple decisions', 'Sometimes forgets practical deadlines'],
    social: 'Chill and witty with close friends who enjoy playful debates and random trivia.',
    workstyle: 'You thrive when given autonomy to explore why something works instead of just memorizing.',
    quote: '“Asking ‘why?’ is how every great idea begins.”'
  },
  ESTP: {
    emoji: '🔥',
    name: 'The Spontaneous Doer',
    desc: 'Bold, energetic, and always down for a side quest. You bring instant momentum and fun wherever you walk in.',
    characteristics: ['Energetic', 'Bold', 'Adaptable', 'Playful'],
    strengths: ['Acts confidently in the moment', 'Reads the room quickly', 'Makes routine days feel exciting'],
    weaknesses: ['Can get bored by long lectures', 'May act before checking every detail', 'Sometimes rushes past long-term plans'],
    social: 'Outgoing and magnetic—you love group hangouts, jokes, and spontaneous weekend trips.',
    workstyle: 'Fast-paced tasks, interactive workshops, and real-world challenges keep you energized.',
    quote: '“Life gets better when you say yes to the right plot twists.”'
  },
  ESFP: {
    emoji: '🎉',
    name: 'The Main Character',
    desc: 'Vibrant, warm, and full of good energy. You love making memories and helping everyone around you have a genuinely great time.',
    characteristics: ['Playful', 'Friendly', 'Expressive', 'Optimistic'],
    strengths: ['Lifts the mood of any group instantly', 'Warm and approachable with new people', 'Lives fully in the present'],
    weaknesses: ['Easily distracted by fun notifications', 'Dislikes strict isolation while studying', 'Can avoid uncomfortable conversations'],
    social: 'You love celebrating wins, sharing photos, and turning casual hangouts into core memories.',
    workstyle: 'Collaborative study groups, visual slides, and short energizing breaks keep you motivated.',
    quote: '“Turn ordinary days into stories worth telling.”'
  },
  ENFP: {
    emoji: '✨',
    name: 'The Vibe Curator',
    desc: 'Enthusiastic, creative, and full of heart. You spot exciting possibilities everywhere and connect effortlessly with different people.',
    characteristics: ['Enthusiastic', 'Creative', 'Warm', 'Expressive'],
    strengths: ['Generates fresh, original ideas fast', 'Encourages and uplifts friends', 'Adaptable and emotionally perceptive'],
    weaknesses: ['Starts many ideas before finishing one', 'Dislikes repetitive busywork', 'Can stretch energy too thin'],
    social: 'You make strangers feel like old friends and love deep talks mixed with big laughs.',
    workstyle: 'Brainstorming boards, varied tasks, and expressive projects help you do your best work.',
    quote: '“Stay curious, stay kind, and keep chasing what sparks joy.”'
  },
  ENTP: {
    emoji: '⚡',
    name: 'The Idea Spark',
    desc: 'Quick-witted, inventive, and allergic to boredom. You love remixing ideas, questioning rules, and keeping conversations lively.',
    characteristics: ['Inventive', 'Witty', 'Curious', 'Confident'],
    strengths: ['Thinks creatively under pressure', 'Spots clever shortcuts and angles', 'Turns boring topics into fun discussions'],
    weaknesses: ['Can get bored once the brainstorming ends', 'Sometimes debates just for fun', 'May skip fine print and details'],
    social: 'Playful and engaging—you love bouncing wild ideas off people who can keep up with your energy.',
    workstyle: 'Debates, open-ended challenges, and fast-moving projects bring out your sharpest thinking.',
    quote: '“Rules are a starting point—ideas are where the fun begins.”'
  },
  ESTJ: {
    emoji: '📋',
    name: 'The Action Organizer',
    desc: 'Clear-headed, proactive, and dependable. When a team feels stuck, you’re the one who turns chaos into a real plan.',
    characteristics: ['Organized', 'Direct', 'Dependable', 'Driven'],
    strengths: ['Gets projects done efficiently', 'Strong sense of responsibility', 'Brings clarity to messy situations'],
    weaknesses: ['Can come across a bit blunt when stressed', 'May struggle with super unstructured people', 'Finds it hard to slow down'],
    social: 'You show care through reliability, showing up on time, and planning group outings that actually happen.',
    workstyle: 'Clear expectations, shared timelines, and structured teamwork make you unstoppable.',
    quote: '“Clarity and action turn stress into momentum.”'
  },
  ESFJ: {
    emoji: '🫶',
    name: 'The Social Glue',
    desc: 'Warm, considerate, and community-minded. You’re the friend who checks in, remembers birthdays, and keeps everyone connected.',
    characteristics: ['Warm', 'Supportive', 'Cooperative', 'Attentive'],
    strengths: ['Builds strong, welcoming groups', 'Very thoughtful about others’ comfort', 'Reliable team contributor'],
    weaknesses: ['Can worry too much about pleasing everyone', 'Sensitive to group tension', 'May put own needs last'],
    social: 'Thrives in caring friend circles, club activities, and lively group chats full of updates.',
    workstyle: 'Team discussions, clear checklists, and encouraging feedback keep you performing great.',
    quote: '“Good energy grows faster when you share it with others.”'
  },
  ENFJ: {
    emoji: '🌻',
    name: 'The Warm Motivator',
    desc: 'Inspiring, empathetic, and naturally encouraging. You see the potential in people and love helping teams succeed together.',
    characteristics: ['Inspiring', 'Empathetic', 'Social', 'Dedicated'],
    strengths: ['Communicates warmly and persuasively', 'Brings people together smoothly', 'Encourages others with genuine belief'],
    weaknesses: ['Can take on other people’s stress', 'Overcommits to helping everyone', 'Feels drained if efforts go unnoticed'],
    social: 'You naturally make people feel included and love cheering friends on toward their goals.',
    workstyle: 'Collaborative leadership, meaningful group projects, and clear communication suit you best.',
    quote: '“When you lift others up, everyone rises higher.”'
  },
  ENTJ: {
    emoji: '🚀',
    name: 'The Visionary Leader',
    desc: 'Ambitious, strategic, and energetic. You enjoy setting big goals, organizing smart systems, and turning ideas into real impact.',
    characteristics: ['Confident', 'Strategic', 'Driven', 'Decisive'],
    strengths: ['Great at long-term planning and execution', 'Makes clear decisions quickly', 'Inspires focus and momentum in teams'],
    weaknesses: ['Can be impatient with slow progress', 'Sometimes forgets emotional check-ins', 'Hard on yourself when things slip'],
    social: 'Direct and energizing—you love hanging out with driven people who share big dreams.',
    workstyle: 'Goal-driven projects, efficient tools, and leadership roles let your strengths shine.',
    quote: '“Big visions start with bold decisions and steady follow-through.”'
  }
};

// Quiz state
let currentIndex = 0;
let answers = new Array(quizQuestions.length).fill(null);
let latestShareText = '';

// DOM Elements
const introArea = document.getElementById('intro-area');
const quizArea = document.getElementById('quiz-area');
const resultArea = document.getElementById('result-area');
const startQuizBtn = document.getElementById('start-quiz-btn');

const questionCounter = document.getElementById('question-counter');
const progressPercent = document.getElementById('progress-percent');
const progressFill = document.getElementById('progress-fill');
const progressBar = document.getElementById('progress-bar');
const dimensionTag = document.getElementById('dimension-tag');
const questionText = document.getElementById('question-text');
const optionsList = document.getElementById('options-list');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const retakeBtn = document.getElementById('retake-btn');
const shareResultBtn = document.getElementById('share-result-btn');
const historyContainer = document.getElementById('personality-history');
const clearHistoryBtn = document.getElementById('clear-history-btn');

function renderQuestion() {
  const q = quizQuestions[currentIndex];
  const answeredCount = answers.filter(Boolean).length;
  const percent = Math.round((answeredCount / quizQuestions.length) * 100);

  questionCounter.textContent = `Question ${currentIndex + 1} of ${quizQuestions.length}`;
  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  progressBar.setAttribute('aria-valuenow', String(percent));

  dimensionTag.textContent = q.dimension;
  questionText.textContent = `${currentIndex + 1}. ${q.text}`;

  optionsList.innerHTML = '';
  q.options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    if (answers[currentIndex] === opt.letter) {
      btn.classList.add('selected');
    }

    btn.innerHTML = `
      <span class="option-letter">${opt.label}</span>
      <span>${opt.text}</span>
    `;

    btn.addEventListener('click', () => {
      answers[currentIndex] = opt.letter;
      renderQuestion();
    });

    optionsList.appendChild(btn);
  });

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = answers[currentIndex] === null;
  nextBtn.innerHTML =
    currentIndex === quizQuestions.length - 1
      ? 'See My Result <i class="fa-solid fa-sparkles" aria-hidden="true"></i>'
      : 'Next <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
}

function calculatePersonality() {
  const counts = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  answers.forEach((letter) => {
    if (letter && Object.prototype.hasOwnProperty.call(counts, letter)) {
      counts[letter] += 1;
    }
  });

  // Consistent tie-breaking rule: E >= I, S >= N, T >= F, J >= P
  const code =
    (counts.E >= counts.I ? 'E' : 'I') +
    (counts.S >= counts.N ? 'S' : 'N') +
    (counts.T >= counts.F ? 'T' : 'F') +
    (counts.J >= counts.P ? 'J' : 'P');

  return { code, counts };
}

function showResult(code, counts) {
  const profile = personalityTypes[code];

  document.getElementById('result-code').textContent = code;
  document.getElementById('result-emoji').textContent = profile.emoji;
  document.getElementById('result-title').textContent = profile.name;
  document.getElementById('result-desc').textContent = profile.desc;
  document.getElementById('result-quote').textContent = profile.quote;

  document.getElementById('result-characteristics').innerHTML = profile.characteristics
    .map((item) => `<span class="pill-tag">${item}</span>`)
    .join('');

  document.getElementById('result-strengths').innerHTML = profile.strengths
    .map((item) => `<li>${item}</li>`)
    .join('');

  document.getElementById('result-weaknesses').innerHTML = profile.weaknesses
    .map((item) => `<li>${item}</li>`)
    .join('');

  document.getElementById('result-social').textContent = profile.social;
  document.getElementById('result-workstyle').textContent = profile.workstyle;

  const axes = [
    { left: 'Extraversion (E)', right: 'Introversion (I)', leftCount: counts.E, rightCount: counts.I },
    { left: 'Sensing (S)', right: 'Intuition (N)', leftCount: counts.S, rightCount: counts.N },
    { left: 'Thinking (T)', right: 'Feeling (F)', leftCount: counts.T, rightCount: counts.F },
    { left: 'Judging (J)', right: 'Perceiving (P)', leftCount: counts.J, rightCount: counts.P }
  ];

  document.getElementById('axis-breakdown').innerHTML = axes
    .map((axis) => {
      const total = axis.leftCount + axis.rightCount || 1;
      const leftPct = Math.round((axis.leftCount / total) * 100);
      return `
        <div class="axis-row">
          <div class="axis-labels">
            <span>${axis.left}: ${axis.leftCount}/5 (${leftPct}%)</span>
            <span>${axis.right}: ${axis.rightCount}/5 (${100 - leftPct}%)</span>
          </div>
          <div class="axis-track">
            <div class="axis-fill" style="width: ${leftPct}%;"></div>
          </div>
        </div>
      `;
    })
    .join('');

  latestShareText = `I just took the VibeCheck Personality Check and got ${code} – ${profile.name} ${profile.emoji}!`;

  // Save to LocalStorage
  const history = loadFromStorage(PERSONALITY_STORAGE_KEY, []);
  history.unshift({
    code,
    name: profile.name,
    emoji: profile.emoji,
    date: new Date().toISOString()
  });
  saveToStorage(PERSONALITY_STORAGE_KEY, history.slice(0, 6));
  renderHistory();

  quizArea.hidden = true;
  resultArea.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showToast(`Result ready: ${code} – ${profile.name}!`);
}

function renderHistory() {
  const history = loadFromStorage(PERSONALITY_STORAGE_KEY, []);
  if (history.length === 0) {
    historyContainer.innerHTML =
      '<div class="empty-state">No saved results yet. Complete the 20 questions to save your type here!</div>';
    clearHistoryBtn.hidden = true;
    return;
  }

  historyContainer.innerHTML = history
    .map(
      (entry) => `
        <div class="history-item">
          <span class="history-item-emoji" aria-hidden="true">${entry.emoji}</span>
          <div>
            <strong>${entry.code} · ${entry.name}</strong>
            <small>${formatShortDate(entry.date)}</small>
          </div>
        </div>
      `
    )
    .join('');
  clearHistoryBtn.hidden = false;
}

// Event Listeners
startQuizBtn.addEventListener('click', () => {
  introArea.hidden = true;
  resultArea.hidden = true;
  quizArea.hidden = false;
  renderQuestion();
});

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderQuestion();
  }
});

nextBtn.addEventListener('click', () => {
  if (answers[currentIndex] === null) return;
  if (currentIndex < quizQuestions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    const { code, counts } = calculatePersonality();
    showResult(code, counts);
  }
});

retakeBtn.addEventListener('click', () => {
  currentIndex = 0;
  answers = new Array(quizQuestions.length).fill(null);
  resultArea.hidden = true;
  quizArea.hidden = false;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

shareResultBtn.addEventListener('click', async () => {
  try {
    if (navigator.share) {
      await navigator.share({
        title: 'My VibeCheck Personality Result',
        text: latestShareText
      });
      return;
    }
    await copyText(latestShareText);
    showToast('Result copied! Ready to share.');
  } catch (error) {
    // Ignore user cancelling native share sheet
    if (error && error.name !== 'AbortError') {
      showToast('Could not share right now—feel free to screenshot!');
    }
  }
});

clearHistoryBtn.addEventListener('click', () => {
  saveToStorage(PERSONALITY_STORAGE_KEY, []);
  renderHistory();
  showToast('Personality history cleared.');
});

// Initialize sidebar history
renderHistory();
