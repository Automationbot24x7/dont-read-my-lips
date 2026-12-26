// The Evening Lip: tomorrow's front page, drawn on a canvas so it can be saved as one picture.
const W = 1240,
  H = 1660,
  INK = '#231512',
  RED = '#b8231a';
function wrap(g, text, w) {
  const out = [];
  let row = '';
  for (const word of String(text).split(' ')) {
    const t = row ? row + ' ' + word : word;
    if (g.measureText(t).width > w && row) {
      out.push(row);
      row = word;
    } else row = t;
  }
  if (row) out.push(row);
  return out;
}
const fit = (g, text, w, rows, size, font = 'Caprasimo') => {
  for (; size > 18; size -= 2) {
    g.font = `${size}px ${font}`;
    const r = wrap(g, text, w);
    if (r.length <= rows && r.every((x) => g.measureText(x).width <= w)) return [even(g, text, w, r), size];
  }
  return [wrap(g, text, w), size];
};
// Rows of about the same length, so no word ends up alone.
function even(g, text, w, rows) {
  for (let k = w - 20; rows.length > 1 && k > w * 0.45; k -= 20) {
    const r = wrap(g, text, k);
    if (r.length !== rows.length || r.some((x) => g.measureText(x).width > k)) break;
    rows = r;
  }
  return rows;
}
const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'],
  say = (n, one, many = one + 's') => `${NUM[n] || n} ${n === 1 ? one : many}`;

