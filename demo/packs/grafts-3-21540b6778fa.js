try{
ME.pack("grafts-3", function () {
const A = window.MG && window.MG.BlowArt;
if (!A || A.kinds.thornmoon) return;
const { TAU, GOLD, rnd, rr, cl, sm, mix, add, lerp, unit, gap, flat, phone, few, ground, up, floor, soil, open, stones, scar, crater, mat, cube, model, bit, orb, line, dash, ramp, topOf, toss, fling, push, slam, boom } = A;
const SKY = [0.3, 0.6, 1], PALE = [0.8, 0.92, 1], cool = ramp([0.04, 0.07, 0.4], SKY, [0.5, 0.76, 1]), CHIP = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const plate = (l, p, n, a, L, size, pick) => {
const x = unit([n[2], 0, -n[0]]), y = cross(n, x), d = add([x[0] * Math.cos(a), x[1] * Math.cos(a), x[2] * Math.cos(a)], y, Math.sin(a)), s = unit([1e-5 - d[1], d[0], 0]);
model(l, p, d, L, Math.atan2(-dot(n, s), dot(n, cross(s, d))), size, pick);
};
const TOP = "bcBone shStone", MID = "shStone kgStoneDk", LOW = "kgStoneDk shStone", PIT = "hsObsidian shStone", EDGE = "hsGlowCyan twMoon", STONES = [TOP, MID, LOW], REACH = 1.2;
let moon = null;
const crescent = (size) => {
const out = [], n = Math.ceil(0.5 / size), pits = [[-0.37, 0.04, 0.07], [-0.27, -0.24, 0.05], [-0.2, 0.31, 0.045]];
for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
const x = i * size, y = j * size, e = Math.min(0.5 - Math.hypot(x, y), Math.hypot(x - 0.2, y) - 0.42), h = Math.min(2, Math.floor(e / size / 1.3)), rim = 0.5 - Math.hypot(x, y) < size * 1.1;
if (e < 0) continue;
const pit = pits.some(([a, b, r]) => Math.hypot(x - a, y - b) < r), late = (Math.abs(y) / 0.42) * 0.75 + rnd() * 0.25;
for (let k = -h; k <= h; k++) if (Math.abs(k) === h || e < 2 * size) out.push([x, y, k * size, rim ? 4 : k < h ? (k < 0 ? 2 : 1) : pit ? 3 : rnd() < 0.2 ? 1 : 0, late]);
}
return out;
};
const blade = (sp, p, n, a, g, f) => {
const q = phone() ? 0.078 : 0.045;
if (!moon || moon.of !== q) { moon = crescent(q); moon.of = q; }
const m = [TOP, MID, LOW, PIT, EDGE].map(mat);
plate(moon, p, n, a, REACH, q * REACH * 1.05, (v) => (v[4] <= g ? m[v[3]] : 0));
if (f <= 0) return;
const x = unit([n[2], 0, -n[0]]), y = cross(n, x), at = (w, r) => add(add(p, x, Math.cos(w) * r), y, Math.sin(w) * r);
for (const [r, w0, len] of [[0.6, -1, 1.5], [0.5, -0.9, 0.9]]) for (let k = 0, c = few(5, 0.6); k < c; k++) line(sp, at(a + w0 - (k / c) * len, r), at(a + w0 - ((k + 1) / c) * len, r), 0.03 * (1 - k / c), SKY, f * (1 - k / c));
};
const tilt = (s) => unit([0.2 * Math.sin(s * 4), 0.2 * Math.cos(s * 4), 1]);
A.kinds.thornmoon = {
wind(sp, t, w) {
const now = A.now, u = w.u, g = sm(u / 0.75), p = up(w.o, 0.15 + 0.4 * g);
blade(sp, p, tilt(now), w.roll + 12 * u * u, g, cl((u - 0.55) / 0.45));
for (let k = 0, m = few(26, 0.5); k < m; k++) {
const q = cl((u - (k / m) * 0.62) / 0.24), a = k * 2.4 + w.roll, r = 0.5 * (1 - q * q);
if (q > 0 && q < 1) cube(p[0] + Math.cos(a + 2 * q) * r, p[1] + Math.sin(a + 2 * q) * r, mix(w.o[2] - 0.6, p[2], q * q), 0.05 + 0.03 * ((k * 0.37) % 1), mat(STONES[k % 3]));
}
orb(sp, w.o, 0.12 + 0.08 * u, SKY, 0.7 * u);
},
born(r, b, w) { r.a = (w ? w.roll : 0) + 12; r.top = topOf(b.tower)[2] + 0.55; r.n = r.run = 0; r.left = phone() ? 420 : 1500; r.was = b.from; r.p = up(b.from, 0.55); r.dug = []; },
dirt(r, x, y, z, w, n, v, life) { const q = Math.min(few(n), r.left); if (q > 0) stones(x, y, z, w, q, v, life); r.left -= q; },
fly(r, dt) {
const b = r.b, far = gap(b.from, b.pos), f = floor(b.pos), step = gap(r.was, b.pos), d = step > 1e-4 ? flat(r.was, b.pos) : r.w || r.d, cuts = b.cuts || [];
r.a += 20 * dt; r.w = d; r.p = [b.pos[0], b.pos[1], mix(r.top, f[2] + 0.2, sm(far / 0.8))]; r.lamp = { p: r.p, r: 2, col: SKY, k: 0.9 };
for (r.run += far > 0.6 ? step : 0; r.run > 0.1; r.run -= 0.1) {
const x = b.pos[0] - d[0] * r.run, y = b.pos[1] - d[1] * r.run, z = ground(x, y, b.pos[2]);
if (z === null || !open(x, y)) continue;
for (const s of [-1, 0, 1]) { const o = s * rr(0.09, 0.13), q = s ? rr(0.05, 0.085) : 0.1; r.dug.push([x - d[1] * o, y + d[0] * o, s ? z + q * 0.2 : z - q * 0.4, q, s ? soil(x, y, z) : mat(PIT)]); }
if ((r.k = (r.k || 0) + 1) % 2) this.dirt(r, x, y, z, 0.13, 18, rr(1.2, 2), 7);
}
r.was = b.pos.slice();
if (r.dug.length > 20 || b.done) { scar(r.dug, 3.6); r.dug = []; }
if (b.stuck && !r.back) {
r.back = 1;
boom([f[0], f[1], f[2] - 0.03], { d: r.d, big: 0.75, n: 12, v: 4.4, dust: 12, cr: 0.8, air: ground(b.pos[0], b.pos[1], b.pos[2]) === null, tint: cool, flash: [SKY, SKY] });
for (let k = -3; k <= 3; k++) stones(f[0] + r.d[0] * 0.25 - r.d[1] * k * 0.16, f[1] + r.d[1] * 0.25 + r.d[0] * k * 0.16, f[2], 0.16, few(56), 3 - 0.25 * Math.abs(k), 9);
}
for (; r.n < cuts.length; r.n++) this.cut(r, cuts[r.n], d);
},
cut(r, [v, uid, second], d) {
const E = A.view.game.enemies, on = E.isValid(v, uid), c = on ? E.centre(v) : r.b.pos, s = rnd() < 0.5 ? -1 : 1, w = flat([0, 0], [d[0] - d[1] * s * 0.7, d[1] + d[0] * s * 0.7]), f = floor(c);
boom([c[0], c[1], c[2] - 0.05], { d: w, big: second ? 0.6 : 0.42, n: second ? 9 : 6, v: 4.6, dust: 2, air: 1, tint: cool, flash: [SKY, SKY] });
this.dirt(r, f[0], f[1], f[2], 0.2, second ? 60 : 30, second ? 2.8 : 2, 8);
for (let k = 0, n = few(second ? 5 : 3, 0.5); k < n; k++) bit(up(c, 0.1), [w[0] * rr(0.5, 2.4) + rr(-1, 1), w[1] * rr(0.5, 2.4) + rr(-1, 1), rr(1.6, 3.6)], mat(STONES[k % 3]), { sh: CHIP, q: rr(0.025, 0.05), e: rr(1.2, 2) });
if (on && second) toss(E, v, w[0], w[1], rr(0.5, 0.75));
if (second && !r.hard) { r.hard = 1; slam({ hit: 1 }, d); } else if (!r.n) push(d, 0.35);
},
blow(sp, r) { blade(sp, r.p, tilt(A.now), r.a, 1, 1.2); },
burst(r) {
const b = r.b, t0 = A.now, a = r.a, p = up(b.tower ? topOf(b.tower) : r.p, 0.5), was = r.p;
A.stays.push((sp) => { const v = A.now - t0, u = v / 0.9; if (u < 1) blade(sp, lerp(was, p, sm(v / 0.15)), tilt(A.now), a + 6 * (1 - (1 - u) ** 3), 1.05 - 1.1 * sm((u - 0.35) / 0.6), 0.8 * (1 - u * 2)); return u < 1; });
boom(up(p, -0.1), { d: [0, 0], big: 0.45, n: 6, v: 2.6, dust: 7, air: 1, tint: cool, flash: [SKY, SKY] });
for (let k = 0, n = few(14, 0.5); k < n; k++) { const w = rnd() * TAU, q = rr(0.2, 0.5); bit([p[0] + Math.cos(w) * q, p[1] + Math.sin(w) * q, p[2]], [Math.cos(w) * 0.7, Math.sin(w) * 0.7, rr(0.2, 1.4)], mat(STONES[k % 3]), { q: rr(0.03, 0.05), e: rr(1.4, 2.2) }); }
},
};
const ROSE = [1, 0.36, 0.7], VIOLET = [0.62, 0.3, 1], MINT = [0.3, 0.95, 0.7], MOON = " twMoonPetal", GLOW = " hsGlowCyan", FALL = 0.36;
const HUES = [["hsCrystal", "twMoonPetal", "hsGlowCyan", SKY], ["kgLilyPink", "kgRose", "hsGlowPink", ROSE], ["kgMothWing", "hsShellLt", "hsVein", VIOLET], ["hsCrystal", "hsLeaf", "hsGlowMint", MINT], ["ewGold", "kgBark", "twLure hsGlowGold", GOLD]].map(([a, b, c, t]) => [a + MOON, b + MOON, c + GLOW, t, ramp([t[0] * 0.2, t[1] * 0.1, t[2] * 0.3], t, lerp(t, PALE, 0.35))]);
let five = null;
const star = (size) => {
const out = [], n = Math.ceil(0.5 / size), A5 = TAU / 5;
for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
const r = Math.hypot(i, j) * size, a = ((Math.atan2(j, i) % A5) + A5) % A5, w = Math.min(a, A5 - a), rim = (0.5 * 0.21 * Math.sin(A5 / 2)) / (0.5 * Math.sin(w) + 0.21 * Math.sin(A5 / 2 - w)), e = 1 - r / rim;
if (e < 0) continue;
const h = Math.round((e * 0.15) / size);
for (let k = -h; k <= h; k++) if (Math.abs(k) === h || e * rim < size * 1.2) out.push([i * size, j * size, k * size, e * rim < size * 0.75 ? 2 : a < A5 / 2 ? 0 : 1]);
}
return out;
};
const shine = (p, k, L, a, s) => {
const q = phone() ? 0.11 : 0.072, m = HUES[k].map((c) => typeof c === "string" && mat(c));
if (L < 0.03) return;
if (!five || five.of !== q) { five = star(q); five.of = q; }
plate(five, p, unit([0.6 + 0.25 * Math.sin(s), 0.6 + 0.25 * Math.cos(s * 0.8), 0.75]), a, L, q * L * 1.06, (v) => m[v[3]]);
};
const sky = () => Array.from({ length: 5 }, (_, k) => ({ a: k * 2.51 + rr(-0.3, 0.3), r: k < 4 ? rr(0.55, 0.95) : 0.2, z: rr(1.75, 2.3) + (k > 3 ? 0.25 : 0), L: k < 4 ? rr(0.4, 0.5) : 0.8, s: rr(0, 6), o: k < 4 ? [rr(-0.16, 0.16), rr(-0.16, 0.16)] : [0, 0] }));
const place = (s, c) => [c[0] + Math.cos(s.a) * s.r, c[1] + Math.sin(s.a) * s.r, c[2] + s.z + 0.03 * Math.sin(A.now * 3 + s.s)];
const chain = (sp, a, b, f) => line(sp, lerp(a, b, 0.16), lerp(a, b, 0.84), 0.014, SKY, f);
A.kinds.starfall = {
wind(sp, t, w) {
const now = A.now, l = (w.s = w.s || sky());
if (w.at) w.hub = w.hub ? lerp(w.hub, w.at, 0.2) : w.at;
if (!w.hub) return;
l.forEach((s, k) => {
const v = w.u * 5.4 - k - 0.45, p = place(s, w.hub);
if (v > -0.45 && v < 0) { const q = sm(1 + v / 0.45), e = (x) => up(lerp(w.o, p, x), 0.5 * x * (1 - x)); dash(sp, e(Math.max(0, q - 0.14)), e(q), 0.035, HUES[k][3], 1.2); orb(sp, e(q), 0.07, HUES[k][3], 1.2); }
if (v <= 0) return;
shine(p, k, s.L * Math.min(1, v * 3) * (1 + 0.5 * Math.exp(-v * 7)), s.s + now * 0.7, now + s.s);
orb(sp, p, s.L * (0.55 + 0.5 * Math.exp(-v * 6)), HUES[k][3], 0.35 + 1.1 * Math.exp(-v * 6));
if (k) chain(sp, place(l[k - 1], w.hub), p, 0.5 * cl(v * 2));
});
orb(sp, up(w.o, 0.05), 0.12 + 0.05 * Math.sin(now * 9), SKY, 0.8);
},
born(r, b, w) { r.s = (w && w.s) || sky(); r.hub = (w && w.hub) || b.aim; r.n = 0; if (w) w.s = w.hub = null; },
down(r, k) { const { row, t } = r.b; return cl((t - row.fly - k * row.gap) / FALL + 1); },
fly(r) {
const b = r.b; r.hub = lerp(r.hub, b.aim, 0.2); r.lamp = null;
for (; r.n < Math.min(4, b.n || 0); r.n++) this.bang(r, r.n);
const q = r.n < 5 ? this.down(r, r.n) : 0;
if (q > 0) r.lamp = { p: this.at(r, r.n, q), r: 2.2, col: HUES[r.n][3], k: 1.3 };
},
at(r, k, q) { const s = r.s[k], a = place(s, r.hub), b = r.b.pos; return lerp(a, [b[0] + s.o[0], b[1] + s.o[1], b[2]], q * q); },
blow(sp, r) {
const now = A.now;
for (let k = r.n; k < 5; k++) {
const s = r.s[k], q = this.down(r, k), p = this.at(r, k, q), c = HUES[k][3];
shine(p, k, s.L, s.s + now * 0.7 + 9 * q * q, now + s.s);
orb(sp, p, s.L * 0.55, c, 0.35 + 0.8 * q);
if (q > 0) for (let j = 0, m = few(4, 0.5); j < m; j++) { const e = Math.max(0, q - 0.05 * j), o = (x) => add(this.at(r, k, x), [Math.sin(j * 2.1) * 0.07, Math.cos(j * 2.1) * 0.07, 0.05]); dash(sp, o(Math.max(0, e - 0.2)), o(e), 0.05 - 0.008 * j, j ? c : lerp(c, PALE, 0.35), (1.3 - 0.2 * j) * q); }
else if (k < 4) chain(sp, p, this.at(r, k + 1, 0), 0.5);
}
},
bang(r, k) {
const b = r.b, last = k > 3, o = r.s[k].o, c = HUES[k], f = floor([b.pos[0] + o[0], b.pos[1] + o[1], b.pos[2]]), z = f[2] - 0.03, air = ground(f[0], f[1], b.pos[2]) === null, m = c.slice(0, 3).map(mat), d = flat(r.hub, place(r.s[k], r.hub)), phys = A.view.phys;
boom([f[0], f[1], z], { d: [-d[0], -d[1]], big: last ? 1.4 : 0.6 + 0.07 * k, n: last ? 26 : 8, v: last ? 6 : 4.6, dust: last ? 14 : 4, cr: last ? 1.3 : k % 2 ? 0 : 0.5, air, st: last ? [[0.5, 380, 3.4], [0.9, 200, 1.9]] : [[0.24, 90, 2.4]], dig: last ? 0.32 : 0, tint: c[4], flash: [lerp(c[3], PALE, 0.5), c[3]] });
if (!air) crater([f[0], f[1], b.pos[2]], last ? 0.52 : 0.23, last ? 4.6 : 3.8);
for (let i = 0, n = few(last ? 30 : 8, 0.4); i < n; i++) { const a = rnd() * TAU, v = rr(0.8, last ? 3.8 : 2.8); bit([f[0], f[1], z + 0.15], [Math.cos(a) * v - d[0], Math.sin(a) * v - d[1], rr(1.4, last ? 4.6 : 3.4)], m[i % 3], { sh: CHIP, q: rr(0.02, last ? 0.05 : 0.035), s: rr(6, 14), e: rr(1.4, 2.6) }); }
if (phys) for (let i = 0, n = few(last ? 80 : 18, 0.3); i < n; i++) { const a = rnd() * TAU, v = rr(1, last ? 4.2 : 3); phys.emit(f[0], f[1], z + 0.2, Math.cos(a) * v, Math.sin(a) * v, rr(1.2, 4.6), m[i % 3], rr(3, 6), true); }
fling([f[0], f[1], b.pos[2]], b.row.burst, [-d[0], -d[1]], last ? 0.8 : 0.42);
if (last) slam(b, [-d[0], -d[1]]); else push([-d[0], -d[1]], 0.25 + 0.04 * k);
},
burst(r) { for (; r.n < 5; r.n++) this.bang(r, r.n); },
};
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}