try{
ME.pack("grafts", function () {
const G = window.MG, ME = window.ME, K = ME.SPRITE, F = G.FireArt, PF = G.PlantFx && G.PlantFx.prototype, GV = G.GameView && G.GameView.prototype, B = G.Blows;
if (!B || !F || !PF || !GV || G.BlowArt) return;
const TAU = Math.PI * 2, GRAV = 7;
const HOT = [1, 0.96, 0.82], GOLD = [1, 0.74, 0.26], EMBER = [1, 0.36, 0.1], EARTH = [0.5, 0.36, 0.22], SMOKE = [0.3, 0.29, 0.27];
let seed = 90210;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * rnd();
const cl = (x) => Math.min(1, Math.max(0, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], lerp = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
const gap = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const flat = (a, b) => { const l = gap(a, b); return l > 1e-6 ? [(b[0] - a[0]) / l, (b[1] - a[1]) / l] : [1, 0]; };
const rise = (a, b) => Math.atan2(b[2] - a[2], gap(a, b) || 1);
const steep = (d, p) => { const c = Math.cos(p); return [d[0] * c, d[1] * c, Math.sin(p)]; };
const phone = () => !!G.fxBudget.phone, few = (n, m = 0.35) => (phone() ? Math.max(1, Math.round(n * m)) : n);
const calm = () => (G.shake ?? 1) <= 0;
let now = 0, view = null;
const live = new Map(), blasts = [], tosses = new Map(), throws = new Map();
const ground = (x, y, z) => { const q = view.app.T.groundAt(x, y, z + 0.4); return q !== null && q > z - 1.6 && q < z + 0.39 ? q : null; };
const open = (x, y) => view.game.towers.every((t) => Math.hypot(t.X - x, t.Y - y) > 0.62);
const heaps = [];
const stones = (x, y, z, r, n, v, life) => { const q = view.phys && open(x, y) ? ground(x, y, z) : null; if (q !== null) heaps.push({ x, y, z: q, r, n: calm() ? n / 2 : n, v, life, k: 0 }); return q; };
const heave = () => {
const T = view.app.T, at = (q, i) => Math.floor((q - T.O[i]) * T.VS);
for (let left = phone() ? 60 : 160; left-- && heaps.length; ) {
const h = heaps[0], a = rnd() * TAU, u = Math.sqrt((h.k + rnd()) / h.n), x = h.x + Math.cos(a) * u * h.r, y = h.y + Math.sin(a) * u * h.r, z = ground(x, y, h.z);
if (++h.k >= h.n) heaps.shift();
const m = z === null ? 0 : T.grid.get(at(x, 0), at(y, 1), at(z, 2) - 1), v = h.v * rr(0.35, 1), o = (0.3 + 0.7 * u) * v;
if (m) view.phys.emitMat(x, y, z + 0.5 / T.VS, Math.cos(a) * o, Math.sin(a) * o, 1.1 * v - 0.5 * o + 0.4, m, h.life * rr(0.7, 1.3));
}
};
const COLD = ["twSpike", "twCane"], HEAT = [["twStinkGlow", "twLure"], ["hsGlowGold", "twLamp"], ["twLamp", "hsGlowGold"]], CAP = 2400;
let layer = null, mats = null, model = null;
const shape = (cube) => {
const out = [], step = cube * 0.86, R = (s) => 0.062 * Math.pow(1 - s, 6) + 0.02 + (s > 0.6 ? 0.046 * Math.sin(Math.PI * Math.pow((s - 0.6) / 0.4, 0.62)) : 0) - (s > 0.9 ? (s - 0.9) * 0.2 : 0);
for (let s = 0; s <= 1; s += step) { const r = Math.max(0.002, R(s)), n = Math.max(1, Math.round((TAU * r) / step)); for (let k = 0; k < n; k++) { const a = (k / n) * TAU + s * 5; out.push([s, Math.cos(a) * r, Math.sin(a) * r * (s > 0.6 ? 0.55 : 1), 0]); } }
for (let b = 0; b < 7; b++) { const a = b * 2.4, s0 = 0.2 + b * 0.058; for (let l = 0; l < 0.075; l += step) out.push([s0 - l * 0.7, Math.cos(a) * (0.02 + l), Math.sin(a) * (0.02 + l), 0]); }
for (let p = 0; p < 5; p++) for (let l = 0; l < 0.15; l += step) { const w = 0.03 * Math.sin((Math.PI * (l + 0.02)) / 0.17), a = (p / 5) * TAU; for (let q = -w; q <= w; q += step) out.push([0.15 + l * 0.75, Math.cos(a) * (0.03 + l * 0.8) - Math.sin(a) * q, Math.sin(a) * (0.03 + l * 0.8) + Math.cos(a) * q, 1]); }
return out;
};
const ready = () => {
if (layer) return true;
const R = view.app && view.app.R, pal = view.app && view.app.pal;
if (!R || !R.addLayer || !ME.VoxelFx || !pal) return false;
const id = (l) => { for (const n of l) if (pal.ids[n]) return pal.ids[n]; return 0; };
mats = [id(COLD), ...HEAT.map(id), id(["twPetal", "hsGlowGold"])];
model = shape(phone() ? 0.032 : 0.021);
class Spears extends ME.VoxelFx {
get active() { return this.used > 0; }
prepare() {
if (!this.used) return;
this.dev.queue.writeBuffer(this.buf, 0, this.data, 0, this.used * 12);
this.fp[0] = 1; this.dev.queue.writeBuffer(this.fpBuf, 0, this.fp);
}
gbuffer(r) { if (!this.used) return; r.setPipeline(this.pl); r.setBindGroup(0, this.g0); r.setBindGroup(1, this.g1); r.draw(36, this.used); }
}
layer = R.addLayer(new Spears({ capacity: CAP }));
return true;
};
const cube = (x, y, z, size, m) => { const D = layer.data, o = layer.used++ * 12; D[o] = D[o + 4] = x; D[o + 1] = D[o + 5] = y; D[o + 2] = D[o + 6] = z; D[o + 3] = 0; D[o + 7] = 1e9; layer.dataU[o + 8] = (m & 255) | (255 << 8) | (((m >> 8) & 7) << 24); D[o + 9] = 1e-4; D[o + 10] = size; D[o + 11] = 0; };
const spear = (p, d, L, roll, heat, whip = 0) => {
if (!layer || L < 0.05) return;
const side = unit([-d[1], d[0], 1e-5]), up = [side[1] * d[2] - side[2] * d[1], side[2] * d[0] - side[0] * d[2], side[0] * d[1] - side[1] * d[0]];
const c = Math.cos(roll), s = Math.sin(roll), size = (phone() ? 0.032 : 0.021) * Math.min(1, L) * 1.12;
for (const v of model) {
if (layer.used >= CAP) return;
const l = (v[0] - 0.5) * L, a = (v[1] * c - v[2] * s) * L + whip * (1 - v[0]) ** 2, b = (v[1] * s + v[2] * c) * L;
const h = heat * 1.9 - v[0] * 0.9 + (((v[0] * 97) % 1) - 0.5) * 0.12, m = h < 0.2 ? mats[v[3] ? 4 : 0] : mats[h < 0.5 ? 1 : h < 0.8 ? 2 : 3];
cube(p[0] + d[0] * l + side[0] * a + up[0] * b, p[1] + d[1] * l + side[1] * a + up[1] * b, p[2] + d[2] * l + side[2] * a + up[2] * b, size, m);
}
};
const petals = [], LEAF = [[-1.5, 0], [-0.5, -0.5], [-0.5, 0.5], [0.5, -0.5], [0.5, 0.5], [1.5, 0]];
const petal = (x, y, z, vx, vy, vz) => { if (layer && petals.length < 40) petals.push({ p: [x, y, z], v: [vx, vy, vz], g: (ground(x + vx * 0.3, y + vy * 0.3, z) ?? z - 4) + 0.02, t: now, l: 0, a: rnd() * TAU, s: rr(2, 5) * (rnd() < 0.5 ? -1 : 1), e: rr(1.6, 2.6) }); };
const drawPetal = (o) => {
const v = now - o.t, w = o.l || v, k = (1 - Math.exp(-3 * w)) / 3, z = Math.max(o.g, o.p[2] + o.v[2] * k - 0.9 * w), q = 0.026 * cl((o.e - v) * 2.5);
if (z === o.g && !o.l) o.l = v;
const a = o.a + o.s * w, c = Math.cos(a), s = Math.sin(a), up = o.l ? 0 : Math.sin(w * 6 + o.a);
if (q > 0) for (const [i, j] of LEAF) if (layer.used < CAP) cube(o.p[0] + o.v[0] * k + (c * i - s * j) * q, o.p[1] + o.v[1] * k + (s * i + c * j) * q, z + up * i * q, q * 1.1, mats[4]);
};
let dim = 1;
const put = (sp, a, size, b, kind, c, f) => { f *= dim; if (f > 0.01) sp.put(a[0], a[1], a[2], size, b ? b[0] : 0, b ? b[1] : 0, b ? b[2] : 0, kind, c[0] * f, c[1] * f, c[2] * f, 1); };
const orb = (sp, p, r, c, f) => put(sp, p, r, null, K.ORB, c, f), puff = (sp, p, r, c, f) => put(sp, p, r, null, K.PUFF, c, f);
const line = (sp, a, b, w, c, f) => put(sp, a, w, b, K.BEAM, c, f), dash = (sp, a, b, w, c, f) => put(sp, a, w, b, K.STREAK, c, f);
const glow = (k) => (k > 0.6 ? lerp(GOLD, HOT, (k - 0.6) / 0.4) : lerp(EMBER, GOLD, k / 0.6));
const cracks = (p, r, n) => {
const out = [];
for (let k = 0; k < n; k++) {
let a = (k / n) * TAU + rr(-0.35, 0.35), q = [...p], at = 0;
const N = 3 + Math.floor(rnd() * 3), l = (r * rr(0.55, 1.1)) / N;
for (let j = 0; j < N; j++) {
a += rr(-0.75, 0.75);
const x = q[0] + Math.cos(a) * l, y = q[1] + Math.sin(a) * l, z = ground(x, y, q[2]);
if (z === null || Math.abs(z - q[2]) > 0.22) break;
const e = [x, y, z + 0.02]; at += l; out.push({ a: q, b: e, at: at / r, w: 0.03 * (1 - j / (N + 1)) }); q = e;
}
}
return out;
};
const topOf = (t) => { const g = view.game; return [t.X, t.Y, (t.VZ ?? t.Z) + g.body.towerH(t.kind, t.level) * 0.8]; };
const LEN = (t) => 0.98 + 0.12 * Math.min(3, (t && t.level) || 1);
const boss = (E, i) => { const d = E.defOf(i); return !!d.boss || (d.size || 1) >= 1.8; };
const toss = (E, i, x, y, h) => {
if (i < 0 || !E.alive[i] || E.face[i] || calm()) return;
const big = boss(E, i), k = big ? 0.07 : 0.3, H = big ? 0 : h / Math.max(0.8, E.defOf(i).size || 1);
tosses.set(i, { uid: E.uid[i], t: now, s: big ? 0.35 : 2 * Math.sqrt((2 * H) / GRAV), H, x: x * k, y: y * k, yaw: big ? 0 : (rnd() < 0.5 ? -1 : 1) * (H > 0.5 ? TAU : 0.9) });
};
const near = (E, at) => { let b = -1, bd = 0.1225; for (let i = 0; i < E.alive.length; i++) { if (!E.uid[i]) continue; const c = E.centre(i), q = (c[0] - at[0]) ** 2 + (c[1] - at[1]) ** 2 + (c[2] - at[2]) ** 2; if (q < bd) { bd = q; b = i; } } return b; };
const born = (b) => {
const d = flat(b.from, b.aim);
throws.set(b.tower, { t: now, d });
return { b, d, L: LEN(b.tower), roll: rnd() * TAU, spin: rr(9, 14) * (rnd() < 0.5 ? -1 : 1), run: 0.7, stuck: -1, fuse: 0, pops: [], cr: null, end: null, sw: rr(34, 44) };
};
const over = (b) => b.t >= b.row.fly + b.row.stick - 1e-6;
const fly = (r, dt) => {
const b = r.b, far = gap(b.from, b.aim);
if (!b.stuck) { r.d = flat(b.from, b.aim); r.roll += r.spin * dt; }
for (const gone = b.stuck ? far : gap(b.from, b.pos); r.run < gone; r.run += phone() ? 0.6 : 0.3) stones(b.from[0] + r.d[0] * r.run + rr(-0.08, 0.08), b.from[1] + r.d[1] * r.run + rr(-0.08, 0.08), b.pos[2] - 0.2, 0.14, few(22), rr(1.1, 1.9), 6);
if (b.stuck && !r.end) {
r.stuck = now;
const x = b.pos[0] + r.d[0] * 0.14, y = b.pos[1] + r.d[1] * 0.14, z = ground(x, y, b.pos[2]) ?? ground(b.pos[0], b.pos[1], b.pos[2]);
r.end = [x, y, z ?? b.pos[2] - 0.2]; r.cr = z === null ? [] : cracks([x, y, z + 0.02], 0.75, few(6, 0.6)); r.air = z === null;
stones(x, y, r.end[2], 0.25, few(90), 1.9, 9);
r.far = far;
}
if (b.stuck) {
const FUSE = 0.2, u = (b.t - (b.row.fly + b.row.stick - FUSE)) / FUSE, n = Math.max(1, Math.floor((r.far - 0.8) / 0.42));
while (r.far > 1.1 && r.fuse < n && r.fuse / n <= u) {
const l = 0.8 + (r.fuse + rnd() * 0.5) * 0.42, x = b.from[0] + r.d[0] * l, y = b.from[1] + r.d[1] * l, z = stones(x, y, b.pos[2] - 0.2, 0.22, few(60), rr(2, 3), 10);
r.fuse++;
if (z !== null) r.pops.push({ p: [x, y, z + 0.06], t: now, s: rr(0.8, 1.3), k: rnd() * TAU });
}
}
};
const burst = (r) => {
const g = view.game, E = g.enemies, b = r.b, p = r.end || b.pos, n = few(30, 0.45), z = p[2], W = { t: now, p: [p[0], p[1], z + 0.05], sp: [], du: [], cr: [], pops: r.pops, big: rr(0.9, 1.15) };
for (let k = 0; k < n; k++) { const a = rnd() * TAU, u = rr(0.35, 1), v = rr(2.2, 5.2) * W.big; W.sp.push([Math.cos(a) * v * (1.1 - u * 0.7) + r.d[0] * 1.1, Math.sin(a) * v * (1.1 - u * 0.7) + r.d[1] * 1.1, v * u, rr(0.35, 0.95)]); }
for (let k = 0, m = few(18, 0.5); k < m; k++) { const a = (k / m) * TAU + rr(-0.2, 0.2), low = k % 3; W.du.push([Math.cos(a), Math.sin(a), low ? rr(0.7, 1.5) : rr(0.1, 0.4), low ? rr(0.05, 0.25) : rr(0.7, 1.5), rr(0.14, 0.26), rr(0.7, 1.7)]); }
if (!r.air) {
W.cr = cracks(W.p, 1.35 * W.big, few(9, 0.6));
const y = view.sandAt(p[0], p[1]);
stones(p[0], p[1], z, 0.5, few(420, 0.28), 3.4, 14); stones(p[0], p[1], z, 0.85, few(220, 0.2), 1.7, 14);
if (y !== null && view.phys && open(p[0], p[1])) { view.phys.dig([p[0], p[1], y], phone() ? 0.2 : 0.32, { speed: 1.8 }); view.slam(p[0], p[1], 1.1, 0); }
}
if (view.phys && mats) for (let k = 0, m = few(70, 0.3); k < m; k++) { const a = rnd() * TAU, v = rr(1, 3.4); view.phys.emit(p[0], p[1], z + rr(0.1, 0.6), Math.cos(a) * v + r.d[0], Math.sin(a) * v + r.d[1], rr(1.5, 4.4), mats[k % 5 ? 1 + (k % 3) : 0] || mats[0], rr(3, 7), true); }
for (let k = 0, m = few(16, 0.4); k < m; k++) { const a = rnd() * TAU, v = rr(0.8, 2.6); petal(p[0], p[1], z + 0.4, Math.cos(a) * v, Math.sin(a) * v, rr(1.6, 3.4)); }
blasts.push(W);
for (const i of E.inRadius(p[0], p[1], b.row.burst + 0.15, b.pos[2])) { const c = E.centre(i), o = gap(p, c), w = o > 0.12 ? flat(p, c) : r.d; toss(E, i, w[0], w[1], rr(0.55, 0.85) * (1.15 - 0.45 * cl(o))); }
if (b.hit) { F.kick.stop = Math.max(F.kick.stop, 0.12); push(r.d); }
};
const SHOVE = 0.0448, SHOVE_S = 0.35, shoves = [];
let camOf = null;
const push = (d) => {
const c = ME.app && ME.app.cam;
if (!c || !c.update || calm()) return;
if (camOf !== c) {
camOf = c;
const up = c.update;
c.update = function (t) {
const r = up.apply(this, arguments), j = F.jit, m = SHOVE * (G.shake ?? 1);
if (!j) return r;
for (let i = shoves.length; i--; ) {
const s = shoves[i], u = (t - (s.t ??= t)) / 1000 / SHOVE_S, k = 6.75 * m * u * (1 - u) ** 2;
if (u >= 0 && u < 1) { j[0] += k * s.d[0]; j[1] += k * s.d[1]; } else shoves.splice(i, 1);
}
const l = Math.hypot(j[0], j[1]);
if (l > m) { j[0] *= m / l; j[1] *= m / l; }
return r;
};
}
shoves.push({ d });
};
const step = (scene, dt) => {
const g = scene.game;
if (view !== scene || step.g !== g) { view = scene; step.g = g; live.clear(); tosses.clear(); throws.clear(); blasts.length = petals.length = heaps.length = 0; }
if (!g || !g.shots) return;
now += dt;
const on = g.shots.blows || [];
if (on.length || live.size) ready();
for (const b of on) { let r = live.get(b); if (!r) live.set(b, (r = born(b))); fly(r, dt); }
for (const [b, r] of live) if (!on.includes(b)) { live.delete(b); if (over(b)) { fly(r, 0); burst(r); } }
for (let k = blasts.length - 1; k >= 0; k--) if (now - blasts[k].t > 2.8) blasts.splice(k, 1);
for (let k = petals.length - 1; k >= 0; k--) if (now - petals[k].t > petals[k].e) petals.splice(k, 1);
tosses.forEach((o, i) => { if (now - o.t > o.s || !g.enemies.isValid(i, o.uid)) tosses.delete(i); });
throws.forEach((o, t) => { if (now - o.t > 0.7) throws.delete(t); });
lights();
};
let lit = false;
const lights = () => {
const R = ME.app && ME.app.R, L = [];
if (!R || !R.setDynLights || phone()) return;
for (const r of live.values()) L.push({ p: add(r.b.pos, [0, 0, 0.25]), r: 2.2, col: GOLD, k: r.b.stuck ? 1.4 + 0.5 * Math.sin(now * 40) : 1.1 });
for (const W of blasts) { const u = (now - W.t) / 0.9; if (u < 1) L.push({ p: add(W.p, [0, 0, 0.5]), r: 4, col: glow(1 - u), k: 2.5 * (1 - u) ** 2 }); }
if (L.length || lit) R.setDynLights(L.slice(0, ME.DYN_MAX || 4));
lit = L.length > 0;
};
const wind = (t) => {
const c = B.charge(t), row = B.row(t);
if (!c || !row) return null;
const E = view.game.enemies, o = topOf(t), at = E.isValid(c.v, c.uid) ? E.centre(c.v) : null, w = windOf.get(t) || { d: [1, 0], p: 0, roll: rnd() * TAU };
if (at) { const d = flat(o, at); w.d = w.set ? flat([0, 0], [mix(w.d[0], d[0], 0.25), mix(w.d[1], d[1], 0.25)]) : d; w.p = rise(o, at); w.set = true; }
windOf.set(t, w);
return { u: cl(1 - t.cooldown / row.wind), d: w.d, p: w.p, roll: w.roll, o };
};
const windOf = new WeakMap();
const drawWind = (sp, t, w) => {
const L = LEN(t), u = w.u, grow = sm(u / 0.62), heat = sm((u - 0.3) / 0.68), shake = cl((u - 0.66) / 0.34) * 0.014;
const d = steep(w.d, mix(1.15, w.p, sm((u - 0.25) / 0.6))), back = 0.5 * grow - 0.34 * sm((u - 0.35) / 0.6);
const p = add(add(add(w.o, [-w.d[0] * 0.1 * u, -w.d[1] * 0.1 * u, 0.05]), d, back * L), [Math.sin(now * 71), Math.cos(now * 63), Math.sin(now * 83)], shake);
spear(p, d, L * grow, w.roll + u * 2.5, heat);
const tail = add(p, d, -L * grow * 0.45), front = add(p, d, L * grow * (Math.min(1, heat * 1.6) - 0.5));
orb(sp, tail, 0.1 + 0.16 * heat, GOLD, 0.5 * u + 0.6 * heat);
if (heat > 0.02) orb(sp, front, 0.09 + 0.05 * Math.sin(now * 31), glow(heat), 1.1 * heat);
for (let k = 0, m = few(12, 0.5); k < m; k++) {
const q = (u * 3.2 + k / m + k * 0.37) % 1, a = k * 2.4 + 0.6 * q, r = (1 - q * q) * (0.75 + 0.25 * (k % 3)), s = (r2) => add(tail, [Math.cos(a) * r2, Math.sin(a) * r2, (0.25 + 0.2 * (k % 4)) * r2]);
if (u > 0.08) dash(sp, s(r), s(r + 0.12 * (1 - q) + 0.03), 0.014, k % 2 ? GOLD : HOT, 1.3 * q * cl(u * 3) * (1 - cl((u - 0.94) / 0.06)));
}
if (u > 0.55 && rnd() < (phone() ? 0.04 : 0.1)) petal(w.o[0] + rr(-0.15, 0.15), w.o[1] + rr(-0.15, 0.15), w.o[2] + 0.1, -w.d[0] * rr(0.2, 0.7), -w.d[1] * rr(0.2, 0.7), rr(0.3, 0.9));
};
const drawBlow = (sp, r) => {
const b = r.b, L = r.L;
if (!b.stuck || !r.end) {
const k = cl(b.t / b.row.fly), d = steep(r.d, rise(b.from, b.aim));
const p = add(b.pos, d, mix(0.16, -0.36, k) * L), tail = add(p, d, -L * 0.5);
spear(p, d, L, r.roll, 1);
line(sp, tail, add(tail, d, -0.75 * Math.min(1, k * 4)), 0.05, GOLD, 0.9); line(sp, add(p, d, L * 0.3), add(tail, d, -0.3), 0.022, HOT, 1.1);
orb(sp, add(p, d, L * 0.5), 0.1, HOT, 1);
for (let j = 0, m = few(6, 0.5); j < m; j++) { const a = rnd() * TAU, q = add(tail, d, -rnd() * 0.6), e = [Math.cos(a) * 0.07 - d[0] * 0.1, Math.sin(a) * 0.07 - d[1] * 0.1, rr(-0.05, 0.09)]; dash(sp, q, add(q, e), 0.011, GOLD, 1.2); }
return;
}
const v = now - r.stuck, k = sm(v / 0.07), u = cl((b.t - b.row.fly) / b.row.stick), s = mix(-0.35, -0.95, k), d = steep(r.d, s), p = add(r.end, d, -0.4 * L);
spear(p, d, L, r.roll, 1, Math.sin(v * r.sw) * 0.09 * Math.exp(-v * 6) + Math.sin(now * 90) * 0.012 * u * u);
const hit = add(r.end, [0, 0, 0.12]);
if (v < 0.09) { orb(sp, hit, 0.32, HOT, 2 * (1 - v / 0.09)); for (let j = 0; j < 6; j++) { const a = j * 1.05 + r.roll; dash(sp, hit, add(hit, [Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0.1 + 0.2 * (j % 2)]), 0.025, HOT, 1.6 * (1 - v / 0.09)); } }
for (const c of r.cr) if (c.at < v * 6 + 0.1) line(sp, c.a, c.b, c.w * (0.7 + 0.5 * u), glow(0.35 + 0.65 * u), 0.75 + 0.8 * u);
for (let j = 0; j < 3; j++) { const q = (u * u * 5 + j / 3) % 1; orb(sp, add(p, d, (q - 0.5) * L), 0.06 + 0.05 * u, HOT, 0.8 + 0.9 * u); }
orb(sp, hit, 0.14 + 0.24 * u * u, glow(0.4 + 0.6 * u), 0.5 + 1.3 * u * u);
for (const q of r.pops) pop(sp, q);
};
const pop = (sp, q) => {
const v = now - q.t;
if (v > 0.5) return;
if (v < 0.12) orb(sp, q.p, 0.24 * q.s, HOT, 1.8 * (1 - v / 0.12));
for (let j = 0, m = few(5, 0.6); j < m; j++) { const a = q.k + j * 2.1, s = 1.4 + 0.5 * (j % 3), at = (w) => [q.p[0] + Math.cos(a) * 0.5 * s * w, q.p[1] + Math.sin(a) * 0.5 * s * w, q.p[2] + 2.6 * q.s * w - GRAV * 0.5 * w * w]; dash(sp, at(Math.max(0, v - 0.05)), at(v), 0.016, glow(1 - v * 2), 1.4 * (1 - v * 2)); }
puff(sp, add(q.p, [0, 0, v * 0.6]), 0.12 + 0.35 * v, EARTH, 0.5 * (1 - v * 2));
};
const drawBlast = (sp, W) => {
const v = now - W.t, p = W.p;
if (v < 0.16 && !calm()) { const f = 1 - v / 0.16; orb(sp, add(p, [0, 0, 0.25]), (0.5 + 1.6 * v) * W.big, HOT, 1.1 * f); orb(sp, add(p, [0, 0, 0.2]), 1.15 * W.big, GOLD, 0.5 * f); }
for (const s of W.sp) {
const e = s[3];
if (v > e) continue;
const at = (w) => [p[0] + s[0] * w, p[1] + s[1] * w, Math.max(p[2], p[2] + 0.1 + s[2] * w - GRAV * 0.5 * w * w)], k = 1 - v / e;
dash(sp, at(Math.max(0, v - 0.06)), at(v), 0.02 + 0.014 * k, glow(k), (0.5 + 1.3 * k) * cl(v * 18));
}
for (const d of W.du) {
const u = v / d[5];
if (u > 1) continue;
const q = 1 - (1 - u) ** 3;
puff(sp, [p[0] + d[0] * d[2] * q, p[1] + d[1] * d[2] * q, p[2] + 0.06 + d[3] * q], d[4] * (0.7 + 1.5 * q), d[3] > 0.5 ? SMOKE : EARTH, 0.85 * (1 - u) * cl(v * 14));
}
for (const q of W.pops) pop(sp, q);
for (const c of W.cr) { const h = 1 - v / 2.6; if (h > 0 && c.at < v * 9 + 0.15) line(sp, c.a, c.b, c.w * (0.6 + 0.9 * h), glow(h * h), 1.7 * h * h * (0.85 + 0.15 * Math.sin(now * 9 + c.at * 7))); }
};
const update = PF.update, write = PF.write, hit = F.hit, writeInstances = GV.writeInstances;
PF.update = function (dt) { step(this.scene, dt); return update.apply(this, arguments); };
PF.write = function (sp) {
if (layer) layer.used = 0;
if (view === this.scene && view.game) {
dim = G.fxBudget.dim ?? 1;
for (const t of view.game.towers) if (t.twin || t.graft) { const w = wind(t); if (w && ready()) drawWind(sp, t, w); }
for (const r of live.values()) drawBlow(sp, r);
for (const W of blasts) drawBlast(sp, W);
if (layer) petals.forEach(drawPetal);
heave();
}
return write.apply(this, arguments);
};
F.hit = function (e) {
if (!B.striking) return hit.call(this, e);
const g = view && view.game, E = g && g.enemies, i = E && e.pos ? near(E, e.pos) : -1;
if (i < 0) return null;
let r = null, bd = Infinity;
for (const b of g.shots.blows || []) { const q = gap(b.pos, e.pos); if (q < bd) { bd = q; r = b; } }
const d = r ? flat(r.from, r.aim) : [1, 0], done = r && over(r);
let w = d;
if (r && done && bd > 0.12) w = flat(r.pos, e.pos);
else if (r && !r.stuck) {
const s = d[0] * (e.pos[1] - r.pos[1]) - d[1] * (e.pos[0] - r.pos[0]) < 0 ? 1 : -1;
w = flat([0, 0], [d[0] * 0.5 + d[1] * s, d[1] * 0.5 - d[0] * s]);
if (!tosses.has(i)) toss(E, i, w[0], w[1], 0.3);
}
return { uid: E.uid[i], dir: w, f: done ? 1 : 0.7, at: e.pos };
};
GV.writeInstances = function (time, sim, i) {
if (view !== this || !this.game) return writeInstances.apply(this, arguments);
const E = this.game.enemies, kept = [];
const move = (l, k, v) => { kept.push([l, k, l[k]]); l[k] += v; };
const bend = (t, x, y) => { const a = this.anim && this.anim.get(t); if (a && a.lean) { move(a.lean, 0, x); move(a.lean, 1, y); } };
for (const t of this.game.towers) {
const c = B.charge(t), w = c && windOf.get(t), o = throws.get(t);
if (w && B.row(t)) { const u = sm(1 - t.cooldown / B.row(t).wind), q = cl((u - 0.6) / 0.4) * 0.012 * Math.sin(now * 67); bend(t, -w.d[0] * 0.26 * u + q, -w.d[1] * 0.26 * u - q); }
else if (o) { const v = now - o.t, k = 0.34 * Math.exp(-v * 7) * Math.cos(v * 16); bend(t, o.d[0] * k, o.d[1] * k); }
}
tosses.forEach((o, k) => {
if (!E.isValid(k, o.uid)) return;
const u = cl((now - o.t) / o.s), s = Math.sin(Math.PI * u);
move(E.px, k, o.x * s); move(E.py, k, o.y * s); move(E.vz, k, o.H * 4 * u * (1 - u)); move(E.yaw, k, o.yaw * (o.H > 0.5 ? sm(u) : s));
});
try { return writeInstances.apply(this, arguments); } finally { for (const [l, k, v] of kept) l[k] = v; }
};
G.BlowArt = { live, blasts, petals, tosses, get spears() { return layer ? layer.used : 0; } };
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}