export function headline(r) {
  if (r.seat) {
    const { slips, seen, wrong } = r.seat;
    if (!slips) return ['Nothing moved all evening', 'Row one goes home with a full bag of tomatoes'];
    if (seen === slips)
      return wrong
        ? ['Mrs Pike sees everything', `And ${say(wrong, 'thing').toLowerCase()} that never happened`]
        : [
            'Nothing gets past row one',
            `${say(slips, 'slip')}, ${say(seen, 'tomato', 'tomatoes').toLowerCase()}, no mistakes`,
          ];
    if (!seen)
      return ['Mrs Pike needs new glasses', `The webcam saw ${say(slips, 'slip').toLowerCase()}, she saw none`];
    return [
      slips - seen === 1 ? 'Mrs Pike misses one' : `Mrs Pike misses ${NUM[slips - seen].toLowerCase()}`,
      `She saw ${NUM[seen].toLowerCase()} of ${say(slips, 'slip').toLowerCase()}, the webcam saw them all`,
    ];
  }
  if (r.encore)
    return r.clean >= 10
      ? [`${r.clean} in a row, and nobody saw a lip`, 'Theatre closes at dawn to make them stop']
      : [`Encore lasts ${say(r.clean, 'line').toLowerCase()}`, 'Audience asked for more, then asked for less'];
  const w = r.words?.at(-1),
    word = w && w[0].toUpperCase() + w.slice(1);
  if (!r.finished) {
    const n = r.lines.length;
    if (word) return [`\u201C${word}\u201D was the last word`, `Third tomato lands during line ${n} of 10`];
    return [
      n <= 3 ? 'It was over very quickly' : 'Dragged off by the neck',
      `Third tomato lands during line ${n} of 10`,
    ];
  }
  if (r.clean === r.viv)
    return [
      'Not a lip moved',
      r.understood != null && r.understood < 0.68
        ? 'Nobody understood a word either'
        : 'Woman with opera glasses goes home disappointed',
    ];
  if (r.tomatoes === 1 && word)
    return [
      `Undone by \u201C${word}\u201D`,
      r.name ? 'One tomato, and then the full name with still lips' : 'One tomato, and Mrs Pike never blinked',
    ];
  if (r.name)
    return ['The full name, with still lips', `${say(r.tomatoes, 'tomato', 'tomatoes')} thrown, all forgiven`];
  return ['They nearly got away with it', `${say(r.tomatoes, 'tomato', 'tomatoes')}, and Mrs Pike never blinked`];
}
// Printer's dots: the darker the picture, the bigger the dot. Set pixel by pixel, because thousands of small circles are slow.
function halftone(px, cols, rows, dot) {
  const c = document.createElement('canvas'),
    w = (c.width = cols * dot + dot),
    h = (c.height = rows * dot),
    g = c.getContext('2d'),
    o = g.createImageData(w, h),
    d = o.data;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const k = (j * cols + i) * 4,
        r = Math.pow(1 - (0.3 * px[k] + 0.59 * px[k + 1] + 0.11 * px[k + 2]) / 255, 0.9) * dot * 0.66;
      if (r < 0.5) continue;
      const cx = (i + 0.5 + (j % 2) * 0.5) * dot,
        cy = (j + 0.5) * dot;
      for (let y = Math.max(0, Math.floor(cy - r - 1)); y <= Math.min(h - 1, cy + r + 1); y++)
        for (let x = Math.max(0, Math.floor(cx - r - 1)); x <= Math.min(w - 1, cx + r + 1); x++) {
          const e = r + 0.5 - Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
          if (e <= 0) continue;
          const q = (y * w + x) * 4;
          d[q] = 35;
          d[q + 1] = 21;
          d[q + 2] = 18;
          d[q + 3] = Math.max(d[q + 3], Math.min(1, e) * 255);
        }
    }
  g.putImageData(o, 0, 0);
  return c;
}
// A few lines by the critic, made from what really happened.
function article(r) {
  const p = r.pulse,
    up = p.top && p.rest ? Math.round(p.top - p.rest) : null,
    out = [];
  if (up != null)
    out.push(
      up >= 6
        ? `Row two could hear his heart climb from ${Math.round(p.rest)} to ${Math.round(p.top)}.`
        : `His heart stayed near ${Math.round(p.rest)}, which is normal for furniture.`,
    );
  out.push(
    'Viv, who is made of felt, spoke to a full house last night. Chip, who is made of wood, says he only held her.',
  );
  if (r.seen?.viv != null && r.seen.viv < 0.15) out.push('The webcam was called as a witness. It saw nobody talking.');
  if (r.seat?.wrong)
    out.push(
      r.seat.wrong === 1
        ? 'Mrs Pike was shushed once, by everybody.'
        : `Mrs Pike was shushed ${r.seat.wrong} times, the last time by a dog.`,
    );
  if (r.lesson)
    out.push(
      r.lesson.after != null
        ? `It took Mrs Pike\u2019s false teeth ${r.lesson.after.toFixed(1)} seconds to make him smile.`
        : 'Mrs Pike\u2019s false teeth walked past him. He did not smile.',
    );
  if (r.tomatoes === 0) out.push('The greengrocer next door reports a very slow evening.');
  else if (r.tomatoes === 1) out.push('One tomato was thrown. It did not miss.');
  else out.push(`${NUM[r.tomatoes]} tomatoes were thrown. The aim got better.`);
  if (r.name) out.push('Her full name, Viv Pumblewoof, was said without a single lip.');
  else if (r.blinks > 12) out.push(`He blinked ${r.blinks} times. We suspect a code.`);
  return out;
}
export function drawPaper(r, photo) {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#f3e7cd';
  g.fillRect(0, 0, W, H);
  let k = 9;
  const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 5200; i++) {
    g.fillStyle = `rgba(90,60,30,${rnd() * 0.055})`;
    g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2.4, 1 + rnd() * 2.4);
  }
  g.fillStyle = 'rgba(120,80,30,.06)';
  g.fillRect(0, H / 2 - 2, W, 4);
  const L = 64,
    R = W - 64,
    line = (y, w = 2) => {
      g.fillStyle = INK;
      g.fillRect(L, y, R - L, w);
    },
    T = (s, x, y, font, align = 'left', fill = INK) => {
      g.font = font;
      g.textAlign = align;
      g.textBaseline = 'alphabetic';
      g.fillStyle = fill;
      g.fillText(s, x, y);
    };
  T('The Evening Lip', W / 2, 136, '104px Caprasimo', 'center');
  line(166, 5);
  line(176, 1.5);
  T('LATE EDITION', L, 206, '700 22px "Instrument Sans"');
  T(
    new Date(r.recordedOn ?? Date.now()).toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
    W / 2,
    206,
    '500 22px "Instrument Sans"',
    'center',
  );
  T('PRICE: ONE TOMATO', R, 206, '700 22px "Instrument Sans"', 'right');
  line(222, 1.5);
  const [head, sub] = headline(r);
  const [rows, size] = fit(g, head, R - L, 2, 116);
  let y = 222 + size * 1.0;
  g.font = `${size}px Caprasimo`;
  for (const t of rows) {
    T(t, W / 2, y, `${size}px Caprasimo`, 'center');
    y += size * 1.0;
  }
  y -= size * 1.0;
  y += 60;
  T(sub, W / 2, y, '600 38px "Instrument Sans"', 'center', RED);
  y += 30;
  // the photograph, in printed dots
  const pw = R - L,
    ph = 390;
  if (photo) {
    const s = document.createElement('canvas'),
      dots = 6;
    s.width = Math.round(pw / dots);
    s.height = Math.round(ph / dots);
    const q = s.getContext('2d'),
      a = photo.width / photo.height,
      b = pw / ph;
    const sw = a > b ? photo.height * b : photo.width,
      sh = a > b ? photo.height : photo.width / b;
    q.drawImage(photo, (photo.width - sw) / 2, (photo.height - sh) * 0.28, sw, sh, 0, 0, s.width, s.height);
    const px = q.getImageData(0, 0, s.width, s.height).data;
    g.save();
    g.beginPath();
    g.rect(L, y, pw, ph);
    g.clip();
    g.globalAlpha = 0.5;
    g.filter = 'grayscale(1) contrast(1.15) sepia(.25)';
    g.drawImage(photo, (photo.width - sw) / 2, (photo.height - sh) * 0.28, sw, sh, L, y, pw, ph);
    g.filter = 'none';
    g.globalAlpha = 1;
    g.drawImage(halftone(px, s.width, s.height, dots), L, y);
    g.restore();
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.strokeRect(L, y, pw, ph);
  }
  y += ph + 30;
  T(
    r.finished
      ? 'Chip (left) and Viv, a moment before the truth came out.'
      : 'Chip (left), Viv, and a hook that knew what it wanted.',
    L,
    y,
    '500 25px "Instrument Sans"',
  );
  y += 20;
  line(y, 1.5);
  y += 14;
  // left column: what the crowd heard. right column: the examination
  const mid = L + (R - L) * 0.47,
    colL = mid - L - 26,
    top = y;
  let a = top + 38;
  g.fillStyle = RED;
  T(r.strange ? 'WHAT THE CROWD HEARD' : 'WHAT MRS PIKE SAID', L, a, '700 25px "Instrument Sans"', 'left', RED);
  a += 16;
  const quote = r.strange
    ? `\u201C${r.strange.heard.replace(/[.\s]+$/, '')}\u201D`
    : r.finished
      ? '\u201CI saw a table with ambitions.\u201D'
      : '\u201CI saw that.\u201D';
  const [qr, qs] = fit(g, quote, colL, 4, r.strange ? 54 : 60);
  for (const t of qr) {
    a += qs * 1.03;
    T(t, L, a, `${qs}px Caprasimo`);
  }
  a += 44;
  if (r.strange) {
    g.font = '500 27px "Instrument Sans"';
    for (const t of wrap(g, `What Viv says she said: \u201C${r.strange.said}\u201D`, colL)) {
      T(t, L, a, '500 27px "Instrument Sans"');
      a += 34;
    }
  }
  a += 8;
  const byline = a + 10;
  let printed = 0;
  a += 14;
  const floor =
    H - 96 - (r.proof.still != null && r.proof.moving != null && r.proof.n[0] > 3 && r.proof.n[1] > 3 ? 168 : 0);
  g.font = '500 27px "Instrument Sans"';
  for (const x of article(r)) {
    const rows = wrap(g, x, colL);
    if (a + rows.length * 34 > floor) continue;
    if (!printed++) {
      T('BY OUR CRITIC IN ROW THREE', L, byline, '700 20px "Instrument Sans"');
      a += 6;
    }
    for (const t of rows) {
      a += 34;
      T(t, L, a, '500 27px "Instrument Sans"');
    }
  } // a paragraph is printed whole or not at all
  a += 26;
  g.fillStyle = INK;
  g.fillRect(mid - 2, top + 10, 1.5, H - top - 78);
  const X = mid + 26,
    cw = R - X;
  let b = top + 38;
  T('THE EXAMINATION OF CHIP', X, b, '700 25px "Instrument Sans"', 'left', RED);
  b += 14;
  const num = (v, u = '') => (v == null ? 'no reading' : Math.round(v) + u),
    facts = [
      ...(r.seat
        ? [
            ['Slips the webcam saw', String(r.seat.slips)],
            ['Slips Mrs Pike saw', String(r.seat.seen)],
            ['False alarms', String(r.seat.wrong)],
            ...(r.seat.quick ? [['Quickest catch', r.seat.quick.toFixed(1) + ' s']] : []),
          ]
        : [
            ['Lines with still lips', `${r.clean} of ${r.viv}`],
            ['Tomatoes', String(r.tomatoes)],
          ]),
      ['Pulse at rest', num(r.pulse.rest)],
      ['Highest pulse on stage', num(r.pulse.top)],
      ['Blinks', String(r.blinks)],
    ];
  if (r.breath) facts.push(['Breaths a minute', num(r.breath)]);
  if (r.understood != null && !r.seat) facts.push(['Words the crowd understood', Math.round(r.understood * 100) + '%']);
  if (r.seen?.viv != null && r.seen.you != null)
    facts.push([
      'Seen talking, own lines and Viv\u2019s',
      `${Math.round(r.seen.you * 100)}%, ${Math.round(r.seen.viv * 100)}%`,
    ]);
  if (r.lesson)
    facts.push(['Straight face', r.lesson.after != null ? `lost in ${r.lesson.after.toFixed(1)} s` : 'kept']);
  for (const [t, v] of facts) {
    b += 40;
    T(t, X, b, '500 27px "Instrument Sans"');
    T(v, R, b, '700 29px "Instrument Sans"', 'right');
    g.fillStyle = 'rgba(35,21,18,.22)';
    g.fillRect(X, b + 9, cw, 1.2);
  }
  b += 28;
  chart(g, r, X, b + 22, cw, H - 92 - (b + 22));
  let z = Math.max(a, H - 262);
  if (r.proof.still != null && r.proof.moving != null && r.proof.n[0] > 3 && r.proof.n[1] > 3) {
    const box = H - 92 - z;
    if (box > 130) {
      T('PULSE CONFIDENCE', L, z + 24, '700 22px "Instrument Sans"', 'left', RED);
      let yy = z + 40;
      for (const [t, v, col] of [
        ['During Viv’s lines', r.proof.still, '#1b8a86'],
        ['During Chip’s lines', r.proof.moving, '#a8693a'],
      ]) {
        yy += 28;
        T(t, L, yy, '500 21px "Instrument Sans"');
        T(Math.round(v) + '%', L + colL, yy, '700 21px "Instrument Sans"', 'right');
        g.fillStyle = 'rgba(35,21,18,.15)';
        g.fillRect(L, yy + 9, colL, 13);
        g.fillStyle = col;
        g.fillRect(L, yy + 9, (colL * Math.min(100, v)) / 100, 13);
        yy += 30;
      }
    }
  }
  line(H - 72, 1.5);
  T(
    'For fun only. Not a medical device, and no doctor was consulted.',
    W / 2,
    H - 40,
    '500 21px "Instrument Sans"',
    'center',
  );
  return c;
}
// Your pulse through the evening, with every tomato where it hit.
function chart(g, r, x, y, w, h) {
  const p = r.pulse.list || [];
  g.font = '700 25px "Instrument Sans"';
  g.textAlign = 'left';
  g.fillStyle = RED;
  g.fillText('PULSE DURING THE SHOW', x, y);
  y += 16;
  h -= 16;
  if (p.length < 4 || h < 90) {
    g.fillStyle = INK;
    g.font = '500 23px "Instrument Sans"';
    g.fillText('No steady reading tonight.', x, y + 34);
    return;
  }
  const t0 = p[0][0],
    t1 = p[p.length - 1][0],
    lo = Math.floor((Math.min(...p.map((q) => q[1])) - 4) / 10) * 10,
    hi = Math.ceil((Math.max(...p.map((q) => q[1])) + 4) / 10) * 10,
    X = (t) => x + 44 + ((t - t0) / Math.max(1, t1 - t0)) * (w - 52),
    Y = (v) => y + h - 14 - ((v - lo) / (hi - lo)) * (h - 40);
  g.font = '500 20px "Instrument Sans"';
  g.textAlign = 'right';
  for (const v of [lo, hi]) {
    g.fillStyle = 'rgba(35,21,18,.3)';
    g.fillRect(x + 44, Y(v), w - 52, 1.2);
    g.fillStyle = INK;
    g.fillText(v, x + 36, Y(v) + 7);
  }
  g.beginPath();
  p.forEach(([t, v], i) => (i && t - p[i - 1][0] < 6 ? g.lineTo(X(t), Y(v)) : g.moveTo(X(t), Y(v))));
  g.lineWidth = 4;
  g.lineJoin = 'round';
  g.strokeStyle = INK;
  g.stroke();
  for (const l of r.lines)
    if (l.caught && l.endedAt != null) {
      const t = l.endedAt;
      if (t < t0 || t > t1) continue;
      let near = p[0];
      for (const q of p) if (Math.abs(q[0] - t) < Math.abs(near[0] - t)) near = q;
      if (Math.abs(near[0] - t) >= 6) continue;
      g.beginPath();
      g.arc(X(t), Y(near[1]), 11, 0, 7);
      g.fillStyle = '#d92a1c';
      g.fill();
      g.lineWidth = 2.5;
      g.strokeStyle = '#f3e7cd';
      g.stroke();
    }
}
