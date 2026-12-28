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
let now = 0, frame = 0, view = null;
const live = new Map(), blasts = [], tosses = new Map(), held = new Map(), seen = new Map(), throws = new Map(), windOf = new WeakMap(), kinds = {}, stays = [];
const ground = (x, y, z) => { const q = view.app.T.groundAt(x, y, z + 0.4); return q !== null && q > z - 1.6 && q < z + 0.39 ? q : null; };
const up = (p, z) => [p[0], p[1], p[2] + z], floor = (p) => [p[0], p[1], (ground(p[0], p[1], p[2]) ?? p[2] - 0.2) + 0.03];
const soil = (x, y, z) => { const T = view.app.T, at = (q, i) => Math.floor((q - T.O[i]) * T.VS); return T.grid.get(at(x, 0), at(y, 1), at(z, 2) - 1); };
const open = (x, y) => view.game.towers.every((t) => Math.hypot(t.X - x, t.Y - y) > 0.62);
const heaps = [];
const stones = (x, y, z, r, n, v, life) => { const q = view.phys && open(x, y) ? ground(x, y, z) : null; if (q !== null) { if (heaps.length > 40) heaps.shift(); heaps.push({ x, y, z: q, r, n: calm() ? n / 2 : n, v, life, k: 0 }); } return q; };
const heave = () => {
for (let left = phone() ? 60 : 160; left-- && heaps.length; ) {
const j = left % heaps.length, h = heaps[j], a = rnd() * TAU, u = Math.sqrt((h.k + rnd()) / h.n), x = h.x + Math.cos(a) * u * h.r, y = h.y + Math.sin(a) * u * h.r, z = ground(x, y, h.z);
if (++h.k >= h.n) heaps.splice(j, 1);
const m = z === null ? 0 : soil(x, y, z), v = h.v * rr(0.35, 1), o = (0.3 + 0.7 * u) * v;
if (m) view.phys.emitMat(x, y, z + 0.5 / view.app.T.VS, Math.cos(a) * o, Math.sin(a) * o, 1.1 * v - 0.5 * o + 0.4, m, h.life * rr(0.7, 1.3));
}
};
const CAP = 6000, MOST = 4300, ids = {};
let layer = null, asked = 0, keep = 1;
const ready = () => {
if (layer) return true;
const R = view.app && view.app.R;
if (!R || !R.addLayer || !ME.VoxelFx || !view.app.pal) return false;
class Cubes extends ME.VoxelFx {
get active() { return this.used > 0; }
prepare() {
if (!this.used) return;
this.dev.queue.writeBuffer(this.buf, 0, this.data, 0, this.used * 12);
this.fp[0] = 1; this.dev.queue.writeBuffer(this.fpBuf, 0, this.fp);
}
gbuffer(r) { if (!this.used) return; r.setPipeline(this.pl); r.setBindGroup(0, this.g0); r.setBindGroup(1, this.g1); r.draw(36, this.used); }
}
layer = R.addLayer(new Cubes({ capacity: CAP }));
return true;
};
const mat = (n) => ids[n] || (ids[n] = n.split(" ").map((k) => view.app.pal.ids[k]).find((k) => k) || 0);
const cube = (x, y, z, size, m) => { if (!layer || layer.used >= CAP) return; const D = layer.data, o = layer.used++ * 12; D[o] = D[o + 4] = x; D[o + 1] = D[o + 5] = y; D[o + 2] = D[o + 6] = z; D[o + 3] = 0; D[o + 7] = 1e9; layer.dataU[o + 8] = (m & 255) | (255 << 8) | (((m >> 8) & 7) << 24); D[o + 9] = 1e-4; D[o + 10] = size; D[o + 11] = 0; };
const model = (list, p, d, L, roll, size, pick, whip = 0) => {
const side = unit([1e-5 - d[1], d[0], 0]), up = [side[1] * d[2] - side[2] * d[1], side[2] * d[0] - side[0] * d[2], side[0] * d[1] - side[1] * d[0]], c = Math.cos(roll), s = Math.sin(roll);
size /= Math.sqrt(keep); asked += list.length;
for (let k = 0; k < list.length; k++) {
if ((k * 0.618) % 1 >= keep) continue;
const v = list[k], m = pick(v), l = v[0] * L, a = (v[1] * c - v[2] * s) * L + whip * (0.5 - v[0]) ** 2, b = (v[1] * s + v[2] * c) * L;
if (m) cube(p[0] + d[0] * l + side[0] * a + up[0] * b, p[1] + d[1] * l + side[1] * a + up[1] * b, p[2] + d[2] * l + side[2] * a + up[2] * b, size, m);
}
};
const scar = (l, e) => { const t = now; stays.push(() => { const v = now - t, k = 1 - sm(v / 0.12) + sm((v - e) / 0.8 + 1); asked += l.length; l.forEach((c, i) => { if ((i * 0.618) % 1 < keep) cube(c[0], c[1], c[2] - c[3] * k, c[3], c[4]); }); return v < e; }); };
const crater = (p, r, e, lit = "kgStoneDk hsObsidian", dark = "scBlack hsObsidian") => {
const l = [], q = Math.max(phone() ? 0.11 : 0.066, r * 0.11), n = Math.ceil((1.4 * r) / q), s = rnd() * TAU;
for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
const a = Math.atan2(j, i), u = ((Math.hypot(i, j) * q) / r) * (1 + 0.1 * Math.sin(3 * a + s) + 0.06 * Math.sin(7 * a - s)), x = p[0] + i * q, y = p[1] + j * q;
if (u > 1.35 || (u > 1.05 && rnd() < (u - 1.05) * 3) || !open(x, y)) continue;
const z = ground(x, y, p[2]);
if (z === null) continue;
if (u < 0.86) l.push([x, y, z - q * 0.42, q * 1.04, mat(u > 0.4 && i + j < 0 ? lit : dark)]); else l.push([x + rr(-0.3, 0.3) * q, y + rr(-0.3, 0.3) * q, z + q * rr(0, 0.75) * cl(1.5 - u), q * rr(0.75, 1.25), soil(x, y, z)]);
}
scar(l, e);
};
const bits = [], LUMP = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [0, 1, 1], [-1, 0, 0]];
const bit = (p, v, m, o = {}) => {
if (!layer) return;
if (bits.length >= (phone() ? 140 : 240)) bits.shift();
const g = o.g || GRAV, w = Math.max(0.3, (2 * v[2]) / g), k = o.k || 0.4, l = (1 - Math.exp(-k * w)) / k;
bits.push({ p, v, m, g, k, sh: o.sh || LUMP, q: o.q || 0.05, e: o.e || rr(1.8, 2.8), z: (ground(p[0] + v[0] * l, p[1] + v[1] * l, p[2]) ?? p[2] - 4) + 0.02, t: now, t0: now, l: 0, a: rnd() * TAU, s: (o.s || rr(3, 9)) * (rnd() < 0.5 ? -1 : 1), n: 0 });
};
const drawBit = (o) => {
const v = now - o.t, w = o.l || v, k = (1 - Math.exp(-o.k * w)) / o.k, q = o.q * cl((o.e - now + o.t0) * 2.5), x = o.p[0] + o.v[0] * k, y = o.p[1] + o.v[1] * k, fall = o.v[2] * Math.exp(-o.k * w) - o.g * w;
let z = o.p[2] + o.v[2] * k - (o.g / 2) * w * w;
if (z <= o.z && fall < 0) {
z = o.z;
if (!o.l && fall < -1.6 && o.n++ < 3) { o.p = [x, y, z]; o.v = [o.v[0] * rr(0.3, 0.7), o.v[1] * rr(0.3, 0.7), -fall * rr(0.25, 0.45)]; o.t = now; o.a += o.s * w; } else o.l = o.l || v;
}
const a = o.a + o.s * w, c = Math.cos(a), s = Math.sin(a), e = Math.cos(a * 0.7), f = o.l && o.g < 3 ? 0 : Math.sin(a * 0.7);
if (q > 0) for (const [i, j, h = 0] of o.sh) { const r = j * e - h * f; cube(x + (c * i - s * r) * q, y + (s * i + c * r) * q, z + (j * f + h * e) * q, q * 1.08, o.m); }
};
let dim = 1;
const put = (sp, a, size, b, kind, c, f) => { f *= dim; if (f > 0.01) sp.put(a[0], a[1], a[2], size, b ? b[0] : 0, b ? b[1] : 0, b ? b[2] : 0, kind, c[0] * f, c[1] * f, c[2] * f, 1); };
const orb = (sp, p, r, c, f) => put(sp, p, r, null, K.ORB, c, f), puff = (sp, p, r, c, f) => put(sp, p, r, null, K.PUFF, c, f);
const line = (sp, a, b, w, c, f) => put(sp, a, w, b, K.BEAM, c, f), dash = (sp, a, b, w, c, f) => put(sp, a, w, b, K.STREAK, c, f);
const clock = () => ME.now() / 1000;
const ramp = (lo, mid, hi) => (k) => (k > 0.6 ? lerp(mid, hi, (k - 0.6) / 0.4) : lerp(lo, mid, k / 0.6)), glow = ramp(EMBER, GOLD, HOT);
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
const drawCracks = (sp, l, k, h, f, tint = glow) => { if (h > 0) for (const c of l) if (c.at < k) line(sp, c.a, c.b, c.w * (0.6 + 0.9 * h), tint(h), f * h); };
const topOf = (t) => { const g = view.game; return [t.X, t.Y, (t.VZ ?? t.Z) + g.body.towerH(t.kind, t.level) * 0.8]; };
const boss = (E, i) => { const d = E.defOf(i); return !!d.boss || (d.size || 1) >= 1.8; };
const aloft = (o) => { const u = cl((now - o.t) / o.s), s = Math.sin(Math.PI * u), k = (1 - u) ** 2, a = o.at || { x: 0, y: 0, z: 0, yaw: 0 }; return { uid: o.uid, x: o.x * s + a.x * k, y: o.y * s + a.y * k, z: o.H * 4 * u * (1 - u) + a.z * k, yaw: o.yaw * (o.H > 0.5 ? sm(u) : s) + a.yaw * k }; };
const toss = (E, i, x, y, h) => {
if (i < 0 || !E.alive[i] || E.face[i] || calm()) return;
const big = boss(E, i), H = big ? 0 : h / Math.max(0.8, E.defOf(i).size || 1);
const was = tosses.get(i), at = was && was.uid === E.uid[i] ? aloft(was) : held.get(i);
if (at) at.yaw -= TAU * Math.round(at.yaw / TAU);
tosses.set(i, { at, uid: E.uid[i], t: now, s: big ? 0.35 : 2 * Math.sqrt((2 * H) / GRAV), H, x: x * (big ? 0.07 : 0.3), y: y * (big ? 0.07 : 0.3), yaw: big ? 0 : (rnd() < 0.5 ? -1 : 1) * (H > 0.5 ? TAU : 0.9) });
};
const hold = (E, i, x, y, z = 0, yaw = 0) => { if (!calm() && E.alive[i] && !E.face[i] && !held.has(i)) { const k = boss(E, i) ? 0.08 : 1; held.set(i, toward(i, { uid: E.uid[i], x: x * k, y: y * k, z: k < 1 ? 0 : z, yaw: yaw * k })); } };
const toward = (i, o) => {
const q = seen.get(i), a = q && q.uid === o.uid ? q : { x: 0, y: 0, z: 0, yaw: 0 };
a.yaw += TAU * Math.round((o.yaw - a.yaw) / TAU);
const k = Math.min(1, (7 * frame) / (Math.hypot(o.x - a.x, o.y - a.y, o.z - a.z, (o.yaw - a.yaw) * 0.3) || 1));
for (const c of ["x", "y", "z", "yaw"]) o[c] = mix(a[c], o[c], k);
return o;
};
const fling = (p, r, d, h, z = p[2], not) => { const E = view.game.enemies; for (const i of E.inRadius(p[0], p[1], r, z)) { if (E.aloof(i) || (not && not(i))) continue; const c = E.centre(i), o = gap(p, c), w = o > 0.12 ? flat(p, c) : d; toss(E, i, w[0], w[1], h * rr(0.8, 1.2) * (1.15 - (0.45 * cl(o)) / r)); } };
const near = (E, at, r = 0.35) => { let b = -1, bd = r * r; for (let i = 0; i < E.alive.length; i++) { if (!E.uid[i]) continue; const c = E.centre(i), q = (c[0] - at[0]) ** 2 + (c[1] - at[1]) ** 2 + (c[2] - at[2]) ** 2; if (q < bd) { bd = q; b = i; } } return b; };
const boom = (p, o) => {
const d = o.d || [0, 0], z = p[2], W = { t: now, p: [p[0], p[1], z + 0.05], sp: [], du: [], cr: [], pops: o.pops || [], big: rr(0.9, 1.15) * (o.big || 1), tint: o.tint || glow, flash: o.flash || [HOT, GOLD], fs: 0.16 }, B = W.big;
if (o.flash) { W.fs = 0.1; W.r = clock(); W.o = o.big || 1; W.k = 1 / (1 + 2 * blasts.filter((q) => q.o >= W.o && W.r - q.r < 0.3 && gap(q.p, W.p) < 1.2).length); }
for (let k = 0, n = few(o.n ?? 30, 0.45); k < n; k++) { const a = rnd() * TAU, u = rr(0.35, 1), v = rr(0.42, 1) * (o.v || 5.2) * B; W.sp.push([Math.cos(a) * v * (1.1 - u * 0.7) + d[0] * 1.1, Math.sin(a) * v * (1.1 - u * 0.7) + d[1] * 1.1, v * u, rr(0.35, 0.95)]); }
for (let k = 0, m = few(o.dust ?? 18, 0.5); k < m; k++) { const a = (k / m) * TAU + rr(-0.2, 0.2), low = k % 3; W.du.push([Math.cos(a), Math.sin(a), B * (low ? rr(0.7, 1.5) : rr(0.1, 0.4)), B * (low ? rr(0.05, 0.25) : rr(0.7, 1.5)), rr(0.14, 0.26), rr(0.7, 1.7)]); }
if (!o.air) {
if (o.cr) W.cr = cracks(W.p, o.cr * B, few(9, 0.6));
const y = view.sandAt(p[0], p[1]);
for (const [r, n, v] of o.st || []) stones(p[0], p[1], z, r, few(n, 0.26), v, 14);
if (o.dig && y !== null && view.phys && open(p[0], p[1])) { view.phys.dig([p[0], p[1], y], phone() ? 0.2 : o.dig, { speed: 1.8 }); view.slam(p[0], p[1], 1.1, 0); }
}
blasts.push(W);
return W;
};
const pop = (sp, q) => {
const v = now - q.t, a = Math.max(v, clock() - (q.r ||= clock()));
if (v > 0.5) return;
if (a < 0.12) orb(sp, q.p, 0.24 * q.s, HOT, 1.8 * (1 - a / 0.12));
for (let j = 0, m = few(5, 0.6); j < m; j++) { const a = q.k + j * 2.1, s = 1.4 + 0.5 * (j % 3), at = (w) => [q.p[0] + Math.cos(a) * 0.5 * s * w, q.p[1] + Math.sin(a) * 0.5 * s * w, q.p[2] + 2.6 * q.s * w - GRAV * 0.5 * w * w]; dash(sp, at(Math.max(0, v - 0.05)), at(v), 0.016, glow(1 - v * 2), 1.4 * (1 - v * 2)); }
puff(sp, add(q.p, [0, 0, v * 0.6]), 0.12 + 0.35 * v, EARTH, 0.5 * (1 - v * 2));
};
const drawBlast = (sp, W) => {
const v = now - W.t, p = W.p, a = W.k ? Math.max(v, clock() - W.r) : v;
if (a < W.fs && !calm()) { const f = (W.k || 1) * (1 - a / W.fs); orb(sp, add(p, [0, 0, 0.25]), (0.5 + 1.6 * v) * W.big, W.flash[0], 1.1 * f); orb(sp, add(p, [0, 0, 0.2]), 1.15 * W.big, W.flash[1], 0.5 * f); }
for (const s of W.sp) {
const e = s[3];
if (v > e) continue;
const at = (w) => [p[0] + s[0] * w, p[1] + s[1] * w, Math.max(p[2], p[2] + 0.1 + s[2] * w - GRAV * 0.5 * w * w)], k = 1 - v / e;
dash(sp, at(Math.max(0, v - 0.06)), at(v), 0.02 + 0.014 * k, W.tint(k), (0.5 + 1.3 * k) * cl(v * 18));
}
for (const d of W.du) {
const u = v / d[5];
if (u > 1) continue;
const q = 1 - (1 - u) ** 3;
puff(sp, [p[0] + d[0] * d[2] * q, p[1] + d[1] * d[2] * q, p[2] + 0.06 + d[3] * q], d[4] * (0.7 + 1.5 * q), d[3] > 0.5 ? SMOKE : EARTH, 0.85 * (1 - u) * cl(v * 14));
}
for (const q of W.pops) pop(sp, q);
drawCracks(sp, W.cr, v * 9 + 0.15, cl(1 - v / 2.6) ** 2 * (W.k ? 0.6 : 1), W.k ? 2 : 1.7, W.tint);
};
const slam = (b, d) => { if (b.hit) { F.kick.stop = Math.max(F.kick.stop, 0.12); push(d); } };
const SHOVE = 0.0448, SHOVE_S = 0.35, shoves = [];
let camOf = null;
const push = (d, h = 1) => {
const c = ME.app && ME.app.cam;
if (!c || !c.update || calm()) return;
if (camOf !== c) {
camOf = c;
const up = c.update;
c.update = function (t) {
const r = up.apply(this, arguments), j = F.jit, m = SHOVE * (G.shake ?? 1);
if (!j) return r;
for (let i = shoves.length; i--; ) {
const s = shoves[i], u = (t - (s.t ??= t)) / 1000 / SHOVE_S, k = 6.75 * s.h * m * u * (1 - u) ** 2;
if (u >= 0 && u < 1) { j[0] += k * s.d[0]; j[1] += k * s.d[1]; } else shoves.splice(i, 1);
}
const l = Math.hypot(j[0], j[1]);
if (l > m) { j[0] *= m / l; j[1] *= m / l; }
return r;
};
}
shoves.push({ d, h });
};
const step = (scene, dt) => {
const g = scene.game;
if (view !== scene || step.g !== g) { view = scene; step.g = g; live.clear(); tosses.clear(); held.clear(); throws.clear(); blasts.length = bits.length = heaps.length = stays.length = 0; }
if (!g || !g.shots) return held.clear();
seen.clear(); held.forEach((o, i) => seen.set(i, o)); tosses.forEach((o, i) => seen.set(i, aloft(o))); held.clear();
now += dt; frame = dt;
const on = g.shots.blows || [];
if (on.length || live.size) ready();
for (const b of on) {
const K = kinds[b.id];
let r = live.get(b);
if (!K) continue;
if (!r) { live.set(b, (r = { b, K, d: flat(b.from, b.aim), w: windOf.get(b.tower) })); if (!throws.has(b.tower)) throws.set(b.tower, { t: now, d: r.d }); K.born(r, b, r.w); }
K.fly(r, dt);
}
for (const [b, r] of live) if (!on.includes(b)) { live.delete(b); if (b.done) { r.K.fly(r, 0); r.K.burst(r); } }
const old = (l, e) => { for (let k = l.length - 1; k >= 0; k--) if (now - (l[k].t0 ?? l[k].t) > (l[k].e || e)) l.splice(k, 1); };
old(blasts, 2.8); old(bits);
tosses.forEach((o, i) => { if (now - o.t > o.s || !g.enemies.isValid(i, o.uid)) tosses.delete(i); });
seen.forEach((o, i) => { if (!held.has(i) && !tosses.has(i) && g.enemies.isValid(i, o.uid)) { const q = toward(i, { uid: o.uid, x: 0, y: 0, z: 0, yaw: 0 }); if (q.x || q.y || q.z) held.set(i, q); } });
throws.forEach((o, t) => { if (now - o.t > 0.7) throws.delete(t); });
lights();
};
let lit = false;
const lights = () => {
const R = ME.app && ME.app.R, L = [];
if (!R || !R.setDynLights || phone()) return;
for (const r of live.values()) if (r.lamp) L.push(r.lamp);
for (const W of blasts) { const u = (now - W.t) / 0.9; if (u < 1) L.push({ p: add(W.p, [0, 0, 0.5]), r: 4 * W.big, col: W.tint(1 - u), k: 2.5 * (1 - u) ** 2 }); }
const l = [];
for (const q of L.sort((a, b) => b.k * b.r - a.k * a.r)) if (l.length < (ME.DYN_MAX || 4) && l.every((o) => gap(o.p, q.p) > 1)) l.push(q);
if (l.length || lit) R.setDynLights(l);
lit = l.length > 0;
};
const wind = (t) => {
const c = B.charge(t), row = B.row(t);
if (!c || !row) return null;
const E = view.game.enemies, o = topOf(t), at = E.isValid(c.v, c.uid) ? E.centre(c.v) : null, u = cl(1 - t.cooldown / row.wind);
let w = windOf.get(t);
if (!w || w.c !== c) windOf.set(t, (w = { c, d: [1, 0], p: 0, roll: rnd() * TAU, at: null }));
if (at) { const d = flat(o, at); w.d = w.at ? flat([0, 0], [mix(w.d[0], d[0], 0.25), mix(w.d[1], d[1], 0.25)]) : d; w.p = rise(o, at); w.at = at; }
w.v = at ? c.v : -1; w.uid = c.uid; w.u = u; w.o = o;
return w;
};
const update = PF.update, write = PF.write, hit = F.hit, writeInstances = GV.writeInstances;
PF.update = function (dt) { step(this.scene, dt); return update.apply(this, arguments); };
PF.write = function (sp) {
if (layer) { layer.used = 0; keep = Math.min(1, MOST / (asked || 1)); asked = 0; }
if (view === this.scene && view.game) {
dim = G.fxBudget.dim ?? 1;
for (const t of view.game.towers) if (t.twin || t.graft) { const K = t.graft && kinds[t.graft.id], w = K && wind(t); if (w && ready()) K.wind(sp, t, w); }
for (const r of live.values()) r.K.blow(sp, r);
for (const W of blasts) drawBlast(sp, W);
bits.forEach(drawBit);
for (let k = stays.length; k--; ) if (!stays[k](sp)) stays.splice(k, 1);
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
const d = r ? flat(r.from, r.aim) : [1, 0], done = r && r.done;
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
const shift = (i, o) => { move(E.px, i, o.x); move(E.py, i, o.y); move(E.vz, i, o.z); move(E.yaw, i, o.yaw); };
const bend = (t, x, y) => { const a = this.anim && this.anim.get(t); if (a && a.lean) { move(a.lean, 0, x); move(a.lean, 1, y); } return a; };
const squat = (t, a, v) => { if (a && a.bounce >= 0 && kinds[t.graft && t.graft.id]?.squat) move(a, "bounce", v - a.bounce); };
for (const t of this.game.towers) {
const c = B.charge(t), w = c && windOf.get(t), o = throws.get(t);
if (w && w.c === c && B.row(t)) { const u = sm(1 - t.cooldown / B.row(t).wind), q = cl((u - 0.6) / 0.4) * 0.012 * Math.sin(now * 67); squat(t, bend(t, -w.d[0] * 0.26 * u + q, -w.d[1] * 0.26 * u - q), 0.1 * u); }
else if (o) { const v = now - o.t, k = 0.34 * Math.exp(-v * 7) * Math.cos(v * 16); squat(t, bend(t, o.d[0] * k, o.d[1] * k), 0.1 + v); }
}
tosses.forEach((o, k) => { if (E.isValid(k, o.uid)) shift(k, aloft(o)); });
held.forEach((o, k) => { if (!tosses.has(k) && E.isValid(k, o.uid)) shift(k, o); });
try { return writeInstances.apply(this, arguments); } finally { for (const [l, k, v] of kept.reverse()) l[k] = v; }
};
G.BlowArt = {
kinds, live, blasts, bits, stays, tosses, held, get now() { return now; }, get view() { return view; }, get used() { return layer ? layer.used : 0; }, get keep() { return keep; },
TAU, GRAV, HOT, GOLD, EMBER, EARTH, SMOKE, rnd, rr, cl, sm, mix, add, lerp, unit, gap, flat, rise, steep, phone, few, calm, ground, up, floor, soil, open, stones, scar, crater, mat, cube, model, bit, LUMP,
orb, puff, line, dash, ramp, glow, pop, cracks, drawCracks, topOf, boss, toss, hold, fling, push, slam, boom,
};
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}