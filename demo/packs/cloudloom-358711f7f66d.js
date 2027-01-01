try{
ME.pack("cloudloom", function () {
const ME = window.ME, CT = (ME.content = ME.content || {});
const OWN = {
clGranite: ["#3a3936", "#4a4844", "#5b5853", "#6c6963", "#7d7973", "#8e8a84", "#a19d97", "#b4b1ab"],
clGraniteDk: ["#25262a", "#2f3034", "#3a3b3e", "#45464a", "#515256", "#5d5e62"],
clLichen: ["#4e3f16", "#66531d", "#7e6724", "#977c2c", "#b09034", "#c9a53b", "#d8b955"],
clSnow: ["#7d8899", "#98a3b3", "#b3bcca", "#cbd3de", "#dfe5ec", "#eef2f6", "#f4f7fa", "#fbfcfd"],
clStone: ["#4d473d", "#605a4e", "#746c5f", "#887f70", "#9c9282", "#b0a690", "#b9ae9a", "#cbc2b0"],
clStone2: ["#454039", "#565049", "#686159", "#7a7369", "#8c847a", "#9e968b", "#aea79c"],
clJoint: ["#1f1d1a", "#2a2723", "#35312c", "#403b35", "#4b463f"],
clSett: ["#34343a", "#424249", "#515158", "#606067", "#6f6f76", "#7e7e85", "#8d8d93"],
clTurf: ["#23351c", "#2d4424", "#38532c", "#446334", "#50733d", "#5d8447", "#6fa05a", "#83b36c"],
clTurfLo: ["#2b371b", "#374522", "#43542a", "#506332", "#5d723a", "#6b8244", "#7a924e", "#89a25a"],
clPlot: ["#1d3018", "#253d1e", "#2e4a24", "#37582a", "#416631", "#4b7438", "#56833f", "#629247"],
clIchu: ["#4a4020", "#5e5228", "#736430", "#88773a", "#9d8a45", "#b29f56", "#c8b56a", "#d9c882"],
clIchu2: ["#463e2c", "#574d37", "#685d42", "#7a6d4e", "#8c7e5a", "#9e8f67"],
clShore: ["#45423c", "#55514a", "#666158", "#777166", "#888275", "#9a9385", "#aca596"],
clTarnBed: ["#1d4f52", "#256466", "#2f7a7a", "#3a908e", "#48a6a2", "#5abbb5"],
clWeave: ["#4a1029", "#621636", "#7b1d44", "#952553", "#ae2e64", "#c2357a", "#d0528f"],
clWeave2: ["#5a2a0c", "#7a3a12", "#9c4e18", "#bd6420", "#d67626", "#e8872b", "#f0a04e"],
clPool: ["#0f4a52", "#146169", "#1a7c84", "#219aa0", "#27adb1", "#2ec4c6", "#48cfcf", "#7fe0dc"],
clFall: ["#17555c", "#1f7680", "#2a9aa3", "#45bcc0", "#7dd9d8", "#b5efeb", "#e3fbf8", "#ffffff"],
clBark: ["#331a14", "#4d271d", "#6a3626", "#884831", "#a55d40", "#be7857", "#d39a78"],
clLeaf: ["#1d2c1f", "#283c28", "#354e32", "#44623c", "#567747", "#6b8d55", "#86a56b"],
clCushion: ["#2d451c", "#3d5b24", "#50742d", "#658e38", "#7da747", "#98bf5c", "#b4d37c"],
clQuinoa: ["#4a1512", "#6b211a", "#8d3024", "#b0432f", "#c95c41", "#dd8060"],
clIndigo: ["#141a38", "#1d2650", "#27336a", "#324286", "#4256a2"],
clWisp: ["#8fb8a0", "#abd0b6", "#c6e4cc", "#dcf2de", "#ecfaec", "#fbfffa"],
};
CT.ramps = Object.assign(CT.ramps || {}, OWN);
CT.mats = Object.assign(CT.mats || {}, { clTurf: { wrap: 0.5 }, clTurfLo: { wrap: 0.5 }, clPlot: { wrap: 0.5 }, clIchu: { wrap: 0.4 },
clWall1: { ramp: "clStone", bias: -0.14 }, clWall2: { ramp: "clStone", bias: -0.04 }, clWall3: { ramp: "clStone", bias: 0.06 }, clWall4: { ramp: "clStone2", bias: -0.02 },
clWallJoint: { ramp: "clStone", bias: -0.4 }, clWallShade: { ramp: "clStone", bias: -0.28 }, clWallWet: { ramp: "clStone2", bias: -0.24 }, clWallLedge: { ramp: "clLichen", bias: -0.08 },
clBarkLo: { ramp: "clBark", bias: -0.2 }, clIchuHi: { ramp: "clIchu", bias: 0.16, wrap: 0.4 }, clCushionLo: { ramp: "clCushion", bias: -0.22, wrap: 0.5 }, clCushion: { wrap: 0.5 }, clPale: { ramp: "clShore", bias: 0.2 }, clWeaveLo: { ramp: "clWeave", bias: -0.1 }, clWeaveHi: { ramp: "clWeave", bias: 0.2 }, clWeave2Hi: { ramp: "clWeave2", bias: 0.2 }, clTarnHi: { ramp: "clTarnBed", bias: 0.2 }, clBarkHi: { ramp: "clBark", bias: 0.14 },
clPlotLo: { ramp: "clPlot", bias: -0.26, wrap: 0.5 }, clPlotHi: { ramp: "clPlot", bias: 0.2, wrap: 0.5 }, clEarth: { ramp: "clBark", bias: -0.14 },
clTurfUnder: { ramp: "clTurf", bias: -0.26, wrap: 0.5 }, clTurfFoot: { ramp: "clTurfLo", bias: -0.16, wrap: 0.5 } });
const under = "clGranite";
const turf = { drape: ["clTurf", "clTurfLo"], overhang: "clTurf" };
const court = { stones: ["clStone", "clStone2"], joint: "clJoint", dirt: "clIchu2", hole: "clTurf", moss: "clLichen" };
Object.assign((CT.kinds = CT.kinds || {}), {
cl_snow: { recipe: "layer", top: "clSnow", mottle: "clGranite", mottleK: 0.16, depth: 0.3, under },
cl_crag: { recipe: "layer", top: "clGranite", mottle: "clLichen", mottleK: 0.24, depth: 0.2, under },
cl_court: {
recipe: "lane", top: "clStone", edge: "clTurf", under,
paving: Object.assign({}, court, { scale: 1.35, gap: 0.07, sunk: 0.25, missing: 0.04, cracked: 0.08, jointK: 0.75, mossK: 0.1 }),
},
cl_turfHi: Object.assign({ recipe: "carpet", top: "clTurf", mottle: "clTurfLo", under, grass: true }, turf),
cl_turfV: Object.assign({ recipe: "carpet", top: "clTurf", mottle: "clTurfLo", under }, turf),
cl_turfLo: Object.assign({ recipe: "carpet", top: "clTurfLo", mottle: "clIchu", under, grass: true }, turf),
cl_plot: Object.assign({ recipe: "carpet", top: "clPlot", mottle: "clTurf", under,
paving: { stones: ["clPlot", "clPlotHi", "clPlot", "clTurf"], joint: "clPlotLo", dirt: "clPlot", moss: "clPlotHi", scale: 1.25, gap: 0.08, sunk: 1, missing: 0, cracked: 0, jointK: 0.45, mossK: 0.08 },
}, turf),
cl_pasture: { recipe: "carpet", top: "clIchu", mottle: "clIchu2", under, grass: true, drape: ["clIchu", "clIchu2"], overhang: "clIchu" },
cl_shore: { recipe: "layer", top: "clShore", mottle: "clTurfLo", mottleK: 0.25, depth: 0.15, under },
cl_road: Object.assign({
recipe: "lane", top: "clShore", edge: "clTurfLo", under,
paving: { stones: ["clSett", "clGranite"], joint: "clJoint", dirt: "clIchu2", hole: "clShore", moss: "clLichen", scale: 2, gap: 0.1, sunk: 0.3, missing: 0.04, cracked: 0.15, jointK: 0.5, mossK: 0.08 },
}, turf),
cl_tread: { recipe: "layer", top: "clStone2", depth: 0.12, under, edge: { mat: "clJoint", width: 0.05, facing: ["cl_tread"] } },
cl_cut: { recipe: "layer", top: "clGraniteDk", mottle: "clTurfLo", mottleK: 0.3, depth: 0.2, under },
cl_stream: { recipe: "water", bed: ["clGraniteDk"], shore: "clGraniteDk", bank: "clGranite", under, falls: { speed: 1.6, foam: 1.8, thick: 1.3, flat: 1 } },
cl_deck: { recipe: "layer", top: "clWeave", depth: 0.12, under: "clWeave2", stripe: { mat: "clWeave2", axis: "x", width: 0.3 } },
cl_tarn: Object.assign({}, CT.kinds.water || {}, { recipe: "water", bed: ["clTarnBed", "clTarnBed", "clTarnBed"], shore: "clShore", bank: "clTurfLo", under, calm: 1, glint: 1 }, turf),
cl_ford: Object.assign({}, CT.kinds.water || {}, { recipe: "water", bed: ["clShore", "clShore", "clShore"], shore: "clShore", bank: "clTurfLo", under, depth: [0.06, 0.12] }, turf),
});
const BACK = ["cl_turfHi", "cl_turfLo", "cl_pasture"];
for (const k of BACK) CT.kinds[k + "B"] = Object.assign({}, CT.kinds[k]);
CT.mapCliffFace = Object.assign(CT.mapCliffFace || {}, {
cloudloom: {
rock: ["clWall1", "clWall2", "clWall4", "clWall3"], joint: "clWallJoint", ledge: "clWallLedge", lip: "clTurf", lipUnder: "clTurfUnder", shade: "clWallShade", foot: "clTurfFoot", wet: "clWallWet", overhang: "clTurfUnder",
relief: { blocks: [0, 0.03, 0.05, 0.07], joint: 0.1 },
scale: [0.9, 1.5], lipD: 0.07, lipK: 0.1, underK: 0.45, shadeD: 0.1, jointW: 0.04, ledgeK: 0.72, footD: 0.03, footK: 0.1, wetK: 0.88,
kinds: Object.fromEntries(BACK.map((k) => [k + "B", false])),
},
});
const square = { cl_road: 0, cl_tread: 0, cl_deck: 0, cl_court: 0.03 };
CT.edgeRound = Object.assign(CT.edgeRound || {}, { kinds: Object.assign((CT.edgeRound && CT.edgeRound.kinds) || {}, square) });
const flat = { amp: 0, rough: 0 }, built = { amp: 0.05, rough: 0 }, wild = { amp: 0.11, rough: 0 }, broken = { amp: 0.17, rough: 0.025 };
if (CT.edgeBreak) CT.edgeBreak.kinds = Object.assign(CT.edgeBreak.kinds || {}, {
cl_road: flat, cl_tread: flat, cl_deck: flat, cl_court: flat, cl_plot: built,
cl_crag: broken, cl_snow: broken, cl_cut: { amp: 0.12, rough: 0.12 },
cl_turfHi: built, cl_turfV: built, cl_turfLo: built, cl_pasture: built, cl_turfHiB: wild, cl_turfLoB: wild, cl_pastureB: wild, cl_shore: { amp: 0.12, rough: 0 },
});
CT.mapGrass = Object.assign(CT.mapGrass || {}, {
cloudloom: { ground: ["clTurf", "clTurfLo", "clIchu", "clIchu2", "clPlot"], blade: "clTurf", blade2: "clIchu", reed: "clTurfLo", dry: "clIchu2" },
});
const P = window.PX, { E, C, B, Y } = P.prim, M = window.MODELS, fr = (x) => x - Math.floor(x), h3 = (a, b, c) => P.hash(a, b, c, 41);
let SHARED = "";
const model = (name, fn) => { M[name] = fn; (ME.ASSET_BY = ME.ASSET_BY || {})[name] = name + String(fn) + SHARED; ME.ASSET_SRC = (ME.ASSET_SRC || "") + ME.ASSET_BY[name]; };
const stone = (sd) => (x, y, z, m, nx, ny, nz) => {
if (m !== "clStone") return m;
if (nz > 0.6) return h3(Math.floor(x * 9), Math.floor(y * 9), sd) < 0.3 ? "clLichen" : "clStone2";
const u = Math.abs(nx) > Math.abs(ny) ? y : x, c = Math.floor(z * 4.4), o = h3(c, sd, 1), w = 2.2 + 1.8 * h3(c, sd, 2);
if (fr(z * 4.4) < 0.09 || fr(u * w + o) < 0.06) return "clWallJoint";
const t = h3(Math.floor(u * w + o), c, sd);
return t < 0.36 && fr(z * 4.4) > 0.7 ? "clLichen" : ["clWall1", "clWall2", "clWall4", "clWall3"][Math.floor(t * 4)];
};
const door = (p, x0, y0, a, b, hd, t, blind) => {
const d = blind ? blind / 2 : t + 0.05, y = blind ? y0 + t - d + 0.01 : y0, L = Math.hypot(a - b, hd);
p.push(B([x0, y, hd / 2], [a, d, hd / 2], 0, "clStone", blind ? { sub: true, subm: "clGraniteDk" } : { sub: true }));
for (const s of [-1, 1]) p.push(B([x0 + (s * (a + b)) / 2 + (s * hd * 0.06) / L, y, hd / 2 + ((a - b) * 0.06) / L], [0.06, d, L / 2 + 0.04], 0, "clStone", { R: P.rot("y", Math.atan2(s * (b - a), hd)) }));
p.push(B([x0, y0, hd + 0.06], [b + 0.1, t + 0.02, 0.06], 0.01, "clStone2"));
};
const tufts = (p, x0, x1, y, z, sd) => { for (let i = 0, x = x0 + 0.1; x < x1; i++, x += 0.3) if (h3(i, sd, 7) < 0.45) p.push(E([x, y + (h3(i, sd, 8) - 0.5) * 0.1, z], [0.1, 0.07, 0.05], i & 1 ? "clTurf" : "clTurfLo")); };
SHARED = [stone, door, tufts, h3].map(String).join();
model("cl_wall", (o = {}) => {
const len = o.len ?? 2, h = o.h ?? 0.9, t = o.t ?? 0.12, sd = o.seed || 0, p = [B([0, 0, h / 2], [len / 2, t, h / 2], 0.01, "clStone")];
if (o.gate) door(p, 0, 0, 0.38, 0.22, 1.1, t, 0.17);
for (const x of o.niches || []) door(p, x, 0, 0.15, 0.085, 0.4, t, 0.13);
const x1 = o.fall === undefined ? len / 2 : len * (o.fall - 0.5);
for (let i = 0, x = x1; x < len / 2 - 0.02; i++, x += 0.25 + 0.15 * h3(i, sd, 5)) p.push(B([x + 0.5, 0, h], [0.5, t + 0.05, h * (0.12 + (0.5 * (x - x1)) / (len / 2 - x1))], 0, "clStone", { sub: true }));
tufts(p, -len / 2, x1, 0, h, sd);
return { prims: p, r: len / 2 + 0.3, h: h + 0.06, k: 1, detail: stone(sd) };
});
model("cl_house", (o = {}) => {
const w = 0.85, d = 0.6, t = 0.1, h = 0.62, g = 1.15, sd = o.seed || 0, a = Math.atan2(g - h, d), p = [B([0, 0, g / 2], [w, d, g / 2], 0.01, "clStone")];
const cut = (c, s, q) => p.push(B(c, s, 0, "clStone", Object.assign({ sub: true }, q)));
cut([0, 0, g / 2], [w - 2 * t, d - 2 * t, g]);
cut([0, 0, h + 0.5], [w - 2 * t, d + 0.1, 0.5]);
for (const s of [-1, 1]) cut([0, s * (d / 2 + 0.4 * Math.sin(a)), (g + h) / 2 + 0.4 * Math.cos(a)], [w + 0.1, 0.8, 0.4], { R: P.rot("x", -s * a) });
door(p, -0.12, d - t, 0.17, 0.12, 0.46, t);
cut([0, 0, 0.72], [w + 0.1, 0.09, 0.12]);
cut([w - 0.1, d, h + 0.02], [0.42, 2 * t + 0.05, 0.16]); cut([w, d, h], [0.22, 2 * t + 0.05, 0.34]);
tufts(p, 0.1 - w, 0.3, t - d, h, sd);
return { prims: p, r: 1.2, h: g + 0.05, k: 1, detail: stone(sd) };
});
model("cl_stone", (o = {}) => {
const h = o.h ?? 1, sd = o.seed || 0, p = [B([0, 0, h / 2], [0.17, 0.09, h / 2], 0.04, "clGranite", { R: P.rot("x", (h3(sd, 1, 9) - 0.5) * 0.2), disp: 0.05, df: 7 })];
for (let i = 0; i < 3; i++) { const a = i * 2.1 + sd; p.push(E([0.24 * Math.cos(a), 0.2 * Math.sin(a), 0.02], [0.08, 0.07, 0.05], "clShore")); }
return { prims: p, r: 0.4, h: h + 0.06, k: 1, detail: (x, y, z, m, nx, ny, nz) => (m === "clGranite" && (nz > 0.5 || h3(Math.floor(x * 14), Math.floor(z * 14), sd) < 0.1 + 0.3 * (z / h)) ? "clLichen" : m) };
});
model("cl_cairn", (o = {}) => {
const sd = o.seed || 0, p = [];
let z = 0;
for (let i = 0; i < 6; i++) {
const r = 0.27 * (1 - i / 7) + 0.03, hz = 0.05 + 0.02 * h3(i, sd, 11);
p.push(E([(h3(i, sd, 12) - 0.5) * 0.06, (h3(i, sd, 13) - 0.5) * 0.05, z + hz], [r, r * 0.85, hz], ["clGranite", "clStone2", "clShore"][i % 3]));
z += hz * 1.7;
}
const c = 1 / 32;
p.push(C([c, c, z - 0.1], [c, c, z + 0.62], 0.035, 0.035, "clGraniteDk"), B([c + 0.17, c, z + 0.5], [0.14, 0.03, 0.1], 0.01, "clWeave"), B([c + 0.17, c, z + 0.5], [0.141, 0.031, 0.03], 0, "clWeave2"));
return { prims: p, r: 0.4, h: z + 0.68, k: 1 };
});
model("cl_tree", (o = {}) => {
const sd = o.seed || 0, h = (i, s) => h3(i, sd, s), b = [0.08, -0.04, 0.42], p = [C([-0.05, 0.03, -0.1], [-0.05, 0.03, 0.12], 0.13, 0.1, "clBark"), C([-0.05, 0.03, 0.12], b, 0.1, 0.085, "clBark")];
for (let i = 0; i < 4; i++) {
const a = i * 1.6 + sd * 2 + h(i, 21) * 0.7, r = 0.3 + 0.16 * h(i, 22), z = 0.78 + 0.16 * i + 0.1 * h(i, 23), e = [r * Math.cos(a), r * Math.sin(a), z], m = [b[0] * 0.5 + e[0] * 0.7, b[1] * 0.5 + e[1] * 0.7, 0.35 * b[2] + 0.55 * z], w = 0.27 + 0.07 * h(i, 24);
p.push(C(b, m, 0.065, 0.05, "clBark"), C(m, e, 0.05, 0.03, "clBark"), E([e[0], e[1], z + 0.06], [w, w * 0.92, 0.15], "clLeaf"));
for (let k = 0; k < 3; k++) { const c = a + k * 2.1 + h(k, i + 25); p.push(E([e[0] + 0.19 * Math.cos(c), e[1] + 0.19 * Math.sin(c), z + 0.05 + 0.08 * h(k, i + 29)], [0.15, 0.15, 0.11], "clLeaf")); }
}
return {
prims: p, r: 0.85, h: 1.6, k: 1,
detail: (x, y, z, m, nx, ny, nz) => (m === "clBark" ? (h3(Math.floor(z * 24), Math.floor(Math.atan2(y, x) * 2), sd) < 0.3 ? "clBarkLo" : m) : h3(Math.floor(x * 16), Math.floor(y * 16), Math.floor(z * 16) + sd) < (nz > 0.3 ? 0.34 : 0.12) ? "clTurfLo" : m),
};
});
const [WX, WY] = ME.WIND_DIR0 || [0.85, -0.527], lay = (o, [x, y, z]) => { const q = Math.round((o.t || 0) * 3) / 2; return [x + q * z * WX, y + q * z * WY, z * (1 - 0.6 * q)]; };
model("cl_ichu", (o = {}) => {
const sd = o.seed || 0, n = 30, p = [];
for (let i = 0; i < n; i++) {
const a = i * 2.4 + sd, k = Math.sqrt((i + 0.5) / n), H = 0.66 - 0.3 * k * k + 0.12 * h3(i, sd, 31), at = (r, z) => lay(o, [r * k * Math.cos(a), r * k * Math.sin(a), z]), m = at(0.22, H * 0.62);
p.push(C(at(0.11, 0), m, 0.03, 0.026, i % 6 ? "clIchu" : "clTurfLo"), C(m, at(0.4, H * (1 - 0.22 * k)), 0.026, 0.016, i % 4 ? "clIchuHi" : "clIchu"));
}
return { prims: p, r: 1.05, h: 0.8, k: 1 };
});
model("cl_cushion", (o = {}) => {
const sd = o.seed || 0, s = o.s ?? 1, p = [E([0, 0, 0], [0.3 * s, 0.27 * s, 0.22 * s], "clCushion")];
for (let i = 0; i < 6; i++) { const a = i * 1.05 + sd, q = 0.7 + 0.5 * h3(i, sd, 32); p.push(E([0.22 * s * Math.cos(a), 0.2 * s * Math.sin(a), 0.02], [0.15 * s * q, 0.14 * s * q, 0.14 * s * q], "clCushion")); }
return { prims: p, r: 0.5 * s, h: 0.26 * s, k: 1, detail: (x, y, z) => { const q = h3(Math.floor(x * 20), Math.floor(y * 20), Math.floor(z * 20) + sd); return q < 0.25 ? "clCushionLo" : q > 0.97 ? "clLichen" : "clCushion"; } };
});
model("cl_rock", (o = {}) => {
const sd = o.seed || 0, s = o.s ?? 1, q = (c, r, m) => E(c.map((v) => v * s), r.map((v) => v * s), m, { disp: 0.09 * s, df: 5 / s }), a = sd * 2.3;
return {
prims: [q([0, 0, 0.16], [0.36, 0.3, 0.27], "clGranite"), q([0.32 * Math.cos(a), 0.3 * Math.sin(a), 0.06], [0.19, 0.17, 0.15], "clGranite"), q([0.3 * Math.cos(a + 1.5), 0.32 * Math.sin(a + 1.5), 0.02], [0.1, 0.09, 0.08], "clShore")],
r: 0.62 * s, h: 0.5 * s, k: 1,
detail: (x, y, z, m, nx, ny, nz) => (z < 0.07 && h3(Math.floor(x * 12), Math.floor(y * 12), sd) < 0.6 ? "clTurfLo" : nz > 0.3 && P.noise(x * 8, y * 8, sd, 9) + 0.2 * h3(Math.floor(x * 20), Math.floor(y * 20), sd) > 0.72 ? "clLichen" : m),
};
});
model("cl_step", (o = {}) => {
const sd = o.seed || 0, q = (x, y, r) => Y([x, y, -0.16], r, 0.07, "clPale", { round: 0.02, disp: 0.02, df: 7 });
return { prims: sd ? [q(0.05, -0.25, 0.2), q(-0.04, -0.22, 0.18), q(-0.06, 0.24, 0.21)] : [q(-0.06, 0.02, 0.25), q(0.09, -0.03, 0.24), q(0.27, 0.34, 0.08)], r: 0.52, h: 0.02, k: 1, detail: (x, y, z, m, nx, ny, nz) => (nz < 0.5 ? "clGranite" : h3(Math.floor(x * 14), Math.floor(y * 14), sd) < 0.14 ? "clShore" : m) };
});
model("cl_rim", (o = {}) => {
const sd = o.seed || 0, p = [];
for (let i = 0; i < 8; i++) { const a = h3(i, sd, 41), s = 0.07 + 0.05 * h3(i, sd, 42); p.push(E([0.32 - 0.07 * a, -0.45 + i * 0.129, 0.02 - 0.05 * a], [s * 1.1, s * 1.05, s * 0.8], ["clPale", "clShore", "clPale", "clStone2"][i & 3], { disp: 0.02, df: 9 })); }
return { prims: p, r: 0.66, h: 0.14, k: 1 };
});
const flow = (x, y, z, m, nx, ny, nz) => {
if (m === "clPool") return P.noise((x + y) * 7, (x - y) * 1.2, 0, 9) > 0.76 ? "clSnow" : m;
if (m !== "clFall") return m;
const u = Math.abs(nx) > Math.abs(ny) ? y : x, a = P.noise(u * 11, z * 0.6, 0, 61) * 0.6 + P.noise(u * 25, z * 1.2, 0, 63) * 0.4;
return nz > 0.5 || a > 0.56 ? "clSnow" : a < 0.42 ? "clPool" : m;
};
SHARED += flow;
model("cl_spring", () => {
const T = 2, wall = stone(9), p = [
B([0, -0.43, T + 0.76], [0.42, 0.08, 0.8], 0.01, "clStone"), B([0, -0.36, T + 0.7], [0.2, 0.08, 0.66], 0, "clStone", { sub: true, subm: "clGraniteDk" }),
B([0, -0.35, T + 0.62], [0.16, 0.05, 0.64], 0, "clFall"), E([0, -0.33, T + 1.25], [0.17, 0.08, 0.06], "clFall"), B([0, -0.35, T + 1.43], [0.3, 0.09, 0.07], 0.01, "clStone2"),
B([-0.08, 0.02, T + 0.02], [0.41, 0.36, 0.05], 0, "clPool"), B([-0.54, 0.02, T / 2 + 0.03], [0.05, 0.34, T / 2 + 0.04], 0, "clFall"),
];
for (const s of [-1, 1]) p.push(B([s * 0.24, -0.35, T + 0.7], [0.05, 0.09, 0.7], 0, "clStone2", { R: P.rot("y", -s * 0.07) }));
for (let i = 0; i < 9; i++) p.push(E(i < 4 ? [0.41, -0.27 + i * 0.19, T] : [0.36 - (i - 4) * 0.2, 0.41, T], [0.11, 0.1, 0.1 + 0.05 * h3(i, 2, 45)], ["clStone2", "clPale", "clGranite"][i % 3], { disp: 0.02, df: 9 }));
for (let i = 0; i < 9; i++) p.push(E(i < 3 ? [-0.13 + i * 0.13, -0.27, T + 0.07] : [-0.62, -0.3 + (i - 3) * 0.13, 0.02], [0.08, 0.08, 0.05 + 0.04 * h3(i, 3, 45)], "clSnow", { disp: 0.02, df: 9 }));
return { prims: p, r: 0.85, h: T + 1.6, k: 1, detail: (x, y, z, m, nx, ny, nz) => (m === "clStone" ? wall : flow)(x, y, z, m, nx, ny, nz) };
});
model("cl_pool", () => ({ prims: [B([0, 0, -0.04], [1.5, 0.5, 0.26], 0, "clPool")], r: 1.6, h: 0.24, k: 1, detail: flow }));
model("cl_weft", (o = {}) => {
const D = 0.45, Y0 = 1.34, X = 1.29, p = [B([0, 0, D - 0.01], [1.5, 0.95, 0.05], 0.01, "clWeave"), E([0, 0, D - 0.36], [1.46, 0.9, 0.34], "clWeave2")];
const rope = (at, n) => { for (let i = 0; i < n; i++) p.push(C(at(i), at(i + 1), 0.032, 0.032, "clIchu")); };
for (const x of [-X, X]) p.push(C([x, -1.44, D - 0.12], [x, 1.44, D - 0.12], 0.075, 0.075, "clBark"));
for (const [x, y] of [[-X, -Y0], [X, -Y0], [X, Y0]]) p.push(C([x, y, D - 0.3], [x, y, D + 0.6], 0.075, 0.062, "clBark"), B([x, y, D + 0.58], [0.07, 0.07, 0.05], 0.02, "clWeave2"));
for (const s of [-1, 1]) {
p.push(C([s < 0 ? -X : -0.8 * X, s * Y0, D], [X, s * Y0, D], 0.035, 0.035, "clIchu"), C([-1.48, s * 0.95, D + 0.01], [1.48, s * 0.95, D + 0.01], 0.04, 0.04, "clIchu"));
for (let i = 1; i < 10; i++) { const x = -X + i * X / 5; p.push(C([x, s * Y0, D], [x + (i & 1 ? 0.1 : -0.1), s * 0.93, D], 0.03, 0.03, "clIchu2")); }
}
const at = (i) => [-X + i * X / 5, -Y0, D + 0.28 + 0.24 * (i / 5 - 1) ** 2];
rope(at, 10);
for (let i = 1; i < 10; i++) { const a = at(i); p.push(C(a, [a[0] + (i & 1 ? 0.09 : -0.09), a[1], D], 0.026, 0.026, "clIchu2")); }
rope((i) => [X - i * 0.09, Y0, D + 0.5 * (1 - i / 3) ** 1.4], 3);
for (const [s, a, b] of o.open || []) {
p.push(B([(a + b) / 2, s * 0.92, D - 0.18], [(b - a) / 2, 0.03, 0.2], 0.01, "clWeave"));
for (let x = a + 0.08, i = 0; x < b; x += 0.15, i++) p.push(C([x, s * 0.92, 0.08], [x, s * 0.94, -0.17 - 0.12 * h3(i, s, 33)], 0.045, 0.03, ["clWeave", "clIchu", "clWeave2"][i % 3]));
}
return {
prims: p, r: 2.1, h: D + 0.7, k: 1,
detail: (x, y, z, m, nx, ny, nz) => {
if (m !== "clWeave" || z < 0.02) return m;
const q = (v) => Math.floor(v * 16 + 0.5), up = nz > 0.5, v = Math.abs(up ? q(y) : q(z - 0.25)), X = q(x), lo = (X + q(y)) & 1 ? "clWeaveLo" : m;
if (up && v > 8) { const e = Math.abs(((X % 6) + 6) % 6 - 3) + Math.abs(v - 11); return v > 13 ? "clWeave2" : !e ? "clSnow" : e === 1 ? "clIchu" : e === 3 ? "clWeave2" : lo; }
const d = Math.abs(((X % 10) + 10) % 10 - 5) + v;
return up && v > 5 ? (v === 6 ? "clIchu" : "clWeave2") : !up && v > 2 ? "clWeave2" : d < 2 ? "clSnow" : d < 4 ? "clWeave2" : d === 5 ? "clIchu" : lo;
},
};
});
const thread = (p, f, n, r) => { for (let i = 0; i < n; i++) p.push(C(f(i / n), f((i + 1) / n), r, r, "clSnow")); };
model("cl_loom", () => {
const Y1 = 1.28, T = 2.6, c = 1 / 32, W = [[0, -7, 46], [2, 13, 46], [5, -12, 4], [5, 14, 3], [-26, -3, 45]];
const p = [B([-0.06, -0.55, 0], [0.42, 1, 0.05], 0.01, "clStone2"), Y([0.3, 0.1, 0.14], 0.17, 0.13, "clIchu"), E([0.3, 0.1, 0.3], [0.16, 0.16, 0.12], "clSnow", { disp: 0.05, df: 9 }), B([c, 0, 0.78], [0.045, 1.1, 0.42], 0, "clWeave")];
for (const y of [-Y1, Y1]) p.push(C([0, y, -0.1], [0, y, T + 0.22], 0.11, 0.095, "clBark"), B([0, y, T + 0.27], [0.13, 0.13, 0.07], 0.02, "clWeave2"), C([-0.42, y, -0.05], [0, y, 1.25], 0.07, 0.06, "clBark"), B([0, y, 0.06], [0.17, 0.17, 0.07], 0.01, "clStone2"));
for (const [z, l, r] of [[T, 0.32, 0.085], [0.32, 0.2, 0.075]]) p.push(C([0, -Y1 - l, z], [0, Y1 + l, z], r, r, "clBark"));
p.push(C([3 * c, -Y1, 47 * c], [3 * c, Y1, 47 * c], 0.04, 0.04, "clIchu"));
for (let i = 0; i < 12; i++) p.push(B([c, (i - 5.5) * 0.1875, 1.5], [0.03, 0.06, 1.1], 0, "clSnow"));
for (let i = 0; i < 7; i++) p.push(C([0, i * 0.35 - 1.1, T], [0, i * 0.35 - 1, T], 0.115, 0.115, "clIchu"), E([0, i * 0.35 - 0.88, T + 0.1], [0.13, 0.15, 0.1], "clSnow", { disp: 0.05, df: 9 }));
for (const [y, k] of [[-0.9, 0.1], [-0.4, -0.05], [0.1, 0.05], [0.6, 0.12]]) thread(p, (t) => [1.5 * t - 1.5, (y + 0.5) * (1 + t) / 2 - 0.5, 2.2 + 0.45 * t - k * Math.sin(t * 3.1)], 5, 0.045);
for (const w of W) { const [x, y, z] = w.map((v) => v / 16); p.push(E([x, y, z], [0.2, 0.2, 0.2], "clWisp"), C([x, y, z + 0.15], [x, y - 0.03, z + 0.32], 0.06, 0.03, "clWisp")); }
return {
prims: p, r: 1.85, h: 3.25, k: 1,
detail: (x, y, z, m) => {
if (m === "clWeave") { const k = Math.floor((z - 0.36) * 16); return k < 1 || (k > 7 && k < 11) ? "clWeave2" : k === 4 || k === 7 ? "clIchu" : k > 4 && k < 7 ? "clIndigo" : k < 4 && (Math.floor(y * 16) + k) & 1 ? "clWeaveLo" : m; }
const [i, j, k] = [x, y, z].map((v) => Math.floor(v * 16));
return m === "clWisp" && W.some(([a, b, c]) => (k - c) >> 1 === 0 && (i - a) * (j - b) === 0 && i - a + j - b === 2) ? "clJoint" : m;
},
};
});
model("cl_skein", () => {
const p = [];
for (let i = 0; i < 4; i++) thread(p, (t) => [0.05 - 0.15 * t, i * 0.06 - 0.95 + t * (0.9 + 0.32 * i), 1.35 - t * (1.25 - 0.33 * i) - 0.16 * Math.sin(t * 6.5 + i / 2) * t], 8, 0.05);
return { prims: p, r: 1.25, h: 1.45, k: 1 };
});
const blades = (p, x, y, n, h, sd) => { p.push(B([x, y, 0.025], [0.065, 0.03, 0.03], 0, "clCushionLo")); for (let i = 0; i < n; i++) { const b = h * (0.55 + 0.45 * h3(i, sd, 51)) / 2; p.push(B([x + (i - (n - 1) / 2) * 0.045 + (h3(i, sd, 52) - 0.5) * 0.02, y + (h3(i, sd, 53) - 0.5) * 0.05, b], [0.011, 0.011, b], 0, ["clCushion", "clIchuHi", "clTurf"][(i + sd) % 3])); } };
SHARED += blades;
model("cl_quinoa", (o = {}) => {
const sd = o.seed || 0, p = [];
for (let i = 0; i < 12; i++) {
const x = ((i % 4) - 1.5) * 0.23 + (h3(i, sd, 54) - 0.5) * 0.07, y = (Math.floor(i / 4) - 1) * 0.3, h = 0.34 + 0.12 * h3(i, sd, 55), m = h3(i, sd, 56) < 0.55 ? "clQuinoa" : "clLichen";
p.push(C([x, y, -0.05], [x, y, h], 0.025, 0.02, "clCushionLo"), E([x, y, 0.1], [0.08, 0.08, 0.06], "clCushion"), E([x, y, h], [0.055, 0.055, 0.12], m), E([x + 0.03, y, h - 0.08], [0.06, 0.05, 0.06], m));
}
return { prims: p, r: 0.62, h: 0.6, k: 1 };
});
model("cl_potato", (o = {}) => {
const sd = o.seed || 0, p = [];
for (let j = -1; j < 2; j++) {
p.push(B([0, j * 0.29, 0.02], [0.44, 0.1, 0.05], 0, "clEarth"));
for (let i = 0; i < 4; i++) {
const x = (i - 1.5) * 0.22, y = j * 0.29, t = 0.1 + 0.04 * h3(i, j + 5, sd);
p.push(B([x, y, t], [0.07, 0.065, 0.05], 0, i + j & 1 ? "clCushionLo" : "clCushion"));
if (h3(i, j + 9, sd) < 0.3) p.push(B([x, y, t + 0.06], [0.025, 0.025, 0.02], 0, "clSnow"));
}
}
return { prims: p, r: 0.6, h: 0.24, k: 1 };
});
model("cl_edge", (o = {}) => {
const sd = o.seed || 0, p = [];
for (let i = 0, x = -0.5; i < 4; i++) { const w = [0.29, 0.22, 0.27, 0.22][(i + sd) & 3], z = 0.05 + 0.04 * h3(i, sd, 57); if (h3(i, sd, 58) > 0.12) p.push(B([x + w / 2, 0.42 - 0.02 * h3(i, sd, 59), z - 0.02], [w / 2 - 0.012, 0.065, z], 0, ["clPale", "clStone2", "clGranite"][Math.floor(3 * h3(i, sd, 60))])); x += w; }
return { prims: p, r: 0.75, h: 0.16, k: 1 };
});
model("cl_rubble", (o = {}) => {
const sd = o.seed || 0, p = [];
for (let i = 0; i < 7; i++) { const s = 0.05 + 0.07 * h3(i, sd, 61); p.push(B([-0.4 + i * 0.13, -0.4 + 0.3 * h3(i, sd, 62) ** 2, s * 0.6], [s * 1.2, s, s * 0.8], 0.02, ["clGranite", "clStone2", "clPale"][i % 3])); }
blades(p, 0.1, -0.3, 4, 0.16, sd); blades(p, -0.3, -0.2, 3, 0.13, sd + 9);
return { prims: p, r: 0.72, h: 0.2, k: 1 };
});
model("cl_slab", (o = {}) => {
const sd = o.seed || 0, p = [];
[[-0.27, -0.2, 0.17, 0.14], [0.12, -0.24, 0.19, 0.1], [-0.2, 0.12, 0.2, 0.15], [0.2, 0.05, 0.16, 0.16], [0.1, 0.33, 0.2, 0.09]].forEach(([x, y, a, b], i) => p.push(B([x, y, 0.01 + 0.03 * h3(i, sd, 63)], [a, b, 0.035], 0, i & 1 ? "clStone" : "clStone2")));
blades(p, -0.02, -0.07, 4, 0.13, sd); blades(p, 0.3, 0.24, 3, 0.12, sd + 3);
return { prims: p, r: 0.7, h: 0.15, k: 1 };
});
model("cl_drift", (o = {}) => {
const sd = o.seed || 0, p = [];
for (let i = 0; i < 4; i++) { const w = 0.1 + 0.07 * h3(i, sd, 64); p.push(E([-0.36 + i * 0.24, -0.42 + 0.06 * h3(i, sd, 65), 0], [0.17, w, 0.08 + 0.05 * (i & 1)], "clSnow")); }
return { prims: p, r: 0.75, h: 0.16, k: 1 };
});
model("cl_worn", (o = {}) => {
const q = o.seed ? -1 : 1, p = [B([-0.24 * q, 0.46, -0.03], [0.19, 0.05, 0.05], 0, "clCushionLo"), B([-0.3 * q, 0.38, 0], [0.11, 0.06, 0.02], 0, "clCushion"), B([0.2 * q, 0.22, 0], [0.15, 0.1, 0.013], 0, "clLichen"), B([0.1 * q, 0.1, 0], [0.09, 0.07, 0.013], 0, "clLichen"), B([-0.2 * q, -0.1, 0], [0.16, 0.12, 0.013], 0, "clPale")];
blades(p, -0.32 * q, 0.38, 3, 0.18, o.seed ? 4 : 1);
return { prims: p, r: 0.7, h: 0.2, k: 1 };
});
model("cl_pile", (o = {}) => { const sd = o.seed || 0, p = []; for (let i = 0, z = 0; i < 5; i++, z += 0.075) { const r = 0.17 - 0.026 * i; p.push(Y([(h3(i, sd, 66) - 0.5) * 0.05, (h3(i, sd, 67) - 0.5) * 0.05, z + 0.03], r, 0.036, ["clGranite", "clPale", "clStone2"][i % 3])); } return { prims: p, r: 0.3, h: 0.42, k: 1 }; });
model("cl_pots", () => {
const p = [];
for (const [x, y, s] of [[-0.12, -0.12, 1.15], [0.2, -0.02, 0.8], [-0.05, 0.24, 0.7]]) p.push(E([x, y, 0.13 * s], [0.13 * s, 0.13 * s, 0.14 * s], "clBark"), Y([x, y, 0.13 * s], 0.135 * s, 0.018, "clIchuHi"), Y([x, y, 0.28 * s], 0.06 * s, 0.04 * s, "clBark"), Y([x, y, 0.32 * s], 0.085 * s, 0.016, "clEarth"));
return { prims: p, r: 0.45, h: 0.4, k: 1 };
});
const llama = (p, w, z, m2) => {
p.push(E([-0.06, 0, z + 0.19], [0.3, 0.2, 0.2], w), E([-0.09, 0, z + 0.22], [0.18, 0.21, 0.2], "clWeave"), C([0.17, 0, z + 0.24], [0.23, 0, z + 0.62], 0.085, 0.068, w), E([0.29, 0, z + 0.64], [0.12, 0.075, 0.075], w), E([-0.36, 0, z + 0.25], [0.06, 0.05, 0.07], w));
for (const y of [-0.04, 0.04]) p.push(C([0.22, y, z + 0.67], [0.21, y * 1.3, z + 0.79], 0.022, 0.014, w));
return (x, y, h, m) => (m === "clWeave" ? ["clWeave", m2, "clWeave", "clIndigo"][Math.floor((x + 1) * 16) & 3] : m === w && x > 0.31 && x < 0.35 && h > z + 0.65 && Math.abs(y) > 0.035 ? "clJoint" : m);
};
model("cl_pen", () => {
const p = [];
for (let i = 0; i < 26; i++) { const a = 0.45 + (i % 13) * 0.45, u = i > 12; if (u && (h3(i, 1, 68) < 0.2 || Math.cos(a) + Math.sin(a) > 0.2)) continue; p.push(E([0.58 * Math.cos(a + u * 0.2), 0.58 * Math.sin(a + u * 0.2), u ? 0.19 : 0.06], [0.13, 0.13, 0.1], ["clGranite", "clStone2", "clPale"][i % 3], { disp: 0.02, df: 8 })); }
const detail = llama(p, "clWisp", 0, "clWeave2");
return { prims: p, r: 0.74, h: 0.84, k: 1, detail };
});
const HUES = ["clWeaveHi", "clWeave2Hi", "clSnow", "clTarnHi", "clIchuHi"];
const cloth = (p, x, y, z, n, l, w, drop, hue, wave) => {
for (let i = 0, u = 0, v = 0; i < n; i++) {
const a = drop + wave * Math.sin(i * 1.5 + drop * 9), c = Math.cos(a) * l, s = -Math.sin(a) * l, at = (r, k) => [x + r * WX, y + r * WY, z + k];
for (let q = -w; q <= w + 0.01; q += 0.055) { const r = u + q * Math.sin(a), k = v + q * Math.cos(a); p.push(C(at(r, k), at(r + c, k + s), 0.03, 0.03, HUES[hue(i)])); }
u += c; v += s;
}
}, FLY = [1.5, 0.75, 0.16, 0.24], pose = (o) => (o.t || 0) * 4, pole = (p, x, y, h) => p.push(C([x, y, -0.05], [x, y, h], 0.05, 0.04, "clBark"), E([x, y, h + 0.04], [0.07, 0.07, 0.07], "clWeave2"));
model("cl_banner", (o = {}) => {
const k = pose(o), p = [];
pole(p, 0, 0, 1.65); cloth(p, 0.07, 0, 1.47, 7, 0.16, 0.11, FLY[k], (i) => (i + (o.seed ? 2 : 0)) % 4, [0, 0, 0.4, -0.4][k]);
return { prims: p, r: 1.35, h: 1.78, k: 1 };
});
model("cl_flags", (o = {}) => {
const k = pose(o), p = [], at = (i) => [0, -1.8 + i * 0.3, 1.1 - 0.28 * (1 - ((i - 6) / 6) ** 2)];
for (const y of [-1.8, 1.8]) pole(p, 0, y, 1.15);
for (let i = 0; i < 12; i++) { p.push(C(at(i), at(i + 1), 0.022, 0.022, "clIchu")); if (i) cloth(p, ...at(i), 3, 0.12, 0.08, FLY[k], () => i % 5, k > 1 ? 0.3 : 0); }
return { prims: p, r: 2.2, h: 1.3, k: 1 };
});
model("cl_llama", (o = {}) => {
const w = o.seed ? "clBarkHi" : "clSnow", p = [], detail = llama(p, w, 0.27, "clIchuHi");
p.push(E([-0.07, 0, 0.51], [0.22, 0.215, 0.2], "clWeaveHi"));
for (const x of [-0.25, 0.12]) for (const y of [-0.09, 0.09]) p.push(C([x, y, 0.4], [x, y, 0], 0.055, 0.045, w));
if (o.t) for (const i of [0, 1, 2]) p.push(E([0.52 + i * 0.15, 0, 0.88 + i * 0.03], [0.09, 0.04 + i * 0.02, 0.04 + i * 0.02], "clSnow"));
return { prims: p, r: 0.95, h: 1.1, k: 1, detail: (x, y, z, m) => (m === "clWeaveHi" ? [m, "clIchuHi", m, "clTarnHi"][Math.floor((x + 1) * 14) & 3] : detail(x, y, z, m)) };
});
model("cl_bush", (o = {}) => {
const p = [C([0, 0, -0.05], lay(o, [0, 0, 0.35]), 0.05, 0.04, "clBark")];
for (let i = 0; i < 15; i++) { const a = i * 2.4, z = 0.16 + i * 0.04, r = 0.2 * Math.sin(0.5 + i * 0.16); p.push(E(lay(o, [r * Math.cos(a), r * Math.sin(a), z]), [0.13, 0.13, 0.1], "clCushion")); }
return { prims: p, r: 1.05, h: 0.86, k: 1, detail: (x, y, z, m) => (m !== "clBark" && h3(Math.floor(x * 18), Math.floor(y * 18), Math.floor(z * 18)) < 0.4 ? "clCushionLo" : m) };
});
model("cl_blow", () => {
const p = [];
for (let i = 0; i < 70; i++) { const a = h3(i, 1, 66) * 3 - 1.5, c = h3(i, 2, 66) * 0.9 - 0.45, at = (s) => [(a + s) * WX - c * WY, (a + s) * WY + c * WX, 0.06 + 0.3 * h3(i, 3, 66)]; p.push(C(at(-0.17), at(0.17), 0.03, 0.03, "clSnow")); }
return { prims: p, r: 1.8, h: 0.42, k: 1 };
});
CT.flipbookFrames = Object.assign(CT.flipbookFrames || {}, { cl_banner: 4, cl_flags: 4, cl_llama: 2, cl_bush: 3, cl_ichu: 3 });
const SP = ME.Sim && ME.Sim.prototype, drawAll = SP && SP.update;
if (SP) SP.update = function (t, o, wind) {
let b = 0;
for (const s of this.MB.statics) if (/cl_(ban|fla|lla|bl|bu|ic)/.test(s.place.name)) {
const p = s.place, blow = p.name === "cl_blow", [X, Y] = blow ? CT.blows[b++] : [p.X, p.Y], G = (ago) => (wind ? ME.gust(X, Y, t - ago, ...wind) : 0) + (CT.gustPush || 0), g = Math.max(G(0), G(0.7), G(1.4));
let k = g < 0.3 ? 0 : g < 0.36 ? 1 : 2 + (Math.floor(t * 6 + X) & 1);
if (/_[bi][uc]/.test(p.name)) k = Math.min(k, 2);
if (blow) {
const f = (t / 1.5 + X * 0.7) % 1;
s.hidden = G(f * 1.5) < 0.36; p.X = X + f * 3.3 * WX; p.Y = Y + f * 3.3 * WY;
} else if (p.name === "cl_llama") {
let u = 0;
for (let i = t * 10 % 1 - 12; i < 25; i++) u = Math.max(u, Math.min(1, (G(i / 10) - 0.3) * 6) * (i < 0 ? 1 + i / 12 : 1 - i / 25));
p.rot = (Math.atan2(WY, WX) + (2 + (X * 0.7) % 2) * (1 - u)) * 2 / Math.PI;
k = Math.floor(t * 0.7 + X) & 1;
}
s.phase = (k + 0.5) / s.frames.length + 1 - (t * 1.1) % 1;
}
return drawAll.apply(this, arguments);
};
CT.sunShadeHalf = (CT.sunShadeHalf || []).concat("clLeaf");
CT.sway = Object.assign(CT.sway || {}, { cl_tree: [0.04, 0.01, 2.1], cl_ichu: [0.2, 0.08, 3.6], cl_bush: [0.2, 0.06, 3.1] });
const WATER = { water: ["#2ec4c6", 6, 0.14, 0.8] };
CT.mapLight = Object.assign(CT.mapLight || {}, {
cloudloom: {
L: [0.73, -0.3, 0.61],
light: null,
look: {
sunCol: [1.0, 0.95, 0.86], ambCol: [0.74, 0.84, 1.0], amb: 0.3, shade: 0.12, pool: 0.3, fleckK: 0, shaftK: 0.1, mottle: 0, haze: 0.04, vignette: 0.3, windK: 0.8,
backdrop: "void", skyTop: [0.07, 0.19, 0.52], skyLow: [0.78, 0.85, 0.92], mist: [0.88, 0.91, 0.95], horizon: 0.58, clouds: 0, islets: 0,
jarSky: true,
},
get ramps() {
const base = (window.STYLES || []).find((s) => s.id === "mf-valley");
return Object.assign({}, base && base.ramps, WATER);
},
},
});
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}
try{
ME.pack("cloudloom", function () {
const ME = window.ME, CT = (ME.content = ME.content || {});
CT.maps = CT.maps || {};
const W = 32, H = 32, C = 15.5, R = 16.5, STEP = 0.25;
const z = [], bot = [], kind = [];
for (let y = 0; y < H; y++) { z.push(Array(W).fill(null)); bot.push(Array(W).fill(-3)); kind.push(Array(W).fill(".")); }
const tier = (m) => (m <= 14 ? 7 : m <= 18 ? 5 : m <= 21 ? 4 : m <= 25 ? 2 : 0);
const set = (x, y, zz, k) => { z[y][x] = zz; if (k) kind[y][x] = k; };
const glass = (x, y) => R + 0.7 - Math.hypot(x + 0.5 - C, y + 0.5 - C), inside = (x, y) => glass(x, y) >= 0 && Math.max(x, y) < 30;
const crosses = (x, y) => Math.hypot(Math.abs(x + 0.5 - C) + 0.5, Math.abs(y + 0.5 - C) + 0.5) > R + 0.35;
const isBack = (x, y) => Math.min(x, y) < (Math.max(x, y) <= 14 ? 10 : 6);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const m = Math.max(x, y);
if (inside(x, y) && !isBack(x, y)) set(x, y, m <= 12 ? 8 : tier(m), m <= 14 ? "c" : m <= 18 ? "u" : m <= 21 ? "t" : m <= 25 ? "p" : "s");
}
for (let y = 15; y < H; y++) for (let x = 15; x < W; x++) if (z[y][x] !== null && Math.abs(x - y) <= 1) set(x, y, tier(Math.max(x, y)) - 2, x === 25 && y === 26 ? "x" : "q");
for (let y = 13; y <= 18; y++) for (let x = 27; x <= 29; x++) if (!(x === 28 && y === 18)) kind[y][x] = x === 28 ? "f" : "w";
for (let y = 26; y <= 28; y++) for (let x = 23; x <= 25; x++) if (!"xq".includes(kind[y][x])) kind[y][x] = "w";
for (let x = 15; x <= 17; x++) { set(x, 16, 5, "d"); bot[16][x] = 4.5; }
const tread = new Set(), stair = (cells) => cells.forEach(([x, y, zz]) => { set(x, y, zz); tread.add(y * W + x); });
const run = (a, b) => { const o = []; for (let i = a; a <= b ? i <= b : i >= b; i += a <= b ? 1 : -1) o.push(i); return o; };
stair(run(20, 13).map((y) => [26, y, STEP * (21 - y)]));
stair(run(15, 8).map((y) => [22, y, 2 + STEP * (16 - y)]));
stair(run(13, 16).map((y) => [19, y, 4 + STEP * (y - 12)]));
stair([[13, 18], [12, 18], [12, 17], [12, 16], [12, 15], [13, 15], [14, 15]].map(([x, y], i) => [x, y, 5 + STEP * (i + 1)]));
stair(run(20, 13).map((x) => [x, 26, STEP * (21 - x)]));
stair(run(15, 8).map((x) => [x, 22, 2 + STEP * (16 - x)]));
stair(run(13, 16).map((x) => [x, 19, 4 + STEP * (x - 12)]));
const plots = [];
const col = (x, y0, y1) => { for (let y = y0; y <= y1; y++) plots.push([x, y]); };
const row = (y, x0, x1) => { for (let x = x0; x <= x1; x++) plots.push([x, y]); };
for (const [x, y0, y1] of [[25, 14, 20], [21, 9, 15], [18, 8, 15], [14, 11, 13]]) { col(x, y0, y1); row(x, y0, y1); }
for (const [a, b] of [[23, 25], [19, 21], [16, 17]]) { row(7, a, b); col(7, a, b); }
col(27, 10, 11);
plots.push([27, 12], [29, 12], [27, 19], [29, 19]); col(22, 27, 28);
for (const [i, a, b] of [[16, 8, 9], [16, 11, 13], [15, 11, 13]]) { col(i, a, b); row(i, a, b); }
col(13, 16, 17);
const more = new Set();
for (const [y, ...xs] of [[7, 27], [8, 29], [9, 19, 27], [10, 19, 29], [11, 17, 29], [12, 25], [13, 20], [15, 6], [17, 11], [18, 7], [19, 8, 10, 11],
[20, 13], [21, 17, 25, 29], [22, 7, 27], [24, 14], [25, 12], [26, 10, 22], [27, 7, 9, 10, 13, 17, 18, 19, 20], [29, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]]) for (const x of xs) { plots.push([x, y]); more.add(y * W + x); }
for (const [x, y] of plots) if (z[y][x] !== null && kind[y][x] !== "w" && kind[y][x] !== "f") kind[y][x] = "b";
const st = (face, at) => ({ face, at, step: true });
const route = [
[[29, 9], [28, 9], [28, 21], [26, 21], [26, 13], [23, 13], [23, 16], [22, 16], [22, 8], [20, 8], [20, 12], [19, 12], [19, 16], [18, 16], [14, 16], [14, 18], [12, 18], [12, 15], [14, 15], [14, 14], [13, 14], [13, 13]],
[[9, 29], [9, 28], [21, 28], [21, 26], [13, 26], [13, 23], [16, 23], [16, 22], [8, 22], [8, 20], [12, 20], [12, 19], [16, 19], [16, 18], [14, 18], [12, 18], [12, 15], [14, 15], [14, 14], [13, 14], [13, 13]],
[[29, 9], [28, 9], [28, 6], [26, 6], st("+x", 26), [22, 6], st("+x", 22), [19, 6], st("+x", 19), [17, 6], [17, 10], [15, 10], st("+x", 15), [13, 10], [13, 13]],
[[9, 29], [9, 28], [6, 28], [6, 26], st("+y", 26), [6, 22], st("+y", 22), [6, 19], st("+y", 19), [6, 17], [10, 17], [10, 15], st("+y", 15), [10, 13], [13, 13]],
];
for (const r of route) {
const pts = r.filter(Array.isArray);
for (let i = 0; i + 1 < pts.length; i++) {
let [x, y] = pts[i];
const [x1, y1] = pts[i + 1];
for (;;) {
if (kind[y][x] !== "f" && kind[y][x] !== "d") kind[y][x] = tread.has(y * W + x) ? "a" : "r";
if (x === x1 && y === y1) break;
if (x !== x1) x += Math.sign(x1 - x); else y += Math.sign(y1 - y);
}
}
}
const hs = (i, k) => {
let v = Math.imul((i * 374761393 + k * 668265263) | 0, 1274126177);
v = Math.imul(v ^ (v >>> 13), 1103515245);
return ((v ^ (v >>> 16)) >>> 0) / 4294967296;
};
const vn = (X, Y, sd) => {
const ix = Math.floor(X), iy = Math.floor(Y), fx = X - ix, fy = Y - iy, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
const L = (i, j) => hs((i + 64) * 197 + (j + 64), sd);
const a = L(ix, iy) + (L(ix + 1, iy) - L(ix, iy)) * sx, b = L(ix, iy + 1) + (L(ix + 1, iy + 1) - L(ix, iy + 1)) * sx;
return a + (b - a) * sy;
};
const q = (v) => Math.round(v / STEP) * STEP, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), SD = 6840;
const back = [];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
if (!inside(x, y) || !isBack(x, y)) continue;
back.push([x, y]);
const o = Math.min(x, y), m = Math.max(x, y), e = Math.min(o, glass(x, y)), corner = m <= 14;
const n = (vn(x / 1.9, y / 1.9, SD) - 0.5) * 4.2 + (vn(x / 1.1, y / 1.1, SD + 1) - 0.5) * 1.2;
const P = 1.4 + 0.7 * vn(x / 4, y / 4, SD + 2), s = 1.2 + e * (corner ? 1.15 : 1) + n * Math.min(1, 0.6 + e / 4), t = s / P;
let v = P * Math.floor(t) + 0.6 * (vn(x / 1.5, y / 1.5, SD + 7) - 0.3);
if (corner) {
const cap = Math.min(10.5, 11 - 0.6 * (m - 9.5)), jag = (vn(x / 1.3, y / 1.3, SD + 3) - 0.5) * 2.2;
if (o >= 8) v = m === 14 && o === 9 ? 8.5 : clamp(cap + jag, 8.25, 10.75);
else v = Math.min(v, cap - 0.6 * (8 - o) + 0.4);
} else {
const T = tier(m), top = T + 1 - q(vn(x / 1.7, y / 1.7, SD + 4) * 0.9);
v = Math.min(v, top);
if (o === 5) v = Math.max(v, T);
}
z[y][x] = clamp(q(v), 0.25, 10.75);
}
const outOf = (x, y) => Math.min(x, y, glass(x, y));
back.sort((a, b) => outOf(a[0], a[1]) - outOf(b[0], b[1]));
for (const [x, y] of back) {
const o = Math.min(x, y), e = outOf(x, y);
if (e < 1 || crosses(x - 1, y) || crosses(x, y - 1) || crosses(x + 1, y) || crosses(x, y + 1)) z[y][x] = Math.min(z[y][x], 1.75);
if (o >= 8) continue;
let hi = -Infinity;
for (const [u, v] of [[x - 1, y], [x, y - 1]]) if (u >= 0 && v >= 0 && z[v][u] !== null && isBack(u, v) && outOf(u, v) < e) hi = Math.max(hi, z[v][u]);
if (hi > -Infinity) z[y][x] = Math.min(z[y][x], hi + 2.25);
}
const at = (x, y) => (x >= 0 && y >= 0 && x < W && y < H && isBack(x, y) ? z[y][x] : null);
for (let pass = 0, hit = 1; hit && pass < 60; pass++) {
hit = 0;
for (let T = 0; T < 2; T++) for (let a = 0; a < 15; a++) for (let b = 0, n = 0, was = 0; b < H; b++) {
const lo = T ? [b, a] : [a, b], hi = T ? [b, a + 1] : [a + 1, b], zl = at(...lo), zh = at(...hi), d = zl === null || zh === null ? 0 : zh - zl;
const s = Math.abs(d) >= 0.75 ? Math.sign(d) : 0;
n = s && s === was ? n + 1 : s ? 1 : 0; was = s;
if (n < 5) continue;
const c = b - 1 - (hs(a * 64 + b, 9 + pass) > 0.5 ? 1 : 0), A = T ? [c, a] : [a, c], B = T ? [c, a + 1] : [a + 1, c], up = z[A[1]][A[0]] > z[B[1]][B[0]] ? A : B, dn = up === A ? B : A;
if (hs(a * 64 + b, 40 + pass) > 0.5 && Math.min(...up) < 8 && Math.min(...up) !== 5) z[up[1]][up[0]] = z[dn[1]][dn[0]] + 0.5;
else z[dn[1]][dn[0]] = z[up[1]][up[0]] - 0.5;
hit = 1; n = 0; was = 0;
}
}
for (const [x, y] of back) {
const h = z[y][x], m = Math.max(x, y), a = vn(x / 2.1, y / 2.1, SD + 5), b = vn(x / 1.5, y / 1.5, SD + 6);
kind[y][x] = h >= 9.5 + (a - 0.5) * 1.4 ? "n" : h >= 7 + (a - 0.5) * 2 || (h >= 2.5 && b > 0.74) ? "k" : m > 25 ? (a > 0.5 ? "s" : "P") : h >= 4.5 ? "U" : a > 0.55 ? "P" : "T";
}
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (crosses(x, y)) { z[y][x] = null; kind[y][x] = "."; }
const props = [], ROCKS = [{ s: 0.8 }, { seed: 1, s: 0.55 }, { seed: 3, s: 0.7 }];
const puff = (x, y, s, i, f, rot, X = x + 0.5, Y = y + 0.5) => props.push(["es_cloud", { n: 9, seed: 60 + (i & 1), s }, x, y,
{ rot, dx: +(X - x - 0.5).toFixed(2), dy: +(Y - y - 0.5).toFixed(2), dz: +(f - (z[y][x] === null ? -4 : z[y][x])).toFixed(3) }]);
[
[[9.4, 0.6, -3.4], [11.2, 0.9, -3.5], [13.4, 1.2, -3.6], [15.9, 0.9, -3.5], [17.8, 1.2, -3.5], [20.2, 0.9, -3.5], [22, 0.6, -3.4],
[10.6, 0.6, -2.6], [12.5, 0.9, -2.5], [14.6, 0.9, -2.4], [18.6, 1.2, -2.7], [20.9, 0.6, -2.6], [13.5, 0.6, -1.5], [18, 0.6, -1.5]],
[[9, 0.6, -3.5], [10.9, 0.9, -3.4], [13, 0.9, -3.5], [15.2, 1.2, -3.6], [17.6, 0.9, -3.5], [19.6, 0.9, -3.4], [21.6, 0.6, -3.5],
[9.9, 0.6, -2.7], [11.8, 1.2, -2.6], [14.2, 0.9, -2.6], [16.6, 0.9, -2.4], [19, 0.9, -2.6], [11.2, 0.6, -1.5], [16, 0.6, -1.6]],
].forEach((bank, t) => bank.forEach(([a, s, f], i) => {
const n = Math.floor(a), u = Math.min(30.4, C + Math.sqrt((R + 0.2) ** 2 - (Math.abs(a - C) + 1.07 * s) ** 2) - 1.14 * s);
if (t) puff(n, 30, s, i, f, i & 2, a, u); else puff(30, n, s, i, f, 1 + (i & 2), u, a);
}));
[[29, 24, -3.6, 0], [29, 24, -3.1, 1], [28, 25, -3.4, 2], [24, 29, -3.5, 1], [24, 29, -3, 2]].forEach(([x, y, f, i]) => {
const s = 0.45, X = x + 0.5 - C, Y = y + 0.5 - C, k = Math.min(1, (R + 0.2 - 1.4 * s) / Math.hypot(X, Y));
puff(x, y, s, i, f, i, C + k * X, C + k * Y);
});
[[26, 26, 0.45], [25, 26, 0.45]].forEach(([x, y, s], i) => puff(x, y, s, i, z[y][x] - 0.05, i));
back.forEach(([x, y], i) => { if (Math.min(x, y) === 0 && glass(x, y) > 1.6 && z[y][x] <= 1.25 && hs(i, 7) > 0.35) puff(x, y, hs(i, 8) > 0.5 ? 0.45 : 0.3, i, z[y][x] - 0.08, i % 4); });
const both = (n, o, x, y, dy) => props.push([n, o, x, y, { dy }], [n, Object.assign({}, o, { seed: o.seed + 1 }), y, x, { flip: true, dx: dy }]);
both("cl_wall", { len: 2.7, h: 0.95, niches: [-0.75, 0, 0.75], fall: 0.72, seed: 1 }, 11, 10, -0.38);
both("cl_wall", { len: 2.7, h: 1.6, t: 0.14, gate: 1, niches: [-0.85, 0.85], fall: 0.8, seed: 3 }, 8, 15, -0.36);
both("cl_house", { seed: 5 }, 10, 24, 0);
[[23, 18, 1], [24, 20, 0.8], [18, 23, 0.9], [20, 24, 1.15], [22, 25, 0.75]].forEach(([x, y, h], seed) => props.push(["cl_stone", { h, seed }, x, y, { rot: seed & 1 }]));
[[14, 8], [27, 8], [8, 27], [27, 24]].forEach(([x, y], seed) => props.push(["cl_cairn", { seed }, x, y, { rot: seed & 1 }]));
props.push(["cl_weft", { open: [[1, -0.5, 1.5], [-1, -1.5, 0.5]] }, 16, 16, { as: "volume", dz: -0.45 }]);
kind[17][15] = kind[15][17] = "v";
props.push(["cl_spring", {}, 15, 14, { as: "volume", rot: 3, dz: -2 }], ["cl_pool", {}, 16, 16, { as: "volume", dz: -2.25 }]);
kind[14][15] = "v";
z[12][9] = z[14][9] = z[13][9]; kind[12][9] = kind[13][9] = kind[14][9] = "c";
props.push(["cl_loom", {}, 9, 13, { as: "volume", dx: 0.12 }], ["cl_skein", {}, 9, 15, { as: "volume", dx: 0.1, dy: 0.35, dz: 5.95 }], ["es_cloud", { n: 9, seed: 60, s: 0.8 }, 7, 12, { as: "volume", dx: 0.2, dy: 0.4, dz: 3.55 }]);
[[18, 18, -0.5, 0, 1, 1], [19, 18, 0, 0.25, 0, 2], [18, 19, 0.2, 0.05, 2, 3], [20, 20, -0.3, 0.3, 1, 0], [22, 21, 0.05, 0.22, 2, 1], [21, 22, 0.2, 0.1, 0, 2], [24, 23, 0, 0.2, 1, 0], [23, 24, 0.2, 0, 2, 3]].forEach(([x, y, dx, dy, i, rot]) =>
props.push(["cl_rock", ROCKS[i], x, y, { as: "volume", rot, dx, dy, dz: -0.15 }]));
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const at = (u, v) => (kind[v] || "")[u] || ".", i = x + y * 3;
if (at(x, y) === "f") props.push(["cl_step", { seed: y & 1 }, x, y, { as: "volume" }]);
else if (at(x, y) === "w") [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(([u, v], rot) => {
if (!".wfxq".includes(at(x + u, y + v)) && z[y + v][x + u] >= z[y][x]) props.push(["cl_rim", { seed: i & 1 }, x, y, { as: "volume", rot, dx: u * 0.2, dy: v * 0.2 }]);
});
}
const full = new Set(), near = (x, y, n, f) => { for (let v = y - n; v <= y + n; v++) for (let u = x - n; u <= x + n; u++) if ((u !== x || v !== y) && f(u, v)) return true; return false; };
for (const [n, , x, y] of props) if (n !== "es_cloud") { full.add(y * W + x); if (n === "cl_wall" || n === "cl_house") near(x, y, 1, (u, v) => { full.add(v * W + u); }); if (n === "cl_weft") for (const u of [-1, 0, 1]) full.add((y - 1) * W + x + u).add((y + 1) * W + x + u); }
const K = (x, y) => (kind[y] || "")[x] || ".", grow = (n, o, x, y, r) => props.push([n, o, x, y, { as: "volume", rot: (r * 97) & 3, dx: ((r * 991) % 1) * 0.3 - 0.15, dy: ((r * 7919) % 1) * 0.3 - 0.15 }]);
const covers = (x, y) => near(x, y, 3, (u, v) => {
const up = (x + y - u - v) * 0.354 + ((z[v] || [])[u] - z[y][x]) * 0.866;
return "brafd".includes(K(u, v)) && up > 0.4 && up < 1.5 && Math.abs(x - y - u + v) < 1.2;
});
const field = (n, x, y, o, at) => { full.add(y * W + x); props.push([n, o, x, y, at]); }, twin = (n, x, y, i, as) => { field(n, x, y, { seed: i & 1 }, { as }); field(n, y, x, { seed: (i + 1) & 1 }, { as, flip: true }); };
[[23, 12], [24, 12], [24, 19]].forEach(([x, y], i) => twin("cl_quinoa", x, y, i, "volume"));
[[23, 17], [24, 17], [24, 18], [23, 18]].forEach(([x, y], i) => field("cl_quinoa", x, y, { seed: i & 1 }, { as: "volume" }));
[[23, 8], [24, 8], [24, 15], [24, 16], [20, 14], [22, 20], [23, 20]].forEach(([x, y], i) => twin("cl_potato", x, y, i, "stamp"));
field("cl_pen", 17, 24, {}, { as: "volume", dx: 0.3, dy: -0.25 }); full.add(24 * W + 18).add(23 * W + 17);
[[25, 8], [11, 26], [12, 10]].forEach(([x, y], i) => field("cl_pots", x, y, {}, { rot: i }));
[[26, 9], [9, 26], [19, 23], [9, 23]].forEach(([x, y], i) => field("cl_pile", x, y, { seed: i & 1 }, {}));
[[12, 27], [16, 27], [26, 11], [26, 23]].forEach(([x, y], i) => field("cl_slab", x, y, { seed: ~i & 1 }, { rot: (i + 1) & 3 }));
for (let y = 1; y < H; y++) for (let x = 1; x < W; x++) {
const k = K(x, y), i = y * W + x, Z = z[y][x];
if ("utps".includes(k)) [[0, 1], [-1, 0], [0, -1], [1, 0]].forEach(([u, v], rot) => { if (K(x + u, y + v) === "b" && !more.has(i + u + v * W) && z[y + v][x + u] === Z && hs(i, 80 + rot) > 0.2) props.push(["cl_edge", { seed: (x + y) & 1 }, x, y, { rot }]); });
if (k === "a" && x + y > 31 && hs(i, 95) < 0.6) for (const [u, v, rot] of hs(i, 96) < 0.5 ? [[0, 1, 0], [1, 0, 3]] : [[1, 0, 3], [0, 1, 0]]) if (!(z[y + v][x + u] > Z - 0.2)) { props.push(["cl_worn", { seed: i & 1 }, x, y, { rot }]); break; }
if (!"utps".includes(k) || x + y < 32) continue;
[[0, -1], [-1, 0]].forEach(([u, v], j) => {
const r = hs(i, 90 + j), up = z[y + v][x + u] - Z;
if (!(up >= 0.75) || r > 0.75 || r < 0.3 || full.has(i)) return;
props.push([r < 0.55 ? "cl_rubble" : "cl_drift", { seed: i & 1 }, x, y, j ? { flip: true } : {}]);
});
}
const trees = [];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const k = K(x, y), i = y * W + x, r = hs(i, 71), s = (r * 5077) % 1, front = "utp".includes(k), m = vn(x * 0.45, y * 0.45, 72) * (front ? 1 : 0.6);
if (!"utpsUTPk".includes(k) || full.has(i) || glass(x, y) < 1.5) continue;
if (!"sk".includes(k) && r < (front ? 0.75 : 0.3) && glass(x, y) > 2.6 && !covers(x, y) && !trees.some(([u, v]) => Math.hypot(u - x, v - y) < 2.9) && !near(x, y, 1, (u, v) => full.has(v * W + u) || z[v][u] > z[y][x] + 0.5)) { trees.push([x, y]); grow("cl_tree", { seed: trees.length % 3 }, x, y, s); }
else if (s > m) continue;
else if (r < 0.45) { if (k !== "k") { grow("cl_ichu", { seed: i & 1 }, x, y, s); props[props.length - 1][4].rot = 0; } }
else if (r < 0.72) grow("cl_cushion", i % 3 ? { s: 0.9 } : { seed: 1, s: 0.6 }, x, y, s);
else grow("cl_rock", ROCKS[i % 3], x, y, s);
}
const wind = (n, l) => l.forEach(([x, y, seed = 0, dz = 0]) => props.push([n, { seed }, x, y, { as: "volume", dz }])), bush = [[24, 21], [25, 23], [17, 19], [20, 15]];
for (const [x, y] of [[8, 1], [9, 1], [10, 1], [17, 0], [15, 1], [0, 15], ...bush]) props.splice(props.findIndex((p) => /cl_(cu|rock)/.test(p[0]) && p[2] === x && p[3] === y), 1);
wind("cl_bush", bush);
wind("cl_flags", [[22, 22, 0, 2], [19, 19, 0, 2]]);
wind("cl_banner", [[21, 19], [18, 21, 1], [25, 11], [23, 25, 1]]);
wind("cl_llama", [[19, 22], [25, 22, 1], [16, 21, 1]]);
CT.blows = [[17.5, 20.5], [20, 18.5], [18.5, 24], [22.5, 25.5], [24, 12], [27.5, 24]];
wind("cl_blow", CT.blows.map((p) => p.map(Math.floor)));
const steps = (v) => Math.round(v / STEP);
CT.maps.cloudloom = {
v: 1, id: "cloudloom", W, H, hStep: STEP,
floor: "void",
h: z.map((r) => r.map((v) => (v === null ? -16 : steps(v)))),
bottom: bot.map((r, y) => r.map((v, x) => (z[y][x] === null ? null : steps(v)))),
kind: kind.map((r) => r.join("")),
legend: {
".": null, n: "cl_snow", k: "cl_crag", c: "cl_court", u: "cl_turfHi", v: "cl_turfV", t: "cl_turfLo", p: "cl_pasture", s: "cl_shore",
U: "cl_turfHiB", T: "cl_turfLoB", P: "cl_pastureB",
x: "cl_cut", q: "cl_stream", d: "cl_deck", f: "cl_ford", w: "cl_tarn", b: "cl_plot", r: "cl_road", a: "cl_tread",
},
props,
frame: { type: "jar", c: [C, C], r: R, glassTop: 12 },
box: { o: [-2, -2, -3.75], size: [35, 35, 15] },
game: {
route, spawn: [29.5, 9.5], spawn2: [9.5, 29.5], heart: [11.5, 11.5],
lane: ["cl_road", "cl_tread", "cl_deck", "cl_ford"], build: ["cl_plot"],
split: [[3, 11, 2, 1, { ct: "clinging" }], [2, 4, 1, 0, { ct: "clinging" }], [1, 6, 2, 1]],
},
};
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}
try{
ME.pack("cloudloom", function () {
const G = window.MG, D = G.Defs, EP = G.Enemies.prototype;
const GUST = (D.GUST = { first: 6, every: 12, secs: 3, tiles: 4, slide: 1.2, flip: 0.08, row: 2, stop: 2 });
const WOOL = (D.WOOL = { reach: 0.6, most: 6, each: 0.8, faster: 0.1, shake: 0.03, within: 3, stand: 1, rest: 8, daze: 1.5, small: 1.3 });
const TICK = 0.25, WINGED = 0;
const life = (E, i) => E.hp[i] + E.shell[i], full = (E, i) => E.maxHp[i] + E.shellMax[i];
const go = () => {
const boss = D.ENEMIES.hollowhog, wool = D.ENEMIES.mother, habits = EP.habits, nextStop = EP.nextStop, reset = EP.reset, release = EP.release;
if (boss) {
delete boss.shade; delete boss.reveal;
Object.assign(boss, { hp: 825, reward: 80, tell: GUST.secs, gust: GUST });
}
delete wool.sac; delete wool.tell; delete wool.halfShell;
wool.gather = WOOL; wool.hp = 900;
EP.reset = function () { reset.call(this); this.gusts = this.wools = this.riders = null; };
EP.ridersOf = function (i) { const out = []; if (this.riders) for (const r of this.riders.values()) if (r.c === i && r.cu === this.uid[i]) out.push(r.i); return out; };
EP.letGo = function (c, dist, secs) {
const all = this.ridersOf(c);
all.forEach((j, k) => {
const r = this.riders.get(this.uid[j]);
this.riders.delete(this.uid[j]);
this.speed[j] = r.speed; this.under[j] = r.under;
this.dist[j] = secs ? Math.max(0, dist - 0.12 * k) : dist;
this.stunT[j] = secs;
});
return all.length;
};
EP.release = function (i) {
const u = this.uid[i];
if (this.wools && this.wools.delete(u)) this.letGo(i, this.dist[i], this.dist[i] >= this.world.lenOf(this.road[i]) ? 0 : WOOL.daze);
if (this.riders) this.riders.delete(u);
release.call(this, i);
};
EP.gather = function (i, w, dt) {
const u = this.uid[i], W = this.wools || (this.wools = new Map()), now = life(this, i);
let s = W.get(u), n = this.ridersOf(i).length;
if (!s) W.set(u, (s = { speed: this.speed[i], wait: 0, tick: 0, seen: [] }));
if ((s.tick -= dt) <= 0) { s.tick += TICK; s.seen.push(now); if (s.seen.length > w.within / TICK) s.seen.shift(); }
s.wait -= dt;
if (n && Math.max(...s.seen) - now >= full(this, i) * w.shake) {
this.letGo(i, this.dist[i], w.daze);
s.wait = w.rest; s.seen = [now];
this.stunT[i] = Math.max(this.stunT[i], w.stand);
G.emit("shake", { kind: this.kindOf(i), idx: i, pos: this.centre(i), n, secs: w.daze });
n = 0;
} else if (n < w.most && s.wait <= 0 && this.stunT[i] <= 0) {
let best = -1, near = w.reach ** 2;
for (let j = 0; j < G.ENEMY_CAPACITY; j++) {
if (j === i || !this.alive[j] || this.hidden(j) || this.speed[j] <= 0 || this.ct[j] === WINGED) continue;
const d = this.defOf(j), q = (this.px[j] - this.px[i]) ** 2 + (this.py[j] - this.py[i]) ** 2;
if (d.boss || d.size >= w.small || q > near || Math.abs(this.pz[j] - this.pz[i]) > 1) continue;
near = q; best = j;
}
if (best >= 0) {
const j = best, pos = this.centre(j);
(this.riders || (this.riders = new Map())).set(this.uid[j], { i: j, c: i, cu: u, speed: this.speed[j], under: this.under[j] });
this.unslow(j); this.burnT[j] = this.poisonT[j] = this.stunT[j] = this.backT[j] = 0; this.rotN[j] = 0;
this.road[j] = this.road[i];
this.ride(j, i);
s.wait = w.each; n++;
G.emit("gather", { kind: this.kindOf(i), idx: i, pos, who: this.kindOf(j), n });
}
}
this.speed[i] = s.speed * (1 + w.faster * n);
};
EP.ride = function (j, i) { this.under[j] = 1; this.speed[j] = 0; this.dist[j] = Math.min(this.dist[i], 0.89 * this.world.lenOf(this.road[i])); };
EP.habits = function (i, def, dt) {
const r = this.riders && this.riders.get(this.uid[i]);
if (r) return this.ride(i, r.c);
habits.call(this, i, def, dt);
if (def.gather && this.alive[i] && this.dist[i] > 0) this.gather(i, def.gather, dt);
const g = def.gust;
if (!g || !this.alive[i] || this.dist[i] <= 0) return;
const u = this.uid[i], most = this.world.lenOf(this.road[i]) - g.stop;
let s = this.gusts && this.gusts.get(u);
if (!s) {
if (life(this, i) >= full(this, i)) return;
(this.gusts || (this.gusts = new Map())).set(u, (s = { t: g.first, tell: 0, slide: 0, back: false, was: 0, row: 0 }));
}
s.t -= dt;
if (s.slide > 0) {
const step = (g.tiles * Math.min(dt, s.slide)) / g.slide, d = this.dist[i];
s.slide -= dt;
this.dist[i] = s.back ? Math.max(Math.min(d, 0.05), d - step) : Math.max(d, Math.min(most, d + step));
} else if (s.tell > 0) {
if ((s.tell -= dt) > 0) return;
s.back = s.row < g.row && s.was - life(this, i) >= full(this, i) * g.flip;
s.row = s.back ? s.row + 1 : 0;
s.slide = g.slide;
this.stunT[i] = Math.max(this.stunT[i], g.slide);
G.emit("boss_slide", { kind: this.kindOf(i), idx: i, pos: this.centre(i), secs: g.slide, back: s.back });
} else if (s.t <= 0 && this.dist[i] < most) {
s.t = g.every; s.tell = g.secs; s.was = life(this, i);
this.stunT[i] = Math.max(this.stunT[i], g.secs); this.steadyT[i] = Math.max(this.steadyT[i], g.secs + 0.5);
G.emit("boss_tell", { kind: this.kindOf(i), idx: i, pos: this.centre(i), secs: g.secs, move: "gust", firm: s.row >= g.row });
}
};
EP.nextStop = function (i) {
if (!this.defOf(i).gust) return nextStop.call(this, i);
const s = this.gusts && this.gusts.get(this.uid[i]);
return !s ? Infinity : s.tell > 0 || s.slide > 0 ? 0 : Math.max(0, s.t);
};
};
if (EP.rushOn) go(); else addEventListener("DOMContentLoaded", go);
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}
try{
ME.pack("cloudloom", function () {
const G = window.MG, ME = window.ME, AK = ME.assetKit, { S, E, C, B, P, TAU, rx, ry, rmul, nz3 } = AK, SIDES = [-1, 1];
const mat = (n, ramp, m) => { AK.RAMPS[n] = ramp; if (m) AK.MATS[n] = m; };
mat("ccFur", ["#b5652c", 6, 0.2, 0.6, 0.35]); mat("ccFurD", ["#5b3520", 6, 0.12, 0.44, 0.35]); mat("ccWool", ["#e6d9c0", 6, 0.42, 0.9, 0.35]);
mat("ccObs", ["#1b1a2c", 6, 0.02, 0.26, 0.15]); mat("ccObsL", ["#6f74b4", 5, 0.3, 0.8, 0.15]); mat("ccBlack", ["#1e1b26", 5, 0.03, 0.24, 0.2]);
mat("ccWhite", ["#ffffff", "#ffffff"], { em: 0.5, flat: 1 }); mat("ccEmber", ["#ff7a1f", "#ffb23d", "#ffe08a"], { em: 1.1, flat: 1 });
mat("ccHide", ["#cf9f7e", 6, 0.32, 0.78, 0.3]); mat("ccHideD", ["#7d5443", 6, 0.16, 0.5, 0.35]); mat("ccPink", ["#e79aa8", 5, 0.4, 0.82, 0.2]);
mat("ccStone", ["#a2967f", 6, 0.24, 0.72, 0.4]); mat("ccStoneD", ["#6d655b", 6, 0.16, 0.5, 0.4]); mat("ccLich", ["#c9a53b", 5, 0.28, 0.66, 0.35]);
mat("ccGold", ["#e2a92e", 6, 0.24, 0.8, 0.2]); mat("ccRed", ["#c2357a", 5, 0.24, 0.6, 0.25]); mat("ccBlue", ["#2f3e7e", 5, 0.18, 0.52, 0.25]);
mat("ccJade", ["#1f8a5e", 6, 0.14, 0.55, 0.3]); mat("ccJadeL", ["#56c98a", 5, 0.3, 0.74, 0.3]); mat("ccTurq", ["#1fb3b5", 5, 0.24, 0.66, 0.25]);
const spSm = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
const turned = (prims, c, M) => {
const f = (x, y, z) => [M[0] * x + M[3] * y + M[6] * z, M[1] * x + M[4] * y + M[7] * z, M[2] * x + M[5] * y + M[8] * z];
for (const p of prims) {
const a = f(p.x - c[0], p.y - c[1], p.z - c[2]); p.x = c[0] + a[0]; p.y = c[1] + a[1]; p.z = c[2] + a[2];
if (p.k === 2) [p.bx, p.by, p.bz] = f(p.bx, p.by, p.bz); else if (p.k) p.R = p.R ? rmul(p.R, M) : M;
}
return ([x, y, z]) => { x -= c[0]; y -= c[1]; z -= c[2]; return [c[0] + M[0] * x + M[1] * y + M[2] * z, c[1] + M[3] * x + M[4] * y + M[5] * z, c[2] + M[6] * x + M[7] * y + M[8] * z]; };
};
const flat = (prims, k) => {
const h = 1 - 0.45 * k, w = 1 + 0.2 * k;
for (const p of prims) { p.x *= w; p.y *= w; p.z *= h; if (p.k === 2) { p.bx *= w; p.by *= w; p.bz *= h; p.bb = p.bx * p.bx + p.by * p.by + p.bz * p.bz || 1e-6; } else if (p.k === 1) { p.rx *= w; p.ry *= w; p.rz *= h; } else if (!p.k) p.r *= 1 - 0.2 * k; }
};
const eyes = (q, o) => {
const l = Math.hypot(q[0], q[1], q[2]) || 1, a = q[0] / l, b = q[1] / l, c = q[2] / l, [ey, ez] = o.at, ex = Math.sqrt(1 - ey * ey - ez * ez), er = o.er;
for (const s of SIDES) {
const y = s * b - ey, z = c - ez, d = Math.hypot(a - ex, y, z);
if (d > er * 1.4) continue;
if (o.sh) return d < er * 1.1 && Math.abs(z + er * 0.35 - (y * y) / er * 0.6) < er * 0.24 ? "ccBlack" : null;
if (o.an && z > er * (1.2 - 1.05 * o.an) + 0.75 * o.an * y) return d < er * 1.2 ? "ccFurD" : null;
if (d > er) return o.rim;
if (o.burn) return d < er * 0.8 ? "ccEmber" : "ccBlack";
return !o.dark && (y + er * 0.25) ** 2 + (z - er * 0.36) ** 2 < (er * 0.42) ** 2 ? "ccWhite" : "ccBlack";
}
return null;
};
const creature = (name, fn, ...parts) => {
AK.model(name, 1, fn, 4); const src = [turned, flat, eyes, ...parts].map(String).join("");
ME.ASSET_BY[name] += src; ME.ASSET_SRC += src;
};
const glasstooth = (o, q = {}) => {
const run = q.w !== undefined, w = q.w || 0, { nod = 0, mo = 0, tt = 1, sq = 0, roll = 0, cr = 0.8, sh = false, an = 0, br = 0, dead = 0 } = q, hurt = !!o.dmg;
const bob = run ? 0.014 * (1 - Math.cos(2 * w)) : 0, H = [0.09, 0, 0.27 + bob], nk = [0, 0, 0.24 + bob], bd = [], hd = [];
bd.push(E([-0.06, 0, 0.24 + bob], [0.205, 0.245 + br, 0.225 + br], "ccFur", { k2: 0.03 }));
for (const s of SIDES) for (const [x, k] of [[0.08, 0], [-0.15, 1]]) {
const a = w + (s > 0 ? 0 : Math.PI) + k * Math.PI, lame = hurt && k && s > 0, fx = run && !lame ? -0.078 * Math.cos(a) : lame ? -0.07 : 0, up = run && !lame ? Math.max(0, Math.sin(a)) * 0.07 : 0;
bd.push(C([x, s * 0.13, 0.13 + bob], [x + fx + 0.02, s * (0.155 - 0.05 * dead), 0.035 + up], 0.055, 0.052, "ccFurD"));
}
for (let i = 0; i < 4; i++) {
const x = -0.05 - i * 0.05, z = 0.455 - i * i * 0.008 + bob, h = (0.05 + 0.09 * cr) * (1 - i * 0.07), sway = run ? 0.02 * Math.sin(2 * w - i) : 0;
bd.push(C([x, 0, z - 0.02], [x - 0.09 + 0.05 * cr + sway, 0, z + h], 0.05, 0.012, "ccFurD"));
}
hd.push(S(H, 0.21, "ccFur", { k2: 0.04 }), E([H[0] + 0.155, 0, H[2] - 0.055], [0.07, 0.1, 0.07], "ccWool", { k2: 0.02 }));
if (mo) hd.push(E([H[0] + 0.24, 0, H[2] - 0.11], [0.09, 0.075, 0.055 * mo], "ccObs", { sub: 1, subm: "ccBlack" }), E([H[0] + 0.14, 0, H[2] - 0.12 - 0.06 * mo], [0.07, 0.075, 0.03], "ccWool"));
for (const s of SIDES) {
if (!(hurt && s < 0)) hd.push(E([H[0] - 0.09, s * 0.18, H[2] + 0.16 - 0.05 * (1 - cr)], [0.05, 0.075, 0.06], "ccFurD"));
const a = [H[0] + 0.185, s * 0.05, H[2] - 0.085], k = dead || (hurt && s > 0) ? 0.35 : tt;
hd.push(C(a, [a[0] + 0.05 * k, s * (0.05 + 0.008 * k), a[2] - 0.17 * k], 0.045, k < 0.5 ? 0.036 : 0.017, "ccObs"));
}
if (hurt) bd.push(E([-0.1, 0.21, 0.35 + bob], [0.12, 0.1, 0.1], "ccObs", { sub: 1, subm: "ccObs" }));
const all = bd.concat(hd);
if (sq) flat(all, sq);
const un = nod ? turned(hd, nk, ry(-nod)) : null, over = roll ? turned(all, [0, 0, 0.23], rx(roll)) : null;
if (dead) for (let i = 0; i < 5; i++) all.push(B([0.24 + 0.08 * (i % 3), (i - 2) * 0.09, 0.018], [0.02, 0.03, 0.02], 0.004, i & 1 ? "ccObsL" : "ccObs", { R: AK.rz(i * 1.3) }));
return {
prims: all, r: 0.56, h: 0.72, k: 1,
detail: (x, y, z, m) => {
if (m === "ccObsL" || m === "ccBlack" || m === "ccFurD") return m;
let p = [x, y, z]; if (over) p = over(p);
if (sq) p = [p[0] / (1 + 0.2 * sq), p[1] / (1 + 0.2 * sq), p[2] / (1 - 0.45 * sq)];
const b = p; if (un) p = un(p);
if (m === "ccObs") {
if (b[0] < 0.1) return nz3(b[0], b[1], b[2], 16, 5) > 0.6 ? "ccEmber" : m;
return (tt > 1.2 && p[2] < H[2] - 0.085 - 0.13 * tt) || (hurt && p[1] > 0 && p[2] < H[2] - 0.13) ? "ccEmber" : Math.abs(p[1]) > 0.07 ? "ccObsL" : m;
}
const v = [p[0] - H[0], p[1], p[2] - H[2]];
if (m === "ccWool") return v[0] > 0.205 && v[2] > -0.05 && Math.abs(v[1]) < 0.03 ? "ccFurD" : m;
if (v[0] > 0.02 && Math.hypot(v[0], v[1], v[2]) < 0.24) return eyes(v, { at: [0.52, 0.24], er: 0.27, rim: "ccWool", sh, an, burn: an > 0.6, dark: dead }) || (Math.abs(v[1]) < 0.045 ? "ccWool" : m);
return b[2] < 0.1 ? "ccWool" : b[2] > 0.17 && b[0] < -0.13 + 0.09 * (nz3(b[0], b[1], b[2], 9, 3) - 0.5) ? "ccFurD" : m;
},
};
};
creature("cc_glasstooth", (o) => {
const t = o.t || 0;
if (o.anim === "idle") { const s = spSm((t - 0.4) / 0.3); return glasstooth(o, { br: 0.008 * Math.sin(TAU * t), sh: t > 0.2 && t < 0.3, nod: 0.6 * s, mo: s, tt: 1 + 0.55 * s, cr: 0.7 + 0.5 * s, an: s }); }
if (o.anim === "hit") { const f = 1 - 0.7 * spSm(t); return glasstooth(o, { sq: f, sh: f > 0.5, cr: 0.8 * (1 - f), nod: -0.25 * f, mo: 0.6 * f }); }
if (o.anim === "death") { const f = spSm(t * 1.1); return glasstooth(o, { nod: 0.7 * (1 - f), mo: 1 - 0.4 * f, tt: 1.3 - 0.3 * f, cr: 0.9 * (1 - f), roll: 2.75 * f, sh: f > 0.3, dead: f > 0.6 ? 1 : 0 }); }
return glasstooth(o, { w: t * TAU, nod: 0.05 * Math.sin(2 * t * TAU) });
}, glasstooth);
const BL = (c, h, r, m, o) => B(c, h.map((v) => v - r), r, m, o);
const onBlock = (b, x, y, z) => {
x -= b.x; y -= b.y; z -= b.z; const R = b.R, l = R ? [R[0] * x + R[1] * y + R[2] * z, R[3] * x + R[4] * y + R[5] * z, R[6] * x + R[7] * y + R[8] * z] : [x, y, z];
const g = (b.r || 0) + 0.012; return Math.abs(l[0]) < b.hx + g && Math.abs(l[1]) < b.hy + g && Math.abs(l[2]) < b.hz + g ? l : null;
};
const stepped = (b, l, band) => {
const X = b.hx + b.r, Z = b.hz + b.r;
if (l[2] > Z - 0.016) return nz3(l[0] + b.hx * 9, l[1], 0, 6, 4) > 0.66 ? "ccLich" : null;
if (l[2] < 0.022 - Z) return "ccStoneD";
return band && Math.floor((Math.abs(l[0]) > X - 0.016 ? l[1] : l[0]) * 11 + 100) % 3 === 0 && Math.abs(l[2] - 0.012) < band ? "ccRed" : null;
};
const wound = (w, x, y, z) => (Math.hypot(x - w.x, y - w.y, z - w.z) > w.r - 0.02 && Math.abs(nz3(x, y, z, 9, 5) - 0.5) < 0.07 ? "ccEmber" : "ccStoneD");
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), part = (k, a, b) => spSm((k - a) / (b - a));
const stepshell = (o, q = {}) => {
const run = q.w !== undefined, w = q.w || 0, { op = 0, tuck = 0, fall = 0, sh = false, br = 0 } = q, hurt = !!o.dmg || fall > 0;
const bob = (run ? 0.012 * (1 - Math.cos(2 * w)) : 0) - 0.045 * Math.max(tuck, fall), H = [0.22 - 0.09 * tuck, 0, 0.18 + bob + 0.05 * op], sway = run ? 0.05 * Math.sin(w) : 0, p = [];
p.push(E([-0.03, 0, 0.16 + bob], [0.24, 0.23, 0.13 + br], "ccHide"), E(H, [0.135, 0.12, 0.115], "ccHide", { k2: 0.03 }), C([H[0] + 0.08, 0, H[2] - 0.03], [H[0] + 0.155, 0, H[2] - 0.065], 0.06, 0.036, "ccHide", { k2: 0.02 }));
const t1 = [-0.32, sway, 0.12 + 0.1 * op];
p.push(C([-0.2, 0, 0.12 + bob], t1, 0.062, 0.042, "ccStoneD"), C(t1, [-0.36, sway * 1.7, 0.26 + 0.16 * op], 0.036, 0.01, "ccObs"));
for (const s of SIDES) {
p.push(E([H[0] - 0.07 - 0.05 * tuck, s * 0.085, H[2] + 0.15 - 0.09 * Math.max(tuck, fall)], [0.026, 0.046, 0.085], "ccPink", { R: ry(-0.2 - 0.9 * Math.max(tuck, fall)) }));
for (const [x, k] of [[0.12, 0], [-0.17, 1]]) {
const a = w + (s > 0 ? 0 : Math.PI) + k * Math.PI, fx = run ? -0.095 * Math.cos(a) : 0, up = run ? Math.max(0, Math.sin(a)) * 0.06 : 0;
p.push(C([x, s * 0.17, 0.1 + bob], [x + fx + 0.03, s * (0.2 - 0.07 * tuck + 0.12 * fall), 0.045 + up], 0.056, 0.052, "ccHideD"));
}
}
const st = [[0.25, 0.28, 0.205, [-0.16, -0.52, 0.068], 0], [0.175, 0.19, 0.335, [0.06, 0.47, 0.068], 0], [0.105, 0.1, 0.455, [0.42, 0.33, 0.068], 0.78]].map(([a, b, z, to, tz], i) => {
const f = part(fall, 0.3 - 0.15 * i, 0.9 - 0.15 * i), c = mix([-0.04, run ? 0.012 * Math.sin(w - 0.6 * i) : 0, z + (run ? 0.012 * (1 - Math.cos(2 * w - 0.7 * i)) : 0) + (0.03 + 0.045 * i) * op - (0.045 + 0.02 * i) * tuck], to, f);
if (f) c[2] += 0.12 * Math.sin(Math.PI * f);
const slip = hurt && i > 1 && !f; if (slip) { c[0] -= 0.05; c[1] += 0.06; c[2] -= 0.02; }
const turn = [0, 0.8, -0.65][i] * op + tz * f + (slip ? 0.45 : 0), b1 = BL(c, [a, b, 0.068], 0.014, "ccStone", turn ? { R: AK.rz(turn) } : undefined);
p.push(b1); return b1;
});
const cut = hurt && S([st[1].x + 0.15, st[1].y + 0.16, st[1].z + 0.03], 0.1, "ccStone", { sub: 1, subm: "ccEmber" }); if (cut) p.push(cut);
if (op > 0.05) {
p.push(B([-0.04, 0, 0.29], [0.15, 0.15, 0.04], 0, "ccEmber"));
for (let i = 0; i < 7; i++) { const a = i * TAU / 7 + 0.35, c = Math.cos(a), s = Math.sin(a), l = 0.2 + 0.3 * op; p.push(C([-0.04 + 0.16 * c, 0.14 * s, 0.29], [-0.04 + (l + 0.03) * c, l * s, 0.3 + 0.13 * op], 0.045, 0.01, "ccObs")); }
}
return {
prims: p, r: 0.66, h: 0.66, k: 1,
detail: (x, y, z, m) => {
if (cut && m === "ccEmber" && Math.hypot(x - cut.x, y - cut.y, z - cut.z) < 0.13) return fall > 0.6 ? "ccStoneD" : wound(cut, x, y, z);
if (m === "ccStone") { for (let i = 2; i >= 0; i--) { const l = onBlock(st[i], x, y, z); if (l) return i > 1 && l[2] > 0.05 && Math.hypot(l[0], l[1]) < 0.055 ? "ccGold" : stepped(st[i], l, 0.032) || m; } return m; }
if (m === "ccObs") return Math.hypot(x + 0.04, y) > 0.34 ? (op > 0.5 ? "ccEmber" : "ccObsL") : m;
if (m !== "ccHide") return m;
const v = [x - H[0], y, z - H[2]];
if (v[0] > 0.145) return v[2] > -0.06 ? "ccPink" : m;
return v[0] > 0.02 && Math.hypot(v[0], v[1], v[2]) < 0.16 ? eyes(v, { at: [0.55, 0.26], er: 0.3, rim: "ccHide", sh, an: op, burn: op > 0.6, dark: 0 }) || m : m;
},
};
};
creature("cc_stepshell", (o) => {
const t = o.t || 0;
if (o.anim === "idle") { const s = spSm((t - 0.35) / 0.35); return stepshell(o, { br: 0.008 * Math.sin(TAU * t), sh: t > 0.2 && t < 0.3, op: s }); }
if (o.anim === "hit") { const f = 1 - 0.7 * spSm(t); return stepshell(o, { tuck: f, sh: f > 0.5 }); }
if (o.anim === "death") return stepshell(o, { fall: Math.max(0.02, t), tuck: 0.6 * (1 - t), sh: t > 0.3 });
return stepshell(o, { w: t * TAU });
}, stepshell, BL, onBlock, stepped, wound, mix, part);
const needlewing = (o, q = {}) => {
const { be = 0.3, sw = 0, nd = 0, ro = 0, dr = 0, an = 0, sh = false, dead = 0 } = q, hurt = !!o.dmg || dead, bk = hurt ? 0.55 : q.bk || 1, Z = 0.9, h = [0.1, 0, Z + 0.07], p = [];
p.push(E([-0.06, 0, Z - 0.06], [0.17, 0.135, 0.135], "ccJade", { R: ry(-0.55), k2: 0.03 }), S(h, 0.17, "ccJade", { k2: 0.03 }), E([0.12, 0, Z - 0.06], [0.1 + 0.03 * an, 0.12 + 0.03 * an, 0.09 + 0.03 * an], "ccRed", { k2: 0.02 }));
p.push(C([0.24, 0, Z + 0.03], [0.24 + 0.32 * bk, 0, Z + 0.03 - 0.07 * bk], 0.042, hurt ? 0.034 : 0.014, "ccObs"));
for (const s of SIDES) {
const torn = hurt && s > 0;
for (let i = 0; i < 4; i++) {
if (torn && i > 1) break;
const f = i / 3, l = (0.48 - 0.13 * f) * (torn ? 0.42 : 1), el = be + 0.1 - 0.28 * f, a = [0.02 - 0.07 * f, s * 0.09, Z + 0.05], b = [a[0] + (0.1 - 0.34 * f) * (torn ? 0.5 : 1) + sw, a[1] + s * l * Math.cos(el), a[2] + l * Math.sin(el)];
const c = mix(a, b, torn ? 1 : 0.7); p.push(C(a, c, 0.05, 0.056, i & 1 ? "ccJadeL" : "ccTurq")); if (!torn) p.push(C(c, b, 0.056, 0.03, "ccBlue"));
}
if (torn) p.push(S([0, 0.12, Z + 0.09], 0.045, dead ? "ccStoneD" : "ccEmber"));
const t1 = [-0.29, s * (0.12 + 0.05 * an), Z - 0.32 + 0.12 * an + 0.3 * sw];
const t0 = [-0.16, s * 0.03, Z - 0.13], tm = mix(t0, t1, 0.65); p.push(C(t0, tm, 0.046, 0.034, "ccTurq"), C(tm, t1, 0.036, 0.042, "ccBlue"));
}
const M = nd || ro ? rmul(rx(ro), ry(-nd)) : null, un = M && turned(p, [0, 0, Z], M); if (dr) for (const b of p) b.z -= dr;
return {
prims: p, r: 0.78, h: 1.6, k: 1,
detail: (x, y, z, m) => {
if (m !== "ccJade" && m !== "ccObs") return m;
let c = [x, y, z + dr]; if (un) c = un(c);
if (m === "ccObs") return c[0] > (hurt ? 0.26 + 0.32 * bk : 0.21 + 0.27 * bk) && (an > 0.5 || (hurt && !dead)) ? "ccEmber" : c[2] > Z + 0.058 - 0.21 * (c[0] - 0.24) ? "ccObsL" : m;
const v = [c[0] - h[0], c[1], c[2] - h[2]];
if (v[0] > 0.02 && Math.hypot(v[0], v[1], v[2]) < 0.19) return eyes(v, { at: [0.62, 0.24], er: 0.33, rim: "ccJade", sh, an, burn: an > 0.6, dark: dead }) || (v[0] > 0.13 && v[2] > -0.05 && v[2] < 0.03 ? "ccWool" : v[2] > 0.13 ? "ccJadeL" : m);
return nz3(c[0], c[1], c[2], 12, 2) > 0.62 ? "ccJadeL" : m;
},
};
};
creature("cc_needlewing", (o) => {
const t = o.t || 0, a = t * TAU;
if (o.anim === "idle") { const s = spSm((t - 0.35) / 0.35); return needlewing(o, { be: 0.3 + 0.5 * Math.cos(a * 2) * (1 - s) + 0.65 * s, sw: -0.05 * s, nd: -0.4 * s, bk: 1 + 0.4 * s, an: s, sh: t > 0.2 && t < 0.3 }); }
if (o.anim === "hit") { const f = 1 - 0.7 * spSm(t); return needlewing(o, { be: 0.3 + 0.8 * f, sw: 0.12 * f, nd: 0.7 * f, sh: f > 0.5 }); }
if (o.anim === "death") { const f = spSm(t * 1.15); return needlewing(o, { be: 0.4 + 0.75 * f, nd: 0.6 * Math.sin(Math.PI * f), ro: 2.6 * f, dr: 0.2 * f, sh: f > 0.3, dead: 1 }); }
return needlewing(o, { be: 0.2 + 0.7 * Math.sin(a), sw: 0.08 * Math.cos(a), nd: -0.08 });
}, needlewing, mix);
const wallwalker = (o, q = {}) => {
const run = q.w !== undefined, w = q.w || 0, { up = 0, hi = 0, fall = 0, br = 0, grow = 0, sh = false } = q, hurt = !!o.dmg || fall > 0, bob = run ? 0.025 * Math.abs(Math.sin(w)) : br, p = [], tops = [];
const block = (c, h, r, m, to, tip = 0, k = 0) => {
const f = part(fall, k, k + 0.6), a = mix(c, to, f), w = Math.sin(Math.PI * f); a[2] += 0.1 * w;
const b = BL(a, h, r, m, w > 0.01 || tip * f ? { R: rmul(rx(tip * f), ry(0.3 * w)) } : undefined); p.push(b); return b;
};
const Tz = 0.62 + bob + 0.05 * up, torso = block([0, 0, Tz], [0.2, 0.33, 0.22], 0.045, "ccStone", [-0.04, 0, 0.36], 0, 0.15);
if (up) p.push(B([0, 0, 0.42 + 0.02 * up], [0.12, 0.2, 0.05], 0, "ccEmber"));
block([0, 0, 0.36 + bob * 0.6 - 0.02 * up], [0.15, 0.2, 0.08], 0.03, "ccStoneD", [-0.32, 0.04, 0.09], 0, 0);
const head = block([0.1 + 0.03 * up - 0.03 * hi, 0, Tz + 0.36 - 0.06 * hi], [0.17, 0.19, 0.14], 0.035, "ccStone", [0.42, 0.14, 0.19], -Math.PI / 2, 0.3);
const hat = block([head.x - 0.02, hurt ? -0.05 : 0, head.z + 0.175 + 0.03 * up], [0.18, hurt ? 0.17 : 0.24, 0.04], 0.015, "ccStoneD", [0.36, -0.3, 0.04], 0, 0.1);
const disc = AK.Y([torso.x + 0.2 + 0.02 * up, 0, torso.z], 0.165 + 0.02 * up, 0.045, "ccGold", { R: AK.orient([1, 0, 0], [0, 0, 1]) }); p.push(disc);
for (const s of SIDES) {
const sw = run ? 0.15 * Math.sin(w) * s : 0, lift = run ? 0.06 * Math.max(0, Math.cos(w) * s) : 0, off = hurt && s > 0;
const arm = (a, u) => { const c = mix(a, u, up); c[0] -= 0.06 * hi; c[1] += s * 0.1 * hi; c[2] += 0.05 * hi; return c; };
const sho = block(arm([-0.02 - sw * 0.2, s * 0.45, 0.72 + bob - (off ? 0.05 : 0)], [-0.02, s * 0.47, 0.8]), off ? [0.11, 0.09, 0.09] : [0.14, 0.11, 0.14], 0.04, "ccStone", [-0.04, s * 0.46, off ? 0.37 : 0.42], 0, 0.1);
block(arm([0.02 - sw * 0.6, s * 0.5, 0.48 + bob], [0.05, s * 0.53, 0.98]), [0.11, 0.09, 0.1], 0.03, "ccStoneD", [-0.04, s * 0.46, off ? 0.56 : 0.66], 0, 0.2);
const fist = block(arm([0.06 - sw, s * 0.51, 0.25 + bob], [0.12, s * 0.45, 1.22]), [0.16, 0.13, 0.14], 0.05, "ccStone", [0, s * 0.47, 0.14], 0, 0);
for (const d of SIDES) p.push(C([fist.x + 0.12, fist.y + d * 0.06, fist.z], [fist.x + 0.19 + 0.13 * up, fist.y + d * (0.065 + 0.03 * up), fist.z + 0.05 * up], 0.045, 0.034 - 0.024 * up, "ccObs"));
block([0.0 + sw * 0.5, s * 0.15, 0.2 + lift * 0.6], [0.1, 0.09, 0.1], 0.03, "ccStoneD", [-0.3, s * 0.22, 0.1], 0, 0);
const foot = block([0.04 + sw, s * 0.17, 0.07 + lift], [0.16, 0.13, 0.07], 0.025, "ccStone", [0, s * 0.14, 0.07], 0, 0);
tops.push(sho, fist, foot);
}
const cut = hurt && S([torso.x + 0.16, torso.y + 0.3, torso.z + 0.18], 0.15, "ccStone", { sub: 1, subm: "ccEmber" }); if (cut) p.push(cut);
if (grow) [hat, torso, ...tops].forEach((b, i) => {
const n = i < 2 ? 3 : 2, r = (0.055 + 0.012 * (i % 3)) * (0.8 + 0.2 * grow);
for (let j = 0; j < n; j++) p.push(S([b.x + b.hx * (i === 1 ? -0.7 : -0.4 + 0.5 * (j & 1)), b.y + b.hy * (j - (n - 1) / 2) * 1.1, b.z + b.hz + b.r + r * 0.2], r * (j === 1 ? 1.25 : 1), "ctMoss"));
if (i < 4) for (const d of SIDES) p.push(E([b.x - 0.02, b.y + d * 0.04, b.z + b.hz + b.r + 0.1], [0.022, 0.05, 0.075], "ctSprout", { R: rx(-d * 0.6) }));
});
if (hi) turned(p, [-0.1, 0, 0.06], ry(-0.2 * hi));
const burn = up > 0.6, dead = fall > 0.6;
return {
prims: p, r: 0.95, h: 1.4, k: 1,
detail: (x, y, z, m, nx, ny, nz) => {
if (m === "ccObs") return burn ? "ccEmber" : x > 0.2 ? "ccObsL" : m;
if (m === "ccGold") { const a = y - disc.y, b = z - disc.z, r = Math.hypot(a, b); return r < 0.06 ? (burn ? "ccEmber" : "ccStoneD") : r < 0.085 ? "ccRed" : dead || Math.cos(Math.atan2(b, a) * 8) > 0.1 ? m : "ccLich"; }
if (cut && m === "ccEmber" && Math.hypot(x - cut.x, y - cut.y, z - cut.z) < 0.18) return dead ? "ccStoneD" : wound(cut, x, y, z);
if (m !== "ccStone" && m !== "ccStoneD") return m;
const l = m === "ccStone" && onBlock(head, x, y, z);
if (l && l[0] > head.hx + head.r - 0.02) {
const ey = Math.abs(l[1]) - 0.088, ez = l[2] - 0.012;
if (burn && ez > 0.05 - 0.55 * Math.abs(ey + 0.05)) return "ccStoneD";
if (Math.abs(ey) < 0.052 - 0.12 * ez && Math.abs(ez) < 0.055) return hi > 0.5 || dead || sh ? (Math.abs(ez) < 0.017 ? "ccBlack" : m) : burn ? "ccEmber" : ez > 0.008 && Math.abs(l[1] < 0 ? l[1] + 0.106 : l[1] - 0.07) < 0.022 ? "ccWhite" : "ccBlack";
if (Math.abs(l[1]) < 0.045 && Math.abs(l[2] + 0.09) < 0.014 + 0.012 * up) return "ccBlack";
}
const t = onBlock(hat, x, y, z); if (t && Math.abs(t[2]) < 0.03 && Math.floor((Math.abs(t[0]) > hat.hx + hat.r - 0.016 ? t[1] : t[0]) * 12 + 100) % 2 === 0) return "ccRed";
if (hurt && !dead && Math.abs(nz3(x, y, z + 0.3, 5, 5) - 0.5) < 0.012 && y > 0) return "ccEmber";
return nz > 0.7 && nz3(x, y, z, 6, 4) > 0.6 ? "ccLich" : nz3(x, y, z, 9, 9) > 0.8 ? "ccStoneD" : m;
},
};
};
const walker = (o, more) => {
const t = o.t || 0;
if (o.anim === "idle") { const s = spSm((t - 0.35) / 0.35); return wallwalker(o, { br: 0.012 * Math.sin(TAU * t), up: s, sh: t > 0.2 && t < 0.3, ...more }); }
if (o.anim === "hit") return wallwalker(o, { hi: 1 - 0.7 * spSm(t), ...more });
if (o.anim === "death") return wallwalker(o, { fall: Math.max(0.02, t), hi: 0.6 * Math.max(0, 1 - 3 * t), ...more });
return wallwalker(o, { w: t * TAU, ...more });
};
creature("cc_wallwalker", (o) => walker(o), walker, wallwalker, BL, onBlock, wound, mix, part);
creature("cc_wallwalker_regrow", (o) => walker(o, { grow: o.look || 1 }), walker, wallwalker, BL, onBlock, wound, mix, part);
const { gbRot, gbK, gbPart, gbE, gbC } = ME.gbRig, { orient } = AK, UP = [0, 0, 1], ACR = [0, 1, 0], AHD = [1, 0, 0], plus = (a, b) => a.map((v, i) => v + b[i]);
mat("ccYak", ["#75605a", 6, 0.16, 0.6, 0.3]); mat("ccOran", ["#e8872b", 5, 0.3, 0.76, 0.25]); mat("ccEye", ["#f0b52a", "#ffe07a"], { em: 0.6, flat: 1 }); mat("ccHoof", ["#33262b", 5, 0.05, 0.32, 0.2]);
const SAILC = { ccTurq: "#1fb3b5", ccWool: "#ddd2bd", ccRed: "#c2357a", ccOran: "#e8872b" };
for (const n in SAILC) mat(n + "S", [SAILC[n], SAILC[n]], { em: 0.35, flat: 1 });
const YO = [0, 0, 0.5], YN = [0.48, 0, 0.66], YH = [0.72, 0, 0.62], YS = [-0.1, 0, 0.88], YF = [[0.34, 0.23], [0.34, -0.23], [-0.36, 0.23], [-0.36, -0.23]], SAILH = 1.14;
const BANDS = ["ccRed", "ccGold", "ccTurq", "ccWool", "ccRed", "ccOran", "ccTurq", "ccWool", "ccRed"], sailW = (v) => 0.36 + 0.34 * v;
const Y0 = { tx: 0, tz: 0, pitch: 0, roll: 0, sz: 1, hp: 0, hy: 0, ey: 0, ew: 1, sw: 0.24, sh: 0.1, sb: 0.2, st: 0, f: [] };
const swing = (a, b) => { const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], s = Math.hypot(...n); return s < 1e-6 ? [1, 0, 0, 0, 1, 0, 0, 0, 1] : gbRot(n.map((v) => v / s), Math.atan2(s, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])); };
const box = (P, part, c, h, m) => B(P.at(c), h.map((v, i) => v * P.s[i]), 0, m, { R: P.Mt, part });
const sailback = (P) => {
const p = [], sx = 1 / Math.sqrt(P.sz), Mb = rmul(gbRot(ACR, P.pitch), gbRot(AHD, P.roll)), body = gbPart(YO, plus(YO, [P.tx, 0, P.tz]), Mb, [sx, sx, P.sz]);
const Mh = rmul(Mb, rmul(gbRot(UP, P.hy), gbRot(ACR, P.hp))), head = gbPart(YN, body.at(YN), Mh, [1, 1, 1]), hd = (x, y, z) => plus(YH, [x, y, z]);
const wool = (c, r, m = "ccYak", ex) => p.push(gbE(body, "body", c, r, m, null, ex));
wool([0, 0, 0.56], [0.62, 0.39, 0.35]); wool([0.2, 0, 0.7], [0.36, 0.33, 0.33], "ccYak", { k2: 0.06 }); wool([-0.36, 0, 0.58], [0.28, 0.33, 0.3], "ccYak", { k2: 0.06 });
for (let i = 0; i < 46; i++) {
const v = 1 - ((i + 0.5) / 46) * 1.4, a = i * 2.4, q = Math.sqrt(1 - v * v), x = 0.6 * q * Math.cos(a), r = 0.09 + 0.012 * (i % 4);
if (v < 0.1 || x > 0.27) wool([x, 0.37 * q * Math.sin(a), 0.58 + (x > 0 ? 0.42 : 0.33) * v], [r, r, r * 1.15], i % 6 ? "ccYak" : "ccFurD");
}
for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU, l = 0.13 + 0.02 * (i % 3); wool([0.57 * Math.cos(a), 0.37 * Math.sin(a), 0.42 - l], [0.055, 0.045, l], i % 4 ? "ccYak" : "ccWool"); }
wool([-0.2, 0, 0.57], [0.48, 0.48, 0.45], "ccRed");
const put = (c, r, m, ex) => p.push(gbE(head, "head", c, r, m, null, ex));
put(YH, [0.21, 0.2, 0.19], "ccYak"); put(hd(-0.14, 0, 0.04), [0.2, 0.2, 0.2], "ccYak"); put(hd(0.17, 0, -0.08), [0.11, 0.135, 0.105], "ccWool", { k2: 0.02 });
for (let i = 0; i < 7; i++) put(hd(0.08 + 0.02 * (i & 1), (i - 3) * 0.05, 0.17 - 0.012 * Math.abs(i - 3)), [0.09, 0.036, 0.07], i & 1 ? "ccFur" : "ccFurD");
for (const s of SIDES) {
const horn = [[-0.02, 0.15, 0.1], [0.02, 0.4, 0.1], [0.14, 0.53, 0.25], [0.24, 0.5, 0.45]], w = [0.08, 0.066, 0.046, 0.014], at = (i) => hd(horn[i][0], s * horn[i][1], horn[i][2]);
for (let i = 0; i < 3; i++) p.push(gbC(head, "head", at(i), at(i + 1), w[i], w[i + 1], "ccWool"));
put(hd(0.015, s * 0.36, 0.1), [0.08, 0.028, 0.08], "ccRed"); put(hd(0.14, s * 0.1, 0.085), [0.075, 0.075, 0.04], "ccYak");
put(hd(0.27, s * 0.05, -0.06), [0.02, 0.022, 0.018], "ccBlack"); p.push(gbC(head, "head", hd(0.23, s * 0.085, -0.13), hd(0.24, s * 0.085, -0.22), 0.022, 0.006, "ccWhite"));
}
const EO = hd(0.15, 0, 0.035), eyes = gbPart(EO, head.at(plus(EO, [-0.11 * P.ey, 0, 0])), Mh, [P.ew, P.ew, P.ew]);
for (const s of SIDES) p.push(gbE(eyes, "eyes", plus(EO, [0, s * 0.105, 0]), [0.055, 0.06, 0.056], "ccEye"), gbE(eyes, "eyes", plus(EO, [0.045, s * 0.1, -0.008]), [0.018, 0.022, 0.034], "ccBlack"));
YF.forEach(([x, y], i) => {
const h = [x, y, 0.44], g = [x, y, 0.09], o = body.at(h), v = plus(plus(g, P.f[i] || [0, 0, 0]), o.map((q) => -q)), l = Math.hypot(...v), k = l / 0.35, n = "leg" + i;
const leg = gbPart(h, o, swing([0, 0, -1], v.map((q) => q / l)), [k, k, k]);
p.push(gbC(leg, n, h, g, 0.135, 0.095, "ccYak"), gbE(leg, n, [x, y, 0.17], [0.135, 0.13, 0.075], "ccYak"));
for (const s of SIDES) p.push(gbE(leg, n, [x + 0.035, y + s * 0.05, 0.06], [0.12, 0.062, 0.06], "ccHoof"));
});
const up = Math.min(1, P.sh), flip = P.sb < 0 ? [-1, 0, 0, 0, 1, 0, 0, 0, 1] : [1, 0, 0, 0, 1, 0, 0, 0, 1];
const sail = gbPart(YS, body.at(plus(YS, [0, 0, -0.32 * (1 - up)])), rmul(rmul(Mb, gbRot(ACR, P.st)), flip), [Math.max(0.05, Math.abs(P.sb)), P.sw, P.sh]);
const belly = (u, v) => 0.3 * (1 - u * u) * Math.sin(Math.PI * (0.12 + 0.78 * v));
for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) {
const v = (j + 0.5) / 9, u = (i - 4) / 4.5, a = Math.abs(u), x = belly(u, v), d = Math.abs(x - belly(a > 0.2 ? a - 0.222 : 0.222, v)) / 2;
p.push(box(sail, "sail", plus(YS, [x, u * sailW(v), v * SAILH]), [0.028 + d, sailW(v) / 9 + 0.012, SAILH / 18 + 0.008], "ccTurq"));
}
for (const s of SIDES) {
for (let j = 0; j < 7; j++) { const v = (j + 0.5) / 6.6; p.push(box(sail, "sail", plus(YS, [-0.02, s * (sailW(v) + 0.02), v * SAILH - 0.03]), [0.036, 0.042, 0.1], "ccFurD")); }
p.push(gbE(sail, "sail", plus(YS, [-0.02, s * (sailW(1.06) + 0.02), 1.09 * SAILH]), [0.055, 0.055, 0.06], "ccOran"));
}
return { prims: p, r: 1.05, h: 2.2, k: 1, detail: (x, y, z, m) => {
if (m === "ccTurq") { const q = sail.inv([x, y, z]), v = (q[2] - YS[2]) / SAILH, u = q[1] / sailW(v), j = v * 9 + 1.6 * Math.abs((((u + 2) * 3.5) % 1) - 0.5) - 0.4; if (Math.abs(u) > 0.9 || v < 0.1) return "ccGold"; const n = v > 0.87 ? "ccOran" : j < 3 ? "ccTurq" : j < 5 ? "ccWool" : "ccRed"; return (v * 9) % 1 < 0.16 ? n : n + "S"; }
if (m === "ccRed") {
const q = body.inv([x, y, z]); if (q[0] > 0.4) return m;
return q[2] < 0.44 ? "ccYak" : q[2] < 0.52 ? "ccGold" : BANDS[Math.max(0, Math.min(8, Math.floor((q[0] + 0.68) * 9.4)))];
}
if (m === "ccYak") {
const q = head.inv([x, y, z]), u = Math.abs(q[1]) - 0.105, e = q[2] - YH[2];
if (q[0] > YH[0] + 0.1 && Math.abs(u) < 0.055 && Math.abs(e - 0.012 - u * u * 9) < 0.013) return "ccBlack";
return nz3(x, y, z, 7, 5) > 0.72 ? "ccFurD" : m;
}
return m;
} };
};
const FULL = { sw: 1, sh: 1, sb: 1 }, DUTY = 0.7, PACE = 0.2, plod = (t, a) => { const u = (t + a) % 1, w = (u - DUTY) / (1 - DUTY); return w < 0 ? [PACE - (2 * PACE * u) / DUTY, 0, 0] : [PACE * (2 * spSm(w) - 1), 0, 0.1 * Math.sin(Math.PI * w)]; };
const FLAT = [[0.4, 0.17, 0.02], [0.4, -0.17, 0.02], [-0.42, 0.15, 0.02], [-0.42, -0.15, 0.02]], feet = (F, k) => F.map((q) => q.map((v) => v * k));
const BRACE = [[0.1, 0.09, 0], [0.1, -0.09, 0], [-0.1, 0.09, 0], [-0.1, -0.09, 0]];
const YCAT = {
rest: () => FULL,
idle: (t, w) => ({ sz: 1 + 0.025 * Math.sin(w), hp: 0.12 + 0.07 * Math.sin(w), hy: 0.05 * Math.sin(w + 1), ey: gbK(t, [[0.5, 0], [0.57, 1], [0.68, 1], [0.76, 0]]) }),
move: (t, w) => ({ f: [plod(t, 0.25), plod(t, 0.75), plod(t, 0), plod(t, 0.5)], roll: 0.075 * Math.sin(w + 0.6), tz: 0.022 * Math.sin(2 * w), pitch: 0.03 * Math.sin(2 * w + 1), hp: 0.1 + 0.09 * Math.sin(2 * w - 0.6), hy: 0.07 * Math.sin(w) }),
hurt: (t) => ({ tx: gbK(t, [[0, 0], [0.15, -0.06], [0.5, 0.01], [1, 0]]), pitch: gbK(t, [[0, 0], [0.15, -0.12], [0.45, 0.03], [1, 0]]), hp: gbK(t, [[0, 0.1], [0.15, 0.4], [1, 0.1]]), ey: gbK(t, [[0, 0], [0.15, 1], [0.6, 1], [1, 0]]) }),
tell: (t, w) => { const k = gbK(t, [[0, 0], [0.12, 1]]), e = spSm((t - 0.4) / 0.6); return { f: feet(BRACE, k), tz: -0.06 * k, tx: gbK(t, [[0, 0], [0.14, -0.07], [0.32, 0.03], [1, 0.09]]), pitch: gbK(t, [[0, 0], [0.14, 0.09], [0.3, -0.09], [0.45, -0.03], [1, 0.05]]), hp: gbK(t, [[0, 0.1], [0.14, 0.4], [0.3, -0.12], [1, 0.02]]), roll: 0.03 * e * Math.sin(5 * w), ew: gbK(t, [[0.1, 1], [0.3, 1.15]]),
sw: gbK(t, [[0.05, 0.24], [0.17, 1.06], [0.3, 0.95], [0.4, 1]]), sh: gbK(t, [[0.09, 0.1], [0.17, 0.28], [0.3, 1.12], [0.38, 0.96], [0.46, 1.02]]), sb: gbK(t, [[0.15, 0.2], [0.34, 0.6], [0.5, 1.15]]) + e * (0.2 + 0.16 * Math.sin(6 * w)), st: 0.1 * e }; },
slide: (t, w) => { const k = gbK(t, [[0, 0.25], [0.14, 1]]), d = gbK(t, [[0.8, 0], [1, 1]]); return { f: feet(FLAT, k), tz: -0.27 * k + gbK(t, [[0.14, 0], [0.24, 0.05], [0.34, 0]]), tx: 0.06, pitch: gbK(t, [[0, 0.05], [0.12, 0.16], [0.3, -0.05], [0.8, 0], [1, 0.07]]), roll: 0.06 * Math.sin(2 * w), hp: gbK(t, [[0, 0], [0.15, -0.3], [0.85, -0.2], [1, 0.1]]), ew: 1.15, sw: 1 - 0.3 * d, sh: 1 - 0.45 * d, sb: 1.4 + 0.12 * Math.sin(4 * w) - 0.8 * d, st: 0.16 - 0.1 * d }; },
back: (t, w) => { const k = gbK(t, [[0, 0.1], [0.16, 1], [0.86, 1], [1, 0.4]]), a = 0.13 * Math.sin(3 * w); return { f: feet([[0.2, 0.08, 0.42 + a], [0.2, -0.08, 0.42 - a], [0.3, 0.13, 0.03], [0.3, -0.13, 0.03]], k), tz: -0.1 * k, tx: -0.08 * k, pitch: -0.42 * k, roll: 0.09 * k * Math.sin(2 * w), hp: 0.2 * k, ew: 1 + 0.4 * k, sw: 1 + 0.12 * k, sh: 1 - 0.12 * k, sb: gbK(t, [[0, 1.2], [0.14, -1.2], [0.24, -0.95], [1, -1.1]]), st: -0.42 * k }; },
death: (t) => { const k = gbK(t, [[0.05, 0], [0.25, 0.45], [0.55, 1]]); return { f: feet(FLAT, 0.9 * k), tz: -0.29 * k, pitch: gbK(t, [[0, 0], [0.25, 0.2], [0.55, 0], [1, 0]]), roll: gbK(t, [[0, 0], [0.12, 0.08], [0.25, -0.06], [0.55, 0.05], [0.75, 0.2], [1, 0.2]]), sz: gbK(t, [[0.5, 1], [0.6, 0.88], [0.72, 0.96], [1, 0.9]]), hp: gbK(t, [[0, 0.1], [0.25, -0.15], [0.55, 0.3], [1, 0.36]]), hy: gbK(t, [[0.25, 0], [0.6, 0.25]]), ey: gbK(t, [[0.3, 0], [0.52, 1]]),
sw: gbK(t, [[0.08, 0.24], [0.25, 0.9], [0.55, 1], [1, 0.95]]), sh: gbK(t, [[0.08, 0.1], [0.28, 0.75], [0.6, 0.2], [1, 0.1]]), sb: gbK(t, [[0.1, 0.2], [0.3, 0.7], [0.6, 1.2]]), st: gbK(t, [[0.2, 0], [0.6, -0.12]]) }; },
};
G.SAILBACK_CLIPS = {
rest: { keys: 1, s: 1 }, idle: { keys: 16, loop: true, s: 2.8 }, move: { keys: 16, loop: true, s: +((2 * PACE) / DUTY / 0.45).toFixed(3) }, hurt: { keys: 8, s: 0.45 },
tell: { keys: 32, s: 3 }, slide: { keys: 14, s: 1.2 }, back: { keys: 16, s: 1.2 }, death: { keys: 14, s: 3, ev: { buckle: 0.25, fall: 0.55, fireflies: 0.6, dissolve: 0.8 } },
};
AK.model("cc_sailback", 1.2, (o) => { const t = Math.max(0, Math.min(1, o.t || 0)); return sailback({ ...Y0, ...(YCAT[o.clip] || YCAT.idle)(t, t * TAU) }); }, 1);
{ const src = [sailback, swing, box, plod, feet, sailW, YO, YN, YH, YS, YF, SAILH, BANDS, DUTY, PACE, FLAT, BRACE, JSON.stringify([Y0, FULL]), ...Object.values(YCAT)].map(String).join(""); ME.ASSET_BY.cc_sailback += src; ME.ASSET_SRC += src; }
creature("cc_sailback_heap", () => {
const p = [E([-0.1, 0, 0.06], [0.5, 0.36, 0.2], "ccYak"), E([-0.06, 0.02, 0.09], [0.4, 0.38, 0.22], "ccRed", { k2: 0.02 }), C([-0.42, 0.34, 0.05], [-0.02, 0.5, 0.06], 0.04, 0.036, "ccFurD"), C([0.05, 0.5, 0.07], [0.3, 0.36, 0.2], 0.036, 0.034, "ccFurD"), E([0.33, 0.34, 0.22], [0.07, 0.07, 0.075], "ccOran")];
for (let i = 0; i < 16; i++) { const a = i * 0.4, r = 0.08 + 0.014 * (i % 4); p.push(E([-0.1 + 0.5 * Math.cos(a), 0.36 * Math.sin(a), 0.05], [r, r, r], i % 5 ? "ccYak" : "ccFurD")); }
for (const s of SIDES) { const h = [[0.44, 0.1, 0.1], [0.5, 0.3, 0.1], [0.64, 0.4, 0.17], [0.76, 0.36, 0.3]].map(([x, y, z]) => [x, s * y - 0.04, z]); [0.07, 0.056, 0.038].forEach((r, i) => p.push(C(h[i], h[i + 1], r, [0.056, 0.038, 0.012][i], "ccWool"))); }
p.push(E([0.46, -0.04, 0.1], [0.15, 0.15, 0.12], "ccYak"), E([0.6, -0.04, 0.07], [0.08, 0.1, 0.07], "ccWool"));
return { prims: p, r: 1, h: 0.45, k: 1, detail: (x, y, z, m) => (m === "ccRed" ? (Math.hypot((x + 0.06) / 0.4, y / 0.38) > 0.9 ? "ccGold" : BANDS[Math.max(0, Math.min(8, Math.floor((x + 0.46 + 0.05 * Math.sin(y * 9)) * 11)))]) : m === "ccYak" && nz3(x, y, z, 7, 5) > 0.72 ? "ccFurD" : m) };
});
const { Y, rz } = AK, FLIP = Math.PI, hy = Math.hypot;
mat("ccWoolD", ["#b39c78", 6, 0.28, 0.72, 0.35]); mat("ccPetal", ["#f59a12", 5, 0.32, 0.64, 0.3]); mat("ccPetalR", ["#e0561a", 5, 0.26, 0.58, 0.3]);
const fret = (u, v) => (((Math.floor(u) % 4) + 4) % 4) > Math.floor(v);
const bits = (n, g, R, size, ms, up = 0.4) => Array.from({ length: n }, (_, i) => {
const a = i * 2.4 + 0.5, r = R * (0.35 + 0.65 * g) * (0.7 + 0.3 * ((i * 5) % 3) / 2);
return B([Math.cos(a) * r, Math.sin(a) * r, size[2] + 0.012 + up * 4 * g * (1 - g) * (0.6 + 0.4 * (i % 3) / 2)], size, 0.008, ms[i % ms.length], { R: rmul(rz(a), ry(FLIP * g * (1 + (i & 1)))) });
});
const pot = (o, q = {}) => {
const { lid = 0, lt = 0, lit = 0, sw = 0, tip = 0, sh = false } = q, run = q.w !== undefined, w = q.w || 0, hurt = !!o.dmg, sn = run ? Math.sin(w) : 0, k = 1 + 0.08 * sw, H = [0, 0, 0.36], L = [0, 0, 0.725 + 0.15 * lid];
const bd = [E(H, [0.32 * k, 0.32 * k, 0.28 * k], "ccFur"), Y([0, 0, 0.63], 0.155, 0.05, "ccFur", { round: 0.02 }), Y([0, 0, 0.69], 0.2, 0.02, "ccFur", { round: 0.015 }), Y([0, 0, 0.706], 0.15, 0.012, "ccBlack")];
if (hurt) bd.push(S([0.02, 0.31, 0.45], 0.14, null, { sub: 1, subm: "ccBlack" }), S([0.02, 0.2, 0.42], 0.09, "ccObs"));
bd.push(C([0.27 * k, 0, 0.22], [0.43 * k, 0, 0.255], 0.075, 0.055, "ccFur"));
for (const s of SIDES) bd.push(C([-0.02, s * 0.28 * k, 0.47], [-0.02, s * 0.43, 0.41 + 0.04 * sn * s], 0.042, 0.042, "ccFur"), C([-0.02, s * 0.43, 0.41 + 0.04 * sn * s], [-0.02, s * 0.31, 0.25], 0.042, 0.036, "ccFur"));
if (lid > 0.15) for (const [x, y, h] of [[0.06, 0.03, 0.17], [-0.05, 0.07, 0.12], [-0.02, -0.07, 0.14]]) bd.push(C([x, y, 0.68], [x * 1.7, y * 1.7, 0.7 + h * lid], 0.045, 0.006, "ccObs"));
const lp = [E(L, [0.185, 0.185, 0.055], "ccFur"), S([0, 0, L[2] + 0.07], 0.042, "ccRed"), C([0, 0, L[2] + 0.09], [-0.09, 0.03, L[2] + 0.12], 0.022, 0.034, "ccRed")], ul = lt ? turned(lp, L, rx(lt)) : null, all = bd.concat(lp);
const ub = turned(all, [0, 0, 0.06], rmul(rx(0.13 * sn), ry(-tip)));
for (const s of SIDES) { const up = Math.max(0, s * sn) * 0.07, fx = run ? -0.1 * Math.cos(w) * s : 0; all.push(C([0.02, s * 0.13, 0.15], [0.03 + fx, s * 0.15, 0.06 + up], 0.062, 0.058, "ccFur"), E([0.08 + fx, s * 0.155, 0.036 + up], [0.12, 0.078, 0.042], "ccFurD")); }
return { prims: all, r: 0.6, h: 1.02, k: 1, detail: (x, y, z, m) => {
if (m === "ccFurD" || m === "ccRed") return m;
const p = ub([x, y, z]), r = hy(p[0], p[1]), v = [p[0], p[1], p[2] - H[2]];
if (m === "ccObs") return hurt && hy(p[0] - 0.06, p[1] - 0.265, p[2] - 0.47) < 0.05 ? "ccEmber" : m;
if (m === "ccBlack") return p[2] > 0.7 && lit > 0.3 && nz3(x, y, 0, 14, 4) > 0.45 ? "ccEmber" : m;
if (p[2] > L[2] - 0.05 && r < 0.2 && (lid > 0.1 || p[2] > 0.715)) { const a = ul ? ul(p) : p, e = hy(a[0], a[1]); return e > 0.1 && e < 0.14 ? "ccWool" : m; }
if (p[0] > 0.3 * k && Math.abs(p[1]) < 0.09 && p[2] < 0.34) return p[0] > 0.45 * k && hy(p[1], p[2] - 0.26) < 0.036 ? (lit > 0.5 ? "ccEmber" : "ccBlack") : p[0] > 0.43 * k ? "ccWool" : m;
if (r > 0.335 * k) return m;
if (p[2] > 0.665) return "ccWool";
if ((lit > 0.2 || (hurt && hy(p[0] - 0.02, p[1] - 0.31, p[2] - 0.45) < 0.26)) && Math.abs(nz3(p[0], p[1], p[2], 6, 8) - 0.5) < 0.018 + 0.02 * lit) return "ccEmber";
const e = v[0] > 0.05 && eyes(v, { at: [0.34, 0.16], er: 0.2, rim: "ccWool", sh, burn: lit > 0.5 }); if (e) return e;
const b = (p[2] - 0.5) / (0.1 * k); if (b > -0.16 && b < 1.16) return b < 0 || b > 1 ? "ccRed" : fret(Math.atan2(p[1], p[0]) * 7.64 + 60, b * 3) ? "ccBlack" : "ccWool";
return p[2] > 0.15 && p[2] < 0.185 ? "ccTurq" : m;
} };
};
const potFall = (o, f) => {
if (f < 0.2) return pot(o, { sw: 1, lit: 1, lid: 1, lt: 0.35, tip: 0.1 });
const g = spSm((f - 0.2) / 0.7), p = [E([0, 0, 0.27], [0.32, 0.32, 0.27], "ccFur"), S([0, 0, 0.33], 0.28, null, { sub: 1, subm: "ccFurD" }), B([0, 0, 0.55], [0.4, 0.4, 0.35], 0, null, { sub: 1, subm: "ccWool" })];
p.push(...bits(9, g, 0.62, [0.12, 0.085, 0.014], ["ccFur", "ccWool", "ccFur", "ccFurD"]), E([-0.36 - 0.12 * g, -0.3 * g, 0.06 + 0.9 * (1 - g)], [0.18, 0.18, 0.05], "ccFur"), S([-0.36 - 0.12 * g, -0.3 * g, 0.12 + 0.9 * (1 - g)], 0.042, "ccRed"));
return { prims: p, r: 0.85, h: 1.1, k: 1, detail: (x, y, z, m) => (m === "ccWool" && z < 0.12 && fret(x * 26 + 60, (((y * 26 + 60) % 3) + 3) % 3) ? "ccBlack" : m === "ccFur" && hy(x, y) < 0.33 && z > 0.15 && z < 0.18 ? "ccTurq" : m === "ccFurD" && hy(x, y) < 0.2 && g < 0.9 && nz3(x, y, z, 12, 5) > 0.5 ? "ccEmber" : m) };
};
creature("cc_whistlepot", (o) => {
const t = o.t || 0;
if (o.anim === "idle") { const s = spSm((t - 0.4) / 0.3); return pot(o, { sh: t > 0.2 && t < 0.3, lid: Math.max(0.35 * Math.max(0, Math.sin(4 * TAU * t)) * (t < 0.4), 0.75 * s), lt: 0.16 * Math.sin(3 * TAU * t), sw: s, lit: s, tip: 0.1 * s }); }
if (o.anim === "hit") { const f = 1 - 0.7 * spSm(t); return pot(o, { sh: f > 0.5, tip: 0.3 * f, lid: 0.6 * f, lt: -0.4 * f }); }
if (o.anim === "death") return potFall(o, t);
return pot(o, { w: t * TAU, lid: 0.3 * Math.max(0, Math.sin(2 * t * TAU - 0.9)), lt: 0.12 * Math.sin(t * TAU - 0.9) });
}, pot, potFall, fret, bits);
const shardling = (o, { w, up = 0, low = 0, blink = 0 }) => {
const run = w !== undefined, z0 = 0.17 - 0.07 * low + (run ? 0.018 * Math.abs(Math.sin(w)) : 0), h = [0.05, 0, z0], p = [], n = 1 + 0.4 * up;
for (const [a, b, r] of [[[-0.03, 0, z0 - 0.03], [-0.13, 0.01, z0 + 0.27 * n], 0.1], [[0.02, 0.05, z0 - 0.03], [0.05, 0.14, z0 + 0.17 * n], 0.075], [[-0.02, -0.05, z0 - 0.03], [-0.04, -0.17, z0 + 0.13 * n], 0.07]]) p.push(C(a, b, r, 0.006, "ccObs"));
p.push(S(h, 0.12, "ccObs"));
for (const s of SIDES) for (const [x, j] of [[0.08, 0], [-0.09, 1]]) {
const a = (w || 0) + (s > 0 ? 0 : Math.PI) + j * Math.PI, fx = run ? -0.08 * Math.cos(a) : 0, u = run ? Math.max(0, Math.sin(a)) * 0.06 : 0, kn = [x * 1.7 + fx * 0.5, s * 0.19, z0 + 0.01 + u];
p.push(C([x, s * 0.05, z0 - 0.03], kn, 0.028, 0.022, "ccObs"), C(kn, [x * 2.1 + fx, s * 0.23, u], 0.022, 0.006, "ccObs"));
}
return { prims: p, r: 0.36, h: 0.62, k: 1, detail: (x, y, z, m, nx) => {
const v = [x - h[0], y, z - h[2]], l = hy(...v), d = hy(v[0] / l - 0.86, v[1] / l, v[2] / l - 0.5);
if (l < 0.135 && d < 0.66) return blink ? (Math.abs(v[2] / l - 0.42) < 0.1 ? "ccEmber" : m) : d < 0.2 ? "ccBlack" : d < 0.56 ? "ccEmber" : m;
return z > z0 + 0.03 && nx > 0.35 ? "ccObsL" : m;
} };
};
creature("cc_shardling", (o) => {
const t = o.t || 0;
if (o.anim === "idle") { const s = spSm((t - 0.4) / 0.3); return shardling(o, { up: s, low: 0.8 * s * (t < 0.9), blink: t > 0.2 && t < 0.3 }); }
if (o.anim === "hit") return shardling(o, { low: 1 - 0.6 * t, up: -0.4 * (1 - t), blink: 1 });
if (o.anim === "death") { const g = spSm(t); return t < 0.2 ? shardling(o, { up: 0.6, low: 0.5 }) : { prims: [...bits(7, g, 0.33, [0.085, 0.036, 0.014], ["ccObs", "ccObsL", "ccObs"], 0.25), S([0.03, 0, 0.045], 0.06, "ccObs")], r: 0.5, h: 0.6, k: 1, detail: (x, y, z, m) => (m === "ccObs" && hy(x - 0.03, y, z - 0.1) < 0.05 && g < 0.9 ? "ccEmber" : m) }; }
return shardling(o, { w: t * TAU });
}, shardling, bits);
const marigold = (o, { w, op = 0, lit = 0, nod = 0, f = 0, sh = 1 }) => {
const run = w !== undefined, hurt = !!o.dmg, bob = run ? 0.018 * (1 - Math.cos(2 * w)) : 0, sway = run ? 0.05 * Math.sin(w) : 0, g = spSm(f), mx = mix;
const h = mx([0.09 + 0.05 * nod, sway, 0.55 + bob - 0.05 * nod + 0.05 * lit], [0.12, 0.03, 0.1], g), n0 = [0.66, 0.1 + sway, 0.5 - 0.8 * nod + 0.2 * lit], n1 = mx(n0, [0.25, 0.1, 1], g), Q = orient(n1, [0, 0, 1]), U = [Q[0], Q[1], Q[2]], V = [Q[3], Q[4], Q[5]], F = [Q[6], Q[7], Q[8]], P3 = (c, a, b, d) => c.map((v, i) => v + U[i] * a + V[i] * b + F[i] * d), p = [];
if (g < 0.95) p.push(C([0, 0, 0.13 - 0.06 * g], P3(h, 0, 0, -0.08), 0.052, 0.045, "ccJade"));
for (const [c, l, wd, mt, bk, lift] of [[12, 0.13, 0.082, "ccPetalR", -0.1, 0.05], [10, 0.105, 0.07, "ccPetal", -0.055, 0.35]]) for (let i = 0; i < c; i++) {
if (hurt && i > 1 && i < 6) continue;
const a = (i / c) * TAU + bk * 5, e = lift - 0.55 * op + (op < 0 ? -op * 0.5 : 0) + (run ? 0.08 * Math.sin(w * 2 + i) : 0), ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e), r = 0.135 + l * (1 + 0.12 * op);
const c0 = P3(h, ca * r * ce, sa * r * ce, bk + r * se), d = P3([0, 0, 0], ca * ce, sa * ce, se), nn = P3([0, 0, 0], -ca * se, -sa * se, ce);
const fell = [0.08 + Math.cos(a) * (0.26 + 0.12 * (i % 3) + (mt === "ccPetal" ? -0.08 : 0.05)), Math.sin(a) * (0.26 + 0.12 * (i % 3)), 0.03];
p.push(E(g ? mx(c0, fell, g) : c0, [l, wd, 0.036], mt, { R: orient(g ? mx(nn, [0.1 * ca, 0.1 * sa, 1], g) : nn, g ? mx(d, [Math.cos(a * 2), Math.sin(a * 2), 0], g) : d) }));
}
p.push(S(h, 0.18, "ccWool"));
for (let i = 0; i < 6; i++) {
const a = (i / 6) * TAU + 0.4, c = Math.cos(a), s = Math.sin(a), b = (w || 0) + (i & 1) * Math.PI, fx = run ? -0.092 * Math.cos(b) : 0, u = run ? Math.max(0, Math.sin(b)) * 0.07 : 0, kn = [c * 0.18 + fx * 0.5, s * 0.18, (0.15 + u) * (1 - 0.7 * g)];
p.push(C([c * 0.02, s * 0.02, 0.16 - 0.1 * g], kn, 0.04, 0.032, "ccJade"), C(kn, [c * (0.27 + 0.1 * g) + fx, s * (0.27 + 0.1 * g), 0.012 + u], 0.032, 0.012, "ccJade"));
}
for (const s of SIDES) if (g < 0.95) p.push(E([0.02, s * (0.17 + 0.02 * lit), 0.31 - 0.14 * g + 0.09 * lit], [0.065, 0.14, 0.028], "ccJadeL", { R: rx(s * (0.35 + 0.6 * lit)) }));
return { prims: p, r: 0.66, h: 1.05, k: 1, detail: (x, y, z, m) => {
const v = [x - h[0], y - h[1], z - h[2]], a = dot(v, F), b = dot(v, V), c = dot(v, U);
if (m === "ccPetal" || m === "ccPetalR") return m === "ccPetalR" && hy(b, c) > 0.32 && !g ? "ccPetal" : m;
if (m !== "ccWool" || a < 0.02) return m;
const e = eyes([a, b, c], { at: [0.36, 0.14], er: lit > 0.5 ? 0.33 : 0.27, rim: lit > 0.5 ? "ccBlack" : "ccWool", sh: sh && lit < 0.5, burn: lit > 0.5, dark: g > 0.5 }); if (e && e !== "ccWool") return e;
if (hurt && Math.abs(b - 0.03 - 0.25 * Math.abs(c)) < 0.008 && c > -0.02) return "ccBlack";
const j = c + 0.075 - b * b * 5, w1 = lit > 0.5; if (Math.abs(b) < (w1 ? 0.1 : 0.08) && (w1 ? j < 0.012 && j > -0.045 : Math.abs(j) < 0.01)) return w1 && j > -0.01 && Math.floor(b * 40 + 90) % 2 ? "ccWhite" : "ccBlack";
return hy(b, c - 0.115) < 0.024 ? "ccRed" : hy(Math.abs(b) - 0.12, c + 0.04) < 0.025 ? "ccPink" : m;
} };
};
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
creature("cc_marigold", (o) => {
const t = o.t || 0;
if (o.anim === "idle") { const s = spSm((t - 0.35) / 0.3); return marigold(o, { op: -0.25 * Math.sin(TAU * t) * (t < 0.35) + s, lit: s, nod: 0.12 * (1 - s) }); }
if (o.anim === "hit") { const f = 1 - 0.7 * spSm(t); return marigold(o, { op: -0.55 * f, nod: 0.3 * f }); }
if (o.anim === "death") return marigold(o, { op: 0.4, sh: 0, lit: t < 0.2 ? 0.4 : 0, nod: -0.4 * (1 - t), f: t });
return marigold(o, { w: t * TAU, nod: 0.05 * Math.sin(2 * t * TAU) });
}, marigold, dot, mix);
const WH = 0.86, WN = [0.46, 0, WH - 0.02], WF = [0.78, 0.04, WH + 0.1], WL6 = [0, 1, 2, 3, 4, 5];
const WX = [[0.5, 0.6, 0.62], [-0.74, -0.42, 0.52], [0.5, -0.6, 0.62], [-0.74, 0.42, 0.52], [0.3, 0, 0.95], [-0.5, 0, 0.86]];
const weave = (u, v) => ["ccRed", v & 1 ? "ccRed" : "ccPetal", "ccPetal", "ccWool", v & 1 ? "ccTurq" : "ccWool", "ccBlue"][((u % 6) + 6) % 6];
const W0 = { h: WH, tx: 0, pitch: 0, roll: 0, sz: 1, hp: 0, hy: 0, hr: 0, f: [] };
const wool = (P) => {
const p = [], sx = 1 / Math.sqrt(P.sz), rl = [0.6, 0.52, 0.44], O = [0, 0, WH], Mb = rmul(gbRot(ACR, P.pitch), gbRot(AHD, P.roll)), body = gbPart(O, [P.tx, 0, P.h], Mb, [sx, sx, P.sz]);
const Mh = rmul(Mb, rmul(gbRot(UP, P.hy), rmul(gbRot(ACR, P.hp), gbRot(AHD, P.hr)))), head = gbPart(WN, body.at(WN), Mh, [1, 1, 1]), hd = (x, y, z) => plus(WF, [x, y, z]);
const w = (c, r, m = "ccWool", k2 = 0.02) => p.push(gbE(body, "body", c, r, m, null, { k2 })), put = (c, r, m, ex) => p.push(gbE(head, "head", c, r, m, null, ex)), cord = (P, n, a, b, r, q, m) => p.push(gbC(P, n, a, b, r, q, m));
w(O, rl, "ccWool", 0.08);
for (let i = 0; i < 40; i++) {
const a = i * 2.39996, c = 1 - ((i + 0.5) / 40) * 1.4, r = Math.sqrt(Math.max(0, 1 - c * c)), x = Math.cos(a) * r, y = Math.sin(a) * r, q = 0.13 + 0.01 * ((i * 7) % 5); if (x > 0.62 && Math.abs(y) < 0.55 && c < 0.7) continue;
w([x * rl[0], y * rl[1], WH + c * rl[2]], [q, q, q]);
}
w([-0.08, 0, WH + 0.05], [0.34, rl[1] + 0.15, rl[2] + 0.14], "ccRed", 0);
cord(head, "head", WN, WF, 0.16, 0.12, "ccWool"); put(WF, [0.2, 0.2, 0.19], "ccHide", { k2: 0.02 }); put(hd(0.17, 0, -0.08), [0.09, 0.095, 0.07], "ccWool", { k2: 0.02 });
for (const [x, y, r] of [[-0.05, 0, 0.11], [-0.12, 0.09, 0.094], [-0.12, -0.09, 0.094]]) put(hd(x, y, 0.2), [r, r, r], "ccWool");
for (const s of SIDES) {
put(hd(-0.05, s * 0.25, 0.065), [0.045, 0.11, 0.05], "ccHide"); cord(head, "head", hd(-0.05, s * 0.33, 0.04), hd(-0.05, s * 0.35, -0.11), 0.02, 0.04, s > 0 ? "ccRed" : "ccTurq");
for (let i = 0; i < 4; i++) cord(body, "body", [-0.27 + i * 0.125, s * 0.63, WH + 0.05], [-0.27 + i * 0.125, s * 0.65, WH - 0.17], 0.022, 0.038, ["ccRed", "ccTurq", "ccPetal", "ccBlue"][i]);
for (const i of WL6) {
const x = 0.44 - i * 0.18, u = 0.5 + 0.06 * (i & 1), H = [x, s * 0.3, WH - 0.26], kn = [x + 0.02, s * (u + 0.06), 0.4], g = [x + (i & 1 ? 0.07 : -0.05), s * (u + 0.13), 0], [fx, fy, fz] = P.f[i + (s > 0 ? 0 : 6)] || [0, 0, 0];
const o = body.at(H), r = plus(g, H.map((q) => -q)), v = plus(plus(g, [fx, s * fy, fz]), o.map((q) => -q)), l = Math.hypot(...r), m = Math.hypot(...v), n = "leg" + (s > 0 ? "L" : "R") + i, leg = gbPart(H, o, swing(r.map((q) => q / l), v.map((q) => q / m)), [m / l, m / l, m / l]);
cord(leg, n, H, kn, 0.055, 0.042, "ccObs"); cord(leg, n, kn, g, 0.042, 0.012, "ccObs"); p.push(gbE(leg, n, kn, [0.054, 0.054, 0.054], "ccWoolD"));
}
}
const face = WX.map((d, i) => {
const c = d.map((v, j) => O[j] + v * rl[j] * 1.24), F = gbPart(c, body.at(c), rmul(Mb, rmul(gbRot(UP, Math.atan2(d[1], d[0])), gbRot(ACR, -0.3))), [1, 1, 1]), n = "face" + i, m = ["ccFur", "ccOran", "ccFurD"][i % 3], piv = { pivot: d.map((v, j) => O[j] + v * rl[j] * 0.8) }, on = (x, y, z, r, m) => p.push(gbE(F, n, plus(c, [x, y, z]), r, m, null, piv));
on(0, 0, 0, [0.15, 0.16, 0.145], m); on(0.13, 0, -0.045, [0.05, 0.065, 0.045], "ccYak");
for (const s of SIDES) on(-0.01, s * 0.12, 0.13, [0.04, 0.055, 0.075], m);
return (q) => { const v = plus(F.inv(q), c.map((e) => -e)); return hy(...v) < 0.24 ? v : null; };
});
return { prims: p, r: 1.05, h: 1.62, k: 1, detail: (x, y, z, m, nx, ny, nz) => {
if (m === "ccObs") return z < 0.1 || nz > 0.72 ? "ccObsL" : m;
if (m === "ccFur" || m === "ccFurD" || m === "ccOran") { for (const f of face) { const v = f([x, y, z]); if (v) return eyes(v, { at: [0.5, 0.2], er: 0.36, rim: "ccWool" }) || m; } return m; }
if (m === "ccYak") { for (const f of face) { const v = f([x, y, z]); if (v) return v[0] > 0.15 && v[2] > -0.04 && Math.abs(v[1]) < 0.024 ? "ccPink" : "ccWool"; } return "ccWool"; }
if (m === "ccRed" || m === "ccWool" || m === "ccHide") [x, y, z] = body.inv([x, y, z]);
if (m === "ccRed" && x < 0.27 && z > WH - 0.35) return weave(Math.floor(x * 16 + 60), Math.floor(y * 10 + 60));
const v = plus(head.inv(body.at([x, y, z])), WF.map((q) => -q));
if (v[0] > -0.02 && hy(...v) < 0.31 && v[2] < 0.15) {
const y = Math.abs(v[1]) - 0.082, q = v[2] - 0.045; if (m === "ccHide" && v[0] > 0.05 && Math.abs(y) < 0.052 && Math.abs(q + 0.45 * y + 9 * y * y - 0.01) < 0.013) return "ccBlack";
return v[0] > 0.2 && v[2] > -0.07 && Math.abs(v[1]) < 0.03 ? "ccPink" : m === "ccWool" && v[0] > 0.1 && Math.abs(v[2] + 0.11 - v[1] * v[1] * 4) < 0.01 && Math.abs(v[1]) < 0.06 ? "ccBlack" : m;
}
return m === "ccWool" && nz3(x, y, z, 7, 3) > 0.66 ? "ccWoolD" : m;
} };
};
const WDUTY = 0.6, WSTEP = 0.5, trot = (t, out, up) => [0, 0.5].flatMap((o) => WL6.map((i) => { const u = (t + o + 2 - i * 0.17) % 1, w = (u - WDUTY) / (1 - WDUTY), a = (WSTEP * WDUTY) / 2; return w < 0 ? [a - WSTEP * u, out, 0] : [a * (2 * spSm(w) - 1), out, up * Math.sin(Math.PI * w)]; }));
const LOW = 0.47, stand = (out) => trot(0, out, 0).map((q, i) => [0.03 * Math.sin(i * 2.6), q[1], 0]);
const goes = (n) => (t, w) => { const k = n / 6; return { h: LOW + 0.81 * k + (0.012 + 0.05 * k) * Math.sin(2 * w), f: trot(t, 0.12 - 0.14 * k, 0.07 + 0.2 * k), sz: 0.88 + 0.18 * k + 0.03 * k * Math.sin(2 * w + 1), pitch: -0.05 * k + (0.02 + 0.075 * k) * Math.sin(2 * w + 1.2), roll: (0.05 - 0.01 * k) * Math.sin(w), hp: 0.3 - 0.4 * k + (0.12 + 0.05 * k) * Math.sin(2 * w - 0.4), hy: 0.08 * Math.sin(w), hr: 0.06 * Math.sin(w + 1) }; };
const WCAT = {
rest: () => ({}),
...Object.fromEntries([...WL6, 6].map((n) => ["go" + n, goes(n)])),
idle: (t, w) => ({ h: LOW + 0.012 * Math.sin(w), f: stand(0.12), sz: 0.88 + 0.03 * Math.sin(w), hp: 0.36 + 0.08 * Math.sin(w - 0.8), hr: 0.04 * Math.sin(w) }),
dip: (t, w) => ({ h: 0.54, tx: 0.06, f: trot(t, 0.1, 0.1), sz: 0.94, pitch: 0.42, hp: 0.62, hy: 0.06 * Math.sin(w) }),
shake: (t) => { const e = gbK(t, [[0, 0], [0.1, 1], [0.6, 0.9], [0.85, 0]]), a = t * TAU * 5; return { h: gbK(t, [[0, 1.05], [0.6, 0.86], [0.85, LOW - 0.05], [1, LOW]]), f: stand(gbK(t, [[0, 0], [0.12, 0.18], [1, 0.12]])).map((q, i) => [q[0], q[1], 0.07 * e * Math.max(0, Math.sin(a + (i > 5 ? Math.PI : 0)))]), sz: gbK(t, [[0, 1], [0.15, 0.9], [0.6, 1.04], [0.88, 0.8], [1, 0.88]]), roll: 0.34 * e * Math.sin(a), hy: 0.45 * e * Math.sin(a + 1.1), hr: 0.5 * e * Math.sin(a + 0.8), hp: gbK(t, [[0, -0.15], [0.6, -0.1], [0.88, 0.5], [1, 0.36]]) }; },
death: (t) => { const k = gbK(t, [[0, 0], [0.16, 0.1], [0.5, 1]]); return { h: gbK(t, [[0, 0.9], [0.14, 0.96], [0.5, 0.4], [0.6, 0.45], [1, 0.36]]), f: stand(0.12 + 0.2 * k), pitch: gbK(t, [[0, 0], [0.14, -0.1], [0.36, 0.26], [0.58, 0]]), roll: gbK(t, [[0.1, 0], [0.3, 0.07], [0.6, -0.04], [1, 0]]), sz: gbK(t, [[0.4, 1], [0.52, 0.76], [0.64, 0.92], [1, 0.72]]), hp: gbK(t, [[0, 0], [0.14, -0.3], [0.4, 0.3], [0.62, 0.42], [1, 0.5]]), hr: gbK(t, [[0.4, 0], [0.7, 0.3]]) }; },
};
G.WOOL_STEP = WSTEP; G.WOOLGATHER_CLIPS = Object.fromEntries(Object.keys(WCAT).map((n) => [n, { rest: { keys: 1, s: 1 }, idle: { keys: 10, loop: true, s: 3 }, shake: { keys: 28, s: 1 }, death: { keys: 14, s: 3 } }[n] || { keys: 15, loop: true, s: WSTEP }]));
creature("cc_woolgather", (o) => { const t = o.t || 0; return wool({ ...W0, ...(o.clip ? WCAT[o.clip](t, t * TAU) : { ...goes(2)(t, t * TAU), pitch: 0, sz: 1 }) }); }, wool, swing, weave, trot, stand, goes, WX, WN, WF, WH, WDUTY, WSTEP, LOW, JSON.stringify(W0), ...Object.values(WCAT));
creature("cc_cottonring", () => { const p = []; for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU, r = 0.6 + 0.07 * Math.sin(i * 2.7), h = 0.13 + 0.05 * ((i * 5) % 4), x = Math.cos(a) * r, y = Math.sin(a) * r, l = 0.03 * Math.sin(i * 1.9); p.push(C([x, y, 0], [x + l, y, h], 0.016, 0.01, "ccJade"), E([x + l, y, h + 0.035], [0.05, 0.05, 0.045 + 0.01 * (i % 3)], "ccWool"), C([x - 0.03, y + 0.02, 0], [x - 0.07, y + 0.05, h * 0.6], 0.016, 0.004, "ccJadeL")); } return { prims: p, r: 0.8, h: 0.4, k: 1, detail: (x, y, z, m) => (m === "ccWool" && nz3(x, y, z, 16, 3) > 0.7 ? "ccWhite" : m) }; });
const moss = AK.stoneMoss("tbStone", 11, 0.62), stone = (name, h, r, fn) => AK.model(name, 1, () => Object.assign({ r, h, k: 1 }, fn()), 1);
G.TOMB_RAMPS.tbTooth = ["#b5652c", 5, 0.2, 0.82, 0.12];
stone("tb_glasstooth", 0.4, 0.26, () => {
const p = [B([0, 0, 0.022], [0.09, 0.14, 0.022], 0.01, "tbStoneDk"), E([0, 0, 0.2], [0.06, 0.115, 0.095], "tbStone", { k2: 0.02 }), E([0.05, 0, 0.165], [0.04, 0.05, 0.035], "tbStone", { k2: 0.02 })];
for (const s of SIDES) p.push(E([0, s * 0.1, 0.275], [0.03, 0.04, 0.034], "tbTooth"), C([0.055, s * 0.032, 0.15], [0.07, s * 0.04, 0.03], 0.021, 0.008, "ccObs"), S([0.058, s * 0.062, 0.215], 0.019, null, { sub: 1, subm: "tbStoneDk" }));
for (let i = -1; i < 2; i++) p.push(C([0, i * 0.035, 0.27], [-0.01, i * 0.05, 0.34 - 0.02 * Math.abs(i)], 0.022, 0.006, "tbTooth"));
return { prims: p, detail: moss };
});
const foot = (h) => B([0, 0, 0.022], [0.09, h, 0.022], 0.01, "tbStoneDk");
G.TOMB_RAMPS.tbStep = ["#cf9f7e", 5, 0.26, 0.84, 0.12]; G.TOMB_RAMPS.tbNeedle = ["#1f8a5e", 5, 0.16, 0.66, 0.12]; G.TOMB_RAMPS.tbDisc = ["#e2a92e", 5, 0.24, 0.8, 0.12]; G.TOMB_RAMPS.tbSail = ["#c2357a", 5, 0.26, 0.7, 0.12];
stone("tb_stepshell", 0.36, 0.2, () => ({
prims: [foot(0.15), B([0, 0, 0.075], [0.055, 0.135, 0.034], 0.008, "tbStone"), B([0, 0, 0.14], [0.05, 0.095, 0.032], 0.008, "tbStep"), B([0, 0, 0.202], [0.045, 0.058, 0.03], 0.008, "tbStone"), ...SIDES.map((s) => E([0, s * 0.036, 0.27], [0.02, 0.026, 0.055], "tbStep"))], detail: moss }));
stone("tb_needlewing", 0.36, 0.24, () => {
const p = [foot(0.1), B([0, 0, 0.13], [0.034, 0.055, 0.11], 0.02, "tbStone"), E([0, 0, 0.265], [0.042, 0.052, 0.048], "tbNeedle", { k2: 0.01 }), C([0.045, 0, 0.255], [0.055, 0, 0.075], 0.02, 0.007, "ccObs")];
for (const s of SIDES) for (let i = 0; i < 3; i++) p.push(C([0, s * 0.045, 0.19 - 0.02 * i], [0, s * (0.19 - 0.02 * i), 0.3 - 0.085 * i], 0.026, 0.016, i & 1 ? "tbStone" : "tbNeedle"));
return { prims: p, detail: moss }; });
stone("tb_wallwalker", 0.36, 0.2, () => ({
prims: [foot(0.16), B([0, -0.07, 0.08], [0.05, 0.062, 0.036], 0.01, "tbStone"), B([0, 0.065, 0.08], [0.052, 0.066, 0.036], 0.01, "tbStoneDk"), B([0, 0, 0.18], [0.055, 0.11, 0.058], 0.012, "tbStone"), B([0, -0.05, 0.268], [0.05, 0.055, 0.026], 0.01, "tbStoneDk"), B([0, 0.062, 0.265], [0.048, 0.048, 0.024], 0.01, "tbStone"), AK.Y([0.055, 0, 0.18], 0.045, 0.014, "tbDisc", { R: AK.orient([1, 0, 0], [0, 0, 1]) })], detail: moss }));
stone("tb_sailback", 0.5, 0.27, () => {
const p = [foot(0.16), E([0.03, 0, 0.11], [0.06, 0.085, 0.075], "tbStone", { k2: 0.02 }), E([0.08, 0, 0.075], [0.03, 0.05, 0.035], "tbStoneDk")];
for (let i = 0; i < 5; i++) p.push(B([-0.025, 0, 0.205 + 0.052 * i], [0.022, 0.085 + 0.014 * i, 0.026], 0.004, ["tbSail", "tbDisc", "tbStone", "tbSail", "tbDisc"][i]));
for (const s of SIDES) p.push(C([0.03, s * 0.06, 0.14], [0.03, s * 0.15, 0.13], 0.026, 0.022, "tbStone"), C([0.03, s * 0.15, 0.13], [0.03, s * 0.2, 0.22], 0.022, 0.006, "tbStone"), C([-0.025, s * 0.09, 0.17], [-0.025, s * 0.165, 0.46], 0.017, 0.017, "tbStoneDk"));
return { prims: p, detail: moss };
});
G.TOMB_RAMPS.tbPetal = ["#f59a12", 5, 0.26, 0.76, 0.12]; G.TOMB_RAMPS.tbWool = ["#e6d9c0", 5, 0.4, 0.88, 0.12];
stone("tb_whistlepot", 0.36, 0.2, () => ({
prims: [foot(0.14), E([0, 0, 0.15], [0.07, 0.125, 0.115], "tbStone", { k2: 0.01 }), B([0, 0, 0.3], [0.2, 0.2, 0.055], 0, null, { sub: 1, subm: "tbStoneDk" }), C([0.05, 0, 0.09], [0.105, 0, 0.11], 0.03, 0.024, "tbTooth"), C([0, -0.085, 0.2], [0, -0.11, 0.3], 0.034, 0.008, "tbTooth"), C([0, 0.08, 0.2], [0, 0.098, 0.275], 0.032, 0.008, "tbTooth"), C([0, 0.015, 0.2], [-0.01, 0.03, 0.35], 0.024, 0.004, "ccObs"), C([0, -0.03, 0.2], [0, -0.045, 0.3], 0.02, 0.004, "ccObsL")],
detail: (x, y, z, m) => (m === "tbStone" && z > 0.155 && z < 0.2 ? (fret(y * 62 + 60, (z - 0.155) * 66) ? "tbStoneDk" : "tbTooth") : moss(x, y, z, m)) }));
stone("tb_shardling", 0.2, 0.12, () => ({
prims: [E([0, 0, 0.04], [0.055, 0.078, 0.046], "tbStone"), C([0, 0, 0.05], [-0.01, 0.006, 0.19], 0.036, 0.005, "ccObs"), C([0, 0.04, 0.05], [0, 0.088, 0.135], 0.026, 0.004, "ccObsL"), C([0, -0.04, 0.05], [0, -0.084, 0.115], 0.025, 0.004, "ccObs"), E([0.052, 0, 0.05], [0.01, 0.022, 0.015], "tbStoneDk")], detail: null }));
const asleep = (y, z, h) => Math.abs(Math.abs(y) - 0.041) < 0.021 && Math.abs(z - h) < 0.011;
stone("tb_marigold", 0.38, 0.22, () => {
const p = [foot(0.1), C([0, 0, 0.03], [0, 0, 0.2], 0.03, 0.026, "tbStone"), E([0.005, 0, 0.24], [0.034, 0.062, 0.066], "tbStone")];
for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU, c = Math.cos(a), s = Math.sin(a); p.push(E([-0.012, c * 0.095, 0.24 + s * 0.095], [0.046, 0.03, 0.02], "tbPetal", { R: AK.orient([1, 0, 0], [0, c, s]) })); }
for (const s of SIDES) p.push(E([0, s * 0.062, 0.085], [0.02, 0.052, 0.016], "tbStoneDk"));
return { prims: p, detail: (x, y, z, m) => (m === "tbStone" && x > 0.02 && (asleep(y, z, 0.25) || (Math.abs(y) < 0.018 && Math.abs(z - 0.207) < 0.01)) ? "tbStoneDk" : moss(x, y, z, m)) }; });
stone("tb_woolgather", 0.42, 0.3, () => {
const p = [foot(0.19), E([0, 0, 0.18], [0.062, 0.165, 0.14], "tbStone", { k2: 0.02 }), E([0.064, 0, 0.13], [0.034, 0.06, 0.054], "tbStone")];
for (let i = 0; i < 9; i++) { const a = (i / 8) * Math.PI; p.push(S([0, Math.cos(a) * 0.16, 0.2 + Math.sin(a) * 0.135], 0.05 + 0.008 * (i % 2), "tbWool", { k2: 0.01 })); }
for (const s of SIDES) { p.push(E([0.05, s * 0.078, 0.148], [0.016, 0.034, 0.017], "tbStone")); for (let i = 0; i < 2; i++) { const k = [-0.01, s * (0.225 + 0.04 * i), 0.18 - 0.05 * i]; p.push(C([-0.01, s * 0.15, 0.13], k, 0.02, 0.016, "ccObs"), C(k, [0, s * (0.235 + 0.045 * i), 0.02], 0.016, 0.005, "ccObs")); } }
return { prims: p, detail: (x, y, z, m) => { const b = Math.abs(y - 0.075); return m !== "ccObs" && x < 0.075 && z > 0.17 && b < 0.034 ? (b < 0.018 ? "ccRed" : "ccTurq") : m === "tbStone" && x > 0.07 && asleep(y, z, 0.138) ? "tbStoneDk" : moss(x, y, z, m); } }; });
const svg = (body) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const now = (kind, look, tomb, glyph) => { Object.assign(G.CREATURE_MODELS[kind], look); if (tomb) G.TOMB_MODELS[kind] = tomb; G.ENEMY_ICONS[kind] = svg(glyph); };
now("grub", { name: "cc_glasstooth", size: 1, gait: 3.2 }, "tb_glasstooth",
'<path d="M15 16.2H6.5C4 16.2 2.8 14.4 3 12C3.4 8.4 6.6 6.6 10.4 6.6C13 6.6 14.4 7 16 7.4C19.4 8 21.2 10.4 21 13C20.9 14.8 19.8 15.6 18.4 15.8"/><path d="M15.4 15.6L16.4 21.4L17.6 15.4M18 15.6L19.4 20.6L20.4 14.8M6 7.4L5.4 4.6L8.4 6.4L8.6 3.4L11.4 6.2L12.4 3.8L13.6 6.6M6.4 16.4V18.6M11 16.4V18.6"/><circle cx="17.2" cy="11" r="1.1" fill="currentColor" stroke="none"/>');
now("beetle", { name: "cc_stepshell", size: 0.82, gait: 3.2 }, "tb_stepshell",
'<path d="M3.6 16.6V13H6.8V9.6H9.6V6.2H14.4V9.6H17.2V13.2C19.8 13.4 21.4 14.8 21.8 17L18.4 17.6M3.6 16.6H16.6M7 16.8V19.4M14.6 16.8V19.4M3.4 15.6L1.6 18.4"/><circle cx="18.4" cy="15.4" r="1" fill="currentColor" stroke="none"/>');
now("moth", { name: "cc_needlewing", size: 0.7, hover: 0.75, gait: 4.4 }, "tb_needlewing",
'<path d="M14.6 9.8C14.4 8 13.2 7 11.6 7.2C9.6 7.4 8.6 8.8 8.4 10.6C8 14 6.6 16.4 3.4 19.6C8 18.8 12.4 16.6 14 12L22.4 11.2ZM8.6 10.2C6 9 4 6.4 3.4 2.8C7.2 3.4 10 4.8 11.4 7.2"/><circle cx="12" cy="9.8" r="1" fill="currentColor" stroke="none"/>');
now("golem", { name: "cc_wallwalker", size: 0.72, gait: 2.3 }, "tb_wallwalker",
'<path d="M8.6 3H15.4V8H8.6ZM6.8 9.6H17.2V16.2H6.8ZM2.6 10H5V16.4H2.6ZM19 10H21.4V16.4H19ZM7.4 18H11V21H7.4ZM13 18H16.6V21H13Z"/><circle cx="12" cy="12.9" r="1.7"/><path d="M10.7 5.6H10.8M13.2 5.6H13.3"/>');
const SOLID = 'fill="currentColor" stroke="none"', EYE = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffb040" stroke="none"/>`;
now("hollowhog", { name: "cc_sailback", heap: "cc_sailback_heap", size: 1, gait: 1.75 }, "tb_sailback",
`<path d="M5 1.8H16.2L14 10H7.2Z" ${SOLID}/><path d="M5.6 4.4H15.4M6.4 7.2H14.6" stroke="#16101a" stroke-width="1"/><path d="M2.6 16C2.6 12.6 5.4 11 9 11H13.6C15 10.6 16.4 11 17.4 12.2H20.4C22 13 22.2 15.6 20.8 16.8H17.6L17 21H14.4L13.8 18H7.8L7.2 21H4.6L4.2 18.2C3.2 17.8 2.6 17 2.6 16Z" ${SOLID} fill-opacity=".85"/><path d="M17.6 12.4C17.2 10.4 18.6 8.6 20.6 8.2" stroke-width="1.8"/>${EYE(19, 14, 0.9)}`);
now("bloat", { name: "cc_whistlepot", size: 1, gait: 2.5 }, "tb_whistlepot",
'<path d="M7.4 9.2H15C17.4 10.6 18.2 13.4 17.2 16C16.4 18 14.4 19 11.2 19C8 19 6 18 5.2 16C4.2 13.4 5 10.6 7.4 9.2ZM17.8 14.6L21.6 13.6V16.4L17 16.6M5.4 12.8L7.4 11.4L9.4 12.8L11.4 11.4L13.4 12.8L15.4 11.4L17.2 12.6M6.6 6.8C8 5 14.4 5 15.8 6.8ZM11.2 5.2V3M8.4 19V21.4M14 19V21.4"/><circle cx="14" cy="15.6" r="1" fill="currentColor" stroke="none"/>');
now("mite", { name: "cc_shardling", size: 0.75, gait: 4.2 }, "tb_shardling",
'<path d="M7.8 14.4L4.6 8L9.4 10.6L11.6 2.8L13.8 10.4L18.8 7.2L16.2 14.4C15.2 17.2 8.8 17.2 7.8 14.4ZM7.8 15.4L4 16.6L2.8 20.4M16.2 15.4L20 16.6L21.2 20.4M10 16.6L8.6 21M14 16.6L15.4 21"/><circle cx="12" cy="13.2" r="1.5" fill="currentColor" stroke="none"/>');
now("mender", { name: "cc_marigold", size: 0.9, gait: 3 }, "tb_marigold",
'<path d="M17.5 11.7A2.8 2.8 0 0 1 14.3 14.9A2.8 2.8 0 0 1 9.7 14.9A2.8 2.8 0 0 1 6.5 11.7A2.8 2.8 0 0 1 6.5 7.1A2.8 2.8 0 0 1 9.7 3.9A2.8 2.8 0 0 1 14.3 3.9A2.8 2.8 0 0 1 17.5 7.1A2.8 2.8 0 0 1 17.5 11.7ZM12 17.6V21.8M10.4 17.8L7.2 21.2M13.6 17.8L16.8 21.2"/><path d="M8.7 8.7C9.2 9.5 10.4 9.5 10.9 8.7M13.1 8.7C13.6 9.5 14.8 9.5 15.3 8.7M10 11.6C11 12.7 13 12.7 14 11.6" stroke-width="1.4"/>');
now("mother", { name: "cc_woolgather", size: 1, gait: 2.4 }, "tb_woolgather",
`<path d="M4.4 15C2.6 14.4 2.4 12 4 11.2C3.4 9 5.2 7.2 7.2 7.6C7.8 5.2 10.6 4.4 12.2 6C14 4.4 16.8 5.4 17.2 7.8C19 7.8 20 9.4 19.4 11C21.6 11 22.6 13 21.6 14.6C21 16 19.2 16.2 18.2 15.4C15 16.6 7.6 16.6 4.4 15Z" ${SOLID} fill-opacity=".85"/><path d="M5.4 15.6L3.4 18L4 21M8.2 16.4L7 18.6L7.4 21.4M11.2 16.6L10.8 19L11.4 21.6M14.4 16.4L15 18.8L14.8 21.4M17.2 16L18.8 18.2L18.4 21" stroke-width="1.4"/><path d="M18 12.6C18.4 13.2 19.2 13.2 19.6 12.6" stroke="#16101a" stroke-width="1.1"/>${EYE(7.6, 11.2, 1)}${EYE(11.4, 9.4, 1)}${EYE(14.6, 12.2, 1)}`);
const list = G.bakeList;
G.bakeList = (level) => {
if (level === "cloudloom") ME.hollowhogClips = G.SAILBACK_CLIPS;
const out = list(level);
if (level !== "cloudloom") return out;
for (const k of ["mother_swell", "eggsac", "eggsac_pop"]) delete out[k];
if (out.fairyring) out.fairyring[0] = "cc_cottonring";
if (G.DEMO && G.Defs.LEVEL_LAST.cloudloom < 20) for (const k in out) if (/^(e_rimehorn_|rimehorn_|rimemound$|rimelantern$)/.test(k)) delete out[k];
const R = out.e_mother && G.kindRig("mother", "cc_woolgather", G.WOOLGATHER_CLIPS), S = G.BOSS_SETS.mother, ms = R ? R.models() : {}, ks = Object.keys(ms).filter((k) => !S.includes(k));
if (ks.length) { S.splice(S.indexOf("e_mother"), 1, ...ks); S.push("e_mother"); }
for (const k in ms) { out[k] = ms[k]; out[k][1] = { ...out[k][1], fine: G.bossFine(k) }; }
return out;
};
const WL = G.WEATHER_LOOKS;
if (WL && WL.climates) {
WL.fronts = Object.assign({}, WL.fronts, {
highwind: { name: "Windy", cloud: [0.1, 0.35], wind: [0.35, 0.5], gust: [0.5, 0.8] },
cloudrace: { name: "Gale", heavy: true, cloud: [0.6, 0.85], wind: [0.4, 0.55], gust: [0.6, 0.85] },
});
WL.climates.cloudloom = {
weights: { clear: 8, highwind: 5, overcast: 1, mistmorn: 0.7, showers: 0.8, rain: 0.4, cloudrace: 0.6 },
calm: ["clear", "highwind"], boss: "cloudrace", rare: { thundersnow: 0, sleet: 0, petalstorm: 0 },
};
}
if (WL && WL.acts) WL.acts.cloudloom = [
{ drift: [[]], sunCol: [1.02, 0.98, 0.92], ambCol: [0.42, 0.6, 1.2], set: { sunEl: -17, amb: 0.37, haze: 0.03, windK: 0.6 } },
{ drift: [[]], sunCol: [1.14, 0.99, 0.7], ambCol: [0.88, 0.84, 0.76], set: { sunEl: 26, sunAz: 38, shade: 0.08, haze: 0.05, exposure: 1.05, bloomK: 1.1, windK: 0.7 },
weights: { overcast: 0.5, mistmorn: 0, showers: 0.5, rain: 0 },
pal: { clTurf: "#94903f", clTurfLo: "#ab963f", clTurfUnder: "#5f5a28", clTurfFoot: "#84752f", clIchu: "#d2a63c", clIchuHi: "#e8c552", clIchu2: "#ad8d4a" } },
];
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}
try{
function MG_SFX_LOOM(L) {
const { TAU, rr, n1, svf, grains } = L, { exp, sin, min, tanh, floor, PI } = Math;
const SOUNDS = {
grub: [0.55, 32000], mat_grub: [0.24, 32000], death_glasstooth: [0.85, 32000],
beetle: [0.6, 32000], mat_beetle: [0.3, 32000], death_stepshell: [1.1, 32000],
moth: [0.8, 32000], mat_moth: [0.18, 32000], death_needlewing: [0.95, 32000],
golem: [1.0, 22050], mat_golem: [0.36, 22050], death_wallwalker: [1.7, 22050],
hollowhog: [2.0, 22050], mat_hollowhog: [0.3, 22050], shade_stretch: [1.7, 22050], shade: [3.0, 16000], spine_crack: [1.4, 32000], death_husk: [2.4, 22050],
hollow: [2.1, 22050], mat_hollow: [0.35, 32000], hollow_rise: [1.6, 32000], death_hollow: [2.8, 32000],
};
let s, sr;
const run = (at, len, k, f) => { const i0 = floor(at * sr), n = min(floor(len * sr), s.length - i0), m = len * sr, edge = 0.004 * sr; for (let j = 0; j < n; j++) { const u = j / m, e = k > 0 ? u ** k * min(1, (1 - u) * 8) : k < 0 ? exp(k * u) * (1 - u) : sin(PI * u); s[i0 + j] += e * min(1, j / edge) * f(j / sr, u, j); } };
const T = (at, len, k, f0, f1, a, h = [1], vib) => { let p = 0; const r = f1 / f0; run(at, len, k, (t, u) => { p += (f0 * r ** u * (vib ? 1 + vib[1] * sin(TAU * vib[0] * t) : 1)) / sr; let x = 0; for (let i = 0; i < h.length; i++) x += h[i] * sin(TAU * p * (i + 1)); return a * x; }); };
const N = (at, len, k, f0, f1, a, q = 0.6) => { const b = svf(sr); run(at, len, k, (t, u) => a * b(n1(), f0 * (f1 / f0) ** u, q)); };
const M = (at, len, f, P, a) => P.forEach((m, i) => { if (f * m < sr * 0.42) T(at, len / (1 + 0.55 * i), -5, f * m, f * m, a / (1 + 0.9 * i)); });
const GLASS = [1, 2.32, 4.25], STONE = [1, 2.76, 5.4], BLOCK = [1, 1.58, 2.24, 3.4];
const tap = (at, a, f = 3000) => N(at, 0.02, -4, f, f * 0.6, a, 1);
const G = (at, len, f0, f1, a, v = [420, 980], w = 26, air = 0.5) => { const b = svf(sr), c = svf(sr); let p = 0; run(at, len, 0, (t, u) => { p += (f0 * (f1 / f0) ** u * (1 + 0.03 * n1())) / sr; const q = p % 1, x = (q < 0.35 ? sin((PI * q) / 0.35) ** 2 : 0) + air * n1(), r = 0.45 + 0.55 * sin(PI * w * t) ** 2; return a * r * (b(x, v[0], 0.3) + 0.6 * c(x, v[1], 0.35)); }); };
const PENT = [0, 2, 4, 7, 9], shards = (n, from, to, f, a, len = 0.22) => { for (let i = 0; i < n; i++) { const u = rr(0, 1) ** 1.5; M(from + (to - from) * u, rr(0.6, 1.3) * len, f * 2 ** ((PENT[floor(rr(0, 4.99))] + 12 * floor(rr(0, 1.99))) / 12), GLASS, a * rr(0.4, 1) * (1 - 0.6 * u)); } };
const FX = {
grub() { T(0, 0.13, 0, 760, 1180, 0.6, [1, 0.35, 0.15], [38, 0.03]); T(0.17, 0.17, 0, 820, 1420, 0.7, [1, 0.35, 0.15], [38, 0.03]); [0.38, 0.43, 0.49].forEach((t, i) => M(t, 0.06, 2093 + 260 * i, GLASS, 0.32)); },
mat_grub() { T(0, 0.13, -5, 240, 120, 0.8); N(0, 0.07, -4, 900, 400, 0.6); M(0.008, 0.2, 1568, GLASS, 0.3); },
death_glasstooth() { T(0, 0.3, 0, 1500, 480, 0.6, [1, 0.35, 0.15], [30, 0.05]); T(0.24, 0.12, -5, 200, 110, 0.7); shards(9, 0.26, 0.72, 1396.9, 0.42, 0.16); },
beetle() { [698.5, 587.3, 784, 880].forEach((f, i) => { const t = 0.02 + i * 0.105; M(t, 0.24, f, STONE, 0.5); tap(t, 0.5); }); N(0, 0.5, 0, 1700, 2600, 0.14, 0.4); },
mat_beetle() { M(0, 0.28, 440, STONE, 0.9); tap(0, 0.9, 2400); N(0.02, 0.1, -4, 2400, 1500, 0.2); },
death_stepshell() { M(0, 0.5, 349.2, STONE, 0.8); tap(0, 0.9, 2200); [880, 784, 698.5, 587.3, 523.3, 440].forEach((f, i) => { const t = 0.12 + 0.62 * (i / 5) ** 0.8; M(t, 0.3, f, STONE, 0.5 - 0.04 * i); tap(t, 0.4); }); grains(s, sr, 16, 0.3, 1, 0.002, 0.006, 0.12); },
moth() { let p = 0; const b = svf(sr); run(0, 0.8, 0, (t, u) => { p += (56 + 10 * sin(PI * u)) / sr; return 0.8 * sin(PI * p) ** 4 * b(n1(), 850 + 500 * sin(PI * u), 0.6) + 0.22 * sin(TAU * p * 2) * sin(TAU * p); }); [[0.2, 1568], [0.31, 1760], [0.46, 2093]].forEach(([t, f]) => { T(t, 0.085, 0, f * 0.94, f * 1.03, 0.4, [1, 0.08]); N(t, 0.085, 0, f, f, 0.12, 0.15); }); },
mat_moth() { N(0, 0.14, -4, 2600, 900, 0.9, 0.9); M(0.004, 0.1, 2637, GLASS, 0.22); },
death_needlewing() { T(0, 0.42, 0, 2093, 698.5, 0.5, [1, 0.08], [19, 0.06]); N(0, 0.42, 0, 2000, 800, 0.3, 0.3); M(0.42, 0.5, 1760, GLASS, 0.45); T(0.42, 0.45, -4, 1760, 1760, 0.2, [1], [24, 0.012]); tap(0.42, 0.5); },
golem() { grains(s, sr, 46, 0, 0.42, 0.003, 0.011, 0.24); N(0, 0.45, 0, 500, 340, 0.5, 0.5); M(0.42, 0.4, 130.8, BLOCK, 0.9); tap(0.42, 0.5, 900); T(0.36, 0.62, 0, 262, 233, 0.32, [1, 0, 0.12], [5, 0.008]); N(0.36, 0.62, 0, 520, 470, 0.3, 0.12); },
mat_golem() { M(0, 0.34, 174.6, BLOCK, 1); tap(0, 0.9, 1300); grains(s, sr, 9, 0.02, 0.22, 0.003, 0.008, 0.2); },
death_wallwalker() { [[0, 146.8], [0.13, 220], [0.24, 174.6], [0.4, 196], [0.52, 130.8], [0.72, 164.8], [0.9, 116.5]].forEach(([t, f], i) => { M(t, 0.42, f, BLOCK, 0.85 - 0.06 * i); tap(t, 0.5, 1200); }); grains(s, sr, 90, 0.05, 1.3, 0.003, 0.012, 0.22); T(0.55, 1.1, 0, 262, 174.6, 0.4, [1, 0, 0.12], [5, 0.012]); N(0.55, 1.1, 0, 520, 350, 0.35, 0.12); },
hollowhog() { [[0.02, 0.34, 1], [0.62, 0.34, 0.9], [1.2, 0.66, 1]].forEach(([t, l, a]) => { G(t, l, 88, 66, a); if (t < 1) N(t + l + 0.02, 0.18, 0, 700, 1300, 0.45 * a, 0.5); }); },
mat_hollowhog() { T(0, 0.2, -5, 170, 80, 0.9, [1, 0.3]); N(0, 0.12, -4, 800, 300, 0.8, 0.8); G(0.04, 0.22, 110, 90, 0.35); },
shade_stretch() { N(0, 1.45, 0, 1100, 260, 0.8, 0.4); G(0.05, 1.4, 60, 42, 0.7, [300, 640], 18, 0.35); for (let i = 0; i < 8; i++) { const t = 0.12 + 1.25 * (i / 8) ** 0.85; T(t, 0.08, -5, 130, 70, 0.5); N(t, 0.03, -4, 900, 500, 0.3); } M(1.45, 0.24, 1396.9, GLASS, 0.4); T(1.45, 0.24, -5, 98, 60, 0.7); },
shade() { let p = 0, q = 0; const b = svf(sr); run(0, 3, 0, (t, u) => { p += (92 - 14 * u) / sr; q += (138 - 26 * u) / sr; const w = 0.4 + 0.6 * sin(PI * 3.1 * t) ** 2; return w * (0.5 * sin(TAU * p) + 0.3 * sin(TAU * q)) + 0.3 * b(n1(), 480 - 160 * u, 0.3) * (0.5 + 0.5 * sin(PI * 21 * t) ** 2); }); },
spine_crack() { T(0, 0.4, 1.4, 523, 880, 0.3, [1, 0.3], [31, 0.03]); T(0, 0.4, 1.4, 1244, 2093, 0.14, [1], [27, 0.03]); N(0.4, 0.09, -4, 3800, 1200, 1.3, 1); M(0.4, 0.7, 349.2, GLASS, 0.6); T(0.4, 0.3, -5, 150, 62, 0.8); shards(12, 0.44, 1.2, 1046.5, 0.32); },
hollow_rise() { G(0, 1.55, 44, 74, 0.8, [320, 720], 22, 0.3); [349.2, 392, 440, 523.3, 587.3, 698.5, 880].forEach((f, i) => M(0.1 + 0.17 * i, 0.7, f, GLASS, 0.22 + 0.04 * i)); grains(s, sr, 40, 0.05, 1.4, 0.001, 0.004, 0.12); },
hollow() { [[0.02, 0.4, 1], [0.6, 0.4, 0.9], [1.18, 0.8, 1]].forEach(([t, l, a]) => { G(t, l, 64, 47, a, [360, 1240], 31); T(t, l, 0, 698.5, 587.3, 0.1 * a, [1, 0, 0.3], [31, 0.02]); }); },
mat_hollow() { M(0, 0.33, 880, GLASS, 0.7); M(0.012, 0.2, 1318.5, GLASS, 0.3); tap(0, 0.8, 3600); T(0, 0.1, -5, 190, 100, 0.6); },
death_husk() { G(0, 0.7, 96, 58, 0.9); T(0.72, 0.3, -5, 120, 52, 1, [1, 0.3]); N(0.72, 0.2, -4, 600, 220, 0.7, 0.8); G(1.05, 1.1, 52, 38, 0.5, [300, 600], 15, 0.35); },
death_hollow() { N(0, 0.1, -4, 3600, 900, 1.2, 1); T(0, 0.5, -4, 130, 48, 1, [1, 0.3]); M(0, 1.4, 349.2, GLASS, 0.7); [1396.9, 1174.7, 1046.5, 880, 784, 698.5, 587.3, 523.3, 440, 349.2].forEach((f, i) => M(0.14 + 0.15 * i, 0.8, f, GLASS, 0.34)); shards(20, 0.1, 1.9, 1396.9, 0.22); M(1.75, 1, 174.6, GLASS, 0.6); },
};
function render(name) {
const [secs, rate] = SOUNDS[name]; sr = rate; s = new Float32Array(floor(secs * sr)); FX[name]();
for (let i = 0; i < s.length; i++) s[i] = tanh(s[i]);
const fade = floor(0.015 * sr); for (let i = 0; i < fade; i++) s[s.length - 1 - i] *= i / fade;
return { data: s, sr, loop: false };
}
return { salt: 2712, items: SOUNDS, render };
}
ME.pack("cloudloom", function () {
const mix = {
grub: [-28.5, 0.15, 150], mat_grub: [-21.6, 0.15, 45], death_glasstooth: [-26.5, 0.12, 50],
beetle: [-33, 0.15, 150], mat_beetle: [-30.1, 0.12, 40], death_stepshell: [-22.5, 0.12, 50],
moth: [-24.5, 0.15, 150], mat_moth: [-25.5, 0.15, 45], death_needlewing: [-27.5, 0.12, 50],
golem: [-15.3, 0.1, 200], mat_golem: [-22.3, 0.1, 60], death_wallwalker: [-15.5, 0.08, 120],
hollowhog: [-6, 0.04, 1500], mat_hollowhog: [-18.2, 0.08, 120], shade_stretch: [-8.7, 0, 1000], shade: [-16.5, 0, 1000], spine_crack: [-16, 0, 1000], death_husk: [-5.3, 0, 1000],
hollow: [-13, 0.04, 1500], mat_hollow: [-20, 0.1, 120], hollow_rise: [-9, 0, 1000], death_hollow: [-12.6, 0, 1000],
};
const death = { grub: ["death_glasstooth", 1], beetle: ["death_stepshell", 1], moth: ["death_needlewing", 1], golem: ["death_wallwalker", 1] };
window.MG.SFX_OWN = { bank: MG_SFX_LOOM, mix, death };
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}
try{
ME.pack("cloudloom", function () {
const G = window.MG, D = G.Defs, T = G.lang && G.lang.tables;
const OWN = (G.LOOM_CREATURES = {
grub: {
color: [0.8, 0.5, 0.26],
en: {
name: "Glasstooth", lore: "Soft under its fur: thorns sink in, wisps find nothing to unbind.", the: "the Glasstooth", pl: "Glassteeth", to: "Glasstooth",
cute: "Round, warm and purring, until it smiles.", deadly: "Comes in packs: plants that fire slowly can't stop them all.",
},
fr: {
name: "Dent-de-verre", lore: "Douce sous sa fourrure : les épines s'y enfoncent, les feux follets n'ont rien à délier.", the: "la Dent-de-verre", pl: "Dents-de-verre", to: "à la Dent-de-verre",
cute: "Ronde, chaude et ronronnante, jusqu'à ce qu'elle sourie.", deadly: "Arrive en bande : des plantes lentes ne les arrêtent pas toutes.",
},
},
beetle: {
color: [0.82, 0.48, 0.56],
en: {
name: "Stepshell", lore: "Its stone back turns thorns; spores get in between the steps.", the: "the Stepshell", pl: "Stepshells", to: "Stepshell",
cute: "A small armadillo that carries its own staircase.", deadly: "Thorns barely scratch it, and some of them climb straight up the walls.",
},
fr: {
name: "Tatou-gradin", lore: "Son dos de pierre dévie les épines ; les spores se glissent entre les marches.", the: "le Tatou-gradin", pl: "Tatous-gradins", to: "au Tatou-gradin",
cute: "Un petit tatou qui porte son propre escalier.", deadly: "Les épines l'égratignent à peine, et certains grimpent tout droit aux murs.",
},
},
moth: {
color: [0.24, 0.74, 0.58],
en: {
name: "Needlewing", lore: "Its wings blow spores away; sunlight burns its feathers.", the: "the Needlewing", pl: "Needlewings", to: "Needlewing",
cute: "A hummingbird, bright as a jewel, that never sits still.", deadly: "Quick wings, and a long beak of black glass in front.",
},
fr: {
name: "Aile-aiguille", lore: "Ses ailes chassent les spores ; le soleil brûle ses plumes.", the: "l'Aile-aiguille", pl: "Ailes-aiguilles", to: "à l'Aile-aiguille",
cute: "Un colibri, vif comme un bijou, qui ne tient jamais en place.", deadly: "Des ailes rapides, et devant, un long bec de verre noir.",
},
},
golem: {
color: [0.66, 0.6, 0.48],
en: {
name: "Wallwalker", lore: "Cold stone drinks sunlight; a wisp can unbind the spirit inside.", the: "the Wallwalker", pl: "Wallwalkers", to: "Wallwalker",
cute: "A few old wall stones that woke up and went for a walk.", deadly: "Slow, but hard to stop, and it hits the Heart Tree for 3 when it arrives.",
},
fr: {
name: "Marche-muraille", lore: "La pierre froide boit le soleil ; un feu follet peut délier l'esprit qu'elle renferme.", the: "le Marche-muraille", pl: "Marche-murailles", to: "au Marche-muraille",
cute: "De vieilles pierres de mur, réveillées, parties se promener.", deadly: "Lent, mais dur à arrêter, et il frappe l'Arbre-Cœur de 3 quand il arrive.",
},
},
hollowhog: {
color: [0.86, 0.36, 0.24],
en: {
name: "Sailback", lore: "It carries its cloth folded, and sleeps as it walks. Then the wind comes.", the: "the Sailback", pl: "Sailbacks", to: "the Sailback",
cute: "A sleepy, woolly beast with a striped cloth folded on its back.", deadly: "In a gust its cloth opens like a sail, and the wind throws it down the road.",
"tell.hollowhog.scary": "When the sail is full, it slides straight past your plants.",
"bt.hollowhog.counter": "When its sail opens, take {pct} of its life within {s} s: the wind throws it back instead of ahead.",
"bt.hollowhog.more1": "A gust comes every {s} s and throws it {tiles} tiles. After {n} turned gusts, the next always goes ahead.",
"bt.hollowhog.short": "Hit it hard while its sail is open.",
"bt.cue.shade": "Its sail opens: take {pct} of its life in {s} s to turn the gust",
"bt.cue.reveal": "This gust can't be turned: {s} s to hit it",
},
fr: {
name: "Dos-voile", lore: "Il porte son étoffe pliée et dort en marchant. Puis le vent se lève.", the: "le Dos-voile", pl: "Dos-voiles", to: "au Dos-voile",
cute: "Une bête laineuse et endormie, une étoffe rayée pliée sur le dos.", deadly: "Sous la rafale, son étoffe s'ouvre comme une voile, et le vent le jette plus loin sur le chemin.",
"tell.hollowhog.scary": "Quand la voile est pleine, il glisse tout droit devant vos plantes.",
"bt.hollowhog.counter": "Quand sa voile s'ouvre, ôtez-lui {pct} de sa vie en {s} s : le vent le rejette en arrière.",
"bt.hollowhog.more1": "Une rafale vient toutes les {s} s et le jette {tiles} cases plus loin. Après {n} rafales retournées, la suivante va toujours en avant.",
"bt.hollowhog.short": "Frappez-le fort quand sa voile est ouverte.",
"bt.cue.shade": "Sa voile s'ouvre : ôtez-lui {pct} de sa vie en {s} s pour retourner la rafale",
"bt.cue.reveal": "Cette rafale ne se retourne pas : {s} s pour le frapper",
},
},
bloat: {
color: [0.86, 0.5, 0.3],
en: {
name: "Whistlepot", lore: "The sun cracks its glaze; spores only settle inside and make it rounder.", the: "the Whistlepot", pl: "Whistlepots", to: "Whistlepot",
cute: "A painted clay pot on legs, whistling as it walks.", deadly: "Break it, and three Shardlings jump out, all running for the Tree.",
},
fr: {
name: "Pot-siffleur", lore: "Le soleil fend son vernis ; les spores s'y déposent et l'arrondissent encore.", the: "le Pot-siffleur", pl: "Pots-siffleurs", to: "au Pot-siffleur",
cute: "Un pot d'argile peint, sur pattes, qui siffle en marchant.", deadly: "Cassez-le, et trois Tessons en sautent, tous en route vers l'Arbre.",
},
},
mite: {
color: [0.32, 0.3, 0.42],
en: {
name: "Shardling", lore: "Shaken out of a broken Whistlepot. One good thorn and it is dust.", the: "the Shardling", pl: "Shardlings", to: "Shardling",
cute: "A splinter of black glass that has just found its legs.", deadly: "Slips through the gaps between plants faster than they can turn.",
},
fr: {
name: "Tesson", lore: "Tombé d'un Pot-siffleur brisé. Une bonne épine, et il n'est plus que poussière.", the: "le Tesson", pl: "Tessons", to: "au Tesson",
cute: "Un éclat de verre noir qui vient de découvrir ses pattes.", deadly: "Se faufile entre les plantes plus vite qu'elles ne se tournent.",
},
},
mender: {
color: [0.98, 0.62, 0.16],
en: {
name: "Marigold Mask", lore: "Its petals ring softly, and wounds close around it. Thorns cut the song short; wisps only hum along.", the: "the Marigold Mask", pl: "Marigold Masks", to: "Marigold Mask",
cute: "A flower with a small bone face, out for a walk on its roots.", deadly: "Its song heals the creatures around it: fell it first or fight the wave twice.",
},
fr: {
name: "Masque-souci", lore: "Ses pétales tintent doucement, et les plaies se ferment autour de lui. Les épines coupent court à son chant ; les feux follets fredonnent avec lui.", the: "le Masque-souci", pl: "Masques-soucis", to: "au Masque-souci",
cute: "Une fleur au petit visage d'os, qui se promène sur ses racines.", deadly: "Son chant soigne les créatures autour de lui : abattez-le d'abord, ou combattez la vague deux fois.",
},
},
mother: {
color: [0.93, 0.86, 0.72],
en: {
name: "Woolgather", lore: "She walks half asleep. What scurries up behind her ends up in her wool, and lends her its legs. Sunlight singes her fleece.", the: "the Woolgather", pl: "Woolgathers", to: "the Woolgather",
cute: "A huge soft fleece with a small calm face, half asleep.", deadly: "Small creatures hide in her wool, and each one makes her run faster.",
"tell.mother.scary": "The faces in her wool are not hers.",
"bi.mother": "Softly, on far too many legs.",
"bt.mother.counter": "Fell the small ones before they reach her: she takes up to {n} into her wool, and each makes her {pct} faster.",
"bt.mother.more1": "Take {pct} of her life within {s} s and she shakes them all out.",
"bt.mother.short": "Fell the small ones first; a hard blow shakes the rest out.",
"bt.cue.sac": "Into her wool, and she speeds up! {pct} of her life in {s} s shakes them out",
"bt.cue.sacS": "Shaken out! They're dazed for {s} s",
},
fr: {
name: "Rêve-laine", lore: "Elle marche à moitié endormie. Ce qui trottine derrière elle finit dans sa laine et lui prête ses pattes. Le soleil roussit sa toison.", the: "la Rêve-laine", pl: "Rêve-laines", to: "à la Rêve-laine",
cute: "Une immense toison douce au petit visage calme, à moitié endormi.", deadly: "Les petites créatures se cachent dans sa laine, et chacune la fait courir plus vite.",
"tell.mother.scary": "Les visages dans sa laine ne sont pas les siens.",
"bi.mother": "Tout doucement, sur bien trop de pattes.",
"bt.mother.counter": "Abattez les petites créatures avant qu'elles ne la rejoignent : elle en prend jusqu'à {n} dans sa laine, et chacune la rend {pct} plus rapide.",
"bt.mother.more1": "Ôtez-lui {pct} de sa vie en {s} s, et elle les fait toutes tomber.",
"bt.mother.short": "Abattez d'abord les petites ; un coup dur fait tomber les autres.",
"bt.cue.sac": "Dans sa laine, et elle accélère ! {pct} de sa vie en {s} s les fait tomber",
"bt.cue.sacS": "Tombées ! Elles sont étourdies {s} s",
},
},
});
const row = D.LEVEL_WALKS.cloudloom;
for (const k in row) if (!row[k]) for (const list of [G.CREATURE_MODELS, G.TOMB_MODELS]) if (list) delete list[k];
if (row.spirit === 0) { D.ENEMIES.spirit.standIn = "golem"; G.gloombellRig = { models: () => ({}), bind: () => null }; }
const id = "cloudloom", act = { en: "Golden Grass", fr: "Les herbes d'or" }, key = `act.${id}.1`;
for (const code in act) if (T && T[code]) T[code][key] = act[code];
G.ownActs = true; D.ACT_SCAR = 0; if (G.LEVELS && G.LEVELS.cloudloom) G.LEVELS.cloudloom.living = true;
D.LEVEL_ACTS[id] = [null, { name: G.T ? G.T.t(key, null, act.en) : act.en }];
for (const [kind, own] of Object.entries(OWN)) {
const e = D.ENEMIES[kind];
for (const code of ["en", "fr"]) {
const t = T && T[code];
if (t) for (const [f, s] of Object.entries(own[code])) t[f.includes(".") ? f : f === "cute" || f === "deadly" ? `tell.${kind}.${f}` : `creature.${kind}.${f}`] = s;
}
e.color = own.color;
for (const f of ["name", "lore"]) e[f] = G.T ? G.T.t(`creature.${kind}.${f}`, null, own.en[f]) : own.en[f];
}
const W = D.GUST;
Object.assign(D.ENEMIES.hollowhog, {
tips: (e, k, u) => ({
counter: u.tr("bt.hollowhog.counter", { pct: u.pct(W.flip), s: u.n1(W.secs) }),
more: [u.tr("bt.hollowhog.more1", { s: u.n1(W.every), tiles: u.n1(W.tiles), n: W.row }), u.hurts(k, "it")].filter(Boolean),
short: u.tr("bt.hollowhog.short"),
}),
cue: (ev, u) => u.tr(ev.firm ? "bt.cue.reveal" : "bt.cue.shade", { pct: u.pct(W.flip), s: u.n1(ev.secs) }),
});
const L = D.WOOL;
Object.assign(D.ENEMIES.mother, {
tips: (e, k, u) => ({
counter: u.tr("bt.mother.counter", { n: L.most, pct: u.pct(L.faster) }),
more: [u.tr("bt.mother.more1", { pct: u.pct(L.shake), s: u.n1(L.within) }), u.hurts(k, "her")].filter(Boolean),
short: u.tr("bt.mother.short"),
}),
cue: (ev, u) => (ev.who ? (ev.n > 1 ? null : u.tr("bt.cue.sac", { pct: u.pct(L.shake), s: u.n1(L.within) })) : u.tr("bt.cue.sacS", { s: u.n1(ev.secs) })),
});
D.ENEMIES.hollowhog.softMarks = D.ENEMIES.mother.softMarks = true;
const WOOL = [0.96, 0.91, 0.8];
const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, IN = 0.16, HOLD = 0.28, OUT = 0.35, SHAKE = 1;
const gathers = (H, BT, C, W) => {
const { link, step, wear, update, dies } = H, her = "mother";
H.link = function () {
link.call(this);
if (this.boundTo[her] === undefined) {
this.boundTo[her] = this.rigs[her] = null; this.kinds.set(D.ENEMY_ORDER.indexOf(her), her);
G.on("kill", (e) => { if (e && e.kind === her) this.killed(e); });
G.on("shake", (e) => { const f = G.Fx.live; if (e && e.kind === her && f && f.world) for (let i = 0; i < 6; i++) f.burst("wool", [e.pos[0] + 0.6 * Math.cos(i * 1.05), e.pos[1] + 0.6 * Math.sin(i * 1.05), e.pos[2] + 0.2 + 0.25 * (i % 2)], 1); });
}
const MB = this.view.MB, R = G.rigs && G.rigs[her];
if (!MB || !R || this.boundTo[her] === MB) return;
this.boundTo[her] = MB;
try { this.rigs[her] = R.bind(MB); } catch (e) { this.rigs[her] = null; console.warn(her + " rig:", e.message); }
};
H.step = function (b, E, k, dt) {
if (b.kind !== her) return step.call(this, b, E, k, dt);
const n = E.ridersOf ? E.ridersOf(k).length : 0, was = b.dist, s = b.wool || (b.wool = { n, go: 0, over: null, t: 0, w: 0, face: Array.from({ length: 6 }, (_, i) => +(i < n)) });
b.clip = "go"; step.call(this, b, E, k, dt);
s.go = (s.go + Math.abs(b.dist - was) / W) % 1; s.t += dt;
const lay = (o) => { if (s.over !== o) s.w = Math.min(s.w, 0.5); s.over = o; s.t = 0; s.from = s.w; };
const still = E.stunT[k] > 0 || b.still > BT.IDLE_AFTER;
if (n < s.n && s.over !== "shake") lay("shake");
else if (n > s.n && s.over !== "shake" && (s.over !== "dip" || s.t > HOLD)) lay("dip");
else if (!s.over && still) lay("idle");
if (s.over === "shake" && s.t >= SHAKE) { s.over = "idle"; s.t = 0; s.from = 1; }
if (s.over === "idle" && !still && s.out === undefined) s.out = s.t;
if (s.over !== "idle" || still) s.out = undefined;
const end = s.over === "dip" ? HOLD : s.over === "idle" ? s.out ?? Infinity : Infinity, up = s.over ? s.from + (1 - s.from) * smooth(s.t / IN) : 0;
s.w = s.t > end ? 1 - smooth((s.t - end) / OUT) : up;
if (s.t > end + OUT) { s.over = null; s.w = 0; }
if (s.over !== "idle" && s.w >= 1) s.n = n; else if (!s.over || s.over === "idle") s.n = Math.min(s.n, n);
const p = b.pose; p.clip = "go" + s.n; p.t = s.go; p.w = s.w;
p.from = s.w > 0 ? { clip: s.over, t: s.over === "dip" ? s.go : s.over === "idle" ? (s.t / C.idle.len) % 1 : Math.min(1, s.t / C.shake.len) } : null;
this.faces(s, s.n, dt);
};
H.faces = (s, n, dt) => { for (let i = 0; i < 6; i++) s.face[i] = Math.max(0, Math.min(1, s.face[i] + (i < n ? dt / 0.3 : -dt / 0.12))); };
H.wear = function (R, b) {
wear.call(this, R, b);
if (b.kind === her && b.wool) b.wool.face.forEach((u, i) => { const p = R.part["face" + i], v = u - 1, q = u < 1 ? 1 + 2.7 * v * v * v + 1.7 * v * v : 1; R.show[p] = +(u > 0); R.turn[p] = u < 1 ? [q, 0, 0, 0, q, 0, 0, 0, q] : null; });
};
H.dies = function (b) { const p = b.pose; if (b.kind === her && p.from && p.w > 0.5) { p.clip = p.from.clip; p.t = p.from.t; } dies.call(this, b); };
H.update = function (dt) {
update.call(this, dt);
for (const g of this.ghosts) if (g.kind === her) {
if (g.wool) this.faces(g.wool, 0, dt);
if (g.vis && g.ph >= 0.8) { g.vis = 0; const R = this.rigs[her]; if (R && g.sc && this.view.rigBurst) { this.wear(R, g); this.view.rigBurst(R, g); } }
}
};
};
const later = () => {
const C = G.BossRig && G.BossRig.HOG_CLIPS, W = G.Gait && G.Gait.prototype, pose = W && W.pose, B = G.Fx && G.Fx.BURSTS && G.Fx.BURSTS.mites;
const S = G.SAILBACK_CLIPS;
if (S && C) { C.hollowhog = {}; for (const n in S) C.hollowhog[n] = { len: S[n].s, loop: !!S[n].loop, ev: Object.entries(S[n].ev || {}) }; }
const R = S && G.BossRig && G.BossRig.Hog, H = R && R.prototype;
if (H) {
const { tell, step, link } = H, wind = (b) => b.clip === "slide" || b.clip === "back";
H.tell = function (b, secs) { tell.call(this, b, secs + 0.2); this.wantHeap(); };
H.link = function () {
link.call(this);
if (this.winds) return;
this.winds = true;
G.on("boss_slide", (e) => { const b = this.on && e.kind === "hollowhog" && this.at(e.idx); if (b) { b.tellFor = e.secs + 0.05; this.play(b, e.back ? "back" : "slide", true); } });
};
H.step = function (b, E, k, dt) { step.call(this, b, E, k, dt); if (wind(b) && b.t >= b.tellFor) this.play(b, b.move > 0 ? "move" : "idle", true, 0, G.BossRig.HOG_T.TELL_OUT); };
}
const O = G.WOOLGATHER_CLIPS;
if (O && C) { C.mother = {}; for (const n in O) C.mother[n] = { len: O[n].s, loop: !!O[n].loop, ev: [] }; }
if (O && G.BossRig && G.BossRig.Hog) gathers(G.BossRig.Hog.prototype, G.BossRig.T, C.mother, G.WOOL_STEP);
if (G.Fx && G.Fx.BURSTS) G.Fx.BURSTS.wool = [5, 1.3, [[0.5, 0.45, 0.36], [0.42, 0.36, 0.27], [0.32, 0.26, 0.18]], 0.8, 2.2, -0.9, 0.06, false, 2.2];
if (pose) W.pose = function (E, k, kind, ...a) { return pose.call(this, E, k, kind === "bloat" ? "" : kind, ...a); };
if (G.BOSS_MOTE) G.BOSS_MOTE.mother = [0.62, 0.4, 0.14];
if (B) [[1, 0.97, 0.9], WOOL, [0.32, 0.3, 0.42]].forEach((c, i) => c.forEach((v, j) => (B[2][i][j] = v)));
};
if (document.readyState === "loading") addEventListener("DOMContentLoaded", later); else later();
let asked = 0;
G.on("spawn", () => { if (!asked++ && G.loadPack) G.loadPack("cloudloom-2").catch((e) => ME.log("WARN", e.message)); });
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}