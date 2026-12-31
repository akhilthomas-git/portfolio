/* ---------- Your details: edit these ---------- */
const ME = {
  name: 'Akhil Thomas',
  email: 'akhilthomasofficial@gmail.com',
  photo: '', // path to a photo, or leave empty for the drawn face
  links: [
    { label: 'GitHub', url: 'https://github.com/akhilthomasofficial' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/akhil-thomas-2029061b3' },
  ],
  joinedTCS: '2020-12', // year and month you joined; every year count on the page comes from this
};

/* Stack cards: name ("-" marks where a long name may break), caption, colour */
const stack = [
  ['Node.js', 'Where most of my code runs', '#8fdc9f'],
  ['Express', 'APIs, middleware, controllers', '#ffe9b8'],
  ['MongoDB', 'Schemas and services with Mongoose', '#17c97b'],
  ['React', 'Interfaces driven by data', '#9fdcf2'],
  ['Type-Script', 'For anything with many parts', '#7fa9f5'],
  ['Redux', 'State that stays predictable', '#c9a7f5'],
  ['Redis', 'Shared state between servers', '#ff8b7a'],
  ['Java-Script', 'The language behind all of it', '#ffdc4a'],
  ['Postgre-SQL', 'An elephant that never forgets a row', '#a9c4f7'],
  ['Tailwind CSS', 'Styling at the speed of class names', '#9df0e4'],
  ['Oracle SQL', 'Tables, joins, the odd prophecy', '#ffb38a'],
  ['Lang-Graph.js', 'Teaching agents to take turns', '#f7b3d6'],
];

/* One small drawing per card, in the same order; the front card's drawing moves */
const art = [
  '<g class="spin"><path d="M30 5l22 12v26L30 55 8 43V17z"/></g><path d="M22 38V23l16 15V23"/>',
  '<g class="zip"><path d="M18 18h24q12 6 12 20H18zM36 18v10h15"/><circle cx="26" cy="43" r="5" fill="#000"/><circle cx="45" cy="43" r="5" fill="#000"/></g><path d="M4 22h7M1 30h10M5 38h6"/>',
  '<g class="sway"><path d="M30 4q18 20 12 33-4 8-12 11-8-3-12-11Q12 24 30 4zM30 20v35M30 34l7-6M30 40l-7-6"/></g>',
  '<g class="spin"><ellipse cx="30" cy="30" rx="26" ry="10"/><ellipse cx="30" cy="30" rx="26" ry="10" transform="rotate(60 30 30)"/><ellipse cx="30" cy="30" rx="26" ry="10" transform="rotate(120 30 30)"/></g><circle cx="30" cy="30" r="4" fill="#000"/>',
  '<path d="M10 24h40v28H10z"/><g class="hop"><path d="M20 24v-7a10 10 0 0 1 20 0v7"/></g><path d="M22 38l6 6 11-12"/>',
  '<g class="spin"><path d="M50 24A21 21 0 0 0 12 20M10 36a21 21 0 0 0 38 4M12 9v11h11M48 51V40H37"/></g><circle cx="30" cy="30" r="5" fill="#000"/>',
  '<path d="M6 43l24 11 24-11M6 32l24 11 24-11"/><g class="hop"><path d="M30 10l24 11-24 11L6 21z" fill="#fff"/></g>',
  '<g class="hop"><circle cx="30" cy="30" r="22"/><circle cx="22" cy="26" r="2" fill="#000"/><path d="M35 26h7M20 36q10 11 20 0"/></g>',
  '<g class="sway"><path d="M20 16a16 15 0 0 1 24 13q0 12-10 14v6q0 6-6 6t-6-5"/><path d="M20 16Q4 12 6 28t15 13q-5-12-1-25z" fill="#fff"/><circle cx="33" cy="27" r="2" fill="#000"/></g>',
  '<g class="zip"><path d="M4 22h34a8 8 0 1 0-8-8M10 32h38a7 7 0 1 1-7 7M4 42h20a6 6 0 1 1-6 6"/></g>',
  '<path d="M14 48h32l4 7H10z"/><g class="hop"><circle cx="30" cy="28" r="19" fill="#fff"/><path d="M30 17l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#000"/></g>',
  '<g class="spin"><circle cx="30" cy="30" r="19" stroke-dasharray="2 7"/><circle cx="30" cy="11" r="7" fill="#fff"/><circle cx="13.5" cy="39.5" r="7" fill="#000"/><circle cx="46.5" cy="39.5" r="7" fill="#fff"/></g>',
];

/* Skills panel: the joke each skill tells. The names must match the buttons in index.html */
const jokes = {
  JavaScript: '0.1 + 0.2 is 0.30000000000000004. Yes, really.',
  TypeScript: 'JavaScript that reads your mind, then corrects it.',
  SQL: 'A query walks up to two tables and asks, “May I join you?”',
  HTML: 'The skeleton in every website’s closet.',
  CSS: 'Centred a div. Took the afternoon off.',
  Java: 'new JokeFactoryBuilder().build().tell();',
  'C++': 'Like C, with more ways to be surprised.',
  C: 'Segmentation fault. Just kidding.',
  MongoDB: 'All documents, no paperwork.',
  'Oracle SQL': 'SELECT wisdom FROM dual;',
  PostgreSQL: 'Easy to query, hard to pronounce.',
  Postman: 'Delivers every GET, come rain or 503.',
  'MongoDB Atlas': 'Holds up the cloud instead of the sky.',
  'SQL Developer': 'Did you commit? Are you sure you committed?',
  Figma: 'Every rectangle dreams of being a component.',
  'VS Code': 'One more extension and it will be perfect.',
  PuTTY: 'A small black window into a server far away.',
  SailPoint: 'Knows who has access, and asks why.',
  'Active Directory': 'Everyone belongs to a group. Some belong to forty.',
  'Entra ID': 'Used to be Azure AD. Passed its own identity check.',
  'LangGraph.js': 'Going round in circles, on purpose.',
  'AI agents': 'Give them a goal and a very clear stop button.',
  'LLM APIs': 'Always confident. Sometimes correct.',
  RAG: 'An open-book exam for language models.',
  'Prompt engineering': 'Saying please, with structure.',
};
/* Simplified drawings of each tool's logo; SQL, SQL Developer and PuTTY get a plain symbol */
const leaf = '<path d="M16 2q9 9 7 17-1.5 6-7 9-5.5-3-7-9Q7 11 16 2z" fill="#13aa52"/><path d="M16 12v18" stroke="#c5f0d3"/>';
const icons = {
  JavaScript:
    '<rect x="2" y="2" width="28" height="28" rx="3" fill="#f7df1e"/><path d="M14 14v9q0 3-3 3t-3-2M25 16q-1-2-3.5-2T18 16.5q0 2 3.5 3t3.5 3q0 3-3.5 3t-4-2" stroke="#000"/>',
  TypeScript:
    '<rect x="2" y="2" width="28" height="28" rx="3" fill="#3178c6"/><path d="M6.5 14.5h8.5M10.8 14.5V26M25 16q-1-2-3.5-2T18 16.5q0 2 3.5 3t3.5 3q0 3-3.5 3t-4-2" stroke="#fff"/>',
  SQL: '<path d="M3 5h26v7H3z" fill="#9fdcf2"/><path d="M3 5h26v22H3zM3 12h26M3 19.5h26M12 12v15" stroke="#9fdcf2"/>',
  HTML: '<path d="M4 2h24l-2.2 24L16 30l-9.8-4z" fill="#e44d26"/><path d="M21.5 9h-11l.5 6h10l-.6 7-4.4 1.6-4.5-1.6-.2-2" stroke="#fff"/>',
  CSS: '<path d="M4 2h24l-2.2 24L16 30l-9.8-4z" fill="#2965f1"/><path d="M10.5 9h11l-.5 6h-9M21 15l-.6 7-4.4 1.6-4.5-1.6-.2-2" stroke="#fff"/>',
  Java: '<path d="M17 2q-6 4-2 7t-1 6" stroke="#f89820"/><path d="M8 18h14v4q0 4-5 4h-4q-5 0-5-4zM22 19q5-1 4 2t-5 3M6 30h19" stroke="#6fa8dc"/>',
  'C++':
    '<path d="M16 1l13 7.5v15L16 31 3 23.5v-15z" fill="#00599c"/><path d="M14.5 12.5a5 5 0 1 0 0 7M17 16h4M19 14v4M23 16h4M25 14v4" stroke="#fff" stroke-width="2"/>',
  C: '<path d="M16 1l13 7.5v15L16 31 3 23.5v-15z" fill="#5c8dbc"/><path d="M20.5 12a6 6 0 1 0 0 8" stroke="#fff" stroke-width="3.2"/>',
  MongoDB: leaf,
  'Oracle SQL': '<rect x="3" y="8" width="26" height="16" rx="8" stroke="#f8362b" stroke-width="4.5"/>',
  PostgreSQL:
    '<path d="M9 7q7-6 14 0 5 5 1 13-2 1-3 0v5q0 4-4 4t-4-4v-5q-8 1-8-7 0-4 4-6z" fill="#336791" stroke="#fff" stroke-width="1.8"/><path d="M13 7q-3 6 0 13" stroke="#fff" stroke-width="1.8"/><circle cx="20" cy="12" r="1.6" fill="#fff"/>',
  Postman: '<circle cx="16" cy="16" r="14" fill="#ff6c37"/><path d="M9 23l2-5 9-9 3 3-9 9z" fill="#fff"/>',
  'MongoDB Atlas':
    '<path d="M9 27a6.5 6.5 0 0 1-1-13 9 9 0 0 1 17-1 7 7 0 0 1-1 14z" stroke="#13aa52"/><g transform="translate(8 10) scale(.5)">' +
    leaf +
    '</g>',
  'SQL Developer':
    '<path d="M5 7v17q0 5 11 5t11-5V7" stroke="#ffb38a"/><ellipse cx="16" cy="7" rx="11" ry="4" fill="#ffb38a" stroke="#ffb38a"/><path d="M13 15l7 4.5-7 4.5z" fill="#17c97b"/>',
  Figma:
    '<path d="M16 3h-5a4.3 4.3 0 0 0 0 8.7h5z" fill="#f24e1e"/><path d="M16 3h5a4.3 4.3 0 0 1 0 8.7h-5z" fill="#ff7262"/><path d="M16 11.7h-5a4.3 4.3 0 0 0 0 8.6h5z" fill="#a259ff"/><circle cx="20.5" cy="16" r="4.3" fill="#1abcfe"/><path d="M16 20.3h-5a4.3 4.3 0 1 0 5 4.3z" fill="#0acf83"/>',
  'VS Code': '<path d="M23 2l6 3v22l-6 3-12-12-5 4-3-2v-8l3-2 5 4zM23 10l-8 6 8 6z" fill="#23a8f2" fill-rule="evenodd"/>',
  SailPoint:
    '<path d="M17 3v20h11Q27 11 17 3z" fill="#3f8cff"/><path d="M13 9v14H4q1-8 9-14z" fill="#9fdcf2"/><path d="M4 28q6-3 12 0t12 0" stroke="#9fdcf2"/>',
  'Active Directory':
    '<path d="M16 11v5M7 22v-6h18v6" stroke="#9fdcf2"/><rect x="11" y="3" width="10" height="8" rx="2" fill="#2f8fe8"/><rect x="2" y="21" width="10" height="8" rx="2" fill="#2f8fe8"/><rect x="20" y="21" width="10" height="8" rx="2" fill="#2f8fe8"/>',
  'Entra ID':
    '<path d="M16 2l13 16-13 11z" fill="#2f8fe8"/><path d="M16 2L3 18l13 11z" fill="#50d5f0"/><path d="M16 14l7 6-7 5-7-5z" fill="#fff"/>',
  'LangGraph.js':
    '<path d="M8 9l16 3M8 9l5 15M24 12L13 24" stroke="#f7b3d6"/><circle cx="8" cy="9" r="4.5" fill="#17c97b"/><circle cx="24" cy="12" r="4.5" fill="#f7b3d6"/><circle cx="13" cy="24" r="4.5" fill="#ffdc4a"/>',
  'AI agents':
    '<path d="M16 9V4M2 16v5M30 16v5" stroke="#c9a7f5"/><rect x="5" y="9" width="22" height="18" rx="4" fill="#c9a7f5"/><circle cx="16" cy="4" r="2" fill="#ff6b12"/><path d="M12 16v1M20 16v1M12 22h8" stroke="#000"/>',
  'LLM APIs': '<path d="M3 5h26v18H15l-7 6v-6H3z" fill="#17c97b"/><path d="M12 10l-4 4 4 4M20 10l4 4-4 4" stroke="#000"/>',
  RAG: '<path d="M5 3h15v22H5z" fill="#ffdc4a"/><path d="M9 9h7M9 14h4" stroke="#000"/><circle cx="20" cy="19" r="6" fill="#1f1f1f" stroke="#fff"/><path d="M25 24l4 5" stroke="#fff"/>',
  'Prompt engineering':
    '<path d="M4 8l8 8-8 8M15 25h9" stroke="#ff8136"/><path d="M24 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffdc4a"/>',
  PuTTY: '<path d="M3 4h26v19H3zM10 29h12M16 23v6" stroke="#c4bfbb"/><path d="M18 7l-6 7h4l-2 6 7-8h-5z" fill="#ffdc4a"/>',
};

/* Clock captions: each one shows until the given hour */
const moods = [
  [5, 'Asleep, dreaming in JSON'],
  [8, 'First chai of the day'],
  [12, 'Deep in the code'],
  [14, 'Lunch, then more code'],
  [17, 'Chasing one last bug'],
  [19, 'Sunset and evening chai'],
  [23, 'Off the clock, mostly'],
  [24, 'Asleep, dreaming in JSON'],
];

/* How I work: button, heading, description */
const steps = [
  [
    'Learn',
    'Understand the problem',
    'We talk through what the system has to do, who relies on it, and what it costs when it stops working.',
  ],
  [
    'Model',
    'Model the data',
    'Schemas, relationships and indexes come first, because everything above them is harder to change later.',
  ],
  [
    'Build',
    'Build in layers',
    'Connection, schemas, services, controllers. Each layer does one job, so each can be tested and replaced.',
  ],
  [
    'Harden',
    'Plan for failure',
    'Retries, rate limits and clear error responses go in while I build, not after the first outage.',
  ],
  ['Ship', 'Ship and hand over', 'It goes live with the notes your team needs to run it and change it without me.'],
];

/* Rate limiter demo: requests each role may send per window */
const roles = { Guest: 3, Member: 6, Admin: 12 };
const WINDOW = 10000;

/* Error demo: what MongoDB throws, the status, and the response body */
const errs = {
  'Duplicate email': [
    'MongoServerError\ncode: 11000\nE11000 duplicate key error\nindex: email_1',
    409,
    { error: 'DUPLICATE_KEY', field: 'email', message: 'That email is already registered.' },
  ],
  'Bad ID': [
    'CastError\nCast to ObjectId failed\nvalue: "abc"\npath: "_id"',
    400,
    { error: 'INVALID_ID', field: '_id', message: 'This is not a valid ID.' },
  ],
  'Missing field': [
    'ValidationError\nerrors.name.kind:\n  "required"',
    422,
    { error: 'VALIDATION_FAILED', field: 'name', message: 'Name is required.' },
  ],
  'Stale update': [
    'VersionError\nNo matching document found\nfor id with version 3',
    409,
    { error: 'STALE_DOCUMENT', message: 'Someone changed this first. Reload and try again.' },
  ],
  'Database down': [
    'MongoServerSelectionError\nconnect ECONNREFUSED',
    503,
    { error: 'DB_UNAVAILABLE', retryable: true, message: 'Try again in a moment.' },
  ],
};

/* Form demo: every field the schema can hold */
const defs = {
  name: { type: 'text', label: 'Name', required: true },
  email: { type: 'email', label: 'Email', required: true },
  role: { type: 'select', label: 'Role', options: ['Editor', 'Viewer', 'Owner'] },
  start: { type: 'date', label: 'Start date' },
  seats: { type: 'number', label: 'Seats', min: 1, max: 50 },
  terms: { type: 'checkbox', label: 'Send me updates' },
};

/* ---------- Page code ---------- */
{
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const replay = (el) => {
    el.classList.remove('swap');
    void el.offsetWidth;
    el.classList.add('swap');
  };

  /* Details */
  document.querySelectorAll('[data-name]').forEach((e) => (e.textContent = ME.name));
  $('mail').textContent = ME.email;
  $('mail').href = 'mailto:' + ME.email;
  for (const l of ME.links) {
    const a = document.createElement('a');
    a.href = l.url;
    a.textContent = l.label;
    $('links').append(a);
  }
  if (ME.photo) {
    const i = new Image();
    i.src = ME.photo;
    i.alt = ME.name;
    $('face').replaceChildren(i);
  }
  $('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(ME.email);
      $('copy').textContent = 'Copied';
    } catch {
      getSelection().selectAllChildren($('mail'));
      $('copy').textContent = 'Selected, now copy it';
    }
    setTimeout(() => ($('copy').textContent = 'Copy email'), 2000);
  };

  /* Years at TCS, counted from the joining month */
  const [jy, jm] = ME.joinedTCS.split('-').map(Number),
    today = new Date();
  const years = Math.floor(((today.getFullYear() - jy) * 12 + today.getMonth() + 1 - jm) / 12);
  document.querySelectorAll('[data-years]').forEach((e) => (e.textContent = years + '+'));

  /* Experience bars: drawn to scale up to today, growing in when first seen */
  $('time-line').style.setProperty('--now', today.getFullYear() + today.getMonth() / 12);
  $('time-line').style.setProperty('--join', jy + (jm - 1) / 12);
  if (!calm) {
    const look = new IntersectionObserver(
      ([x]) => {
        if (x.isIntersecting) {
          look.disconnect();
          $('time-line').classList.add('play');
        }
      },
      { threshold: 0.3 },
    );
    look.observe($('time-line'));
  }

  /* Result cards: 20 blocks, 5% each, light up as the figure counts, when first seen and again on hover or tap */
  const light = (li, n) =>
    [...li.querySelector('.ticks').children].forEach((c, i) => c.classList.toggle('on', n >= (i + 1) * 5 - 0.01));
  [...$('nums').children].forEach((li) => {
    const row = document.createElement('span');
    row.className = 'ticks';
    row.ariaHidden = 'true';
    row.innerHTML = '<i></i>'.repeat(20);
    li.append(row);
    light(li, +li.querySelector('[data-n]').dataset.n);
  });
  if (!calm) {
    const play = (li) => {
      if (li.classList.contains('play')) return;
      li.classList.add('play');
      const b = li.querySelector('[data-n]'),
        t0 = performance.now();
      const run = (t) => {
        const k = Math.min(1, Math.max(0, (t - t0) / 2400)),
          n = b.dataset.n * (1 - (1 - k) ** 3);
        b.textContent = Math.round(n) + '%';
        light(li, n);
        if (k < 1) requestAnimationFrame(run);
        else setTimeout(() => li.classList.remove('play'), 100);
      };
      requestAnimationFrame(run);
    };
    const seen = new IntersectionObserver(
      (xs) =>
        xs.forEach((x) => {
          if (x.isIntersecting) {
            seen.unobserve(x.target);
            play(x.target);
          }
        }),
      { threshold: 0.4 },
    );
    [...$('nums').children].forEach((li) => {
      seen.observe(li);
      li.addEventListener('click', () => play(li));
      li.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') play(li);
      });
    });
  }

  /* Demo heading: the words hop in turn and "read" gets crossed out; pressing Try goes on to the first demo */
  {
    const line = $('tryline'),
      words = [...line.querySelectorAll('i')],
      cut = line.querySelector('.cut');
    const hop = (w, delay = 0) =>
      w.animate(
        [
          { transform: 'none' },
          { transform: 'translateY(-16px) rotate(-5deg)', offset: 0.35 },
          { transform: 'translateY(4px) rotate(2deg)', offset: 0.7 },
          { transform: 'none' },
        ],
        { duration: 560, delay, easing: 'ease-in-out' },
      );
    const cheer = () => {
      words.forEach((w, i) => hop(w, i * 60));
      cut.classList.remove('play');
      void cut.offsetWidth;
      cut.classList.add('play');
    };
    $('try').onclick = () => {
      if (!calm) cheer();
      setTimeout(() => $('roles').closest('.proj').scrollIntoView({ block: 'start' }), calm ? 0 : 900);
    };
    if (!calm) {
      words.forEach((w) =>
        w.addEventListener('pointerenter', (e) => {
          if (e.pointerType === 'mouse' && !w.getAnimations().length) hop(w);
        }),
      );
      const met = new IntersectionObserver(
        ([x]) => {
          if (x.isIntersecting) {
            met.disconnect();
            cheer();
          }
        },
        { threshold: 0.6 },
      );
      met.observe(line);
    }
  }

  /* Skills: the light drifts slowly while the panel is in view, and glides to the pointer when there is one */
  if (!calm) {
    const kit = $('kit'),
      lit = $('lit');
    let x = 0.3,
      y = 0.25,
      aim = null,
      frame = 0;
    const glow = (t) => {
      const b = lit.getBoundingClientRect(),
        s = t / 1000;
      const tx = aim ? (aim.x - b.x) / b.width : 0.5 + 0.42 * Math.sin(s * 0.45),
        ty = aim ? (aim.y - b.y) / b.height : 0.5 + 0.36 * Math.sin(s * 0.31 + 4);
      const k = aim ? 0.12 : 0.025;
      x += (tx - x) * k;
      y += (ty - y) * k;
      lit.style.setProperty('--x', x * 100 + '%');
      lit.style.setProperty('--y', y * 100 + '%');
      frame = requestAnimationFrame(glow);
    };
    kit.addEventListener('pointermove', (e) => {
      aim = { x: e.clientX, y: e.clientY };
    });
    ['pointerleave', 'pointercancel'].forEach((n) =>
      kit.addEventListener(n, () => {
        aim = null;
      }),
    );
    new IntersectionObserver(([v]) => {
      cancelAnimationFrame(frame);
      if (v.isIntersecting) frame = requestAnimationFrame(glow);
    }).observe(kit);
  }

  /* Skill words: point at one for its joke, press it for a shower of code crumbs, or let "Surprise me" choose */
  {
    const kit = $('kit'),
      words = [...kit.querySelectorAll('.skills button')],
      paint = ['#ff6b12', '#ffdc4a', '#17c97b', '#9fdcf2', '#c9a7f5', '#f7b3d6'];
    words.forEach((w) =>
      w.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 32 32" aria-hidden="true">${icons[w.textContent] || ''}</svg>`),
    );
    let on = null,
      reel = 0;
    const speak = (w) => {
      kit.style.setProperty('--q', w.style.getPropertyValue('--c'));
      $('qicon').replaceChildren(w.querySelector('svg').cloneNode(true));
      $('qname').textContent = w.textContent;
      $('qjoke').replaceChildren(
        ...(jokes[w.textContent] || '').split(' ').flatMap((t, i) => {
          const s = document.createElement('span');
          s.textContent = t;
          return i ? [' ', s] : [s];
        }),
      );
      if (calm) return;
      $('qicon').firstChild.animate([{ transform: 'scale(.4) rotate(-25deg)' }, { transform: 'none' }], {
        duration: 450,
        easing: 'cubic-bezier(.3,1.7,.5,1)',
      });
      [...$('qjoke').children].forEach((s, i) =>
        s.animate(
          [
            { transform: 'translateY(12px)', opacity: 0 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 320, delay: i * 45, easing: 'ease-out', fill: 'backwards' },
        ),
      );
    };
    if (!calm) {
      const met = new IntersectionObserver(
        ([x]) => {
          if (x.isIntersecting) {
            met.disconnect();
            $('stroke').classList.add('play');
          }
        },
        { threshold: 0.5 },
      );
      met.observe($('stroke').parentNode);
    }
    words.forEach((w, i) => w.style.setProperty('--c', paint[i % paint.length]));
    const show = (w) => {
      if (w === on) return;
      on?.classList.remove('on');
      on = w;
      w.classList.add('on');
      speak(w);
      if (!calm)
        w.animate(
          [
            { transform: 'none' },
            { transform: 'translateY(-14px) rotate(-5deg)', offset: 0.35 },
            { transform: 'translateY(4px) rotate(2deg)', offset: 0.7 },
            { transform: 'none' },
          ],
          { duration: 480, easing: 'ease-in-out' },
        );
    };
    const burst = (w) => {
      if (calm) return;
      const k = kit.getBoundingClientRect(),
        b = w.getBoundingClientRect(),
        bits = ['{', '}', ';', '<', '>', '(', ')', '*', '=', '/'];
      for (let i = 0; i < 18; i++) {
        const s = document.createElement('span'),
          x = b.x - k.x + Math.random() * b.width,
          y = b.y - k.y + b.height / 2,
          dx = (Math.random() - 0.5) * 320,
          up = 70 + Math.random() * 130;
        s.className = 'crumb';
        s.ariaHidden = 'true';
        s.textContent = bits[i % bits.length];
        s.style.color = paint[i % paint.length];
        kit.append(s);
        s.animate(
          [
            { transform: `translate(${x}px,${y}px)`, easing: 'ease-out' },
            { transform: `translate(${x + dx * 0.6}px,${y - up}px) rotate(${dx}deg)`, offset: 0.4, easing: 'ease-in' },
            { transform: `translate(${x + dx}px,${y + 190}px) rotate(${dx * 3}deg)`, opacity: 0 },
          ],
          { duration: 1000 + Math.random() * 600, fill: 'both' },
        ).onfinish = () => s.remove();
      }
    };
    words.forEach((w) => {
      w.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && !reel) show(w);
      });
      w.addEventListener('click', () => {
        clearInterval(reel);
        reel = 0;
        show(w);
        burst(w);
      });
    });
    $('lucky').onclick = () => {
      clearInterval(reel);
      const others = words.filter((w) => w !== on),
        goal = others[Math.floor(Math.random() * others.length)];
      if (calm) return show(goal);
      let n = 0;
      reel = setInterval(() => {
        if (n++ < 9) return show(words[Math.floor(Math.random() * words.length)]);
        clearInterval(reel);
        reel = 0;
        show(goal);
        burst(goal);
      }, 90);
    };
  }

  /* The face watches the pointer */
  if (!calm)
    addEventListener(
      'pointermove',
      (e) => {
        const b = $('face').getBoundingClientRect(),
          x = e.clientX - b.x - b.width / 2,
          y = e.clientY - b.y - b.height / 2,
          d = Math.hypot(x, y) || 1,
          k = Math.min(7, d / 25);
        $('eyes')?.setAttribute('transform', `translate(${(x / d) * k} ${(y / d) * k})`);
      },
      { passive: true },
    );

  /* Stack fan */
  let top = 0,
    order = stack.map((_, i) => i),
    swiped = false,
    downX = null;
  const beside = (d) => order[(order.indexOf(top) + d + order.length) % order.length];
  $('fan').innerHTML = stack
    .map(
      (s, i) =>
        `<button data-i="${i}" style="background:${s[2]}" aria-label="${s[0].replace('-', '')}">${s[0].replace('-', '&shy;')}<svg viewBox="0 0 60 60" aria-hidden="true">${art[i]}</svg></button>`,
    )
    .join('');
  const fan = () => {
    [...$('fan').children].forEach((b, i) => {
      let o = (order.indexOf(i) - order.indexOf(top) + stack.length) % stack.length;
      if (o > stack.length / 2) o -= stack.length;
      b.classList.toggle('front', o === 0);
      b.style.setProperty('--o', o);
      b.style.setProperty('--a', Math.abs(o));
      b.classList.toggle('far', Math.abs(o) > 2);
      b.tabIndex = Math.abs(o) > 2 ? -1 : 0;
    });
    $('cap').innerHTML = `<b>${stack[top][0].replace('-', '')}</b><span>${stack[top][1]}</span>`;
  };
  $('fan').onclick = (e) => {
    const b = e.target.closest('button');
    if (b && !swiped) {
      top = +b.dataset.i === top ? beside(1) : +b.dataset.i;
      fan();
    }
  };
  $('fan').onpointerdown = (e) => {
    downX = e.clientX;
    swiped = false;
  };
  addEventListener('pointercancel', () => (downX = null));
  addEventListener('pointerup', (e) => {
    if (downX === null) return;
    const dx = e.clientX - downX;
    downX = null;
    if (Math.abs(dx) > 30) {
      swiped = true;
      top = beside(dx < 0 ? 1 : -1);
      fan();
      setTimeout(() => (swiped = false), 50);
    }
  });
  $('mix').onclick = () => {
    const was = top;
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    top = order[0] === was ? order[1] : order[0];
    fan();
    if (!calm)
      [...$('fan').children].forEach((b, i) => {
        const x = (i % 2 ? 1 : -1) * (30 + Math.random() * 50);
        b.animate(
          [
            { transform: 'none' },
            { transform: `translate(${x}px,${-10 - Math.random() * 25}px) rotate(${x / 8}deg)`, offset: 0.4 },
            { transform: 'translateY(8px)', offset: 0.75 },
            { transform: 'none' },
          ],
          { duration: 750, easing: 'ease-in-out' },
        );
      });
  };
  fan();

  /* Carousels: move on every few seconds while in view, and wait while someone is pointing at, using or reading one by keyboard */
  function carousel(row, marks, ms) {
    const card = row.closest('.card'),
      buttons = [...marks.children],
      end = buttons.length - 1,
      mouse = matchMedia('(hover:hover)');
    const stride = () => row.children[1].offsetLeft - row.children[0].offsetLeft;
    let at = 0,
      seen = false,
      last = performance.now();
    const follow = () => {
      const p = Math.min(end, Math.max(0, row.scrollLeft / (stride() || 1)));
      at = Math.round(p);
      marks.style.setProperty('--p', p);
      buttons.forEach((b, i) => (i === at ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
    };
    const go = (i) => {
      last = performance.now();
      row.scrollTo({ left: i * stride(), behavior: calm ? 'auto' : 'smooth' });
    };
    row.addEventListener('scroll', follow, { passive: true });
    addEventListener('resize', follow);
    follow();
    buttons.forEach((b, i) => (b.onclick = () => go(i)));
    if (calm) return;
    ['pointerdown', 'touchmove', 'wheel', 'keydown'].forEach((n) =>
      card.addEventListener(
        n,
        () => {
          last = performance.now();
        },
        { passive: true },
      ),
    );
    new IntersectionObserver(
      ([x]) => {
        seen = x.isIntersecting;
        last = performance.now();
      },
      { threshold: 0.5 },
    ).observe(card);
    setInterval(() => {
      if (!seen || document.hidden || (mouse.matches && card.matches(':hover')) || card.querySelector(':focus-visible'))
        last = performance.now();
      else if (performance.now() - last > ms) go(at === end ? 0 : at + 1);
    }, 400);
  }
  carousel($('slides'), $('topics'), 4500);

  /* Clock */
  let shift = 0,
    ride = 0,
    grab = null; // hours the visitor has moved the sky away from now
  const tick = () => {
    const [nh, nm] = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .format(new Date())
      .split(':')
      .map(Number);
    const mins = ((Math.round(nh * 60 + nm + shift * 60) % 1440) + 1440) % 1440,
      h = Math.floor(mins / 60),
      m = mins % 60;
    const t = mins / 60,
      day = t >= 6 && t < 18,
      p = day ? (t - 6) / 12 : ((t + 6) % 24) / 12,
      a = Math.PI * (1 - p);
    $('time').textContent = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
    $('clock').classList.toggle('day', day);
    $('clock').classList.toggle('noon', t >= 10 && t < 16);
    $('orb').setAttribute('transform', `translate(${165 + 130 * Math.cos(a)} ${205 - 118 * Math.sin(a)})`);
    const mood = moods.find((x) => t < x[0])[1];
    if ($('mood').textContent !== mood) $('mood').textContent = mood;
  };
  const glide = (to, ms) => {
    const id = ++ride,
      from = shift,
      t0 = performance.now();
    const go = (now) => {
      if (id !== ride) return;
      const k = Math.min(1, Math.max(0, (now - t0) / ms));
      shift = from + (to - from) * (k * k * (3 - 2 * k));
      if (k === 1) shift = 0;
      tick();
      if (k < 1) requestAnimationFrame(go);
    };
    requestAnimationFrame(go);
  };
  $('spin').onclick = () => {
    if (!calm) return glide(24, 7000);
    const id = ++ride;
    shift = 12;
    tick();
    setTimeout(() => {
      if (id === ride) {
        shift = 0;
        tick();
      }
    }, 3000);
  };
  const sky = $('clock').querySelector('svg');
  sky.onpointerdown = (e) => {
    ride++;
    grab = { x: e.clientX, s: shift };
    sky.setPointerCapture(e.pointerId);
  };
  sky.onpointermove = (e) => {
    if (grab) {
      shift = grab.s + ((e.clientX - grab.x) / (sky.clientWidth * 0.8)) * 12;
      tick();
    }
  };
  sky.onpointerup = sky.onpointercancel = () => {
    if (!grab) return;
    grab = null;
    if (calm) {
      shift = 0;
      tick();
    } else glide(0, 900);
  };
  tick();
  setInterval(tick, 5000);

  /* Process */
  $('steps').innerHTML = steps
    .map((s, i) => `<button type="button" aria-label="Step ${i + 1}, ${s[0]}: ${s[1]}">${s[0]}</button>`)
    .join('');
  $('pane').innerHTML = steps.map((s) => `<li><h3>${s[1]}</h3><p>${s[2]}</p></li>`).join('');
  carousel($('pane'), $('steps'), 6000);

  /* Rate limiter: sliding window of 10 seconds per role */
  const hits = Object.fromEntries(Object.keys(roles).map((r) => [r, []]));
  let role = 'Member';
  $('roles').innerHTML = Object.keys(roles)
    .map((r) => `<button data-r="${r}">${r}</button>`)
    .join('');
  const meter = () => {
    const now = Date.now();
    hits[role] = hits[role].filter((t) => now - t < WINDOW);
    const free = roles[role] - hits[role].length;
    ($('cells').innerHTML.length && $('cells').children.length === roles[role]) ||
      ($('cells').innerHTML = '<i></i>'.repeat(roles[role]));
    [...$('cells').children].forEach((c, i) => c.classList.toggle('on', i < free));
    $('left').textContent = `${free} of ${roles[role]} left in this 10 s window`;
  };
  const send = (lane) => {
    const now = Date.now();
    meter();
    const ok = hits[role].length < roles[role];
    if (ok) hits[role].push(now);
    $('res').textContent = ok
      ? '200 OK'
      : `429 Too many requests, retry in ${Math.max(1, Math.ceil((WINDOW - (now - hits[role][0])) / 1000))} s`;
    if (!calm) {
      const d = document.createElement('span'),
        w = $('track').clientWidth;
      d.className = 'dot';
      $('track').append(d);
      const y = lane * 11,
        at = (x, dy) => `translate(${x}px,${dy}px)`;
      const a = ok
        ? d.animate([{ transform: at(70, 0) }, { transform: at(w / 2, y), offset: 0.5 }, { transform: at(w - 40, 0) }], {
            duration: 900,
            easing: 'ease-in-out',
          })
        : d.animate(
            [
              { transform: at(70, 0) },
              { transform: at(w / 2 - 17, y), offset: 0.45, background: '#17c97b' },
              { transform: at(w / 2 - 60, y + 25), background: '#ff6b12', offset: 0.7 },
              { transform: at(w / 2 - 85, 85), background: '#ff6b12', opacity: 0 },
            ],
            { duration: 1000, easing: 'ease-out' },
          );
      a.onfinish = () => d.remove();
    }
    if (!ok) {
      $('gate').classList.add('no');
      clearTimeout(send.t);
      send.t = setTimeout(() => $('gate').classList.remove('no'), 900);
    }
    meter();
  };
  const pick = (r) => {
    role = r;
    [...$('roles').children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.r === r));
    $('res').textContent = 'Ready';
    meter();
  };
  $('roles').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) pick(b.dataset.r);
  };
  $('one').onclick = () => send(0);
  $('ten').onclick = () => {
    for (let i = 0; i < 10; i++) setTimeout(() => send((i % 5) - 2), i * 90);
  };
  pick('Member');
  setInterval(meter, 500);

  /* Error handler */
  $('errs').innerHTML = Object.keys(errs)
    .map((k) => `<button data-k="${k}">${k}</button>`)
    .join('');
  const kinds = Object.keys(errs),
    tried = new Set();
  let thrown = kinds[0];
  /* The error leaves MongoDB orange, meets the handler at the gate, and reaches the client green */
  const fly = () => {
    if (calm) return;
    const d = document.createElement('span'),
      w = $('errtrack').clientWidth,
      at = (x) => `translateX(${x}px)`;
    d.className = 'dot';
    $('errtrack').append(d);
    d.animate(
      [
        { transform: at(80), background: '#ff6b12' },
        { transform: at(w / 2 - 17), background: '#ff6b12', offset: 0.45 },
        { transform: at(w / 2 + 17), background: '#17c97b', offset: 0.6 },
        { transform: at(w - 40), background: '#17c97b' },
      ],
      { duration: 1100, easing: 'ease-in-out' },
    ).onfinish = () => d.remove();
    clearTimeout(fly.a);
    clearTimeout(fly.b);
    fly.a = setTimeout(() => $('errgate').classList.add('no'), 400);
    fly.b = setTimeout(() => $('errgate').classList.remove('no'), 850);
  };
  const fail = (k) => {
    const [raw, code, body] = errs[k];
    thrown = k;
    tried.add(k);
    fly();
    [...$('errcells').children].forEach((c, i) => c.classList.toggle('on', i < tried.size));
    $('errres').textContent = `Caught, answered with ${code}`;
    $('errleft').textContent = `${tried.size} of ${kinds.length} errors tried`;
    [...$('errs').children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === k));
    $('raw').textContent = raw;
    $('code').textContent = code;
    $('json').textContent = JSON.stringify(body, null, 2);
    replay($('raw'));
    replay($('code'));
    replay($('json'));
  };
  $('errs').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) fail(b.dataset.k);
  };
  $('again').onclick = () => fail(thrown);
  $('another').onclick = () => fail(kinds[(kinds.indexOf(thrown) + 1) % kinds.length]);
  fail('Duplicate email');

  /* Dynamic form */
  let S = { on: ['name', 'email', 'role'], v: {} };
  const field = (k) => {
    const d = defs[k],
      l = document.createElement('label'),
      v = S.v[k];
    l.className = 'f';
    l.dataset.k = k;
    let c;
    if (d.type === 'select') {
      c = document.createElement('select');
      d.options.forEach((o) => c.add(new Option(o, o)));
    } else {
      c = document.createElement('input');
      c.type = d.type;
      if (d.min) {
        c.min = d.min;
        c.max = d.max;
      }
    }
    c.id = 'f-' + k;
    c.autocomplete = 'off';
    if (d.type === 'checkbox') {
      l.className = 'f tick';
      c.checked = !!v;
      l.append(c, d.label);
    } else {
      if (v != null) c.value = v;
      l.append(d.label, c, document.createElement('em'));
    }
    c.oninput = () => {
      S.v[k] = d.type === 'checkbox' ? c.checked : c.value;
      l.querySelector('em')?.replaceChildren();
    };
    return l;
  };
  const draw = () => {
    [...$('types').children].forEach((b) => b.setAttribute('aria-pressed', S.on.includes(b.dataset.k)));
    $('schema').textContent = JSON.stringify(
      S.on.map((k) => ({ name: k, ...defs[k] })),
      null,
      1,
    );
    const f = $('form');
    f.querySelectorAll('.f').forEach((e) => S.on.includes(e.dataset.k) || e.remove());
    S.on.forEach((k) => {
      if (!f.querySelector(`[data-k=${k}]`)) f.insertBefore(field(k), $('check'));
    });
  };
  $('types').innerHTML = Object.keys(defs)
    .map((k) => `<button data-k="${k}">${defs[k].type[0].toUpperCase() + defs[k].type.slice(1)}</button>`)
    .join('');
  $('types').onclick = (e) => {
    const k = e.target.closest('button')?.dataset.k;
    if (k) {
      S.on = S.on.includes(k) ? S.on.filter((x) => x !== k) : [...S.on, k];
      draw();
    }
  };
  $('form').innerHTML =
    '<button class="btn" id="check">Validate</button><p class="note" id="msg" role="status">Nothing here is sent anywhere.</p>';
  $('form').onsubmit = (e) => {
    e.preventDefault();
    let bad = 0;
    S.on.forEach((k) => {
      const d = defs[k],
        c = $('f-' + k),
        v = c.value.trim(),
        em = c.parentNode.querySelector('em');
      if (!em) return;
      const m =
        d.required && !v
          ? d.label + ' is required'
          : d.type === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)
            ? 'Use the form name@site.com'
            : d.type === 'number' && v && (v < d.min || v > d.max)
              ? `Pick ${d.min} to ${d.max}`
              : '';
      em.textContent = m;
      if (m) bad++;
    });
    $('msg').textContent = bad ? `${bad} field${bad > 1 ? 's' : ''} to fix.` : 'Valid. Every field passes.';
  };
  draw();
}
