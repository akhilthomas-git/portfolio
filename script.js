/* ---------- Your details: edit these ---------- */
const ME = {
  name: 'Akhil Thomas',
  email: 'akhilthomasinfo@gmail.com',
  photo: '', // path to a photo, or leave empty for the drawn face
  links: [
    { label: 'GitHub', url: 'https://github.com/akhilthomas-git' },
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

/* Skills panel: what each skill is for. The names must match the buttons in index.html */
const notes = {
  JavaScript: 'One language for both sides: React in front, Node.js behind.',
  TypeScript: 'Catches mistakes while I type, before users find them.',
  SQL: 'Where my Excel data platform loads its cleaned-up data.',
  HTML: 'Good structure makes a page readable for everyone.',
  CSS: 'Layouts that hold up from a phone to a wide desktop.',
  Java: 'Object-oriented thinking that carries into every language.',
  'C++': 'Teaches what performance and abstraction really cost.',
  C: 'Shows what memory is doing underneath everything else.',
  MongoDB: 'Tuned queries and indexes made data retrieval 35% faster.',
  'Oracle SQL': 'For business data that has to stay consistent.',
  PostgreSQL: 'Relational rules, with room for JSON when data varies.',
  Postman: 'Checks an API’s answers before any interface depends on them.',
  'MongoDB Atlas': 'Managed MongoDB, with backups and monitoring built in.',
  'SQL Developer': 'For writing and checking queries against Oracle.',
  Figma: 'Turns a design into components before any code is written.',
  'VS Code': 'Writing, debugging and version control in one window.',
  PuTTY: 'Secure access to a remote server when something needs a look.',
  SailPoint: 'Shows who has access to what, and whether they still should.',
  'Active Directory': 'Users and groups in one place, so access follows the role.',
  'Entra ID': 'One secure sign-in across cloud apps.',
  'LangGraph.js': 'What I’m using to explore AI agents on Node.js.',
  'AI agents': 'Software that plans its steps and uses tools, within limits.',
  'LLM APIs': 'Adds language understanding to an app, with checks on the output.',
  RAG: 'Grounds a model’s answers in your own documents.',
  'Prompt engineering': 'Clear instructions and examples, for more reliable answers.',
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
  {
    const [user, host] = ME.email.split('@'),
      part = (c, t) => Object.assign(document.createElement('span'), { className: c, textContent: t });
    $('mailtext').replaceChildren(part('user', user), part('at', '@'), part('host', host));
    $('mail').ariaLabel = 'Email ' + ME.email;
  }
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
      setTimeout(() => $('demos').scrollIntoView({ block: 'start' }), calm ? 0 : 900);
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

  /* Skill words: point at one to see what it is for, or press it for a shower of code crumbs */
  {
    const kit = $('kit'),
      words = [...kit.querySelectorAll('.skills button')],
      paint = ['#17c97b', '#ffdc4a', '#ff8b7a', '#9fdcf2', '#c9a7f5', '#f7b3d6'];
    let on = null;
    const speak = (w) => {
      kit.style.setProperty('--q', w.style.getPropertyValue('--c'));
      $('qname').textContent = w.textContent;
      $('qnote').replaceChildren(
        ...(notes[w.textContent] || '').split(' ').flatMap((t, i) => {
          const s = document.createElement('span');
          s.textContent = t;
          return i ? [' ', s] : [s];
        }),
      );
      if (calm) return;
      [...$('qnote').children].forEach((s, i) =>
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
        if (e.pointerType === 'mouse') show(w);
      });
      w.addEventListener('click', () => {
        show(w);
        burst(w);
      });
    });
  }

  /* The face watches the pointer: once per frame at most, and only while the first screen is showing */
  if (!calm) {
    let px = 0,
      py = 0,
      due = 0;
    const look = () => {
      due = 0;
      const b = $('face').getBoundingClientRect(),
        x = px - b.x - b.width / 2,
        y = py - b.y - b.height / 2,
        d = Math.hypot(x, y) || 1,
        k = Math.min(7, d / 25);
      if (b.bottom > 0)
        $('eyes')?.setAttribute('transform', `translate(${((x / d) * k).toFixed(1)} ${((y / d) * k).toFixed(1)})`);
    };
    addEventListener(
      'pointermove',
      (e) => {
        px = e.clientX;
        py = e.clientY;
        due ||= requestAnimationFrame(look);
      },
      { passive: true },
    );
  }

  /* Looping animations rest while their section is off the screen */
  {
    const rest = new IntersectionObserver((xs) => xs.forEach((x) => x.target.classList.toggle('away', !x.isIntersecting)));
    document.querySelectorAll('.hero,.screen').forEach((s) => rest.observe(s));
  }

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
    if (calm || !ms) return; // no time given: it only moves when asked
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

  /* Demo carousel: never moves by itself. On phones its height follows the demo in view, so short ones leave no gap */
  {
    const reel = $('reel'),
      slides = [...reel.children],
      narrow = matchMedia('(max-width:860px)');
    carousel(reel, $('demotabs'), 0);
    const fit = () => {
      const i = Math.min(
        slides.length - 1,
        Math.max(0, Math.round(reel.scrollLeft / (slides[1].offsetLeft - slides[0].offsetLeft || 1))),
      );
      const h = narrow.matches ? slides[i].offsetHeight + 'px' : '';
      if (reel.style.height !== h) reel.style.height = h;
    };
    reel.addEventListener('scroll', fit, { passive: true });
    narrow.addEventListener('change', fit);
    const sized = new ResizeObserver(() => requestAnimationFrame(fit));
    slides.forEach((s) => sized.observe(s));
  }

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
              { transform: at(w / 2 - 60, y + 25), background: '#ff5a36', offset: 0.7 },
              { transform: at(w / 2 - 85, 85), background: '#ff5a36', opacity: 0 },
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
  /* The error leaves MongoDB red, meets the handler at the gate, and reaches the client green */
  const fly = () => {
    if (calm) return;
    const d = document.createElement('span'),
      w = $('errtrack').clientWidth,
      at = (x) => `translateX(${x}px)`;
    d.className = 'dot';
    $('errtrack').append(d);
    d.animate(
      [
        { transform: at(80), background: '#ff5a36' },
        { transform: at(w / 2 - 17), background: '#ff5a36', offset: 0.45 },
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

/* ---------- Playful layer: hopping words, bursts and wobbles ---------- */
{
  const $ = (id) => document.getElementById(id),
    all = (s) => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const paint = ['#17c97b', '#ffdc4a', '#ff8b7a', '#9fdcf2', '#c9a7f5', '#f7b3d6'];
  const make = (tag, props = {}, to) => {
    const e = Object.assign(document.createElement(tag), props);
    to?.append(e);
    return e;
  };
  const hop = (el, delay = 0, high = 14) => {
    if (!calm)
      el.animate(
        [
          { transform: 'none' },
          { transform: `translateY(-${high}px) rotate(-5deg)`, offset: 0.35 },
          { transform: 'translateY(3px) rotate(2deg)', offset: 0.7 },
          { transform: 'none' },
        ],
        { duration: 540, delay, easing: 'ease-in-out' },
      );
  };
  const shake = (el) => {
    if (!calm)
      el.animate(
        [
          { transform: 'none' },
          { transform: 'translateX(-7px)' },
          { transform: 'translateX(7px)' },
          { transform: 'translateX(-4px)' },
          { transform: 'none' },
        ],
        { duration: 320 },
      );
  };
  const squish = (el, delay = 0) => {
    if (!calm)
      el.animate([{ scale: '1' }, { scale: '1.16 .84' }, { scale: '.94 1.08' }, { scale: '1' }], { duration: 380, delay });
  };

  /* Runs once the opening animation has parted, or straight away when there is none */
  const opened = (fn) =>
    document.documentElement.classList.contains('loading') ? addEventListener('opened', fn, { once: true }) : fn();
  /* Bursts fly in their own layer over the page, so they never stretch it */
  const layer = make('div', { id: 'sky', ariaHidden: 'true' }, document.body);
  const burst = (el, signs = ['{', '}', ';', '<', '>', '*'], count = 14) => {
    if (calm) return;
    const b = el.getBoundingClientRect();
    for (let i = 0; i < count; i++) {
      const s = make('span', { className: 'bit', textContent: signs[i % signs.length] }, layer),
        x = b.x + Math.random() * b.width,
        y = b.y + b.height / 2,
        dx = (Math.random() - 0.5) * 300,
        up = 70 + Math.random() * 130;
      s.style.color = paint[i % paint.length];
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

  /* A small tile rolls along the top edge as you scroll */
  {
    const run = make('div', { id: 'run', ariaHidden: 'true', innerHTML: '<i></i><b></b>' }, document.body),
      [bar, tile] = run.children;
    let due = 0;
    const roll = () => {
      due = 0;
      const max = document.documentElement.scrollHeight - innerHeight,
        p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0,
        x = p * (document.documentElement.clientWidth - 20);
      bar.style.transform = `scaleX(${p})`;
      tile.style.transform = `translateX(${x}px) rotate(${calm ? 0 : x * 3}deg)`;
    };
    const ask = () => {
      due ||= requestAnimationFrame(roll);
    };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    roll();
  }

  /* The face spins and bursts; the name changes colour */
  $('face').addEventListener('click', () => {
    if (!calm)
      $('face').animate(
        [
          { rotate: '0deg', scale: '1' },
          { rotate: '200deg', scale: '1.25' },
          { rotate: '360deg', scale: '1' },
        ],
        { duration: 700, easing: 'cubic-bezier(.3,1.3,.5,1)' },
      );
    burst($('face'));
  });
  {
    const me = document.querySelector('.me');
    let n = 1;
    me.addEventListener('click', () => {
      me.style.background = paint[++n % paint.length];
      hop(me);
    });
  }

  /* The job label: drag it and it stays where it is dropped. A quick flick makes it glide, bounce off the edges and stop there; a tap makes it hop */
  {
    const pill = document.querySelector('.hero .now'),
      hero = pill.closest('.hero');
    const TILT = -6,
      level = () => Math.round((a - TILT) / 360) * 360 + TILT;
    let x = 0,
      y = 0,
      a = TILT,
      vx = 0,
      vy = 0,
      va = 0,
      grab = null,
      last = 0,
      frame = 0;
    const place = () => {
      pill.style.translate = `${x}px ${y}px`;
      pill.style.rotate = `${a}deg`;
    };
    const box = () => {
      const l = -hero.getBoundingClientRect().left - pill.offsetLeft + 12,
        t = -pill.offsetTop + 12;
      return {
        l,
        t,
        r: l + document.documentElement.clientWidth - pill.offsetWidth - 24,
        b: t + hero.offsetHeight - pill.offsetHeight - 24,
      };
    };
    const step = (now) => {
      const dt = Math.min(0.03, Math.max(0, (now - last) / 1000)),
        b = box(),
        slow = Math.exp(-4.5 * dt);
      last = now;
      x += vx * dt;
      y += vy * dt;
      a += va * dt;
      vx *= slow;
      vy *= slow;
      va *= slow;
      const hit = (v) => {
        if (Math.abs(v) > 260) squish(pill);
      };
      if (x < b.l || x > b.r) {
        x = x < b.l ? b.l : b.r;
        hit(vx);
        vx *= -0.7;
        va *= -0.7;
      }
      if (y < b.t || y > b.b) {
        y = y < b.t ? b.t : b.b;
        hit(vy);
        vy *= -0.7;
        va *= -0.7;
      }
      if (Math.abs(va) < 60) a += (level() - a) * Math.min(1, dt * 10);
      if (Math.hypot(vx, vy) < 8 && Math.abs(va) < 8 && Math.abs(level() - a) < 0.2) {
        vx = vy = va = 0;
        a = TILT;
        place();
        return;
      }
      place();
      frame = requestAnimationFrame(step);
    };
    const go = () => {
      last = performance.now();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(step);
    };
    pill.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      cancelAnimationFrame(frame);
      pill.setPointerCapture(e.pointerId);
      pill.classList.add('held');
      grab = {
        dx: e.clientX - x,
        dy: e.clientY - y,
        sx: e.clientX,
        sy: e.clientY,
        px: e.clientX,
        py: e.clientY,
        t: performance.now(),
        moved: false,
      };
      vx = vy = 0;
    });
    pill.addEventListener('pointermove', (e) => {
      if (!grab) return;
      if (!grab.moved && Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy) < 5) return;
      const now = performance.now(),
        dt = Math.max(8, now - grab.t) / 1000,
        b = box();
      grab.moved = true;
      vx = vx * 0.5 + ((e.clientX - grab.px) / dt) * 0.5;
      vy = vy * 0.5 + ((e.clientY - grab.py) / dt) * 0.5;
      grab.px = e.clientX;
      grab.py = e.clientY;
      grab.t = now;
      x = Math.min(b.r, Math.max(b.l, e.clientX - grab.dx));
      y = Math.min(b.b, Math.max(b.t, e.clientY - grab.dy));
      if (!calm) a += (level() + Math.max(-16, Math.min(16, vx / 60)) - a) * 0.2;
      place();
    });
    const drop = (e) => {
      if (!grab) return;
      const { moved, t } = grab;
      grab = null;
      pill.classList.remove('held');
      if (calm) return;
      va = 0;
      if (e.type === 'pointercancel') vx = vy = 0;
      else if (!moved) hop(pill);
      else {
        if (performance.now() - t > 90 || Math.hypot(vx, vy) < 600) vx = vy = 0;
        const cap = (v) => Math.max(-2600, Math.min(2600, v));
        vx = cap(vx);
        vy = cap(vy);
        va = Math.max(-540, Math.min(540, vx * 0.35));
      }
      go();
    };
    pill.addEventListener('pointerup', drop);
    pill.addEventListener('pointercancel', drop);
    addEventListener('resize', () => {
      if (!grab && (x || y)) {
        const b = box();
        x = Math.min(b.r, Math.max(b.l, x));
        y = Math.min(b.b, Math.max(b.t, y));
        place();
      }
    });
    opened(() => hop(pill, 2300));
  }

  /* Headline letters hop under the mouse, and once in a wave when the page opens */
  {
    const line = document.querySelectorAll('h1>span')[1],
      text = line.lastChild,
      group = make('span'),
      letters = [];
    make('span', { className: 'said', textContent: text.textContent.trim() }, group);
    const show = make('span', { ariaHidden: 'true' }, group);
    text.textContent
      .trim()
      .split(' ')
      .forEach((w, i) => {
        if (i) show.append(' ');
        const word = make('span', { className: 'hopper' }, show);
        for (const c of w) letters.push(make('span', { className: 'hopper', textContent: c }, word));
      });
    text.replaceWith(' ', group);
    letters.forEach((l, i) => {
      opened(() => hop(l, 1300 + i * 45));
      l.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && !l.getAnimations().length) hop(l, 0, 18);
      });
    });
  }

  /* Big headings: each word hops, and one gets a coloured block */
  const blocks = { changed: '#c9a7f5', results: '#17c97b' };
  const watch = (el, fn, threshold = 0.5) =>
    new IntersectionObserver(
      ([x], o) => {
        if (x.isIntersecting) {
          o.disconnect();
          fn();
        }
      },
      { threshold },
    ).observe(el);
  all('#results .lead h2,#results .screen>h2,.kit-top h2,#contact h2').forEach((h) => {
    const words = [];
    [...h.childNodes].forEach((n) => {
      if (n.nodeType !== 3) {
        words.push(n);
        return;
      }
      n.replaceWith(
        ...n.textContent
          .split(/(\s+)/)
          .filter(Boolean)
          .map((t) => {
            if (!t.trim()) return ' ';
            const w = make('span', { className: 'hopper', textContent: t });
            if (blocks[t]) {
              w.classList.add('blk');
              w.style.setProperty('--k', blocks[t]);
            }
            words.push(w);
            return w;
          }),
      );
    });
    words.forEach((w) =>
      w.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && !w.getAnimations().some((a) => !(a instanceof CSSTransition))) hop(w);
      }),
    );
    watch(h, () => {
      h.classList.add('seen');
      words.forEach((w, i) => hop(w, i * 70));
    });
  });

  /* Project names get a coloured line drawn under them on hover */
  all('.jobs li').forEach((li, i) => {
    const h = li.querySelector('h3'),
      s = make('span', { className: 'under', textContent: h.textContent });
    s.style.setProperty('--k', paint[(i * 2) % paint.length]);
    h.replaceChildren(s);
  });

  /* Cards */
  all('.ticks').forEach((t) => [...t.children].forEach((c, i) => c.style.setProperty('--i', i)));
  all('.nums li').forEach((li) => li.addEventListener('click', () => burst(li.querySelector('b'), ['%'], 10)));
  {
    const list = $('time-line'),
      card = list.closest('.card'),
      big = card.querySelector('.since b');
    card.addEventListener('pointerenter', (e) => {
      if (calm || e.pointerType !== 'mouse') return;
      list.classList.remove('play');
      void list.offsetWidth;
      list.classList.add('play');
    });
    card.addEventListener('click', () => {
      hop(big);
      burst(big, ['+', '1'], 8);
    });
  }
  $('spin').addEventListener('click', () => squish($('spin')));
  $('mix').addEventListener('click', () => squish($('mix')));

  /* Demos: the ends squash as each dot leaves and lands, and the gate shakes when it stops something */
  [
    ['track', 'gate'],
    ['errtrack', 'errgate'],
  ].forEach(([t, g]) => {
    const [from, to] = $(t).querySelectorAll('.node');
    new MutationObserver((ms) => {
      if (ms.some((m) => [...m.addedNodes].some((n) => n.className === 'dot'))) {
        squish(from);
        if (!$(g).classList.contains('no') || g === 'errgate') squish(to, 820);
      }
    }).observe($(t), { childList: true });
    let was = false;
    new MutationObserver(() => {
      const no = $(g).classList.contains('no');
      if (no && !was) shake($(g));
      was = no;
    }).observe($(g), { attributeFilter: ['class'] });
  });
  $('form').addEventListener('submit', () => {
    const bad = all('#form .f').filter((f) => f.querySelector('em')?.textContent);
    bad.forEach((f) => shake(f.querySelector('input,select')));
    if (!bad.length) burst($('check'), ['✓', '{', '}'], 12);
  });

  /* The email address: its letters hop in a wave when first seen and under the mouse */
  {
    const letters = all('#mailtext .user,#mailtext .host').flatMap((p) => {
      const ls = [...p.textContent].map((c) => make('span', { className: 'hopper', textContent: c }));
      p.replaceChildren(...ls);
      return ls;
    });
    letters.forEach((l) =>
      l.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && !l.getAnimations().length) hop(l, 0, 12);
      }),
    );
    watch($('mail'), () => letters.forEach((l, i) => hop(l, 300 + i * 35, 10)));
  }

  /* Scrollbar: the same green block on every device. Drag it, or press the track to jump there */
  {
    const root = document.documentElement,
      bar = make('div', { id: 'bar', ariaHidden: 'true' }, document.body),
      thumb = make('b', {}, bar);
    let size = 0,
      room = 0,
      span = 0,
      due = 0,
      grab = null;
    const place = () => {
      due = 0;
      span = root.scrollHeight - innerHeight;
      bar.classList.toggle('off', span < 2);
      size = Math.max(44, (bar.clientHeight * innerHeight) / root.scrollHeight);
      room = bar.clientHeight - size;
      thumb.style.height = size + 'px';
      thumb.style.transform = `translateY(${span > 0 ? Math.min(1, Math.max(0, scrollY / span)) * room : 0}px)`;
    };
    const ask = () => {
      due ||= requestAnimationFrame(place);
    };
    const go = (y) => scrollTo({ top: (y / (room || 1)) * span, behavior: 'instant' });
    root.classList.add('barred');
    place();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    new ResizeObserver(ask).observe(document.body);
    thumb.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      e.preventDefault();
      thumb.setPointerCapture(e.pointerId);
      thumb.classList.add('held');
      root.style.scrollSnapType = 'none';
      grab = { y: e.clientY, from: span > 0 ? (scrollY / span) * room : 0 };
    });
    thumb.addEventListener('pointermove', (e) => {
      if (grab) go(grab.from + e.clientY - grab.y);
    });
    const drop = () => {
      if (grab) {
        grab = null;
        thumb.classList.remove('held');
        root.style.scrollSnapType = '';
      }
    };
    thumb.addEventListener('pointerup', drop);
    thumb.addEventListener('pointercancel', drop);
    bar.addEventListener('pointerdown', (e) => {
      if (e.target === bar && !e.button) {
        e.preventDefault();
        go(e.clientY - bar.getBoundingClientRect().top - size / 2);
      }
    });
  }

  /* Mouse pointer: a small dot that glides after the mouse, grows over anything you can press or drag, and shrinks while pressed */
  if (!calm && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const dot = make('div', { id: 'dot', ariaHidden: 'true' }, document.body),
      root = document.documentElement;
    const live = 'a,button,label,#bar b,#face,.me,.now,.nums li,.clock svg,#string';
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      frame = 0,
      last = 0;
    const glide = (now) => {
      const k = 1 - Math.exp(-(now - last) / 22);
      last = now;
      x += (tx - x) * k;
      y += (ty - y) * k;
      if (Math.hypot(tx - x, ty - y) < 0.2) {
        x = tx;
        y = ty;
        frame = 0;
      } else frame = requestAnimationFrame(glide);
      dot.style.translate = `${x}px ${y}px`;
    };
    const hide = () => dot.classList.remove('in');
    addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return hide();
        tx = e.clientX;
        ty = e.clientY;
        root.classList.add('dotted');
        const el = e.target.closest ? e.target : root,
          typing = el.closest('input:not([type=checkbox]),select');
        if (!dot.classList.contains('in')) {
          x = tx;
          y = ty;
        }
        dot.classList.toggle('in', !typing);
        dot.classList.toggle('over', !!el.closest(live));
        if (!frame) {
          last = performance.now() - 16;
          frame = requestAnimationFrame(glide);
        }
      },
      { passive: true },
    );
    addEventListener('pointerdown', () => dot.classList.add('press'));
    ['pointerup', 'pointercancel'].forEach((n) => addEventListener(n, () => dot.classList.remove('press')));
    root.addEventListener('pointerleave', hide);
    addEventListener('blur', hide);
  }

  /* The string: it catches on the pointer, bends with it, then twangs back when let go */
  if (!calm) {
    const string = $('string'),
      line = string.querySelector('path');
    let x = 500,
      y = 0,
      side = 0,
      held = false,
      frame = 0;
    const bend = () => line.setAttribute('d', `M0 40Q${x} ${40 + y * 2} 1000 40`);
    const pluck = (pull, at = 500) => {
      cancelAnimationFrame(frame);
      x = at;
      const t0 = performance.now();
      const ring = (now) => {
        const s = Math.max(0, now - t0) / 1000;
        y = s < 1.6 ? pull * Math.cos(s * 42) * Math.exp(-s * 3.4) : 0;
        bend();
        if (y) frame = requestAnimationFrame(ring);
      };
      frame = requestAnimationFrame(ring);
    };
    const spot = (e) => {
      const b = string.getBoundingClientRect();
      return [Math.min(900, Math.max(100, ((e.clientX - b.x) / b.width) * 1000)), e.clientY - b.y - b.height / 2];
    };
    string.addEventListener('pointerenter', (e) => {
      side = Math.sign(spot(e)[1]);
    });
    string.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const [px, py] = spot(e);
      if (!held && side && Math.sign(py) !== side) {
        held = true;
        cancelAnimationFrame(frame);
      }
      if (held) {
        x = px;
        y = py;
        bend();
      } else side = Math.sign(py);
    });
    string.addEventListener('pointerleave', () => {
      if (held) {
        held = false;
        pluck(y, x);
      }
    });
    string.addEventListener('click', (e) => {
      held = false;
      side = 0;
      pluck(28, spot(e)[0]);
    });
    $('mail').addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') pluck(12, 320);
    });
    watch(string, () => pluck(26));
  }
}
