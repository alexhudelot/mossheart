try{
ME.pack("grafts-4", function () {
const A = window.MG && window.MG.BlowArt;
if (!A || A.kinds.eclipsebloom) return;
const { TAU, HOT, GOLD, EMBER, EARTH, rnd, rr, cl, sm, mix, add, lerp, gap, flat, phone, few, ground, up, floor, soil, open, stones, crater, mat, cube, model, bit, LUMP, orb, puff, line, dash, ramp, glow, topOf, toss, hold, fling, slam, boom } = A;
const balls = {}, skin = (n) => (balls[n] ||= Array.from({ length: n }, (_, k) => { const z = 1 - (2 * k + 1) / n, r = Math.sqrt(1 - z * z), a = k * 2.39996; return [(Math.cos(a) * r) / 2, (Math.sin(a) * r) / 2, z / 2, rnd()]; }));
const ball = (p, R, a, n, pick) => {
const c = Math.cos(a), s = Math.sin(a);
model(skin(n), p, [c, s, 0], 2 * R, 0, R * Math.sqrt((4 * Math.PI) / n) * 1.12, (v) => { const w = [2 * (v[0] * c - v[1] * s), 2 * (v[0] * s + v[1] * c), -2 * v[2]]; return w[0] * 0.61 + w[1] * 0.61 + w[2] * 0.5 < -0.25 ? 0 : pick(w, v); });
};
const rim = (p, a, r) => [p[0] + (Math.cos(a) * 0.707 - Math.sin(a) * 0.354) * r, p[1] + (-Math.cos(a) * 0.707 - Math.sin(a) * 0.354) * r, p[2] + Math.sin(a) * 0.866 * r];
const BLACK = "scBlack hsObsidian", DUSK = "hsWingDk hsObsidian", FIRE = "twLure hsGlowGold twMoon", BRASS = "ewGold twPetal", RED = "ewHind twPetal";
const sun = (sp, p, R, f, h) => {
const now = A.now, m = [mat(BLACK), mat(DUSK)];
ball(p, R, now * 1.3, phone() ? 150 : 420, (w, v) => m[w[2] > 0.55 && v[3] < 0.5 ? 1 : 0]);
if (f <= 0) return;
orb(sp, p, R * 2.7, EMBER, 0.9 * f); orb(sp, p, R * 1.75, lerp(GOLD, HOT, h * 0.5), 1.1 * f);
for (let k = 0, n = few(30, 0.5); k < n; k++) {
const a = k * 2.4 + 0.3 * Math.sin(now * 1.7 + k * 1.7), l = R * (0.2 + (0.35 + 0.6 * h) * ((k * 0.618) % 1) * (0.4 + Math.sin(now * 6 + k * 2.9) ** 2)), b = a + (0.5 * l) / R + 0.12 * Math.sin(now * 5 + k);
dash(sp, rim(p, b, R * 0.98 + l), rim(p, a, R * 0.92), 0.02 + 0.03 * R, glow(0.3 + 0.35 * h + 0.2 * Math.sin(now * 11 + k)), f);
}
};
const drink = (sp, p, r, z, g, n, speed) => {
const now = A.now, y = soil(p[0], p[1], z) || mat(BLACK), m = [y, y, mat(DUSK)];
for (let k = 0, c = few(n, 0.4); k < c; k++) {
const q = (now * speed + k * 0.618) % 1, a = k * 2.4 + 2.6 * q * q, l = r * (1 - q) * (0.6 + 0.4 * ((k * 0.37) % 1)), e = [p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l, mix(z + 0.05, p[2], q * q)];
if ((k * 0.29) % 1 > g) continue;
cube(e[0], e[1], e[2], (0.075 - 0.04 * q) * cl(q * 6), m[k % 3]);
if (k % 4 === 0) puff(sp, e, 0.16 - 0.08 * q, EARTH, 0.5 * cl(q * 4) * (1 - q));
}
};
A.kinds.eclipsebloom = {
wind(sp, t, w) {
const now = A.now, u = w.u, g = sm(u / 0.3), c = sm((u - 0.12) / 0.5), s = cl((u - 0.62) / 0.38), p = up(w.o, 0.16 + 0.2 * g + 0.12 * s), R = 0.13 * g + 0.13 * s * s + 0.004 * s * Math.sin(now * 71), z = w.o[2] - 0.75;
orb(sp, p, 0.24 * g, GOLD, 1.3 * (1 - 0.7 * c)); orb(sp, p, 0.12 * g, HOT, 1.4 * (1 - c));
if (u > 0.12) sun(sp, rim(p, 0.4, 0.5 * (1 - c)), R, c * c, 0.2 + 0.4 * s);
drink(sp, p, 0.95, z, u, 26, 1.1);
},
born(r, b) { r.top = up(topOf(b.tower), 0.48); r.got = []; r.p = r.top; r.R = 0.26; r.h = 0.6; },
fly(r) {
const b = r.b, { fix, fly, burst } = b.row, E = A.view.game.enemies, now = A.now, k = sm(b.t / fix), v = cl((b.t - fix) / (fly - fix)), hub = up(b.pos, 0.3);
r.v = v; r.h = 0.6 + 0.4 * v; r.R = b.stuck ? mix(0.36, 0.09, v ** 1.6) : mix(0.26, 0.36, k);
r.p = b.stuck ? add(hub, [0.012 * v * Math.sin(now * 83), 0.012 * v * Math.cos(now * 77), 0]) : up(lerp(r.top, hub, k * k), 1.4 * k * (1 - k));
r.lamp = { p: r.p, r: 2.6, col: GOLD, k: 1 + 1.6 * v };
if (!b.stuck) return;
if (!r.on) {
r.on = 1; const f = floor(b.pos); stones(f[0], f[1], f[2], 0.5, few(90), 1.3, 7);
for (const i of E.inRadius(b.pos[0], b.pos[1], burst, b.pos[2])) if (E.stunT[i] > 0 && !E.aloof(i)) r.got.push({ i, id: E.uid[i], t: now });
}
for (const o of r.got) {
const { i } = o;
if (!E.isValid(i, o.id)) continue;
if (A.tosses.has(i)) o.t = now;
const c = E.centre(i), l = gap(c, hub), w = flat(c, hub), q = sm((now - o.t) / 0.45), far = Math.max(0, l - 0.16) * 0.85 * q, s = now * 60 + i;
hold(E, i, w[0] * far + 0.012 * Math.sin(s), w[1] * far + 0.012 * Math.cos(s), 0.24 * q * (0.6 + 0.4 * ((i * 0.618) % 1)), (i % 2 ? 2.2 : -2.2) * q * v);
}
},
blow(sp, r) { const b = r.b; sun(sp, r.p, r.R, 1, r.h); if (b.stuck) drink(sp, r.p, 1.45, floor(b.pos)[2] - 0.03, 1, 60, 1.7); },
burst(r) {
const b = r.b, f = floor(b.pos), z = f[2] - 0.03, air = ground(b.pos[0], b.pos[1], b.pos[2]) === null, m = [BLACK, BRASS, DUSK, FIRE, BLACK, RED].map(mat), phys = A.view.phys;
boom([f[0], f[1], z], { d: [0, 0], big: 1.5, n: 46, v: 6.4, dust: 22, cr: 1.5, air, st: [[0.6, 440, 3.6], [1.15, 300, 2.1]], dig: 0.34, tint: ramp([0.3, 0.03, 0.02], EMBER, [1, 0.74, 0.34]), flash: [HOT, GOLD] });
if (!air) crater(b.pos, 0.62, 4.6, RED);
for (let k = 0, n = few(40, 0.45); k < n; k++) { const a = rnd() * TAU, v = rr(1.2, 4.4); bit(up(r.p, rr(-0.1, 0.2)), [Math.cos(a) * v, Math.sin(a) * v, rr(0.8, 4.6)], m[k % 6], { sh: k % 3 ? LUMP.slice(0, 4) : LUMP, q: rr(0.025, 0.055), s: rr(5, 13), e: rr(1.6, 2.7) }); }
if (phys) for (let k = 0, n = few(100, 0.3); k < n; k++) { const a = rnd() * TAU, v = rr(1.4, 5); phys.emit(f[0], f[1], z + 0.3, Math.cos(a) * v, Math.sin(a) * v, rr(1, 4.6), m[k % 6], rr(3, 7), true); }
fling(b.pos, b.row.burst + 0.1, r.d, 0.9);
const E = A.view.game.enemies;
for (const { i, id } of r.got) if (E.isValid(i, id) && (A.tosses.get(i) || r).t !== A.now) toss(E, i, ...flat(b.pos, E.centre(i)), 0.9);
slam(b, r.d);
},
};
const SPORE = [0.4, 0.42, 0.1], BLUE = [0.35, 0.6, 1], PALE = [0.8, 0.92, 1], LIGHT = "bcBone twStoneLt", GREY = "twStone kgStoneDk", DARK = "twStoneDk hsObsidian", PIT = "hsObsidian twStoneDk", VEIN = "hsGlowCyan twMoon", ROCK = [LIGHT, GREY, DARK, GREY, VEIN], UP = 1.15, DOWN = 0.42;
const PITS = [[0.8, 0.3, 0.5, 0.3], [0.2, 0.9, 0.35, 0.24], [-0.7, 0.6, 0.35, 0.34], [0.5, -0.8, 0.3, 0.28], [-0.8, -0.5, -0.1, 0.3], [0.1, -0.2, 0.97, 0.22], [0.75, 0.55, -0.35, 0.2]];
const rock = (p, R, a, g) => {
const m = [LIGHT, GREY, DARK, PIT, VEIN].map(mat);
ball(p, R, a, phone() ? 150 : 460, (w, v) => {
const l = 0.35 * w[1] - 0.45 * w[0] + 0.8 * w[2], x = 2 * v[0], y = 2 * v[1], z = 2 * v[2];
if (Math.abs(Math.sin(4 * x + 3 * Math.sin(2.6 * y)) + z * 0.9) < g) return m[4];
return PITS.some((q) => Math.hypot(x - q[0], y - q[1], z - q[2]) < q[3]) ? m[3] : m[l + 0.25 * v[3] > 0.55 ? 0 : l > -0.15 ? 1 : 2];
});
};
const SPOT = []; for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) { const l = Math.hypot(i, j) / 9; if (l < 0.45 || (l < 0.78 && (i + j) % 2 === 0) || (l < 1.05 && i % 2 === 0 && j % 2 === 0)) SPOT.push([i / 9, j / 9]); }
const shadow = (p, r) => { const m = mat(DARK), q = r / 9; for (const [i, j] of SPOT) { const x = p[0] + i * r, y = p[1] + j * r, z = ground(x, y, p[2]); if (z !== null && open(x, y)) cube(x, y, z - q * 0.5 + 0.012, q * 1.02, m); } };
A.kinds.toadmoon = {
squat: 1,
wind(sp, t, w) {
const now = A.now, u = w.u, g = sm(u / 0.85), R = 0.05 + 0.2 * g, q = 0.012 * sm((u - 0.6) / 0.4), p = [w.o[0] + q * Math.sin(now * 73), w.o[1] + q * Math.cos(now * 67), w.o[2] + 0.02 + R * 1.05 - 0.1 * g];
rock(p, R, w.roll + u * 2, 0.05 + 0.08 * u);
orb(sp, up(w.o, -0.02), 0.2 + 0.12 * u, EMBER, 0.8 * u);
for (let k = 0, n = few(9, 0.6); k < n; k++) { const e = (now * 0.8 + k * 0.618) % 1, a = k * 2.4; puff(sp, [w.o[0] + Math.cos(a) * (0.25 + 0.25 * e), w.o[1] + Math.sin(a) * (0.25 + 0.25 * e), w.o[2] - 0.1 + 0.35 * e], 0.07 + 0.12 * e, SPORE, 0.8 * u * (1 - e) * cl(e * 5)); }
},
born(r, b) {
const a = rnd() * TAU; r.top = up(topOf(b.tower), 0.22); r.s = [Math.cos(a) * 1.3, Math.sin(a) * 1.3]; r.a = rnd() * 6; r.p = r.top;
boom(up(r.top, -0.2), { d: [0, 0], big: 0.7, n: 12, v: 3.6, dust: 10, air: 1, flash: [EMBER, EMBER] });
},
fly(r) {
const b = r.b, t = b.t, q = cl((t - b.row.fly) / DOWN + 1), k = t / UP, h = 6.4 * (1 - q ** 1.7);
r.q = q; r.up = k < 1;
r.p = r.up ? up(r.top, 6.4 * k ** 1.7) : up([b.pos[0] + r.s[0] * (h / 6.4), b.pos[1] + r.s[1] * (h / 6.4), floor(b.pos)[2]], 0.2 + h);
r.R = r.up ? mix(0.25, 0.4, k) : 0.5; r.lamp = q > 0 ? { p: r.p, r: 3, col: BLUE, k: 1.4 * q } : null;
},
blow(sp, r) {
const b = r.b, now = A.now, g = sm((b.t - 0.45) / 1.5);
if (r.up || r.q > 0) {
rock(r.p, r.R, r.a + now * (r.up ? 1.5 : 5), 0.09);
const d = r.up ? [0, 0, -1] : [r.s[0] * 0.2, r.s[1] * 0.2, 1], f = r.up ? 0.6 * (1 - b.t / UP) : 1;
for (let k = 0, n = few(10, 0.6); k < n; k++) { const a = k * 2.4, o = r.R * (0.5 + 0.45 * ((k * 0.618) % 1)), s = add(r.p, [Math.cos(a) * o, Math.sin(a) * o, 0]), l = r.R * (1.6 + 1.6 * ((k * 0.37) % 1)); dash(sp, add(s, d, l), add(s, d, 0.2 * r.R), 0.035, BLUE, f * (k % 3 ? 0.8 : 1.1)); if (k % 2) puff(sp, add(s, d, l * 0.8), 0.3 * r.R, EARTH, 0.5 * f); }
}
if (g > 0) shadow(floor(b.pos), 0.15 + 0.5 * g);
},
burst(r) {
const b = r.b, E = A.view.game.enemies, f = floor(b.pos), z = f[2] - 0.03, air = ground(b.pos[0], b.pos[1], b.pos[2]) === null, m = ROCK.map(mat), phys = A.view.phys, d = [-r.s[0] / 1.3, -r.s[1] / 1.3], BIG = [...LUMP, [1, 0, 1], [1, 1, 1], [0, -1, 0], [0, 0, -1]], t0 = A.now;
boom([f[0], f[1], z], { d, big: 1.6, n: 34, v: 6, dust: 26, cr: 1.7, air, st: [[0.6, 520, 3.9], [1.25, 420, 2.4]], dig: 0.36, tint: ramp([0.05, 0.08, 0.35], BLUE, [0.52, 0.76, 1]), flash: [PALE, BLUE] });
if (!air) crater(b.pos, 0.9, 6);
for (let k = 0, n = few(40, 0.45); k < n; k++) { const a = rnd() * TAU, big = k < n / 3, v = big ? rr(0.8, 2.2) : rr(1.2, 4); bit([f[0] + Math.cos(a) * 0.2, f[1] + Math.sin(a) * 0.2, z + rr(0.2, 0.5)], [Math.cos(a) * v + d[0] * 0.6, Math.sin(a) * v + d[1] * 0.6, big ? rr(1.6, 3.2) : rr(1.4, 4.8)], m[big ? k % 4 : k % 5], { sh: big ? BIG : LUMP, q: big ? rr(0.07, 0.11) : rr(0.03, 0.055), s: big ? rr(3, 6) : rr(5, 12), e: big ? rr(3, 4.4) : rr(1.8, 2.8) }); }
if (phys) for (let k = 0, n = few(70, 0.3); k < n; k++) { const a = rnd() * TAU, v = rr(1.2, 4.4); phys.emit(f[0], f[1], z + 0.3, Math.cos(a) * v, Math.sin(a) * v, rr(1.2, 4.8), m[k % 5], rr(3, 7), true); }
A.stays.push((sp) => { const v = (A.now - t0) / 2.4; for (let k = 0, n = few(10, 0.5); k < n; k++) { const a = k * 2.4, l = 0.3 + 0.7 * ((k * 0.618) % 1); puff(sp, [f[0] + Math.cos(a + v) * l, f[1] + Math.sin(a + v) * l, z + 0.15 + 0.5 * v * l], 0.22 + 0.15 * v, SPORE, 0.6 * cl(v * 5) * (1 - v)); } return v < 1; });
const own = (v) => v === b.v && E.isValid(v, b.uid);
fling(b.pos, b.row.burst + 0.1, d, 0.95, b.pos[2], own);
if (own(b.v)) toss(E, b.v, d[0], d[1], 0.3);
slam(b, d);
},
};
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}