/* ---------- Portrait: a small bitmap of a face, drawn with code symbols ----------
   Each digit below is one symbol: 0 is the darkest part of the photo, 9 the brightest, a space is empty.
   The symbols fly into place, move away from the pointer, and scatter when pressed. */
const FACE = [
  '',
  '',
  '                        7766666  77899899989999',
  '                      88666544444455566666778999',
  '              87898998877654443355444444444344779',
  '              89974464555433433553333322233333344',
  '             9455433534333222122212222222222222333444',
  '             952223331212211111100111111112222223344454',
  '             732222221100100000000000110111123322222234',
  '             4211111000011000000000000001111112223323312',
  '            974221000011100000000011111100000011111233222466',
  '            95321000123332221111212222111110011222222333212466',
  '            852112345566655444444444444333221122111122233432244',
  '            9955788877777666666666666666543333222111110101134445',
  '             9999999887777666666666666555543322111111111111113545',
  '             89999988777777766666555444444433211111111111111111344',
  '             999998877777777666543322222333321111111111110111111234',
  '            99999888777777766665443333322222111111211110121101010235',
  '           9999998877777776666665566544332222111111111111111111220134',
  '           9999999888877776666665566655554432211111101100001111121023',
  '          999989998666777766655555555555665443222221100000000111110123',
  '         9999987532111113566655454455555566554223322211111000000221023',
  '        99997300000111111134555555555555566533322322222110000000122102',
  '       999961000015554332233333455555666666543232232212211000100001302',
  '       999710000068545543333334544556666776543222322211211100111101122',
  '      9889421000177543212333334466566766777642222221111110100110100121',
  '      4029422111002000111112334566677777777653222221000000010010120211',
  '      2009732111000022000122356777777777788643222211000000000001120112',
  '      7369532223023333334555678888777777888543222233236879830001122002',
  '      9996433333565444456778889988877777787432124567794333385000121102',
  '      9965444554677666788999999988887777777531366778732576448300010212',
  '     9964445578978999999999999998888777777652346787762058964690001122',
  '   998654445679999999999999899888777776666543356776664358984583000213',
  '  9975554434469999999999888878877777666665332356773562567873473000223',
  ' 99533345664347999999998887777776666666664322367994150004673572000114',
  '  7221234565324999999888777766666666666553221567997042122554660000125',
  '   310000133202799988777666665666555554432222566793003664645740000126',
  '    3000000000368988776666566545544333321221156671011159773761000013',
  '     211110003678887766555655554332121211100255640079968734741000014',
  '      3100014678987665555665554443222111110024553468854425753100001',
  '      2200001357766544345554434334321111110134555137974477443000001',
  '     94711110023444323235544423233321212110123448647998754332000002',
  '     98432232000223343334434532232232211111113318899986333332000004',
  '     9322000000001355565443434333323321111101330257754344332100001',
  '     7201222200001256665343324422332211111100243212233344332100002',
  '     999866454455234555534222233223310111110134433233334433210000',
  '    9996444457786424554343332322222222111100034433333444433310001',
  '     94223456777643344323443233222121221111113444434444444331000',
  '     41112445665422234434333323312111011000013344444444444431000',
  '      200124554332223344443332332222111111101333344444444443100',
  '      410135544333222223333222221112111110012233334444444444200',
  '       6346765442223222233332122111110000001223333444444455530',
  '       95566654344322222222221122111000000002232334444444555',
  '       854333443332321222112111111100000000123333444444',
  '      96333132222222111111011011000000001012333444',
  '      9322112112121111101111111100000011222334',
  '      63111111111100011111110011010111222333',
  '      41110011000000111000111111111222333',
  '       2101000000000001100001112322222',
  '        100000000000000000012222222',
  '         21110000000000011222222',
  '              21000000112222',
  '                  222112',
  '',
];
{
  const canvas = document.getElementById('portrait'),
    ctx = canvas.getContext('2d'),
    root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cols = Math.max(...FACE.map((r) => r.length)),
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
    stamps = [],
    ready = false,
    seen = false,
    frame = 0,
    last = 0,
    mouse = null;

  /* Every symbol is drawn once in both colours, then stamped, so thousands of them stay smooth */
  const setup = () => {
    const ratio = Math.min(3, devicePixelRatio || 1),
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
    const size = Math.ceil(high * 2 * ratio);
    stamps = [style.color, style.outlineColor].map((color) =>
      ramp.map((pair, t) =>
        pair.map((sign) => {
          const s = document.createElement('canvas'),
            p = s.getContext('2d');
          s.width = s.height = size;
          p.font = `700 ${high * (1 + (0.75 * t) / 9) * ratio}px "JetBrains Mono",monospace`;
          p.textAlign = 'center';
          p.textBaseline = 'middle';
          p.fillStyle = color;
          p.fillText(sign, size / 2, size / 2);
          return s;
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
      } else if (calm) {
        d.x = hx;
        d.y = hy;
      } else {
        d.x = hx + (Math.random() - 0.5) * W * 1.6;
        d.y = hy + (Math.random() - 0.5) * H * 1.6;
      }
      d.hx = hx;
      d.hy = hy;
    });
    ready = true;
    draw();
    wake();
  };
  const draw = () => {
    const k = canvas.width / full,
      w = high * 2;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.clearRect(0, 0, full, tall);
    for (const d of dots)
      ctx.drawImage(
        stamps[Math.abs(d.x - d.hx) + Math.abs(d.y - d.hy) > high * 1.2 ? 1 : 0][d.t][d.pick],
        d.x - high,
        d.y - high,
        w,
        w,
      );
  };
  const step = (now) => {
    const dt = Math.min(0.032, Math.max(0.001, (now - last) / 1000)),
      reach = W * 0.17,
      drag = Math.exp(-7.5 * dt);
    last = now;
    let busy = !!mouse;
    for (const d of dots) {
      let ax = (d.hx - d.x) * 70,
        ay = (d.hy - d.y) * 70;
      if (mouse) {
        const dx = d.x - mouse.x,
          dy = d.y - mouse.y,
          far = Math.hypot(dx, dy) || 1;
        if (far < reach) {
          const push = (1 - far / reach) * W * 22;
          ax += (dx / far) * push;
          ay += (dy / far) * push;
        }
      }
      d.vx = (d.vx + ax * dt) * drag;
      d.vy = (d.vy + ay * dt) * drag;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (!busy && Math.abs(d.x - d.hx) + Math.abs(d.y - d.hy) + (Math.abs(d.vx) + Math.abs(d.vy)) * 0.05 > 0.25) busy = true;
    }
    if (!busy)
      dots.forEach((d) => {
        d.x = d.hx;
        d.y = d.hy;
        d.vx = d.vy = 0;
      });
    draw();
    frame = busy && seen ? requestAnimationFrame(step) : 0;
  };
  const wake = () => {
    if (!calm && ready && seen && !frame) {
      last = performance.now() - 16;
      frame = requestAnimationFrame(step);
    }
  };

  if (!calm) {
    addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse' || !seen) return;
        const b = canvas.getBoundingClientRect(),
          x = e.clientX - b.x,
          y = e.clientY - b.y,
          near = x > 0 && x < full && y > 0 && y < tall;
        mouse = near ? { x, y } : null;
        if (near) wake();
      },
      { passive: true },
    );
    root.addEventListener('pointerleave', () => {
      mouse = null;
    });
    addEventListener('click', (e) => {
      if (!seen || e.target.closest?.('a,button,.now,.face,.me')) return;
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
