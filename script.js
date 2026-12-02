/* English Detective: Mystery of the Lost Words — script.js */
(function () {
  'use strict';

  /* =====================================================
     1. QUESTION BANK  (36 questions, 8 are drawn at random each game)
     In every entry the FIRST option is the correct one; options are shuffled when shown.
     ===================================================== */
  const HINTS = {
    'Main Idea': 'The main idea is the central point of the whole paragraph, not one small detail.',
    'Vocabulary': 'Use the other words in the sentence to guess the meaning.',
    'Synonym': 'A synonym is a word with a similar meaning.',
    'Antonym': 'An antonym is a word with the OPPOSITE meaning. Do not pick a synonym!',
    'Reference': 'Look at the sentence before the word. Who or what is it talking about?',
    'Reading Comprehension': 'Go back to the passage and find the sentence that answers the question.'
  };
  const Q_MAIN = 'What is the <b>main idea</b> of the passage?';
  function M(p, c, w, e) { return { topic: 'Main Idea', passage: p, question: Q_MAIN, options: [c].concat(w), explanation: e }; }
  function V(p, word, c, w) { return { topic: 'Vocabulary', passage: p, question: 'What is the meaning of the word <b>"' + word + '"</b> in the sentence?', options: [c].concat(w), explanation: '"' + word + '" means ' + c + '.' }; }
  function S(p, word, c, w) { return { topic: 'Synonym', passage: p, question: 'Which word has the <b>closest meaning</b> (synonym) to <b>"' + word + '"</b>?', options: [c].concat(w), explanation: '"' + word + '" and "' + c + '" have similar meanings.' }; }
  function A(p, word, c, w) { return { topic: 'Antonym', passage: p, question: 'Which word is the <b>opposite</b> (antonym) of <b>"' + word + '"</b>?', options: [c].concat(w), explanation: 'The opposite of "' + word + '" is "' + c + '".' }; }
  function R(p, word, c, w) { return { topic: 'Reference', passage: p, question: 'The word <b>"' + word + '"</b> in the passage refers to ...', options: [c].concat(w), explanation: '"' + word + '" points back to ' + c + '.' }; }
  function C(p, q, c, w, e) { return { topic: 'Reading Comprehension', passage: p, question: q, options: [c].concat(w), explanation: e }; }

  const BANK = [
    M('Reading every day is a good habit. It helps us learn new words and understand the world better. Reading also makes our brain stronger, just like exercise makes our body stronger. That is why students should read for at least twenty minutes every day.',
      'Reading every day is a useful habit for students.', ['Exercise makes the body stronger.', 'Students must learn twenty new words every day.', 'Reading is only for people who like books.'], 'Every sentence explains why reading daily is good.'),
    M('Bees are very important insects. When they fly from flower to flower, they carry pollen, which helps plants grow fruits and seeds. Bees also give us honey, a sweet food that many people enjoy.',
      'Bees are important because they help plants grow and give us honey.', ['Honey is the sweetest food in the world.', 'Flowers only grow in gardens.', 'Fruits are good for our health.'], 'The paragraph explains how bees help plants and give us honey.'),
    M('Many people throw away plastic bottles. But plastic takes hundreds of years to break down. If we recycle the bottles, we can make new things and keep the earth clean.',
      'Recycling plastic helps keep the earth clean.', ['Plastic bottles are cheap to make.', 'People must stop drinking water.', 'The earth is getting hotter every year.'], 'The paragraph ends with the benefit of recycling.'),
    M('Sleep is important for students. While we sleep, the body rests and the brain stores what we learned that day. Students who sleep well can focus better in class.',
      'Good sleep helps students focus and learn.', ['Students should go to school early.', 'The brain never stops working.', 'Classes are too long for students.'], 'Every sentence is about why sleep helps students.'),
    M('Ants are small, but they are great team workers. They carry food together, build nests together, and protect their queen. Working together makes ants successful.',
      'Ants are successful because they work together.', ['Ants are bigger than other insects.', 'Every ant has its own nest.', 'Queens are the strongest ants.'], 'Look for the idea repeated in all sentences: working together.'),
    M('Water is needed by every living thing. People drink it, plants use it to grow, and many animals live in it. Without water, there would be no life on earth.',
      'Water is essential for all living things.', ['Plants grow only in water.', 'Animals live better than people.', 'People drink too little water.'], 'People, plants and animals all need water.'),

    V('The detective was <b>curious</b> about the strange footprints, so she looked at them very carefully.', 'curious', 'wanting to know more', ['feeling sleepy', 'being angry', 'being afraid']),
    V('The guard showed us an <b>ancient</b> vase that was over two thousand years old.', 'ancient', 'very old', ['very new', 'very heavy', 'very expensive']),
    V('Dina is very <b>generous</b>. She shares her lunch with anyone who is hungry.', 'generous', 'happy to give and share', ['always late', 'very shy', 'good at cooking']),
    V('Be careful with that glass! It is very <b>fragile</b>.', 'fragile', 'easily broken', ['very clean', 'very strong', 'very cheap']),
    V('The detective felt <b>exhausted</b> after searching the whole town all day.', 'exhausted', 'very tired', ['very hungry', 'very excited', 'very proud']),
    V('The students were <b>delighted</b> when they heard the case was solved.', 'delighted', 'very happy', ['very worried', 'very bored', 'very surprised and scared']),

    S('The thief hid behind an <b>enormous</b> tree in the park.', 'enormous', 'huge', ['tiny', 'thin', 'short']),
    S('The thief ran <b>rapidly</b> down the street.', 'rapidly', 'quickly', ['slowly', 'quietly', 'happily']),
    S('The detective will <b>begin</b> the search at nine o\'clock.', 'begin', 'start', ['finish', 'stop', 'cancel']),
    S('The firefighter was very <b>brave</b> when he entered the burning house.', 'brave', 'courageous', ['careless', 'frightened', 'lazy']),
    S('Please do not <b>shout</b> in the library.', 'shout', 'yell', ['whisper', 'sing', 'smile']),
    S('Rina is a <b>clever</b> girl who solves puzzles quickly.', 'clever', 'smart', ['silly', 'shy', 'tall']),

    A('The library was <b>silent</b> when the detective came in.', 'silent', 'noisy', ['quiet', 'empty', 'dark']),
    A('The statue is <b>ancient</b>, but the building next to it is brand new.', 'ancient', 'modern', ['old', 'famous', 'broken']),
    A('Rudi is <b>generous</b>, but his cousin is very selfish.', 'generous', 'selfish', ['kind', 'rich', 'polite']),
    A('The surface of the table was <b>smooth</b>.', 'smooth', 'rough', ['flat', 'shiny', 'clean']),
    A('The first question was <b>difficult</b>.', 'difficult', 'easy', ['hard', 'long', 'strange']),
    A('The treasure box was <b>empty</b>.', 'empty', 'full', ['open', 'small', 'old']),

    R('Rina and Budi found a secret box under the bench. They opened <b>it</b> and found an old map inside.', 'it', 'the secret box', ['the bench', 'the old map', 'Rina']),
    R('Tono found a key. He called his sister and gave <b>her</b> the key.', 'her', 'his sister', ['Tono', 'the key', 'the door']),
    R('The twins love painting. <b>They</b> paint every weekend at the park.', 'They', 'the twins', ['the weekends', 'the paintings', 'the park']),
    R('Mr. Hasan is the school guard. <b>He</b> checks every room before going home.', 'He', 'Mr. Hasan', ['every room', 'the school', 'the students']),
    R('The thieves hid the gold in a cave. <b>There</b>, nobody could find it.', 'There', 'in a cave', ['in the gold', 'at home', 'at school']),
    R('Bella has a cat and a rabbit. She feeds <b>them</b> every morning.', 'them', 'the cat and the rabbit', ['Bella', 'the morning', 'the cat only']),

    C('Mia is a young detective. Every Saturday, she visits the park to look for clues about the missing books. Last Saturday, she found a muddy footprint near the old bench. The footprint was very large, so she thought the thief was a tall person.',
      'Why did Mia think the thief was a tall person?', 'Because the footprint was very large.', ['Because she saw the thief.', 'Because the bench was old.', 'Because the books were heavy.'], 'The text says the footprint was very large, so she thought the thief was tall.'),
    C('The old clock tower stopped working at exactly nine o\'clock last night. The townspeople were worried because the clock had never stopped before. In the morning, the mayor discovered that someone had taken the largest gear from inside the clock.',
      'What did the mayor discover in the morning?', 'Someone had taken the largest gear.', ['The clock had moved to another town.', 'The tower had a new colour.', 'The townspeople had fixed the clock.'], 'The last sentence tells what the mayor discovered.'),
    C('On Sunday, Rafi went to the river with his father. They fished for three hours but caught nothing. On the way home, they bought fresh fish at the market and ate it for dinner.',
      'How did Rafi\'s family get fish for dinner?', 'They bought it at the market.', ['They caught it in the river.', 'A neighbour gave it to them.', 'They grew it at home.'], 'They caught nothing, so they bought fish on the way home.'),
    C('Dark clouds covered the sky and the wind became strong. The students ran inside just before the heavy rain began.',
      'Why did the students run inside?', 'Because heavy rain was coming.', ['Because the bell rang.', 'Because the class was over.', 'Because they were cold.'], 'Dark clouds and strong wind warned them about the rain.'),
    C('The school library opens at 7 a.m. and closes at 3 p.m. Students may borrow two books for one week. Late books cost five hundred rupiah per day.',
      'How many books may a student borrow?', 'Two books.', ['One book.', 'Five books.', 'As many as they like.'], 'Read the second sentence of the passage.'),
    C('Sari lost her red notebook on Monday. She searched her bag, her desk, and the canteen. Finally, a friend found it in the library and returned it to her.',
      'Where was the notebook found?', 'In the library.', ['In her bag.', 'On her desk.', 'In the canteen.'], 'Look at the last sentence: "Finally ..."')
  ];

  // The 8 places where clues appear on the map (questions are assigned to them at random)
  const SPOTS = [
    { place: 'Library', x: 140, y: 208 }, { place: 'Museum', x: 480, y: 208 },
    { place: 'Cafe', x: 825, y: 208 }, { place: 'Pond', x: 200, y: 452 },
    { place: 'Old School', x: 105, y: 452 }, { place: 'Park Bench', x: 480, y: 485 },
    { place: 'Flower Garden', x: 660, y: 335 }, { place: 'Clock Tower', x: 800, y: 482 }
  ];
  const CLUE_COUNT = SPOTS.length;
  let CLUES = [];
  let used = {};   // remembers questions already asked so replays feel fresh

  function pickOne(list) {
    let fresh = list.filter(function (q) { return !used[q.key]; });
    if (!fresh.length) { list.forEach(function (q) { delete used[q.key]; }); fresh = list; }
    const q = fresh[Math.floor(Math.random() * fresh.length)];
    used[q.key] = true;
    return q;
  }

  // 1 question from each of the 6 topics + 2 extra random ones, in random order & random places
  function buildClues() {
    BANK.forEach(function (q, i) { q.key = i; q.hint = HINTS[q.topic]; q.answer = 0; });
    const topics = Object.keys(HINTS);
    const chosen = topics.map(function (t) { return pickOne(BANK.filter(function (q) { return q.topic === t; })); });
    while (chosen.length < CLUE_COUNT) {
      chosen.push(pickOne(BANK.filter(function (q) { return chosen.indexOf(q) < 0; })));
    }
    const spots = shuffle(SPOTS);
    CLUES = shuffle(chosen).map(function (q, i) {
      return Object.assign({}, q, { id: i + 1, place: spots[i].place, x: spots[i].x, y: spots[i].y });
    });
  }

  const POINTS_FIRST = 20;
  const POINTS_SECOND = 10;
  const MAX_ATTEMPTS = 2;
  const MAX_SCORE = CLUE_COUNT * POINTS_FIRST;

  /* =====================================================
     2. MAP DATA
     ===================================================== */
  const W = 960, H = 600, OUT = '#2b2d42';

  const BUILDINGS = [
    { name: 'Library',    x: 40,  y: 40,  w: 200, h: 130, color: '#ffe0a3', roof: '#ef6f4f' },
    { name: 'Museum',     x: 380, y: 30,  w: 200, h: 140, color: '#d9c8ff', roof: '#7b61c9' },
    { name: 'Cafe',       x: 740, y: 50,  w: 170, h: 120, color: '#ffc8dd', roof: '#e0568f' },
    { name: 'Old School', x: 40,  y: 480, w: 130, h: 100, color: '#bde0fe', roof: '#3a86ff' }
  ];
  const TOWER = { x: 760, y: 300, w: 80, h: 140 };
  const POND = { cx: 200, cy: 372, rx: 90, ry: 50 };
  const TREES = [[40, 360], [370, 330], [620, 200], [600, 540], [350, 545], [910, 330], [900, 540], [250, 560]];

  const OBSTACLES = [];
  BUILDINGS.forEach(function (b) { OBSTACLES.push({ x: b.x, y: b.y + 30, w: b.w, h: b.h - 30 }); });
  OBSTACLES.push({ x: TOWER.x, y: TOWER.y + 30, w: TOWER.w, h: TOWER.h - 30 });
  OBSTACLES.push({ x: POND.cx - 78, y: POND.cy - 40, w: 156, h: 80 });
  TREES.forEach(function (t) { OBSTACLES.push({ x: t[0] - 14, y: t[1] + 12, w: 28, h: 18 }); });

  // deterministic decoration
  let seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  const TUFTS = [];
  for (let i = 0; i < 70; i++) TUFTS.push({ x: rnd() * W, y: 60 + rnd() * (H - 60), s: 5 + rnd() * 6 });
  const FLOWERS = [];
  const FLOWER_COLORS = ['#ff6b9d', '#ffd23f', '#ffffff', '#ff8c42', '#c77dff'];
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI * 2, r = 25 + rnd() * 70;
    FLOWERS.push({ x: 660 + Math.cos(a) * r * 1.2, y: 335 + Math.sin(a) * r * 0.65, c: FLOWER_COLORS[i % 5], p: rnd() * 6 });
  }

  /* =====================================================
     3. STATE & ELEMENTS
     ===================================================== */
  const $ = function (id) { return document.getElementById(id); };
  const canvas = $('gameCanvas');
  const ctx = canvas.getContext('2d');

  const screens = { start: $('screen-start'), how: $('screen-how'), game: $('screen-game'), end: $('screen-end') };

  const keys = { up: false, down: false, left: false, right: false };
  const player = { x: 480, y: 330, dir: 1, moving: false, step: 0 };

  let state = null;       // game state
  let running = false;
  let lastTime = 0;
  let t = 0;
  let soundOn = true;
  let audioCtx = null;
  let toastTimer = null;
  let zoom = 1;
  function fitZoom() { zoom = window.innerWidth < 700 ? 1.7 : 1; }
  window.addEventListener('resize', fitZoom);
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) document.body.classList.add('touch');
  const floatTexts = [];

  // modal state
  let modalOpen = false;
  let current = null;
  let attempts = 0;
  let locked = false;

  function newState() {
    return { score: 0, results: {}, done: 0 };
  }

  /* =====================================================
     4. SCREENS
     ===================================================== */
  function show(name) {
    Object.keys(screens).forEach(function (k) { screens[k].classList.toggle('active', k === name); });
    window.scrollTo(0, 0);
  }

  function startGame() {
    buildClues();
    fitZoom();
    state = newState();
    player.x = 480; player.y = 330; player.dir = 1; player.moving = false;
    clearKeys();
    floatTexts.length = 0;
    modalOpen = false;
    $('modal').classList.add('hidden');
    buildDots();
    updateHud(false);
    show('game');
    if (!running) {
      running = true;
      lastTime = performance.now();
      requestAnimationFrame(loop);
    }
    showToast('🕵️ The Word Thief stole the lost words! Find all ' + CLUE_COUNT + ' clues.', 4500);
  }

  function goHome() {
    running = false;
    modalOpen = false;
    $('modal').classList.add('hidden');
    show('start');
  }

  /* =====================================================
     5. INPUT
     ===================================================== */
  function clearKeys() { keys.up = keys.down = keys.left = keys.right = false; }

  function setKey(e, value) {
    const k = e.key.toLowerCase();
    let used = true;
    if (k === 'w' || k === 'arrowup') keys.up = value;
    else if (k === 's' || k === 'arrowdown') keys.down = value;
    else if (k === 'a' || k === 'arrowleft') keys.left = value;
    else if (k === 'd' || k === 'arrowright') keys.right = value;
    else used = false;
    return used;
  }

  window.addEventListener('keydown', function (e) {
    if (!screens.game.classList.contains('active')) return;

    if (modalOpen) {
      const k = e.key.toLowerCase();
      const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
      if (Object.prototype.hasOwnProperty.call(map, k) && !locked) {
        const btns = $('mOptions').querySelectorAll('.option');
        if (btns[map[k]] && !btns[map[k]].disabled) btns[map[k]].click();
      } else if ((k === 'enter' || k === ' ') && !$('mContinue').classList.contains('hidden')) {
        e.preventDefault();
        $('mContinue').click();
      }
      return;
    }

    if (setKey(e, true)) e.preventDefault();
  });

  window.addEventListener('keyup', function (e) { setKey(e, false); });
  window.addEventListener('blur', clearKeys);

  /* =====================================================
     6. AUDIO (tiny beeps, optional)
     ===================================================== */
  function beep(freq, dur, type, delay) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      const start = audioCtx.currentTime + (delay || 0);
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.07, start);
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(start); o.stop(start + dur);
    } catch (err) { /* audio not available */ }
  }
  function sfxOpen() { beep(660, 0.12, 'triangle'); beep(880, 0.14, 'triangle', 0.1); }
  function sfxGood() { beep(660, 0.12, 'sine'); beep(880, 0.12, 'sine', 0.1); beep(1100, 0.2, 'sine', 0.2); }
  function sfxBad() { beep(220, 0.25, 'sawtooth'); }

  /* =====================================================
     7. HUD & TOAST
     ===================================================== */
  function buildDots() {
    const box = $('clueDots');
    box.innerHTML = '';
    CLUES.forEach(function () { box.appendChild(document.createElement('span')); });
  }

  function updateHud(pop) {
    $('hudScore').textContent = state.score;
    $('hudClues').textContent = state.done + ' / ' + CLUES.length;
    $('hudBar').style.width = (state.done / CLUES.length * 100) + '%';
    const dots = $('clueDots').children;
    CLUES.forEach(function (c, i) {
      const r = state.results[c.id];
      dots[i].className = r ? (r.correct ? 'ok' : 'miss') : '';
    });
    if (pop) {
      const el = $('hudScore');
      el.classList.remove('pop');
      void el.offsetWidth;
      el.classList.add('pop');
    }
  }

  function showToast(text, ms) {
    const el = $('toast');
    el.textContent = text;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.add('hidden'); }, ms || 3000);
  }

  /* =====================================================
     8. CLUE / QUESTION SYSTEM
     ===================================================== */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function openClue(clue) {
    modalOpen = true;
    current = clue;
    attempts = 0;
    locked = false;
    clearKeys();
    player.moving = false;
    sfxOpen();

    $('mTopic').textContent = clue.topic;
    $('mPlace').textContent = '📍 ' + clue.place;

    const pass = $('mPassage');
    if (clue.passage) { pass.innerHTML = clue.passage; pass.classList.remove('hidden'); }
    else { pass.classList.add('hidden'); }

    $('mQuestion').innerHTML = clue.question;

    const opts = $('mOptions');
    opts.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    shuffle([0, 1, 2, 3]).forEach(function (origIdx, pos) {
      const b = document.createElement('button');
      b.className = 'option';
      b.type = 'button';
      b.dataset.idx = String(origIdx);
      const l = document.createElement('span');
      l.className = 'letter';
      l.textContent = letters[pos];
      const txt = document.createElement('span');
      txt.textContent = clue.options[origIdx];
      b.appendChild(l); b.appendChild(txt);
      b.addEventListener('click', function () { choose(b); });
      opts.appendChild(b);
    });

    const fb = $('mFeedback');
    fb.className = 'feedback hidden';
    fb.innerHTML = '';
    $('mContinue').classList.add('hidden');
    $('modal').classList.remove('hidden');
  }

  function setFeedback(kind, html) {
    const fb = $('mFeedback');
    fb.className = 'feedback ' + kind;
    fb.innerHTML = html;
  }

  function lockOptions() {
    $('mOptions').querySelectorAll('.option').forEach(function (b) { b.disabled = true; });
  }

  function choose(btn) {
    if (locked || btn.disabled) return;
    const idx = parseInt(btn.dataset.idx, 10);
    attempts++;

    if (idx === current.answer) {
      locked = true;
      const pts = attempts === 1 ? POINTS_FIRST : POINTS_SECOND;
      state.score += pts;
      state.results[current.id] = { correct: true, points: pts };
      btn.classList.add('correct');
      lockOptions();
      sfxGood();
      setFeedback('good', '✅ Correct! Great detective work! <b>+' + pts + ' points</b><small>' + current.explanation + '</small>');
      finishClue(true, pts);
    } else {
      btn.classList.add('wrong');
      btn.disabled = true;
      sfxBad();
      if (attempts >= MAX_ATTEMPTS) {
        locked = true;
        state.results[current.id] = { correct: false, points: 0 };
        lockOptions();
        $('mOptions').querySelectorAll('.option').forEach(function (b) {
          if (parseInt(b.dataset.idx, 10) === current.answer) b.classList.add('correct');
        });
        setFeedback('bad', '❌ Not correct. The right answer is: <b>' + current.options[current.answer] + '</b><small>' + current.explanation + '</small>');
        finishClue(false, 0);
      } else {
        setFeedback('try', '🤔 Not quite. Try again!<small>💡 Hint: ' + current.hint + '</small>');
      }
    }
  }

  function finishClue(correct, pts) {
    state.done++;
    updateHud(correct);
    floatTexts.push({
      x: current.x, y: current.y - 50,
      text: correct ? '+' + pts : 'Oops!',
      color: correct ? '#1fa85a' : '#e0384a', life: 1.4
    });
    const last = state.done === CLUES.length;
    const btn = $('mContinue');
    btn.textContent = last ? 'See Results 🏆' : 'Continue ➜';
    btn.classList.remove('hidden');
    btn.focus();
  }

  function closeClue() {
    $('modal').classList.add('hidden');
    modalOpen = false;
    clearKeys();
    if (state.done === CLUES.length) {
      showToast('🎉 All clues found! The case is solved!', 1500);
      setTimeout(showEnd, 700);
    } else {
      const left = CLUES.length - state.done;
      showToast('🔍 ' + left + ' clue' + (left > 1 ? 's' : '') + ' left. Keep searching!', 2200);
    }
  }

  /* =====================================================
     9. END SCREEN
     ===================================================== */
  function showEnd() {
    running = false;
    const correctCount = CLUES.filter(function (c) { return state.results[c.id] && state.results[c.id].correct; }).length;
    const pct = Math.round(state.score / MAX_SCORE * 100);

    let rank, emoji, title, msg;
    if (pct >= 85) {
      rank = '🏅 Master Detective'; emoji = '🏆'; title = 'Case Closed!';
      msg = 'Amazing! You found the Word Thief and brought every lost word back to town. Your English skills are superb!';
    } else if (pct >= 60) {
      rank = '🥈 Senior Detective'; emoji = '🎉'; title = 'Great Job, Detective!';
      msg = 'Well done! You solved most of the mystery. Review the topics you missed to become a Master Detective.';
    } else if (pct >= 35) {
      rank = '🥉 Junior Detective'; emoji = '👍'; title = 'Good Try!';
      msg = 'You found all the clues, but some words are still lost. Practice a little more and try again!';
    } else {
      rank = '🔰 Trainee Detective'; emoji = '💪'; title = 'Keep Training!';
      msg = 'Every great detective starts as a trainee. Read the passages carefully and play again!';
    }

    $('endEmoji').textContent = emoji;
    $('endTitle').textContent = title;
    $('endRank').textContent = rank;
    $('endMessage').textContent = msg;
    $('finalScore').textContent = state.score + ' / ' + MAX_SCORE;
    $('finalCorrect').textContent = correctCount + ' / ' + CLUES.length;
    $('finalPercent').textContent = pct + '%';

    const list = $('endReview');
    list.innerHTML = '';
    CLUES.forEach(function (c) {
      const r = state.results[c.id];
      const li = document.createElement('li');
      li.className = r && r.correct ? 'ok' : 'miss';
      const a = document.createElement('span');
      a.textContent = c.topic + ' · ' + c.place;
      const b = document.createElement('span');
      b.textContent = (r && r.correct ? '✅ +' : '❌ ') + (r ? r.points : 0);
      li.appendChild(a); li.appendChild(b);
      list.appendChild(li);
    });

    makeConfetti(pct >= 60 ? 60 : 0);
    show('end');
  }

  function makeConfetti(n) {
    const box = $('confetti');
    box.innerHTML = '';
    const colors = ['#ffd23f', '#ff6b9d', '#3ddc84', '#8ecae6', '#ff8c42', '#c77dff'];
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = (2.5 + Math.random() * 3) + 's';
      p.style.animationDelay = (Math.random() * 2) + 's';
      box.appendChild(p);
    }
  }

  /* =====================================================
     10. UPDATE
     ===================================================== */
  function hits(x, y) {
    const hx = x - 10, hy = y - 8, hw = 20, hh = 8;
    for (let i = 0; i < OBSTACLES.length; i++) {
      const o = OBSTACLES[i];
      if (hx < o.x + o.w && hx + hw > o.x && hy < o.y + o.h && hy + hh > o.y) return true;
    }
    return false;
  }

  function update(dt) {
    let dx = 0, dy = 0;
    if (keys.left) dx -= 1;
    if (keys.right) dx += 1;
    if (keys.up) dy -= 1;
    if (keys.down) dy += 1;

    player.moving = dx !== 0 || dy !== 0;
    if (player.moving) {
      const len = Math.sqrt(dx * dx + dy * dy);
      dx /= len; dy /= len;
      const sp = 3.4 * dt;
      if (dx !== 0) player.dir = dx > 0 ? 1 : -1;
      const nx = player.x + dx * sp;
      if (!hits(nx, player.y)) player.x = nx;
      const ny = player.y + dy * sp;
      if (!hits(player.x, ny)) player.y = ny;
      player.x = Math.max(16, Math.min(W - 16, player.x));
      player.y = Math.max(72, Math.min(H - 8, player.y));
      player.step += 0.28 * dt;
    }

    // clue pickup
    for (let i = 0; i < CLUES.length; i++) {
      const c = CLUES[i];
      if (state.results[c.id]) continue;
      const ddx = player.x - c.x, ddy = (player.y - 10) - c.y;
      if (Math.sqrt(ddx * ddx + ddy * ddy) < 32) {
        openClue(c);
        break;
      }
    }
  }

  /* =====================================================
     11. DRAWING HELPERS
     ===================================================== */
  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function outline(w) { ctx.lineWidth = w || 4; ctx.strokeStyle = OUT; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; }

  function drawGround() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#9be58f'); g.addColorStop(1, '#7ed67a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // soft stripes
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    for (let i = 0; i < 12; i++) ctx.fillRect(0, i * 100, W, 50);

    // grass tufts
    ctx.strokeStyle = '#5cbf61'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    TUFTS.forEach(function (f) {
      ctx.beginPath();
      ctx.moveTo(f.x - f.s, f.y); ctx.lineTo(f.x - f.s * 0.5, f.y - f.s);
      ctx.moveTo(f.x, f.y); ctx.lineTo(f.x, f.y - f.s * 1.3);
      ctx.moveTo(f.x + f.s, f.y); ctx.lineTo(f.x + f.s * 0.5, f.y - f.s);
      ctx.stroke();
    });

    // paths
    ctx.fillStyle = '#f7e4b5';
    ctx.strokeStyle = '#e2c88c';
    ctx.lineWidth = 4;
    const paths = [[0, 232, W, 58], [450, 170, 60, H - 170], [120, 170, 40, 62], [805, 170, 40, 62]];
    paths.forEach(function (p) { ctx.fillRect(p[0], p[1], p[2], p[3]); });
    ctx.fillStyle = '#efd49a';
    for (let x = 20; x < W; x += 70) { ctx.beginPath(); ctx.ellipse(x, 261, 8, 4, 0, 0, Math.PI * 2); ctx.fill(); }
    for (let y = 320; y < H; y += 70) { ctx.beginPath(); ctx.ellipse(480, y, 8, 4, 0, 0, Math.PI * 2); ctx.fill(); }
  }

  function drawBuilding(b) {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.beginPath(); ctx.ellipse(b.x + b.w / 2, b.y + b.h + 4, b.w / 2 + 8, 11, 0, 0, Math.PI * 2); ctx.fill();

    outline(4);
    // body
    ctx.fillStyle = b.color;
    rr(b.x, b.y + 32, b.w, b.h - 32, 10); ctx.fill(); ctx.stroke();
    // roof
    ctx.fillStyle = b.roof;
    ctx.beginPath();
    ctx.moveTo(b.x - 12, b.y + 40); ctx.lineTo(b.x + b.w / 2, b.y); ctx.lineTo(b.x + b.w + 12, b.y + 40);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // windows
    ctx.fillStyle = '#bfe9ff';
    const wy = b.y + 58;
    rr(b.x + b.w * 0.14, wy, 30, 28, 6); ctx.fill(); ctx.stroke();
    rr(b.x + b.w * 0.86 - 30, wy, 30, 28, 6); ctx.fill(); ctx.stroke();
    // door
    ctx.fillStyle = '#a0522d';
    rr(b.x + b.w / 2 - 17, b.y + b.h - 46, 34, 46, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath(); ctx.arc(b.x + b.w / 2 + 8, b.y + b.h - 22, 3, 0, Math.PI * 2); ctx.fill();
    // sign
    const sw = Math.min(b.w - 30, 112);
    ctx.fillStyle = '#fffdf5';
    rr(b.x + b.w / 2 - sw / 2, b.y + 24, sw, 24, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = OUT;
    ctx.font = '800 14px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(b.name, b.x + b.w / 2, b.y + 37);
    ctx.restore();
  }

  function drawPond() {
    ctx.save();
    outline(4);
    ctx.fillStyle = '#6ec6ff';
    ctx.beginPath(); ctx.ellipse(POND.cx, POND.cy, POND.rx, POND.ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3;
    const r1 = (t * 0.5) % 1, r2 = (t * 0.5 + 0.5) % 1;
    [r1, r2].forEach(function (r) {
      ctx.globalAlpha = 1 - r;
      ctx.beginPath(); ctx.ellipse(POND.cx - 20, POND.cy + 6, 10 + r * 40, 5 + r * 20, 0, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.globalAlpha = 1;
    // lily pad
    ctx.fillStyle = '#3dbb6a'; outline(3);
    ctx.beginPath(); ctx.ellipse(POND.cx + 40, POND.cy - 10, 14, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff8fb8';
    ctx.beginPath(); ctx.arc(POND.cx + 42, POND.cy - 14, 4, 0, Math.PI * 2); ctx.fill();
    // duck
    const bob = Math.sin(t * 2) * 2;
    ctx.fillStyle = '#ffd23f'; outline(3);
    ctx.beginPath(); ctx.ellipse(POND.cx - 40, POND.cy + 14 + bob, 13, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(POND.cx - 30, POND.cy + 4 + bob, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff8c42';
    ctx.beginPath(); ctx.moveTo(POND.cx - 24, POND.cy + 4 + bob); ctx.lineTo(POND.cx - 17, POND.cy + 6 + bob); ctx.lineTo(POND.cx - 24, POND.cy + 8 + bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = OUT;
    ctx.beginPath(); ctx.arc(POND.cx - 31, POND.cy + 2 + bob, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawFlowers() {
    // garden bed
    ctx.save();
    ctx.fillStyle = '#c98f5a';
    ctx.beginPath(); ctx.ellipse(660, 340, 115, 62, 0, 0, Math.PI * 2); ctx.fill();
    outline(4); ctx.stroke();
    FLOWERS.forEach(function (f) {
      const sway = Math.sin(t * 2 + f.p) * 2;
      ctx.strokeStyle = '#2f9e44'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(f.x, f.y + 8); ctx.lineTo(f.x + sway, f.y); ctx.stroke();
      ctx.fillStyle = f.c; ctx.strokeStyle = OUT; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(f.x + sway, f.y - 2, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd23f';
      ctx.beginPath(); ctx.arc(f.x + sway, f.y - 2, 2.2, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function drawBench() {
    ctx.save();
    outline(3);
    ctx.fillStyle = '#b5651d';
    rr(440, 440, 80, 14, 5); ctx.fill(); ctx.stroke();
    rr(440, 456, 80, 12, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8a4b14';
    ctx.fillRect(446, 468, 8, 12); ctx.strokeRect(446, 468, 8, 12);
    ctx.fillRect(506, 468, 8, 12); ctx.strokeRect(506, 468, 8, 12);
    ctx.restore();
  }

  function drawTree(tx, ty) {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.beginPath(); ctx.ellipse(tx, ty + 32, 30, 9, 0, 0, Math.PI * 2); ctx.fill();
    outline(4);
    ctx.fillStyle = '#a0662b';
    rr(tx - 8, ty + 4, 16, 28, 4); ctx.fill(); ctx.stroke();
    const sway = Math.sin(t * 1.5 + tx) * 1.5;
    ctx.fillStyle = '#35b54a';
    [[-16, 0, 20], [16, 0, 20], [0, -16, 24], [0, 2, 24]].forEach(function (c) {
      ctx.beginPath(); ctx.arc(tx + c[0] + sway, ty + c[1], c[2], 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = '#35b54a';
    ctx.beginPath(); ctx.arc(tx + sway, ty - 6, 21, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath(); ctx.arc(tx - 8 + sway, ty - 18, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawTower() {
    const x = TOWER.x, y = TOWER.y, w = TOWER.w, h = TOWER.h;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.beginPath(); ctx.ellipse(x + w / 2, y + h + 4, w / 2 + 10, 11, 0, 0, Math.PI * 2); ctx.fill();
    outline(4);
    ctx.fillStyle = '#f2d0a4';
    rr(x, y + 40, w, h - 40, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e76f51';
    ctx.beginPath(); ctx.moveTo(x - 10, y + 46); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w + 10, y + 46); ctx.closePath(); ctx.fill(); ctx.stroke();
    // clock face stopped at 9:00
    const cx = x + w / 2, cy = y + 80;
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - 18); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 13, cy); ctx.stroke();
    ctx.fillStyle = OUT;
    ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fill();
    // door
    ctx.fillStyle = '#a0522d';
    rr(x + w / 2 - 14, y + h - 40, 28, 40, 7); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function drawButterfly(bx, by, ph, col) {
    const x = bx + Math.sin(t * 0.8 + ph) * 60, y = by + Math.cos(t * 1.1 + ph) * 30;
    const flap = Math.abs(Math.sin(t * 9 + ph));
    ctx.save();
    ctx.translate(x, y);
    outline(2);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(-5, 0, 6 * (0.3 + flap * 0.7), 7, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(5, 0, 6 * (0.3 + flap * 0.7), 7, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = OUT; ctx.fillRect(-1, -5, 2, 10);
    ctx.restore();
  }

  function drawClue(c) {
    const r = state.results[c.id];
    const bob = Math.sin(t * 3 + c.id) * 5;
    ctx.save();
    if (r) {
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = r.correct ? '#3ddc84' : '#b0b6c3';
      outline(3);
      ctx.beginPath(); ctx.arc(c.x, c.y - 24, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '900 18px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(r.correct ? '✓' : '•', c.x, c.y - 24);
      ctx.restore();
      return;
    }
    // ground shadow + glow
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath(); ctx.ellipse(c.x, c.y + 4, 16, 6, 0, 0, Math.PI * 2); ctx.fill();
    const pulse = 0.5 + 0.5 * Math.sin(t * 4 + c.id);
    const g = ctx.createRadialGradient(c.x, c.y - 28 + bob, 4, c.x, c.y - 28 + bob, 44);
    g.addColorStop(0, 'rgba(255,224,102,' + (0.65 + pulse * 0.25) + ')');
    g.addColorStop(1, 'rgba(255,224,102,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(c.x, c.y - 28 + bob, 44, 0, Math.PI * 2); ctx.fill();
    // marker
    ctx.fillStyle = '#ffd23f'; outline(4);
    ctx.beginPath(); ctx.arc(c.x, c.y - 28 + bob, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = OUT;
    ctx.font = '900 24px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('?', c.x, c.y - 27 + bob);
    ctx.restore();
  }

  function drawPlayer() {
    const p = player;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath(); ctx.ellipse(0, 2, 17, 6, 0, 0, Math.PI * 2); ctx.fill();
    if (p.dir < 0) ctx.scale(-1, 1);

    const swing = p.moving ? Math.sin(p.step) : 0;
    const bob = p.moving ? Math.abs(Math.cos(p.step)) * -3 : Math.sin(t * 3) * 1;
    outline(3);

    // legs & shoes
    ctx.fillStyle = '#3d405b';
    rr(-9 + swing * 4, -16, 8, 15, 3); ctx.fill(); ctx.stroke();
    rr(1 - swing * 4, -16, 8, 15, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#5c3b20';
    rr(-11 + swing * 4, -4, 12, 6, 3); ctx.fill(); ctx.stroke();
    rr(-1 - swing * 4, -4, 12, 6, 3); ctx.fill(); ctx.stroke();

    // coat
    ctx.fillStyle = '#c98a4b';
    rr(-14, -40 + bob, 28, 28, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(-14, -26 + bob, 28, 4);
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath(); ctx.arc(0, -33 + bob, 2.2, 0, Math.PI * 2); ctx.fill();

    // arm + magnifier
    const armY = -30 + bob;
    ctx.strokeStyle = '#c98a4b'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(11, armY); ctx.lineTo(19, armY + 6 + swing * 2); ctx.stroke();
    outline(3);
    ctx.beginPath(); ctx.moveTo(19, armY + 6 + swing * 2); ctx.lineTo(24, armY + 12 + swing * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(190,235,255,0.85)';
    ctx.beginPath(); ctx.arc(27, armY + 1 + swing * 2, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // head
    ctx.fillStyle = '#ffd7a8';
    ctx.beginPath(); ctx.arc(0, -53 + bob, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = OUT;
    ctx.beginPath(); ctx.arc(5, -54 + bob, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-4, -54 + bob, 2, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(1, -50 + bob, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.fillStyle = 'rgba(255,107,157,0.5)';
    ctx.beginPath(); ctx.arc(9, -49 + bob, 2.6, 0, Math.PI * 2); ctx.fill();

    // deerstalker hat
    outline(3);
    ctx.fillStyle = '#a0662b';
    ctx.beginPath(); ctx.arc(0, -57 + bob, 13.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    rr(-16, -58 + bob, 32, 5, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7a4a1e';
    ctx.beginPath(); ctx.arc(0, -70 + bob, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function drawFloatTexts(dt) {
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const f = floatTexts[i];
      f.life -= dt / 60;
      f.y -= 0.8 * dt;
      if (f.life <= 0) { floatTexts.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.min(1, f.life);
      ctx.font = '900 28px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.lineJoin = 'round';
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    }
  }

  function render(dt) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (zoom > 1) {
      const vw = W / zoom, vh = H / zoom;
      const cx = Math.max(0, Math.min(W - vw, player.x - vw / 2));
      const cy = Math.max(0, Math.min(H - vh, player.y - 50 - vh / 2));
      ctx.scale(zoom, zoom);
      ctx.translate(-cx, -cy);
    }
    drawGround();
    BUILDINGS.forEach(drawBuilding);
    drawPond();
    drawFlowers();
    drawBench();
    CLUES.forEach(drawClue);

    // y-sorted objects (trees, tower, player)
    const items = [];
    TREES.forEach(function (tr) { items.push({ y: tr[1] + 30, draw: function () { drawTree(tr[0], tr[1]); } }); });
    items.push({ y: TOWER.y + TOWER.h, draw: drawTower });
    items.push({ y: player.y, draw: drawPlayer });
    items.sort(function (a, b) { return a.y - b.y; });
    items.forEach(function (it) { it.draw(); });

    drawButterfly(300, 180, 0, '#ff8fb8');
    drawButterfly(700, 420, 2, '#ffd23f');
    drawFloatTexts(dt);
    ctx.restore();
  }

  /* =====================================================
     12. MAIN LOOP
     ===================================================== */
  function loop(now) {
    if (!running) return;
    const dt = Math.min(2.5, (now - lastTime) / 16.667);
    lastTime = now;
    t += dt / 60;
    if (!modalOpen) update(dt);
    render(dt);
    requestAnimationFrame(loop);
  }


  /* =====================================================
     TOUCH JOYSTICK (mobile)
     ===================================================== */
  (function () {
    const joy = $('joy'), knob = $('joyKnob');
    let id = null;
    function move(e) {
      const r = joy.getBoundingClientRect();
      let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const max = r.width / 2 - 24, d = Math.hypot(dx, dy);
      if (d > max) { dx *= max / d; dy *= max / d; }
      knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      const th = 14;
      keys.left = dx < -th; keys.right = dx > th; keys.up = dy < -th; keys.down = dy > th;
    }
    function end(e) {
      if (e.pointerId !== id) return;
      id = null; knob.style.transform = ''; clearKeys();
    }
    joy.addEventListener('pointerdown', function (e) { id = e.pointerId; joy.setPointerCapture(id); move(e); e.preventDefault(); });
    joy.addEventListener('pointermove', function (e) { if (e.pointerId === id) move(e); });
    joy.addEventListener('pointerup', end);
    joy.addEventListener('pointercancel', end);
  })();

  /* =====================================================
     13. BUTTON EVENTS
     ===================================================== */
  $('btnStart').addEventListener('click', startGame);
  $('btnHow').addEventListener('click', function () { show('how'); });
  $('btnHowBack').addEventListener('click', function () { show('start'); });
  $('btnHowStart').addEventListener('click', startGame);
  $('mContinue').addEventListener('click', closeClue);
  $('btnAgain').addEventListener('click', startGame);
  $('btnHome').addEventListener('click', goHome);
  $('btnQuit').addEventListener('click', function () {
    if (window.confirm('Go back to the main menu? Your progress will be lost.')) goHome();
  });
  $('btnSound').addEventListener('click', function () {
    soundOn = !soundOn;
    this.textContent = soundOn ? '🔊' : '🔇';
    this.blur();
  });
})();
