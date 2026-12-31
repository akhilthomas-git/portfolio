/* ---------- Portrait: a small bitmap of a face, drawn with code symbols ----------
   Each digit below is one symbol: 0 is the darkest part of the photo, 9 the brightest, a space is empty.
   The symbols fly into place, move away from the pointer, and scatter when pressed. */
const FACE = [
  '',
  '',
  '                              8899887',
  '                           887778888889999999',
  '                         87888788665545678779998788988998',
  '                      99999997776665432222323445666666799899',
  '                     999999997877664333222444443445567556698988',
  '                   9889986786776754334323553333332334434445666689',
  '                  997998644645555433322343223332222223333333455687',
  '                 998566654463444332222122212222222222232223333344468',
  '                 98964444534322232211111111122121122222222323344445577',
  '                 998544333332211121111111111111111112122233222232344567',
  '                997554333322221111111111111111111111122222222232222245767',
  '                9996533332211222211111111111111111111111122222333343146667',
  '                99976443221122232211111111122221111111111111111123322114558',
  '               9998654332223344433332222222223322222111111122222223443211355',
  '               99885433244555666655444444444444433332221121111222223344432144',
  '                989865478887777766655555555555555554333321222111111111112443345',
  '                7899899999988877776666656665655555544422222111111111111111244346',
  '                  899999999888777776666666665555544544322211111111111111110024445',
  '                   999999998877777776666655554444444333221111111111111011111013334',
  '                   9999999887777777766665544443322333222111111111111111001000012335',
  '                  99999999887777777666655544444433222221111111111111011110010000124',
  '                 9999999988888777776666665555554433322111111111111111111110110100123',
  '                999999998888777777766666665566655433332121111111111100001110111100013',
  '                999999999988887777666666665566555555443221111111101100000011110100011',
  '               99999999998777777777666665555555555555543321111111110000000000111000112',
  '              999999998654444444566666555555555555555544421122121111111000000001110001',
  '             9999997432123323333345666666655555555555543222112212211111000000001110001',
  '            99999742100134444444444455555666555555555553212212221112111100010000011000',
  '            99996421111378766555455545555555555666566554321221222211211100001000001201',
  '           999984221112586555555555555556555666666666653322122212111111110011111001111',
  '          9988964322223687654333455555555666666666666664322222211111111010001101101010',
  '          9436964332222221123343233445556666666666666654322212221111111011001000100110',
  '          9202975433322062223100123445566676777666677664322222121100000001001110100210',
  '          6003985433332012244323344556677777777777777754322212221110245410000011110001',
  '          9769964333342465444555666677788777777777777753322222333348744686100011111001',
  '           999654444445666555566777788888877777777777643221234455684233226700001201001',
  '          9986655555546776656778888888888887777777777654223455567632456533660000101102',
  '         9997555556788789999999999998888888777776777665333455666652146874448300011011',
  '        99865555567899989999999999988888887777766666654333455665653236886447700001122',
  '       997665444456899999999999999888888777777666666543324555555555457887336700001113',
  '      9965555443445789999999999888887777777776666666433324556643552466787335700001113',
  '     99544445566444479999999998888777777766666666655333224557761351013466346600001113',
  '     95322334556543358999999888877776666666665555554322235567882152122355345400001114',
  '      522100124444224799988887776666666666555555544332223555678003434536445520011012',
  '      952000000223213688887776666656665555544444433222223555663000267647347400000113',
  '       96112100111014578877666665555555454333332322222213555620233237775366300000114',
  '        9711222111245677776655555555555443332222221211114545400379877752464200000024',
  '         96221112345677776655555555555444343223222221112344434467754543564320000011',
  '         96211111234567655554444554444334343322222222112344442346754346744320000002',
  '         93231111222345454333344554433333343321222212112334564246787586443320000003',
  '        975942333211233334333334554443232322321212221112333376567887654333310000005',
  '        99733432332111223344434344344432233223221121111123315688987543333331000001',
  '        99533211111100122344455444343343223223321121111223202456654344433321000004',
  '        9731000111100001234555543433223422322222111111112332222333344444332100000',
  '        8467876654332232234445442422313322223211111111112343322233344443332000003',
  '        899974444445566333444434333222222222221111111111133333333334444433200000',
  '        999644334456665433344423433322221222212221111111133333333444444433200003',
  '        98422233455555542333432233332222221112112111111123333333344444444321000',
  '        95212223445555432223433333333222211111111111111123333333444444444321001',
  '        8930011234444332222333343322221222111110111111012233333344444444442100',
  '         950001244443332211223332321221121111211111111112223333344444444443101',
  '         993102345443322322221222222111111111110001100112222223344444444543102',
  '         69733456544332222211212222211111111000000100111222223334344445555410',
  '         4995444554433333222112111111111111000000000000122222233444444455553',
  '         7994433333332332211111111011110000000000000000122222333334444455557',
  '         8965333122222121121000110010000000000000000011222222333333444455557',
  '         8942222012111111110100000000000000000000001112222233333333444455568',
  '         9741111111101111000000010000000000000000111112222233333333444445568',
  '          630111010110010000000000000000000000011111222222332333333444445568',
  '          510000011000000000000000000000000001111111222222222333333334344568',
  '          620000000000000000000000000000111111111111222222222223333333334578',
  '           51000000000000000000000000011111111111112222222222223333333344568',
  '            2100000000000000000000011111111111111112222222222222333333334678',
  '             5423100000000000001111111111111111112222222222222223333334556789',
  '                8984200000000001111111111111111122222222222222222223334455678',
  '                      6543100111111111111111122222222222222222222323333455678',
  '                          7411111111112112222222222222323222333333223344445689',
  '                             4211111212222222222223223333333333322222333445679',
  '                            996321  21 22222222322333333333333 3222222233345789 4',
  '                               74  222 2 2 222 22   44   3 333  32 222 3 4 678 9',
  '                              9 754322222     222   33333333  33  2  32333457 99998',
  '                               9   4 3 2 2 2 3 3   3       3 3   3 3 2 2 3 6     9 5',
  '                              9 976   2222  3333 3   3   333322   32 2222 45667 9 9 9 9',
  '                                 8 7 2 2   2   3     3   3 3 3 3   2   2 4     7   8 9 9 9',
  '                                  7 6         3   3 4       3       2     4 5 6',
  '                                   6   1   2 2 4 4   3   3     3   2           7',
  '                                9             3     4     3 3         3       6     9 9',
  '                                         4       4       3               4',
  '                                                  3   3         2               6   5',
  '',
  '                                                4                 4       5     1',
  '',
];
{
  const canvas = document.getElementById('portrait'),
    ctx = canvas.getContext('2d'),
    root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cols = 92,
    lines = FACE.length;
  const ramp = [
    ['.', "'"],
    [':', '-'],
    [';', '~'],
    ['=', '+'],
    ['<', '>'],
    ['/', '*'],
    ['{', '}'],
    ['%', '$'],
    ['&', '#'],
    ['@', '#'],
  ]; // light to heavy
  const dots = FACE.flatMap((row, r) =>
    [...row].flatMap((c, i) =>
      c === ' ' ? [] : [{ c: i, r, v: +c, pick: (i * 7 + r * 13) % 2, x: 0, y: 0, vx: 0, vy: 0, hx: 0, hy: 0 }],
    ),
  );
  let full = 0,
    tall = 0,
    W = 0,
    H = 0,
    cell = 0,
    high = 0,
    sheet = null,
    size = 0,
    ready = false,
    seen = false,
    frame = 0,
    last = 0,
    point = null, // the pointer, in window coordinates
    wide = 0,
    deep = 0,
    dirty = null, // tiles to redraw in this frame, and in the last one
    old = null,
    drawn = false,
    base = null; // the settled symbols as one picture, only used while the portrait forms

  /* Every symbol is drawn once in both colours on one sheet, then stamped from there */
  const setup = () => {
    const ratio = Math.min(2, devicePixelRatio || 1),
      was = W;
    full = canvas.clientWidth;
    W = full / 1.5; // the outer sixth on each side is room for scattered symbols

    tall = canvas.clientHeight;
    H = tall / 1.5;
    if (!W) return;
    canvas.width = Math.round(full * ratio);
    canvas.height = Math.round(tall * ratio);
    cell = W / cols;
    high = H / lines;
    const style = getComputedStyle(canvas),
      dark =
        getComputedStyle(document.body)
          .backgroundColor.match(/[\d.]+/g)
          .slice(0, 3)
          .reduce((a, b) => a + +b, 0) < 380;
    size = Math.ceil(high * 2 * ratio);
    sheet = document.createElement('canvas');
    sheet.width = size * 20;
    sheet.height = size * 2;
    const p = sheet.getContext('2d');
    p.textAlign = 'center';
    p.textBaseline = 'middle';
    [style.color, style.outlineColor].forEach((color, row) =>
      ramp.forEach((pair, t) =>
        pair.forEach((sign, n) => {
          p.fillStyle = color;
          p.font = `700 ${high * (1 + (0.75 * t) / 9) * ratio}px "JetBrains Mono",monospace`;
          p.fillText(sign, (t * 2 + n + 0.5) * size, (row + 0.5) * size);
        }),
      ),
    );
    dots.forEach((d) => {
      d.t = dark ? d.v : 9 - d.v;
      const hx = full / 6 + (d.c + 0.5) * cell,
        hy = tall / 6 + (d.r + 0.5) * high;
      if (was) {
        d.x += hx - d.hx;
        d.y += hy - d.hy;
      } else {
        d.x = hx;
        d.y = hy;
      }
      d.hx = hx;
      d.hy = hy;
    });
    ready = true;
    base = null;
    wide = Math.ceil(full / TILE);
    deep = Math.ceil(tall / TILE);
    dirty = new Uint8Array(wide * deep);
    old = new Uint8Array(wide * deep);
    draw(true);
    wake();
  };
  /* The picture is split into square tiles, and only tiles with something moving in them are redrawn, so a small movement costs a small amount of work */
  const TILE = 24;
  const mark = (d, list) => {
    const x1 = Math.min(wide - 1, Math.floor((d.x + high) / TILE)),
      y1 = Math.min(deep - 1, Math.floor((d.y + high) / TILE));
    for (let y = Math.max(0, Math.floor((d.y - high) / TILE)); y <= y1; y++)
      for (let x = Math.max(0, Math.floor((d.x - high) / TILE)); x <= x1; x++) list[y * wide + x] = 1;
  };
  const draw = (all) => {
    const k = canvas.width / full;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.save();
    if (all) ctx.clearRect(0, 0, canvas.width, canvas.height);
    else {
      ctx.beginPath();
      for (let y = 0; y < deep; y++)
        for (let x = 0; x < wide; x++) {
          if (!dirty[y * wide + x] && !old[y * wide + x]) continue;
          let end = x + 1;
          while (end < wide && (dirty[y * wide + end] || old[y * wide + end])) end++;
          const l = Math.round(x * TILE * k),
            t = Math.round(y * TILE * k),
            w = Math.round(end * TILE * k) - l,
            h = Math.round((y + 1) * TILE * k) - t;
          ctx.rect(l, t, w, h);
          ctx.clearRect(l, t, w, h);
          x = end;
        }
      ctx.clip();
    }
    const touched = (x, y) => {
      const i = Math.floor(y / TILE) * wide + Math.floor(x / TILE);
      return dirty[i] || old[i];
    };
    for (const d of dots) {
      const l = d.x - high * 0.9,
        r = d.x + high * 0.9,
        t = d.y - high * 0.9,
        b = d.y + high * 0.9;
      if (!all && !d.on && !touched(l, t) && !touched(r, t) && !touched(l, b) && !touched(r, b)) continue;
      const row = Math.abs(d.x - d.hx) + Math.abs(d.y - d.hy) > high * 1.2 ? 1 : 0;
      ctx.drawImage(
        sheet,
        (d.t * 2 + d.pick) * size,
        row * size,
        size,
        size,
        Math.round((d.x - high) * k),
        Math.round((d.y - high) * k),
        size,
        size,
      );
    }
    ctx.restore();
  };
  /* One frame. Only symbols that are really moving count, and when none are, the drawing stops until the pointer moves again */
  const step = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)),
      reach = W * 0.17,
      drag = Math.exp(-11 * dt);
    last = now;
    let mx = 0,
      my = 0,
      near = false;
    if (point) {
      const b = canvas.getBoundingClientRect();
      mx = point.x - b.x;
      my = point.y - b.y;
      near = mx > 0 && mx < full && my > 0 && my < tall;
    }
    let busy = false;
    [old, dirty] = [dirty, old];
    dirty.fill(0);
    for (const d of dots) {
      let ax = (d.hx - d.x) * 70,
        ay = (d.hy - d.y) * 70,
        pushed = false;
      if (near) {
        const dx = d.x - mx,
          dy = d.y - my;
        if (dx < reach && dx > -reach && dy < reach && dy > -reach) {
          const far = Math.sqrt(dx * dx + dy * dy) || 1;
          if (far < reach) {
            const push = (1 - far / reach) * W * 22;
            ax += (dx / far) * push;
            ay += (dy / far) * push;
            pushed = true;
          }
        }
      }
      if (Math.abs(ax) + Math.abs(ay) < 60 && Math.abs(d.vx) + Math.abs(d.vy) < 12) {
        d.vx = d.vy = 0; // settled
        if (pushed || (d.x === d.hx && d.y === d.hy)) {
          d.on = false;
          continue;
        }
        d.x = d.hx;
        d.y = d.hy;
      } else {
        d.vx = (d.vx + ax * dt) * drag;
        d.vy = (d.vy + ay * dt) * drag;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
      }
      d.on = busy = true;
      mark(d, dirty);
    }
    if (busy || drawn) draw(false);
    drawn = busy;
    frame = busy && seen ? requestAnimationFrame(step) : 0;
  };
  /* The portrait stays hidden during the opening animation, then forms a moment after the name has landed.
     Only some symbols fly in, over a finished picture that fades up, and it runs on the clock: a slow device skips frames but never takes longer */
  const DELAY = 200; // milliseconds between the two
  const FORM = 800; // milliseconds the portrait takes to form
  let held = !calm && (root.classList.contains('loading') || root.classList.contains('opening'));
  const wake = () => {
    if (!calm && ready && seen && !frame && !held) {
      last = performance.now() - 16;
      frame = requestAnimationFrame(step);
    }
  };

  if (held) {
    canvas.style.opacity = 0;
    const share = matchMedia('(pointer:coarse)').matches ? 8 : 5; // one symbol in this many flies
    const flyers = dots
      .filter(() => Math.random() < 1 / share)
      .map((d) => ({ d, x: (Math.random() - 0.5) * 1.6, y: (Math.random() - 0.5) * 1.6 }));
    const done = () => {
      held = false;
      base = null;
      if (ready) draw(true);
      dispatchEvent(new Event('drawn')); // the job label drops after this
      wake();
    };
    const show = () => {
      canvas.style.opacity = '';
      if (!ready || !seen) return done();
      const t0 = performance.now();
      const form = (now) => {
        const t = Math.max(0, (now - t0) / FORM);
        if (t >= 1 || !seen) return done();
        if (!base) {
          draw(true);
          base = document.createElement('canvas');
          base.width = canvas.width;
          base.height = canvas.height;
          base.getContext('2d').drawImage(canvas, 0, 0);
        }
        const k = canvas.width / full,
          away = (1 - t) ** 3;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = t * t;
        ctx.drawImage(base, 0, 0);
        ctx.globalAlpha = Math.min(1, t * 5) * (1 - t ** 6);
        ctx.imageSmoothingEnabled = false;
        for (const f of flyers) {
          const x = f.d.hx + f.x * W * away,
            y = f.d.hy + f.y * H * away;
          ctx.drawImage(
            sheet,
            (f.d.t * 2 + f.d.pick) * size,
            away > 0.02 ? size : 0,
            size,
            size,
            Math.round((x - high) * k),
            Math.round((y - high) * k),
            size,
            size,
          );
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(form);
      };
      requestAnimationFrame(form);
    };
    addEventListener('landed', () => setTimeout(show, DELAY), { once: true });
  } else setTimeout(() => dispatchEvent(new Event('drawn')));
  if (!calm) {
    addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse' || !seen) return;
        point = { x: e.clientX, y: e.clientY };
        wake();
      },
      { passive: true },
    );
    root.addEventListener('pointerleave', () => {
      point = null;
      wake();
    });
    addEventListener('click', (e) => {
      if (!seen || held || e.target.closest?.('a,button,.now,.face,.me')) return;
      const b = canvas.getBoundingClientRect(),
        x = e.clientX - b.x,
        y = e.clientY - b.y;
      if (x < full / 6 || x > (full * 5) / 6 || y < tall / 6 || y > (tall * 5) / 6) return;
      dots.forEach((d) => {
        const dx = d.x - x,
          dy = d.y - y,
          far = Math.hypot(dx, dy) || 1,
          hit = W * (2 + Math.random() * 5);
        d.vx += (dx / far) * hit;
        d.vy += (dy / far) * hit;
      });
      wake();
    });
  }
  new IntersectionObserver(([x]) => {
    seen = x.isIntersecting;
    if (seen) wake();
  }).observe(canvas);
  new ResizeObserver(() => {
    if (canvas.clientWidth !== full || canvas.clientHeight !== tall) setup();
  }).observe(canvas);
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => setTimeout(setup));
  new MutationObserver(() => setTimeout(setup)).observe(root, { attributeFilter: ['data-theme'] });
  document.fonts?.load('700 16px "JetBrains Mono"').then(
    () => {
      if (ready) setup();
    },
    () => {},
  );
}
