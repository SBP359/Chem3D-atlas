/* Chem3D Atlas v2 — Three.js 3D Chemistry Engine with Electron Clouds, Quantum |ψ|² Monte Carlo, & Live Interactive Sims */
(function (global) {
  'use strict';

  const CPK = {
    H:  { c: 0xffffff, r: 0.28, en: 2.20 }, He: { c: 0xd9ffff, r: 0.30, en: 0 },
    Li: { c: 0xcc80ff, r: 0.48, en: 0.98 }, Be: { c: 0xc2ff00, r: 0.42, en: 1.57 },
    B:  { c: 0xffb5b5, r: 0.40, en: 2.04 }, C:  { c: 0x333333, r: 0.42, en: 2.55 },
    N:  { c: 0x3050f8, r: 0.40, en: 3.04 }, O:  { c: 0xff2626, r: 0.38, en: 3.44 },
    F:  { c: 0x90e050, r: 0.36, en: 3.98 }, Ne: { c: 0xb3e3f5, r: 0.36, en: 0 },
    Na: { c: 0xab5cf2, r: 0.56, en: 0.93 }, Mg: { c: 0x8aff00, r: 0.50, en: 1.31 },
    Al: { c: 0xbfa6a6, r: 0.48, en: 1.61 }, Si: { c: 0xf0c8a0, r: 0.46, en: 1.90 },
    P:  { c: 0xff8000, r: 0.46, en: 2.19 }, S:  { c: 0xead430, r: 0.45, en: 2.58 },
    Cl: { c: 0x1ff01f, r: 0.44, en: 3.16 }, Ar: { c: 0x80d1e3, r: 0.44, en: 0 },
    K:  { c: 0x8f40d4, r: 0.60, en: 0.82 }, Ca: { c: 0x3dff00, r: 0.54, en: 1.00 },
    Ti: { c: 0xbfc2c7, r: 0.52, en: 1.54 }, Cr: { c: 0x8a99c7, r: 0.52, en: 1.66 },
    Mn: { c: 0x9c7ac7, r: 0.52, en: 1.55 }, Fe: { c: 0xe06633, r: 0.52, en: 1.83 },
    Co: { c: 0xf090a0, r: 0.50, en: 1.88 }, Ni: { c: 0x50d050, r: 0.50, en: 1.91 },
    Cu: { c: 0xc88033, r: 0.50, en: 1.90 }, Zn: { c: 0x7d80b0, r: 0.50, en: 1.65 },
    Br: { c: 0xa62929, r: 0.48, en: 2.96 }, Ag: { c: 0xc0c0c0, r: 0.52, en: 1.93 },
    I:  { c: 0x940094, r: 0.52, en: 2.66 }, Xe: { c: 0x429eb0, r: 0.54, en: 2.60 },
    Cs: { c: 0x57178f, r: 0.64, en: 0.79 }, Pt: { c: 0xd0d0e0, r: 0.52, en: 2.28 },
    Au: { c: 0xffd123, r: 0.52, en: 2.54 },
    R:  { c: 0x64748b, r: 0.44, en: 2.50 }, Nu: { c: 0x06b6d4, r: 0.44, en: 3.40 },
    LG: { c: 0xa855f7, r: 0.46, en: 3.00 }, X:  { c: 0x22c55e, r: 0.44, en: 3.16 },
    M:  { c: 0x94a3b8, r: 0.52, en: 1.80 }, e:  { c: 0x38bdf8, r: 0.22, en: 3.50 },
    LP: { c: 0xfacc15, r: 0.26, en: 3.80 }
  };

  function elInfo(el) {
    const clean = (el || 'C').replace(/[0-9+\-δ‡*]/g, '');
    return CPK[el] || CPK[clean] || { c: 0x888888, r: 0.40, en: 2.50 };
  }

  // Soft circular sprite texture for crisp 3D electron clouds
  function makeCloudTexture() {
    const c = document.createElement('canvas');
    c.width = 64; c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.65)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    return tex;
  }

  /* ---------- Parametric Molecular Builders ---------- */
  const Builders = {
    vsepr(center, lig, shape, opts = {}) {
      const d = opts.d || 1.65;
      const ligs = Array.isArray(lig) ? lig : null;
      const getL = (i) => (ligs ? ligs[i % ligs.length] : lig);
      const atoms = [[center, 0, 0, 0]];
      const bonds = [];
      const lonePairs = [];
      const ord = opts.order || 1;
      const add = (el, x, y, z, o = ord) => {
        const idx = atoms.length;
        atoms.push([el, x, y, z]);
        bonds.push([0, idx, o]);
      };
      const addLP = (x, y, z) => lonePairs.push([x, y, z]);
      const rad = (deg) => (deg * Math.PI) / 180;

      if (shape === 'linear') {
        add(getL(0), -d, 0, 0); add(getL(1), d, 0, 0);
      } else if (shape === 'trigonal_planar') {
        for (let i = 0; i < 3; i++) {
          const a = rad(i * 120 + 90);
          add(getL(i), d * Math.cos(a), d * Math.sin(a), 0);
        }
      } else if (shape === 'bent_120') {
        const a = rad(opts.angle ? opts.angle / 2 : 59.5);
        add(getL(0), -d * Math.sin(a), -d * Math.cos(a), 0);
        add(getL(1), d * Math.sin(a), -d * Math.cos(a), 0);
        addLP(0, 1.0, 0);
      } else if (shape === 'tetrahedral') {
        const k = d / Math.sqrt(3);
        [[k, k, k], [k, -k, -k], [-k, k, -k], [-k, -k, k]].forEach((p, i) => add(getL(i), p[0], p[1], p[2]));
      } else if (shape === 'trigonal_pyramidal') {
        const ang = rad(opts.angle || 107);
        const h = -d * Math.cos(ang * 0.62);
        const r = Math.sqrt(Math.max(0.1, d * d - h * h));
        for (let i = 0; i < 3; i++) {
          const a = rad(i * 120);
          add(getL(i), r * Math.cos(a), h, r * Math.sin(a));
        }
        addLP(0, 1.05, 0);
      } else if (shape === 'bent_104') {
        const a = rad((opts.angle || 104.5) / 2);
        add(getL(0), -d * Math.sin(a), -d * Math.cos(a), 0);
        add(getL(1), d * Math.sin(a), -d * Math.cos(a), 0);
        addLP(0, 0.72, 0.72); addLP(0, 0.72, -0.72);
      } else if (shape === 'trigonal_bipyramidal') {
        add(getL(0), 0, d * 1.08, 0); add(getL(1), 0, -d * 1.08, 0);
        for (let i = 0; i < 3; i++) {
          const a = rad(i * 120);
          add(getL(i + 2), d * Math.cos(a), 0, d * Math.sin(a));
        }
      } else if (shape === 'seesaw') {
        add(getL(0), -0.18, d * 1.05, 0); add(getL(1), -0.18, -d * 1.05, 0);
        add(getL(2), -d * 0.55, 0, d * 0.85); add(getL(3), -d * 0.55, 0, -d * 0.85);
        addLP(1.1, 0, 0);
      } else if (shape === 't_shaped') {
        add(getL(0), -0.15, d * 1.02, 0); add(getL(1), -0.15, -d * 1.02, 0);
        add(getL(2), -d, 0, 0);
        addLP(0.8, 0, 0.75); addLP(0.8, 0, -0.75);
      } else if (shape === 'linear_tbp') {
        add(getL(0), 0, d, 0); add(getL(1), 0, -d, 0);
        for (let i = 0; i < 3; i++) {
          const a = rad(i * 120);
          addLP(1.05 * Math.cos(a), 0, 1.05 * Math.sin(a));
        }
      } else if (shape === 'octahedral') {
        [[d,0,0],[-d,0,0],[0,d,0],[0,-d,0],[0,0,d],[0,0,-d]].forEach((p, i) => add(getL(i), p[0], p[1], p[2]));
      } else if (shape === 'square_pyramidal') {
        add(getL(0), 0, d, 0);
        const y = -0.18;
        [[d,y,0],[-d,y,0],[0,y,d],[0,y,-d]].forEach((p, i) => add(getL(i+1), p[0], p[1], p[2]));
        addLP(0, -1.1, 0);
      } else if (shape === 'square_planar') {
        [[d,0,0],[-d,0,0],[0,0,d],[0,0,-d]].forEach((p, i) => add(getL(i), p[0], p[1], p[2]));
        addLP(0, 1.1, 0); addLP(0, -1.1, 0);
      } else if (shape === 'pentagonal_bipyramidal') {
        add(getL(0), 0, d * 1.05, 0); add(getL(1), 0, -d * 1.05, 0);
        for (let i = 0; i < 5; i++) {
          const a = rad(i * 72);
          add(getL(i + 2), d * Math.cos(a), 0, d * Math.sin(a));
        }
      } else if (shape === 'distorted_octahedral') {
        [[d,0.18,0.12],[-d,0,0],[0,d,0.18],[0,-d,0],[0.18,0,d],[0,0,-d]].forEach((p, i) => add(getL(i), p[0], p[1], p[2]));
        addLP(0.75, 0.75, 0.75);
      }
      return { atoms, bonds, lonePairs, dipole: opts.dipole || null };
    },

    benzene(subs = {}) {
      const r = 1.40, rH = 2.48;
      const atoms = [], bonds = [];
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        atoms.push(['C', r * Math.cos(a), r * Math.sin(a), 0]);
      }
      for (let i = 0; i < 6; i++) bonds.push([i, (i + 1) % 6, 1.5]);
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const sub = subs[i];
        if (!sub) {
          const idx = atoms.length;
          atoms.push(['H', rH * Math.cos(a), rH * Math.sin(a), 0]);
          bonds.push([i, idx, 1]);
        } else if (typeof sub === 'string') {
          const idx = atoms.length;
          atoms.push([sub, (r + 1.35) * Math.cos(a), (r + 1.35) * Math.sin(a), 0]);
          bonds.push([i, idx, 1]);
        } else if (sub.type === 'OH') {
          const ox = atoms.length;
          atoms.push(['O', (r + 1.35) * Math.cos(a), (r + 1.35) * Math.sin(a), 0]);
          bonds.push([i, ox, 1]);
          const hx = atoms.length;
          atoms.push(['H', (r + 2.05) * Math.cos(a + 0.26), (r + 2.05) * Math.sin(a + 0.26), 0.25]);
          bonds.push([ox, hx, 1]);
        } else if (sub.type === 'NO2') {
          const nx = atoms.length;
          atoms.push(['N', (r + 1.42) * Math.cos(a), (r + 1.42) * Math.sin(a), 0]);
          bonds.push([i, nx, 1]);
          const o1 = atoms.length, o2 = o1 + 1;
          atoms.push(['O', (r + 2.25) * Math.cos(a + 0.34), (r + 2.25) * Math.sin(a + 0.34), 0.15]);
          atoms.push(['O', (r + 2.25) * Math.cos(a - 0.34), (r + 2.25) * Math.sin(a - 0.34), -0.15]);
          bonds.push([nx, o1, 1.5], [nx, o2, 1.5]);
        } else if (sub.type === 'CH3') {
          const cx = atoms.length;
          const px = (r + 1.48) * Math.cos(a), py = (r + 1.48) * Math.sin(a);
          atoms.push(['C', px, py, 0]); bonds.push([i, cx, 1]);
          [[0.55, 0.55, 0.6], [0.55, -0.55, -0.6], [0.65, 0, -0.55]].forEach((dd) => {
            const hx = atoms.length;
            atoms.push(['H', px + dd[0] * Math.cos(a) - dd[1] * Math.sin(a), py + dd[0] * Math.sin(a) + dd[1] * Math.cos(a), dd[2]]);
            bonds.push([cx, hx, 1]);
          });
        } else if (sub.type === 'NH2') {
          const nx = atoms.length;
          const px = (r + 1.38) * Math.cos(a), py = (r + 1.38) * Math.sin(a);
          atoms.push(['N', px, py, 0.15]); bonds.push([i, nx, 1]);
          const h1 = atoms.length, h2 = h1 + 1;
          atoms.push(['H', px + 0.72 * Math.cos(a + 0.6), py + 0.72 * Math.sin(a + 0.6), 0.55]);
          atoms.push(['H', px + 0.72 * Math.cos(a - 0.6), py + 0.72 * Math.sin(a - 0.6), 0.55]);
          bonds.push([nx, h1, 1], [nx, h2, 1]);
        } else if (sub.type === 'CHO') {
          const cx = atoms.length;
          const px = (r + 1.45) * Math.cos(a), py = (r + 1.45) * Math.sin(a);
          atoms.push(['C', px, py, 0]); bonds.push([i, cx, 1]);
          const ox = atoms.length, hx = ox + 1;
          atoms.push(['O', px + 1.15 * Math.cos(a + 0.6), py + 1.15 * Math.sin(a + 0.6), 0]);
          atoms.push(['H', px + 1.0 * Math.cos(a - 0.7), py + 1.0 * Math.sin(a - 0.7), 0]);
          bonds.push([cx, ox, 2], [cx, hx, 1]);
        } else if (sub.type === 'COOH') {
          const cx = atoms.length;
          const px = (r + 1.45) * Math.cos(a), py = (r + 1.45) * Math.sin(a);
          atoms.push(['C', px, py, 0]); bonds.push([i, cx, 1]);
          const o1 = atoms.length, o2 = o1 + 1, hx = o1 + 2;
          atoms.push(['O', px + 1.15 * Math.cos(a + 0.65), py + 1.15 * Math.sin(a + 0.65), 0]);
          atoms.push(['O', px + 1.22 * Math.cos(a - 0.65), py + 1.22 * Math.sin(a - 0.65), 0]);
          atoms.push(['H', px + 2.0 * Math.cos(a - 0.4), py + 2.0 * Math.sin(a - 0.4), 0]);
          bonds.push([cx, o1, 2], [cx, o2, 1], [o2, hx, 1]);
        }
      }
      return { atoms, bonds, ringPi: [[0, 0, 0, 0, 0, 1, 0.95]] };
    },

    cyclohexane(conf = 'chair') {
      const r = 1.42;
      const atoms = [], bonds = [];
      const zOff = conf === 'chair' ? [0.28, -0.28, 0.28, -0.28, 0.28, -0.28] : [0.55, -0.22, -0.22, 0.55, -0.22, -0.22];
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        atoms.push(['C', r * Math.cos(a), zOff[i], r * Math.sin(a)]);
      }
      for (let i = 0; i < 6; i++) bonds.push([i, (i + 1) % 6, 1]);
      for (let i = 0; i < 6; i++) {
        const [, cx, cy, cz] = atoms[i];
        const a = (i * Math.PI) / 3;
        const axDir = (i % 2 === 0) ? 1 : -1;
        const h1 = atoms.length, h2 = h1 + 1;
        if (conf === 'chair') {
          atoms.push(['H', cx, cy + axDir * 1.05, cz, 'H(ax)']);
          atoms.push(['H', cx + 0.98 * Math.cos(a), cy - axDir * 0.34, cz + 0.98 * Math.sin(a), 'H(eq)']);
        } else {
          atoms.push(['H', cx * 0.72, cy + (cy > 0 ? 0.95 : -0.95), cz * 0.72, cy > 0 ? 'H(fp)' : 'H']);
          atoms.push(['H', cx + 0.95 * Math.cos(a), cy + (cy > 0 ? -0.35 : 0.35), cz + 0.95 * Math.sin(a)]);
        }
        bonds.push([i, h1, 1], [i, h2, 1]);
      }
      return { atoms, bonds };
    },

    dna_helix() {
      const atoms = [], bonds = [];
      const steps = 14, r = 1.35;
      for (let i = 0; i < steps; i++) {
        const y = (i - steps / 2) * 0.42;
        const a1 = i * 0.62, a2 = a1 + Math.PI;
        const p1 = atoms.length; atoms.push(['P', r * Math.cos(a1), y, r * Math.sin(a1), i % 4 === 0 ? 'P' : '']);
        const p2 = atoms.length; atoms.push(['P', r * Math.cos(a2), y, r * Math.sin(a2), '']);
        const b1 = atoms.length; atoms.push([i % 2 === 0 ? 'N' : 'O', 0.52 * Math.cos(a1), y, 0.52 * Math.sin(a1), i === 6 ? (i % 2 === 0 ? 'A' : 'G') : '']);
        const b2 = atoms.length; atoms.push([i % 2 === 0 ? 'O' : 'N', 0.52 * Math.cos(a2), y, 0.52 * Math.sin(a2), i === 6 ? (i % 2 === 0 ? 'T' : 'C') : '']);
        bonds.push([p1, b1, 1], [p2, b2, 1], [b1, b2, 0.5]);
        if (i > 0) bonds.push([p1 - 4, p1, 1], [p2 - 4, p2, 1]);
      }
      return { atoms, bonds };
    },

    alpha_helix() {
      const atoms = [], bonds = [];
      const n = 15, r = 1.15;
      for (let i = 0; i < n; i++) {
        const a = i * (100 * Math.PI / 180);
        const y = (i - n / 2) * 0.36;
        const cIdx = atoms.length;
        const el = i % 3 === 0 ? 'N' : (i % 3 === 1 ? 'C' : 'O');
        atoms.push([el, r * Math.cos(a), y, r * Math.sin(a), i < 3 ? el : '']);
        if (i > 0) bonds.push([cIdx - 1, cIdx, 1]);
        if (i >= 4 && i % 3 === 0) bonds.push([cIdx - 4, cIdx, 0.5]);
      }
      return { atoms, bonds };
    },

    s8_ring() {
      const atoms = [], bonds = [], r = 1.85;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        atoms.push(['S', r * Math.cos(a), i % 2 === 0 ? 0.52 : -0.52, r * Math.sin(a)]);
      }
      for (let i = 0; i < 8; i++) bonds.push([i, (i + 1) % 8, 1]);
      return { atoms, bonds };
    },

    p4_tetra() {
      const k = 1.1;
      return {
        atoms: [['P', k, k, k], ['P', k, -k, -k], ['P', -k, k, -k], ['P', -k, -k, k]],
        bonds: [[0,1,1],[0,2,1],[0,3,1],[1,2,1],[1,3,1],[2,3,1]]
      };
    },

    p4o_cage(withTerminal = true) {
      const k = 1.35;
      const pPts = [[k, k, k], [k, -k, -k], [-k, k, -k], [-k, -k, k]];
      const atoms = pPts.map((p) => ['P', p[0], p[1], p[2]]);
      const bonds = [];
      [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]].forEach(([i, j]) => {
        const ox = atoms.length;
        atoms.push(['O', (pPts[i][0] + pPts[j][0]) * 0.68, (pPts[i][1] + pPts[j][1]) * 0.68, (pPts[i][2] + pPts[j][2]) * 0.68]);
        bonds.push([i, ox, 1], [j, ox, 1]);
      });
      if (withTerminal) {
        pPts.forEach((p, i) => {
          const ox = atoms.length;
          atoms.push(['O', p[0] * 1.62, p[1] * 1.62, p[2] * 1.62]);
          bonds.push([i, ox, 2]);
        });
      }
      return { atoms, bonds };
    },

    b2h6() {
      return {
        atoms: [
          ['B', -0.95, 0, 0], ['B', 0.95, 0, 0],
          ['H', 0, 0.95, 0, 'H(bridge)'], ['H', 0, -0.95, 0, 'H(bridge)'],
          ['H', -1.85, 0, 0.98], ['H', -1.85, 0, -0.98],
          ['H', 1.85, 0, 0.98], ['H', 1.85, 0, -0.98]
        ],
        bonds: [[0,2,0.5],[1,2,0.5],[0,3,0.5],[1,3,0.5],[0,4,1],[0,5,1],[1,6,1],[1,7,1]]
      };
    },

    borazine() {
      const r = 1.42, rH = 2.45;
      const atoms = [], bonds = [];
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        atoms.push([i % 2 === 0 ? 'B' : 'N', r * Math.cos(a), r * Math.sin(a), 0]);
      }
      for (let i = 0; i < 6; i++) {
        bonds.push([i, (i + 1) % 6, 1.5]);
        const a = (i * Math.PI) / 3;
        const hx = atoms.length;
        atoms.push(['H', rH * Math.cos(a), rH * Math.sin(a), 0]);
        bonds.push([i, hx, 1]);
      }
      return { atoms, bonds, ringPi: [[0, 0, 0, 0, 0, 1, 0.95]] };
    },

    al2cl6() {
      return {
        atoms: [
          ['Al', -1.25, 0, 0], ['Al', 1.25, 0, 0],
          ['Cl', 0, 1.15, 0, 'Cl(br)'], ['Cl', 0, -1.15, 0, 'Cl(br)'],
          ['Cl', -2.4, 0, 1.25], ['Cl', -2.4, 0, -1.25],
          ['Cl', 2.4, 0, 1.25], ['Cl', 2.4, 0, -1.25]
        ],
        bonds: [[0,2,1],[1,2,4],[1,3,1],[0,3,4],[0,4,1],[0,5,1],[1,6,1],[1,7,1]]
      };
    },

    pyranose(beta = false) {
      return {
        atoms: [
          ['C', 1.35, -0.25, 0.0, 'C1'], ['C', 0.65, 0.25, 1.2, 'C2'], ['C', -0.75, -0.25, 1.15, 'C3'],
          ['C', -1.35, 0.25, -0.05, 'C4'], ['C', -0.65, -0.25, -1.2, 'C5'], ['O', 0.72, 0.22, -1.15, 'O5'],
          ['O', beta ? 2.65 : 1.4, beta ? -0.05 : -1.55, 0.0, beta ? 'β-OH' : 'α-OH'],
          ['O', 1.35, 0.05, 2.38, 'OH'], ['O', -1.45, -0.05, 2.32, 'OH'], ['O', -2.65, 0.05, -0.1, 'OH'],
          ['C', -1.35, -0.05, -2.48, 'C6'], ['O', -0.6, -0.7, -3.45, 'OH']
        ],
        bonds: [[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[0,6,1],[1,7,1],[2,8,1],[3,9,1],[4,10,1],[10,11,1]]
      };
    }
  };

  /* ---------- Main 3D Viewport Engine ---------- */
  class Chem3DEngine {
    constructor(containerEl, labelsEl) {
      this.container = containerEl;
      this.labelsEl = labelsEl;
      this.styleMode = 'ball-stick';
      this.autoRotate = true;
      this.showLabels = true;
      this.extraMode = false;
      this.cloudMode = false;
      this.darkMode = false;

      // Live interactive simulation parameters
      this.simParams = { temp: 300, catalyst: 35, speed: 1.0 };

      this.currentSpec = null;
      this.animFn = null;
      this.mechState = { playing: false, progress: 0, stages: null, meshes: [], bondGroup: null };
      this.labelAnchors = [];
      this.cloudTexture = makeCloudTexture();

      this.spherical = { theta: 0.65, phi: 1.18, radius: 7.5 };
      this.target = new THREE.Vector3(0, 0, 0);
      this.isDragging = false;
      this.isPanning = false;
      this.lastPointer = { x: 0, y: 0 };

      this._initScene();
      this._bindControls();
      this._animate();
    }

    _initScene() {
      const w = this.container.clientWidth || 700;
      const h = this.container.clientHeight || 450;
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 200);
      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setSize(w, h);
      this.container.innerHTML = '';
      this.container.appendChild(this.renderer.domElement);

      this.scene.add(new THREE.AmbientLight(0xffffff, 0.72));
      const dir1 = new THREE.DirectionalLight(0xffffff, 0.75);
      dir1.position.set(8, 12, 10);
      this.scene.add(dir1);
      const dir2 = new THREE.DirectionalLight(0x93c5fd, 0.35);
      dir2.position.set(-10, -6, -8);
      this.scene.add(dir2);

      this.rootGroup = new THREE.Group();
      this.scene.add(this.rootGroup);
      this._updateCamera();

      const doResize = () => {
        const nw = this.container.clientWidth || 600;
        const nh = this.container.clientHeight || 300;
        this.camera.aspect = nw / nh;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(nw, nh);
      };
      window.addEventListener('resize', doResize);
      if (typeof ResizeObserver !== 'undefined') {
        this._ro = new ResizeObserver(doResize);
        this._ro.observe(this.container);
      }
    }

    _bindControls() {
      const dom = this.renderer.domElement;
      dom.addEventListener('contextmenu', (e) => e.preventDefault());
      dom.addEventListener('pointerdown', (e) => {
        this.isDragging = true;
        this.isPanning = (e.button === 2 || e.shiftKey);
        this.lastPointer = { x: e.clientX, y: e.clientY };
        try { dom.setPointerCapture(e.pointerId); } catch (_) {}
      });
      dom.addEventListener('pointermove', (e) => {
        if (!this.isDragging) return;
        const dx = e.clientX - this.lastPointer.x;
        const dy = e.clientY - this.lastPointer.y;
        this.lastPointer = { x: e.clientX, y: e.clientY };
        if (this.isPanning) {
          const scale = this.spherical.radius * 0.0018;
          const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);
          const up = new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion);
          this.target.addScaledVector(right, -dx * scale);
          this.target.addScaledVector(up, dy * scale);
        } else {
          this.spherical.theta -= dx * 0.008;
          this.spherical.phi = Math.max(0.12, Math.min(Math.PI - 0.12, this.spherical.phi - dy * 0.008));
        }
        this._updateCamera();
      });
      const stopDrag = () => { this.isDragging = false; this.isPanning = false; };
      dom.addEventListener('pointerup', stopDrag);
      dom.addEventListener('pointercancel', stopDrag);
      dom.addEventListener('wheel', (e) => {
        e.preventDefault();
        const factor = e.deltaY > 0 ? 1.09 : 0.92;
        this.spherical.radius = Math.max(2.5, Math.min(28, this.spherical.radius * factor));
        this._updateCamera();
      }, { passive: false });

      // Mobile two-finger pinch-to-zoom
      let pinchDist = 0;
      dom.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
          this.isDragging = false;
          pinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        }
      }, { passive: true });
      dom.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2 && pinchDist > 0) {
          e.preventDefault();
          const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
          const scale = pinchDist / Math.max(10, d);
          pinchDist = d;
          this.spherical.radius = Math.max(2.5, Math.min(28, this.spherical.radius * scale));
          this._updateCamera();
        }
      }, { passive: false });
    }

    _updateCamera() {
      const { theta, phi, radius } = this.spherical;
      this.camera.position.set(
        this.target.x + radius * Math.sin(phi) * Math.sin(theta),
        this.target.y + radius * Math.cos(phi),
        this.target.z + radius * Math.sin(phi) * Math.cos(theta)
      );
      this.camera.lookAt(this.target);
    }

    resetCamera(radius = 7.5) {
      this.spherical = { theta: 0.65, phi: 1.18, radius };
      this.target.set(0, 0, 0);
      this._updateCamera();
    }

    setTheme(isDark) {
      this.darkMode = isDark;
      if (this.currentSpec) this.loadConcept(this.currentSpec, true);
    }

    setSimParams(partial) {
      Object.assign(this.simParams, partial);
      if (this._liveUpdateFn) {
        this._liveUpdateFn(this.simParams);
        return;
      }
      if (this.currentSpec && this.currentSpec.type === 'lattice' && partial.latticeA) {
        const sc = Math.max(0.65, Math.min(1.55, partial.latticeA / 400));
        this.rootGroup.scale.setScalar(sc);
      }
    }

    clearScene() {
      while (this.rootGroup.children.length > 0) {
        const obj = this.rootGroup.children[0];
        this.rootGroup.remove(obj);
        if (obj.traverse) {
          obj.traverse((c) => {
            if (c.geometry) c.geometry.dispose();
            if (c.material) {
              if (Array.isArray(c.material)) c.material.forEach((m) => m.dispose());
              else c.material.dispose();
            }
          });
        }
      }
      this.rootGroup.scale.set(1, 1, 1);
      this.labelsEl.innerHTML = '';
      this.labelAnchors = [];
      this.animFn = null;
      this._liveUpdateFn = null;
      this.mechState = { playing: false, progress: 0, stages: null, meshes: [], bondGroup: null };
    }

    _addLabel(text, x, y, z) {
      if (!text) return;
      const div = document.createElement('div');
      div.className = 'atom-label';
      div.textContent = text;
      this.labelsEl.appendChild(div);
      this.labelAnchors.push({ el: div, pos: new THREE.Vector3(x, y, z) });
    }

    _makeSphere(el, x, y, z, scaleMul = 1, customColor = null) {
      const info = elInfo(el);
      let r = info.r * scaleMul;
      if (this.styleMode === 'spacefill') r *= 2.1;
      else if (this.styleMode === 'wireframe') r *= 0.35;
      const geo = new THREE.SphereGeometry(r, 24, 20);
      const mat = new THREE.MeshStandardMaterial({
        color: customColor !== null ? customColor : info.c,
        roughness: 0.3,
        metalness: 0.14
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      return mesh;
    }

    _makeBond(p1, p2, order = 1, colorHex = null) {
      const group = new THREE.Group();
      const v1 = new THREE.Vector3(...p1);
      const v2 = new THREE.Vector3(...p2);
      const dir = new THREE.Vector3().subVectors(v2, v1);
      const len = dir.length();
      if (len < 0.001) return group;
      const mid = new THREE.Vector3().addVectors(v1, v2).multiplyScalar(0.5);
      const baseColor = colorHex !== null ? colorHex : (this.darkMode ? 0x94a3b8 : 0x64748b);
      const r = this.styleMode === 'wireframe' ? 0.045 : (this.styleMode === 'spacefill' ? 0.02 : 0.085);

      const addCyl = (offsetVec, rad = r, col = baseColor, dashed = false) => {
        if (dashed) {
          for (let s = 0; s < 5; s++) {
            const a = new THREE.Vector3().lerpVectors(v1, v2, (s + 0.15) / 5).add(offsetVec);
            const b = new THREE.Vector3().lerpVectors(v1, v2, (s + 0.72) / 5).add(offsetVec);
            const dSeg = new THREE.Vector3().subVectors(b, a);
            const m = new THREE.Mesh(
              new THREE.CylinderGeometry(rad * 0.78, rad * 0.78, dSeg.length(), 10),
              new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4, transparent: true, opacity: 0.9 })
            );
            m.position.addVectors(a, b).multiplyScalar(0.5);
            m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dSeg.clone().normalize());
            group.add(m);
          }
          return;
        }
        const m = new THREE.Mesh(
          new THREE.CylinderGeometry(rad, rad, len, 12),
          new THREE.MeshStandardMaterial({ color: col, roughness: 0.42, metalness: 0.1 })
        );
        m.position.copy(mid).add(offsetVec);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        group.add(m);
      };

      const perp = new THREE.Vector3(0, 1, 0);
      if (Math.abs(dir.clone().normalize().dot(perp)) > 0.92) perp.set(1, 0, 0);
      const side = new THREE.Vector3().crossVectors(dir, perp).normalize();

      if (order === 0.5) addCyl(new THREE.Vector3(), r, 0xf59e0b, true);
      else if (order === 1.5) {
        addCyl(side.clone().multiplyScalar(0.08), r * 0.82, baseColor, false);
        addCyl(side.clone().multiplyScalar(-0.08), r * 0.75, 0x3b82f6, true);
      } else if (order === 2) {
        addCyl(side.clone().multiplyScalar(0.11), r * 0.8, baseColor, false);
        addCyl(side.clone().multiplyScalar(-0.11), r * 0.8, baseColor, false);
      } else if (order === 3) {
        addCyl(new THREE.Vector3(), r * 0.72, baseColor, false);
        addCyl(side.clone().multiplyScalar(0.15), r * 0.72, baseColor, false);
        addCyl(side.clone().multiplyScalar(-0.15), r * 0.72, baseColor, false);
      } else if (order === 4) {
        addCyl(new THREE.Vector3(), r * 0.82, 0x10b981, false);
        const cone = new THREE.Mesh(
          new THREE.ConeGeometry(0.18, 0.36, 12),
          new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.35 })
        );
        cone.position.copy(mid);
        cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        group.add(cone);
      } else {
        addCyl(new THREE.Vector3(), r, baseColor, false);
      }
      return group;
    }

    /* ---------- 3D Electrostatic Electron Cloud for Molecules ---------- */
    _addMolecularElectronCloud(atoms, ringPi = []) {
      const positions = [];
      const colors = [];
      const avgEN = atoms.reduce((acc, a) => acc + elInfo(a[0]).en, 0) / Math.max(1, atoms.length);

      atoms.forEach((a) => {
        const [el, ax, ay, az] = a;
        const info = elInfo(el);
        const delta = info.en - avgEN; // positive => δ− (red/coral), negative => δ+ (blue)
        const count = Math.round(140 + Math.max(0, delta) * 110);
        const spread = info.r * 2.45 + (delta > 0 ? 0.32 : 0.12);

        // Color mapping: δ− (crimson #ef4444) ↔ neutral (#10b981 / #64748b) ↔ δ+ (cobalt #2563eb)
        const col = new THREE.Color();
        if (delta > 0.25) col.setRGB(0.94, 0.27, 0.27);
        else if (delta < -0.25) col.setRGB(0.22, 0.51, 0.96);
        else col.setRGB(0.16, 0.72, 0.65);

        for (let i = 0; i < count; i++) {
          // Gaussian-like radial shell around atom
          const u = Math.random(), v = Math.random();
          const theta = u * 2 * Math.PI;
          const phi = Math.acos(2 * v - 1);
          const rad = (0.35 + Math.pow(Math.random(), 0.7) * 0.95) * spread;
          positions.push(
            ax + rad * Math.sin(phi) * Math.cos(theta),
            ay + rad * Math.cos(phi),
            az + rad * Math.sin(phi) * Math.sin(theta)
          );
          colors.push(col.r, col.g, col.b);
        }
      });

      // Add dense π-cloud above & below aromatic rings
      ringPi.forEach(([cx, cy, cz, nx, ny, nz, r]) => {
        for (let i = 0; i < 420; i++) {
          const ang = Math.random() * Math.PI * 2;
          const rad = r * (0.55 + Math.random() * 0.65);
          const side = Math.random() > 0.5 ? 1 : -1;
          const h = side * (0.45 + Math.random() * 0.55);
          positions.push(cx + rad * Math.cos(ang), cy + rad * Math.sin(ang), cz + h);
          colors.push(0.94, 0.32, 0.28);
        }
      });

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.24,
        map: this.cloudTexture,
        vertexColors: true,
        transparent: true,
        opacity: this.darkMode ? 0.52 : 0.42,
        depthWrite: false
      });
      this.rootGroup.add(new THREE.Points(geo, mat));
    }

    /* ---------- 3D Quantum |ψ|² Monte Carlo Electron Cloud for Orbitals ---------- */
    _addQuantumOrbitalCloud(k) {
      const positions = [];
      const colors = [];
      const targetPts = 2200;
      let tries = 0;

      const evalPsi = (x, y, z) => {
        const r = Math.hypot(x, y, z) + 1e-5;
        if (k === '1s') return Math.exp(-r * 1.15);
        if (k === '2s') return (1.25 - r) * Math.exp(-r * 0.72);
        if (k === '2px') return x * Math.exp(-r * 0.85);
        if (k === '2py') return y * Math.exp(-r * 0.85);
        if (k === '2pz') return z * Math.exp(-r * 0.85);
        if (k === '3dxy') return x * y * Math.exp(-r * 0.72);
        if (k === '3dyz') return y * z * Math.exp(-r * 0.72);
        if (k === '3dxz') return x * z * Math.exp(-r * 0.72);
        if (k === '3dx2y2') return (x * x - y * y) * Math.exp(-r * 0.72);
        if (k === '3dz2') return (3 * z * z - r * r) * Math.exp(-r * 0.72);
        if (k === '4fz3') return z * (5 * z * z - 3 * r * r) * Math.exp(-r * 0.68);
        return Math.exp(-r);
      };

      const maxScale = k === '1s' ? 1.0 : (k === '2s' ? 0.6 : 0.45);
      while (positions.length / 3 < targetPts && tries < 45000) {
        tries++;
        const x = (Math.random() - 0.5) * 6.0;
        const y = (Math.random() - 0.5) * 6.0;
        const z = (Math.random() - 0.5) * 6.0;
        const psi = evalPsi(x, y, z);
        const prob = (psi * psi) / maxScale;
        if (Math.random() < prob) {
          positions.push(x, y, z);
          if (psi >= 0) colors.push(0.18, 0.46, 0.96);
          else colors.push(0.95, 0.42, 0.16);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.17,
        map: this.cloudTexture,
        vertexColors: true,
        transparent: true,
        opacity: this.darkMode ? 0.82 : 0.74,
        depthWrite: false
      });
      this.rootGroup.add(new THREE.Points(geo, mat));
    }

    _addAxes(size = 2.6) {
      const colors = [0xef4444, 0x22c55e, 0x3b82f6];
      const dirs = [[1,0,0],[0,1,0],[0,0,1]];
      const names = ['x', 'y', 'z'];
      dirs.forEach((d, i) => {
        const pts = [new THREE.Vector3(-d[0]*size, -d[1]*size, -d[2]*size), new THREE.Vector3(d[0]*size, d[1]*size, d[2]*size)];
        this.rootGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: colors[i], transparent: true, opacity: 0.52 })));
        this._addLabel(names[i], d[0]*(size+0.25), d[1]*(size+0.25), d[2]*(size+0.25));
      });
    }

    loadConcept(item, keepCamera = false) {
      this.currentSpec = item;
      this.clearScene();
      const s = item.scene || {};
      const t = item.type || 'molecule';

      if (t === 'molecule' || t === 'complex') this._renderMolecule(s);
      else if (t === 'mechanism') this._renderMechanism(s);
      else if (t === 'orbital') this._renderOrbital(s);
      else if (t === 'lattice') this._renderLattice(s);
      else if (t === 'pc_model') this._renderPCModel(s);

      if (!keepCamera) {
        this.resetCamera(s.camRadius || (t === 'lattice' ? 8.2 : 7.4));
      }
    }

    _resolveMolData(s) {
      if (s.builder && Builders[s.builder]) return Builders[s.builder](...(s.args || []));
      return s;
    }

    _renderMolecule(s) {
      const data = this._resolveMolData(s);
      const atoms = data.atoms || [];
      const bonds = data.bonds || [];
      const lonePairs = data.lonePairs || s.lonePairs || [];
      const ringPi = data.ringPi || s.ringPi || [];

      atoms.forEach((a) => {
        const [el, x, y, z, lbl] = a;
        this.rootGroup.add(this._makeSphere(el, x, y, z));
        const text = lbl !== undefined ? lbl : el;
        if (text) this._addLabel(text, x, y + elInfo(el).r + 0.16, z);
      });

      bonds.forEach((b) => {
        const a1 = atoms[b[0]], a2 = atoms[b[1]];
        if (!a1 || !a2) return;
        this.rootGroup.add(this._makeBond([a1[1], a1[2], a1[3]], [a2[1], a2[2], a2[3]], b[2] || 1));
      });

      if (lonePairs.length > 0 && !this.extraMode) {
        lonePairs.forEach(([lx, ly, lz]) => {
          const dir = new THREE.Vector3(lx, ly, lz);
          const lobeGeo = new THREE.SphereGeometry(0.46, 20, 16);
          lobeGeo.scale(0.68, 1.15, 0.68);
          const lobe = new THREE.Mesh(lobeGeo, new THREE.MeshStandardMaterial({ color: 0xfacc15, transparent: true, opacity: 0.34, roughness: 0.25 }));
          lobe.position.set(lx * 0.82, ly * 0.82, lz * 0.82);
          lobe.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
          this.rootGroup.add(lobe);
          this._addLabel('LP', lx * 1.25, ly * 1.25, lz * 1.25);
        });
      }

      ringPi.forEach(([cx, cy, cz, nx, ny, nz, r]) => {
        [-0.36, 0.36].forEach((off) => {
          const torus = new THREE.Mesh(
            new THREE.TorusGeometry(r, 0.08, 12, 36),
            new THREE.MeshStandardMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.36 })
          );
          torus.position.set(cx + nx * off, cy + ny * off, cz + nz * off);
          torus.lookAt(cx + nx * (off + 1), cy + ny * (off + 1), cz + nz * (off + 1));
          this.rootGroup.add(torus);
        });
      });

      const dip = data.dipole || s.dipole;
      if (dip) {
        const dv = new THREE.Vector3(...dip);
        this.rootGroup.add(new THREE.ArrowHelper(dv.clone().normalize(), new THREE.Vector3(0, -1.8, 0), dv.length(), 0xef4444, 0.35, 0.22));
        this._addLabel('μ', dv.x * 0.6, -1.8 + dv.y * 0.6 + 0.3, dv.z * 0.6);
      }

      if (s.polyhedron && atoms.length >= 5) {
        const ligPts = atoms.slice(1).map((a) => new THREE.Vector3(a[1], a[2], a[3]));
        const lineMat = new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.32 });
        for (let i = 0; i < ligPts.length; i++) {
          for (let j = i + 1; j < ligPts.length; j++) {
            if (ligPts[i].distanceTo(ligPts[j]) < 2.8) {
              this.rootGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([ligPts[i], ligPts[j]]), lineMat));
            }
          }
        }
      }

      if (this.cloudMode) {
        this._addMolecularElectronCloud(atoms, ringPi);
      }
    }

    _renderMechanism(s) {
      const stages = s.stages || [];
      if (!stages.length) return;
      const baseAtoms = stages[0].atoms;
      const meshes = baseAtoms.map((a) => {
        const m = this._makeSphere(a[0], a[1], a[2], a[3]);
        this.rootGroup.add(m);
        this._addLabel(a[4] !== undefined ? a[4] : a[0], a[1], a[2] + elInfo(a[0]).r + 0.18, a[3]);
        return m;
      });
      const bondGroup = new THREE.Group();
      this.rootGroup.add(bondGroup);
      this.mechState = { playing: true, progress: 0, stages, meshes, bondGroup };
      this.setMechanismProgress(0);
    }

    setMechanismProgress(val) {
      const ms = this.mechState;
      if (!ms.stages || ms.stages.length < 2) return;
      const maxVal = ms.stages.length - 1;
      ms.progress = Math.max(0, Math.min(maxVal, val));
      const idx = Math.min(Math.floor(ms.progress), maxVal - 1);
      const rawT = ms.progress - idx;
      const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;
      const sA = ms.stages[idx], sB = ms.stages[idx + 1];

      ms.meshes.forEach((m, i) => {
        const a = sA.atoms[i] || sA.atoms[0];
        const b = sB.atoms[i] || a;
        const x = a[1] + (b[1] - a[1]) * t;
        const y = a[2] + (b[2] - a[2]) * t;
        const z = a[3] + (b[3] - a[3]) * t;
        m.position.set(x, y, z);
        if (this.labelAnchors[i]) this.labelAnchors[i].pos.set(x, y + elInfo(a[0]).r + 0.18, z);
      });

      const activeIdx = Math.round(ms.progress);
      while (ms.bondGroup.children.length > 0) ms.bondGroup.remove(ms.bondGroup.children[0]);
      (ms.stages[activeIdx].bonds || []).forEach((b) => {
        const m1 = ms.meshes[b[0]], m2 = ms.meshes[b[1]];
        if (!m1 || !m2) return;
        ms.bondGroup.add(this._makeBond([m1.position.x, m1.position.y, m1.position.z], [m2.position.x, m2.position.y, m2.position.z], b[2] || 1));
      });
    }

    _renderOrbital(s) {
      const k = s.orbitalType || '2pz';
      const isQuantumCloudSupported = ['1s','2s','2px','2py','2pz','3dxy','3dyz','3dxz','3dx2y2','3dz2','4fz3'].includes(k);

      if (k !== 'bohr' && k !== 'rutherford' && k !== 'periodic_3d' && k !== 'aufbau_3d') {
        this._addAxes(2.7);
      }

      if (isQuantumCloudSupported && this.cloudMode) {
        this._addQuantumOrbitalCloud(k);
        this._addLabel(`${k} |ψ|² Electron Cloud`, 0, 2.35, 0);
        return;
      }

      const posMat = () => new THREE.MeshStandardMaterial({ color: 0x2563eb, transparent: true, opacity: 0.74, roughness: 0.28 });
      const negMat = () => new THREE.MeshStandardMaterial({ color: 0xea580c, transparent: true, opacity: 0.74, roughness: 0.28 });
      const addLobe = (dir, scaleY = 1.6, scaleR = 0.72, positive = true, dist = 1.05, origin = [0,0,0]) => {
        const geo = new THREE.SphereGeometry(0.75, 24, 20);
        geo.scale(scaleR, scaleY, scaleR);
        const m = new THREE.Mesh(geo, positive ? posMat() : negMat());
        const v = new THREE.Vector3(...dir).normalize();
        m.position.set(origin[0] + v.x * dist, origin[1] + v.y * dist, origin[2] + v.z * dist);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
        this.rootGroup.add(m);
      };

      if (k === '1s') {
        this.rootGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.45, 32, 24), posMat()));
        this._addLabel('1s (+)', 0, 1.75, 0);
      } else if (k === '2s') {
        this.rootGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 20), negMat()));
        this.rootGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.85, 32, 24), new THREE.MeshStandardMaterial({ color: 0x2563eb, transparent: true, opacity: 0.34, roughness: 0.25 })));
        this._addLabel('Radial Node', 1.25, 0.85, 0);
      } else if (k === '2px' || k === '2py' || k === '2pz') {
        const d = k === '2px' ? [1,0,0] : (k === '2py' ? [0,1,0] : [0,0,1]);
        addLobe(d, 1.5, 0.72, true, 1.1);
        addLobe([-d[0], -d[1], -d[2]], 1.5, 0.72, false, 1.1);
        this._addLabel('+', d[0]*2.2, d[1]*2.2, d[2]*2.2);
        this._addLabel('−', -d[0]*2.2, -d[1]*2.2, -d[2]*2.2);
      } else if (k === '3dxy' || k === '3dyz' || k === '3dxz' || k === '3dx2y2') {
        const dirs = k === '3dxy' ? [[1,1,0],[-1,-1,0],[1,-1,0],[-1,1,0]] :
                     k === '3dyz' ? [[0,1,1],[0,-1,-1],[0,1,-1],[0,-1,1]] :
                     k === '3dxz' ? [[1,0,1],[-1,0,-1],[1,0,-1],[-1,0,1]] :
                     [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]];
        dirs.forEach((d, i) => addLobe(d, 1.45, 0.56, i < 2, 1.12));
      } else if (k === '3dz2') {
        addLobe([0,0,1], 1.75, 0.62, true, 1.25);
        addLobe([0,0,-1], 1.75, 0.62, true, 1.25);
        this.rootGroup.add(new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.32, 18, 40), negMat()));
        this._addLabel('dz² torus (−)', 1.25, 0, 0);
      } else if (k === '4fz3') {
        addLobe([0,1,0], 1.65, 0.52, true, 1.35);
        addLobe([0,-1,0], 1.65, 0.52, false, 1.35);
        const t1 = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.22, 16, 36), negMat());
        t1.rotation.x = Math.PI / 2; t1.position.y = 0.55;
        const t2 = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.22, 16, 36), posMat());
        t2.rotation.x = Math.PI / 2; t2.position.y = -0.55;
        this.rootGroup.add(t1, t2);
      } else if (['sp','sp2','sp3','sp3d','sp3d2'].includes(k)) {
        const sets = {
          sp: [[1,0,0],[-1,0,0]],
          sp2: [[1,0,0],[-0.5,0.866,0],[-0.5,-0.866,0]],
          sp3: [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],
          sp3d: [[0,1,0],[0,-1,0],[1,0,0],[-0.5,0,0.866],[-0.5,0,-0.866]],
          sp3d2: [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]
        };
        sets[k].forEach((d) => {
          addLobe(d, 1.55, 0.62, true, 1.15);
          addLobe([-d[0],-d[1],-d[2]], 0.52, 0.35, false, 0.42);
        });
      } else if (['sigma','sigma_star','pi','pi_star','mo_o2','mo_n2'].includes(k)) {
        this.rootGroup.add(this._makeSphere('N', -1.2, 0, 0, 0.7), this._makeSphere('N', 1.2, 0, 0, 0.7));
        if (k === 'sigma') {
          const bondCloud = new THREE.Mesh(new THREE.SphereGeometry(1.15, 28, 22), posMat());
          bondCloud.scale.set(1.75, 0.85, 0.85);
          this.rootGroup.add(bondCloud);
          this._addLabel('σ Bonding', 0, 1.25, 0);
        } else if (k === 'sigma_star') {
          addLobe([-1,0,0], 1.3, 0.68, true, 1.0, [-1.2,0,0]);
          addLobe([1,0,0], 1.3, 0.68, false, 1.0, [1.2,0,0]);
          const node = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.18, side: THREE.DoubleSide }));
          node.rotation.y = Math.PI / 2;
          this.rootGroup.add(node);
          this._addLabel('Nodal Plane', 0, 1.55, 0);
        } else if (k === 'pi' || k === 'mo_o2' || k === 'mo_n2') {
          const top = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 18), posMat());
          top.scale.set(1.85, 0.65, 0.72); top.position.y = 0.88;
          const bot = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 18), negMat());
          bot.scale.set(1.85, 0.65, 0.72); bot.position.y = -0.88;
          this.rootGroup.add(top, bot);
          if (k === 'mo_n2') {
            const front = new THREE.Mesh(new THREE.SphereGeometry(0.85, 24, 18), new THREE.MeshStandardMaterial({ color: 0x10b981, transparent: true, opacity: 0.55 }));
            front.scale.set(1.85, 0.65, 0.65); front.position.z = 0.88;
            const back = front.clone(); back.position.z = -0.88;
            this.rootGroup.add(front, back);
            this._addLabel('BO = 3 (1σ + 2π)', 0, 1.75, 0);
          } else if (k === 'mo_o2') {
            this._addLabel('2 Unpaired e⁻ in π*2p', 0, 1.75, 0);
          }
        } else if (k === 'pi_star') {
          addLobe([-0.4, 1, 0], 1.25, 0.55, true, 0.85, [-1.2,0,0]);
          addLobe([-0.4, -1, 0], 1.25, 0.55, false, 0.85, [-1.2,0,0]);
          addLobe([0.4, 1, 0], 1.25, 0.55, false, 0.85, [1.2,0,0]);
          addLobe([0.4, -1, 0], 1.25, 0.55, true, 0.85, [1.2,0,0]);
          this._addLabel('π* Antibonding (2 Nodes)', 0, 1.85, 0);
        }
      } else if (['bohr','rutherford','debroglie','quantum_shells'].includes(k)) {
        this.rootGroup.add(this._makeSphere('O', 0, 0, 0, 1.15, 0xef4444));
        this._addLabel('Nucleus (+Ze)', 0, 0.65, 0);
        const radii = k === 'rutherford' ? [1.6, 2.2, 2.8] : [1.2, 2.0, 2.9];
        const electrons = [];
        radii.forEach((rad, i) => {
          const pts = [];
          for (let j = 0; j <= 90; j++) {
            const a = (j / 90) * Math.PI * 2;
            const wave = k === 'debroglie' ? Math.sin(a * (i + 3)) * 0.16 : 0;
            pts.push(new THREE.Vector3((rad + wave) * Math.cos(a), 0, (rad + wave) * Math.sin(a)));
          }
          const orbit = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.7 }));
          if (k === 'rutherford') { orbit.rotation.x = i * 0.8; orbit.rotation.z = i * 0.5; }
          this.rootGroup.add(orbit);
          const eMesh = this._makeSphere('e', rad, 0, 0, 0.75, 0x06b6d4);
          orbit.add(eMesh);
          electrons.push({ mesh: eMesh, rad, speed: 1.6 / (i + 1), phase: i * 2.1 });
          this._addLabel(`n=${i + 1}`, rad, 0.25, 0);
        });
        this.animFn = (t) => {
          electrons.forEach((e) => {
            const a = t * e.speed + e.phase;
            e.mesh.position.set(e.rad * Math.cos(a), 0, e.rad * Math.sin(a));
          });
        };
      } else if (k === 'cft_oct' || k === 'cft_tet') {
        this.rootGroup.add(this._makeSphere('Co', 0, 0, 0, 0.9));
        addLobe([1,0,0], 1.35, 0.45, true, 1.0); addLobe([-1,0,0], 1.35, 0.45, true, 1.0);
        addLobe([0,1,0], 1.35, 0.45, true, 1.0); addLobe([0,-1,0], 1.35, 0.45, true, 1.0);
        const ligPts = k === 'cft_oct'
          ? [[2.4,0,0],[-2.4,0,0],[0,2.4,0],[0,-2.4,0],[0,0,2.4],[0,0,-2.4]]
          : [[1.6,1.6,1.6],[1.6,-1.6,-1.6],[-1.6,1.6,-1.6],[-1.6,-1.6,1.6]];
        ligPts.forEach((p) => this.rootGroup.add(this._makeSphere('N', p[0], p[1], p[2], 0.75, 0x10b981)));
        this._addLabel(k === 'cft_oct' ? 'eg (axial, higher E)' : 't2 (near ligands, higher E)', 0, 2.75, 0);
      } else if (k === 'periodic_3d') {
        const rows = [
          [1.52, 1.12, 0.85, 0.77, 0.75, 0.73, 0.72, 0.70],
          [1.86, 1.60, 1.43, 1.18, 1.10, 1.04, 0.99, 0.97],
          [2.27, 1.97, 1.35, 1.22, 1.21, 1.17, 1.14, 1.10],
          [2.48, 2.15, 1.67, 1.40, 1.41, 1.37, 1.33, 1.30]
        ];
        const syms = [['Li','Be','B','C','N','O','F','Ne'],['Na','Mg','Al','Si','P','S','Cl','Ar'],['K','Ca','Ga','Ge','As','Se','Br','Kr'],['Rb','Sr','In','Sn','Sb','Te','I','Xe']];
        rows.forEach((row, r) => {
          row.forEach((val, c) => {
            const h = val * 1.15;
            const col = new THREE.Color().setHSL(0.62 - (val - 0.65) * 0.28, 0.72, 0.52);
            const box = new THREE.Mesh(new THREE.BoxGeometry(0.52, h, 0.52), new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 }));
            box.position.set((c - 3.5) * 0.72, h / 2 - 1.2, (r - 1.5) * 0.85);
            this.rootGroup.add(box);
            if (c === 0 || c === 7) this._addLabel(syms[r][c], box.position.x, h - 0.95, box.position.z);
          });
        });
      }
    }

    _renderLattice(s) {
      const k = s.latticeType || 'fcc';
      const a = 2.6, half = a / 2;
      const wire = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(a, a, a)),
        new THREE.LineBasicMaterial({ color: this.darkMode ? 0x64748b : 0x334155, transparent: true, opacity: 0.65 })
      );
      this.rootGroup.add(wire);

      const addAt = (el, fx, fy, fz, scale = 0.85, col = null, lbl = '') => {
        const x = (fx - 0.5) * a, y = (fy - 0.5) * a, z = (fz - 0.5) * a;
        this.rootGroup.add(this._makeSphere(el, x, y, z, scale, col));
        if (lbl) this._addLabel(lbl, x, y + 0.45, z);
      };

      const corners = [[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1],[1,1,1]];
      const faces = [[0.5,0.5,0],[0.5,0.5,1],[0.5,0,0.5],[0.5,1,0.5],[0,0.5,0.5],[1,0.5,0.5]];
      const edgeMids = [[0.5,0,0],[0.5,1,0],[0.5,0,1],[0.5,1,1],[0,0.5,0],[1,0.5,0],[0,0.5,1],[1,0.5,1],[0,0,0.5],[1,0,0.5],[0,1,0.5],[1,1,0.5]];
      const tet4 = [[0.25,0.25,0.25],[0.75,0.75,0.25],[0.75,0.25,0.75],[0.25,0.75,0.75]];
      const tet8 = [...tet4, [0.75,0.75,0.75],[0.25,0.25,0.75],[0.25,0.75,0.25],[0.75,0.25,0.25]];

      if (k === 'sc') corners.forEach((p) => addAt('Fe', p[0], p[1], p[2], 1.05));
      else if (k === 'bcc') { corners.forEach((p) => addAt('Fe', p[0], p[1], p[2], 0.95)); addAt('Fe', 0.5, 0.5, 0.5, 1.05, 0xf59e0b, 'Body Center'); }
      else if (k === 'fcc') { corners.forEach((p) => addAt('Cu', p[0], p[1], p[2], 0.88)); faces.forEach((p, i) => addAt('Cu', p[0], p[1], p[2], 0.88, 0x3b82f6, i === 0 ? 'Face' : '')); }
      else if (k === 'hcp') {
        this.rootGroup.remove(wire);
        const r = 1.5;
        for (let layer = -1; layer <= 1; layer++) {
          const y = layer * 1.45;
          if (layer === 0) {
            for (let i = 0; i < 3; i++) {
              const ang = (i * 120 + 30) * Math.PI / 180;
              this.rootGroup.add(this._makeSphere('Mg', r * 0.58 * Math.cos(ang), y, r * 0.58 * Math.sin(ang), 0.9, 0xf59e0b));
            }
          } else {
            this.rootGroup.add(this._makeSphere('Mg', 0, y, 0, 0.9, 0x3b82f6));
            for (let i = 0; i < 6; i++) {
              const ang = (i * 60) * Math.PI / 180;
              this.rootGroup.add(this._makeSphere('Mg', r * Math.cos(ang), y, r * Math.sin(ang), 0.9, 0x3b82f6));
            }
          }
        }
        this._addLabel('A Layer', 1.7, 1.45, 0); this._addLabel('B Layer', 1.2, 0, 0); this._addLabel('A Layer', 1.7, -1.45, 0);
      } else if (k === 'nacl') {
        corners.forEach((p) => addAt('Cl', p[0], p[1], p[2], 0.92));
        faces.forEach((p) => addAt('Cl', p[0], p[1], p[2], 0.92));
        edgeMids.forEach((p) => addAt('Na', p[0], p[1], p[2], 0.62));
        addAt('Na', 0.5, 0.5, 0.5, 0.65, null, 'Na+');
        this._addLabel('Cl− (FCC)', half + 0.3, half + 0.3, half);
      } else if (k === 'cscl') { corners.forEach((p) => addAt('Cl', p[0], p[1], p[2], 0.95)); addAt('Cs', 0.5, 0.5, 0.5, 1.05, null, 'Cs+ (CN=8)'); }
      else if (k === 'zns') { corners.forEach((p) => addAt('S', p[0], p[1], p[2], 0.85)); faces.forEach((p) => addAt('S', p[0], p[1], p[2], 0.85)); tet4.forEach((p, i) => addAt('Zn', p[0], p[1], p[2], 0.65, null, i === 0 ? 'Zn2+ (Td)' : '')); }
      else if (k === 'caf2') { corners.forEach((p) => addAt('Ca', p[0], p[1], p[2], 0.85)); faces.forEach((p) => addAt('Ca', p[0], p[1], p[2], 0.85)); tet8.forEach((p, i) => addAt('F', p[0], p[1], p[2], 0.56, null, i === 0 ? 'F− (all 8 Td)' : '')); }
      else if (k === 'na2o') { corners.forEach((p) => addAt('O', p[0], p[1], p[2], 0.88)); faces.forEach((p) => addAt('O', p[0], p[1], p[2], 0.88)); tet8.forEach((p, i) => addAt('Na', p[0], p[1], p[2], 0.56, null, i === 0 ? 'Na+ (8 Td)' : '')); }
      else if (k === 'diamond' || k === 'quartz') {
        const el = k === 'diamond' ? 'C' : 'Si';
        [...corners, ...faces, ...tet4].forEach((p) => addAt(el, p[0], p[1], p[2], 0.72));
        tet4.forEach((tp) => {
          const tv = new THREE.Vector3((tp[0]-0.5)*a, (tp[1]-0.5)*a, (tp[2]-0.5)*a);
          [...corners, ...faces].forEach((np) => {
            const nv = new THREE.Vector3((np[0]-0.5)*a, (np[1]-0.5)*a, (np[2]-0.5)*a);
            if (tv.distanceTo(nv) < a * 0.48) {
              this.rootGroup.add(this._makeBond([tv.x,tv.y,tv.z], [nv.x,nv.y,nv.z], 1));
              if (k === 'quartz') {
                const mid = new THREE.Vector3().addVectors(tv, nv).multiplyScalar(0.5);
                this.rootGroup.add(this._makeSphere('O', mid.x, mid.y, mid.z, 0.55));
              }
            }
          });
        });
      } else if (k === 'graphite') {
        this.rootGroup.remove(wire);
        const r = 0.85;
        [-1.1, 1.1].forEach((y, li) => {
          const seen = new Map(), pts = [];
          [[0,0],[1.5*r,0.866*r],[1.5*r,-0.866*r],[-1.5*r,0.866*r],[-1.5*r,-0.866*r]].forEach(([cx, cz]) => {
            for (let i = 0; i < 6; i++) {
              const ang = (i * Math.PI) / 3;
              const x = cx + r * Math.cos(ang), z = cz + r * Math.sin(ang);
              const key = `${x.toFixed(2)},${z.toFixed(2)}`;
              if (!seen.has(key)) { seen.set(key, pts.length); pts.push([x, y, z]); this.rootGroup.add(this._makeSphere('C', x, y, z, 0.58)); }
            }
          });
          for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) if (Math.hypot(pts[i][0]-pts[j][0], pts[i][2]-pts[j][2]) < r * 1.15) this.rootGroup.add(this._makeBond(pts[i], pts[j], 1.5));
          if (li === 0) this._addLabel('van der Waals gap (340 pm)', 0, 0, 0);
        });
      } else if (k === 'c60') {
        this.rootGroup.remove(wire);
        const pos = new THREE.IcosahedronGeometry(2.0, 1).attributes.position;
        const uniq = [];
        for (let i = 0; i < pos.count; i++) {
          const v = new THREE.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i));
          if (!uniq.some((u) => u.distanceTo(v) < 0.1)) uniq.push(v);
        }
        uniq.forEach((v) => this.rootGroup.add(this._makeSphere('C', v.x, v.y, v.z, 0.48)));
        for (let i = 0; i < uniq.length; i++) for (let j = i + 1; j < uniq.length; j++) if (uniq[i].distanceTo(uniq[j]) < 1.25) this.rootGroup.add(this._makeBond([uniq[i].x,uniq[i].y,uniq[i].z], [uniq[j].x,uniq[j].y,uniq[j].z], 1));
        this._addLabel('C60 Fullerene (sp²)', 0, 2.35, 0);
      } else if (k === 'ice') {
        this.rootGroup.remove(wire);
        const r = 1.65, oxy = [];
        for (let i = 0; i < 6; i++) { const ang = (i * Math.PI) / 3; oxy.push([r * Math.cos(ang), i % 2 === 0 ? 0.35 : -0.35, r * Math.sin(ang)]); }
        oxy.forEach((o, i) => {
          this.rootGroup.add(this._makeSphere('O', o[0], o[1], o[2], 0.85));
          const nxt = oxy[(i + 1) % 6];
          this.rootGroup.add(this._makeBond(o, nxt, 0.5));
          this.rootGroup.add(this._makeSphere('H', o[0]+(nxt[0]-o[0])*0.36, o[1]+(nxt[1]-o[1])*0.36, o[2]+(nxt[2]-o[2])*0.36, 0.72));
        });
        this._addLabel('Open Hexagonal H-Bond Cage', 0, 0, 0);
      } else if (k === 'schottky' || k === 'frenkel' || k === 'fcenter') {
        this.rootGroup.remove(wire);
        for (let ix = -1; ix <= 1; ix++) for (let iy = -1; iy <= 1; iy++) for (let iz = -1; iz <= 1; iz++) {
          const isCat = (ix + iy + iz) % 2 === 0;
          if (k === 'schottky' && ((ix === 0 && iy === 0 && iz === 0) || (ix === 1 && iy === 0 && iz === 0))) {
            const vac = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true }));
            vac.position.set(ix * 1.15, iy * 1.15, iz * 1.15);
            this.rootGroup.add(vac);
            this._addLabel(ix === 0 ? 'Cation Vacancy' : 'Anion Vacancy', ix * 1.15, 0.55, iz * 1.15);
            continue;
          }
          if (k === 'frenkel' && ix === 0 && iy === 0 && iz === 0) {
            this.rootGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true })));
            this.rootGroup.add(this._makeSphere('Ag', 0.58, 0.58, 0.58, 0.75, 0xf59e0b));
            this._addLabel('Interstitial Cation', 0.58, 1.05, 0.58);
            continue;
          }
          if (k === 'fcenter' && ix === 0 && iy === 0 && iz === 0) {
            this.rootGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 16), new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xd97706, emissiveIntensity: 0.6 })));
            this._addLabel('F-Center (Trapped e⁻)', 0, 0.62, 0);
            continue;
          }
          this.rootGroup.add(this._makeSphere(isCat ? 'Na' : 'Cl', ix * 1.15, iy * 1.15, iz * 1.15, isCat ? 0.62 : 0.78));
        }
      } else if (k === 'tet_void' || k === 'oct_void' || k === 'steel') {
        this.rootGroup.remove(wire);
        if (k === 'tet_void') {
          [[1.2,1.2,1.2],[1.2,-1.2,-1.2],[-1.2,1.2,-1.2],[-1.2,-1.2,1.2]].forEach((p) => this.rootGroup.add(this._makeSphere('Cu', p[0], p[1], p[2], 1.35, 0x94a3b8)));
          this.rootGroup.add(this._makeSphere('e', 0, 0, 0, 1.4, 0xef4444));
          this._addLabel('Tetrahedral Void (r/R = 0.225)', 0, 0.55, 0);
        } else {
          [[1.6,0,0],[-1.6,0,0],[0,1.6,0],[0,-1.6,0],[0,0,1.6],[0,0,-1.6]].forEach((p) => this.rootGroup.add(this._makeSphere('Fe', p[0], p[1], p[2], 1.25, 0x94a3b8)));
          this.rootGroup.add(this._makeSphere(k === 'steel' ? 'C' : 'e', 0, 0, 0, 1.35, k === 'steel' ? 0x111827 : 0xef4444));
          this._addLabel(k === 'steel' ? 'Interstitial Carbon in Fe' : 'Octahedral Void (r/R = 0.414)', 0, 0.65, 0);
        }
      }
    }

    _renderPCModel(s) {
      const k = s.simType || 'gas_box';

      // Helper to add a label and return its DOM element so live animations can update its text!
      const addDynLabel = (text, x, y, z) => {
        this._addLabel(text, x, y, z);
        return this.labelAnchors[this.labelAnchors.length - 1];
      };

      // 1. Dynamic Particle Chambers (Gas Laws, Equilibrium, Kinetics, Diffusion, Molarity)
      if (['gas_box','equilibrium_box','le_chatelier','buffer_box','molarity_box','entropy_diffusion','collision_theory'].includes(k)) {
        const boxSize = 3.2;
        const boxMat = new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.65 });
        this.rootGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(boxSize, boxSize, boxSize)), boxMat));
        const particles = [];
        const baseGeo = new THREE.SphereGeometry(0.18, 14, 12);
        for (let i = 0; i < 36; i++) {
          const isB = i >= 18;
          const col = k === 'gas_box' ? 0x3b82f6 : (isB ? 0xef4444 : 0x10b981);
          const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.28, metalness: 0.15 });
          const m = new THREE.Mesh(baseGeo, mat);
          const x = k === 'entropy_diffusion' ? (isB ? 0.8 : -0.8) + (Math.random() - 0.5) * 0.8 : (Math.random() - 0.5) * (boxSize - 0.5);
          m.position.set(x, (Math.random() - 0.5) * (boxSize - 0.5), (Math.random() - 0.5) * (boxSize - 0.5));
          this.rootGroup.add(m);
          particles.push({ m, isB, vx: (Math.random()-0.5)*2.6, vy: (Math.random()-0.5)*2.6, vz: (Math.random()-0.5)*2.6 });
        }
        const lblAnchor = addDynLabel(s.boxLabel || 'Dynamic 3D Molecular System', 0, boxSize / 2 + 0.38, 0);
        const updateChamberStyle = (p) => {
          const T = Math.max(120, p.temp || 300);
          const hotFrac = Math.max(0, Math.min(1, (T - 150) / 750));
          boxMat.color.setHSL(0.58 - hotFrac * 0.56, 0.72, 0.55);
          const gCol = p.gasCol;
          const gSize = p.gasSize || 1.0;
          const activeCount = k === 'molarity_box' ? Math.max(6, Math.min(36, Math.round((p.solI || 1) * (p.solM || 0.5) * 14))) : 36;
          particles.forEach((pt, idx) => {
            pt.m.visible = idx < activeCount;
            pt.m.scale.setScalar(gSize);
            if (k === 'gas_box' && gCol) pt.m.material.color.setHex(gCol);
          });
          if (k === 'gas_box' && p.gasName) lblAnchor.el.textContent = `${p.gasName} Gas · T = ${T} K`;
          else if (k === 'molarity_box') lblAnchor.el.textContent = `Solute Particles · i·m = ${((p.solI||1)*(p.solM||0.5)).toFixed(2)}`;
        };
        this._liveUpdateFn = updateChamberStyle;
        updateChamberStyle(this.simParams);
        const lim = boxSize / 2 - 0.22;
        this.animFn = (_t, dt) => {
          const T = Math.max(120, this.simParams.temp || 300);
          const M = Math.max(2, this.simParams.gasM || 28);
          const spd = Math.sqrt((T / 300) * (28 / M));
          particles.forEach((p) => {
            if (!p.m.visible) return;
            p.m.position.x += p.vx * dt * spd; p.m.position.y += p.vy * dt * spd; p.m.position.z += p.vz * dt * spd;
            if (Math.abs(p.m.position.x) > lim) { p.m.position.x = Math.sign(p.m.position.x) * lim; p.vx *= -1; }
            if (Math.abs(p.m.position.y) > lim) { p.m.position.y = Math.sign(p.m.position.y) * lim; p.vy *= -1; }
            if (Math.abs(p.m.position.z) > lim) { p.m.position.z = Math.sign(p.m.position.z) * lim; p.vz *= -1; }
          });
        };

      // 2. Live-Morphing 3D Energy / Thermodynamics / Raoult / Kinetics Surfaces
      } else if (['pes_catalyst','maxwell_boltzmann','vdw_surface','raoult_surface','arrhenius_3d','first_order_3d','carnot_pv','hess_cycle'].includes(k)) {
        const geo = new THREE.PlaneGeometry(5.2, 3.6, 36, 24);
        geo.rotateX(-Math.PI / 2);
        const surfMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.32, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
        this.rootGroup.add(new THREE.Mesh(geo, surfMat));
        this.rootGroup.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x93c5fd, wireframe: true, transparent: true, opacity: 0.26 })));

        // Animated tracer sphere riding along the 3D surface!
        const tracer = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 16), new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xd97706, emissiveIntensity: 0.45, roughness: 0.2 }));
        this.rootGroup.add(tracer);

        const evalY = (x, z, p) => {
          const Tscale = Math.sqrt(Math.max(100, p.temp || 300) / 300);
          const catFrac = (p.catalyst != null ? p.catalyst : 35) / 100;
          const gasScale = Math.sqrt(28 / Math.max(2, p.gasM || 28));
          if (k === 'pes_catalyst') {
            const cat = (z + 1.8) / 3.6;
            const barrier = 2.35 - (0.35 + 1.45 * catFrac) * cat;
            return barrier * Math.exp(-x * x * 0.65) - 0.28 * x;
          } else if (k === 'maxwell_boltzmann' || k === 'arrhenius_3d') {
            const v = Math.max(0.05, (x + 2.6) * 0.72 / Math.max(0.55, Math.min(2.2, gasScale)));
            const T = (0.55 + (z + 1.8) * 0.42) * Tscale;
            return Math.min(2.7, 2.5 * (v * v / Math.pow(T, 1.5)) * Math.exp(-(v * v) / (2 * T)));
          } else if (k === 'vdw_surface' || k === 'carnot_pv') {
            const V = Math.max(0.65, (x + 3.2) * 0.65);
            const T = (0.7 + (z + 1.8) * 0.4) * Tscale;
            return Math.min(2.5, (1.4 * T) / V - 0.55 / (V * V));
          } else if (k === 'raoult_surface') {
            const xA = (x + 2.6) / 5.2;
            const tBoost = 0.75 + ((p.temp || 298) - 273) / 100 * 0.65;
            const devMode = p.raoultDev || 'both';
            const devAmp = devMode === 'pos' ? 1.15 : (devMode === 'neg' ? -1.15 : (devMode === 'ideal' ? 0 : (z / 1.8) * 1.1));
            return (0.55 + 1.25 * xA + devAmp * xA * (1 - xA)) * tBoost;
          } else if (k === 'first_order_3d') {
            const t = (x + 2.6) * 0.7;
            const rateK = (0.35 + (z + 1.8) * 0.28) * Tscale;
            return 2.2 * Math.exp(-rateK * t);
          }
          return 1.4 * Math.sin(x * 0.9) * Math.cos(z * 0.7) + 0.5;
        };

        const updateSurface = (p) => {
          const pos = geo.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i), z = pos.getZ(i);
            pos.setY(i, evalY(x, z, p) - 0.8);
          }
          pos.needsUpdate = true;
          geo.computeVertexNormals();
          if (k === 'raoult_surface') {
            const dm = p.raoultDev || 'both';
            surfMat.color.setHex(dm === 'pos' ? 0xef4444 : (dm === 'neg' ? 0x10b981 : 0x2563eb));
          } else if (k === 'pes_catalyst') {
            const cf = (p.catalyst != null ? p.catalyst : 35) / 100;
            surfMat.color.setHSL(0.60 - cf * 0.25, 0.75, 0.50);
          }
        };
        this._liveUpdateFn = updateSurface;
        updateSurface(this.simParams);

        this.animFn = (t) => {
          const T = Math.max(150, this.simParams.temp || 300);
          const cf = (this.simParams.catalyst != null ? this.simParams.catalyst : 35) / 100;
          const speed = k === 'pes_catalyst' ? (0.28 + cf * 0.55) * Math.sqrt(T / 300) : 0.35 * Math.sqrt(T / 300);
          const u = (t * speed) % 1;
          const tx = -2.3 + u * 4.6;
          const tz = k === 'pes_catalyst' ? 1.15 : 0;
          tracer.position.set(tx, evalY(tx, tz, this.simParams) - 0.62, tz);
        };
        this._addLabel(s.axisX || 'Reaction / Variable →', 0, -1.25, 2.1);
        this._addLabel(s.axisY || 'Energy / Value', -2.7, 1.2, 0);

      // 3. Electrochemistry Cell (Live Electrode Colors, Flow Speed/Direction, Solution Ion Density)
      } else if (['daniell_cell','electrolytic_cell','she_cell','fuel_cell','lead_battery'].includes(k)) {
        const b1Mat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22, roughness: 0.2 });
        const b2Mat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.28, roughness: 0.2 });
        const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.85, 2.0, 1.85), b1Mat); b1.position.set(-1.55, -0.3, 0);
        const b2 = new THREE.Mesh(new THREE.BoxGeometry(1.85, 2.0, 1.85), b2Mat); b2.position.set(1.55, -0.3, 0);
        const anMat = new THREE.MeshStandardMaterial({ color: this.simParams.anCol || 0x94a3b8, metalness: 0.65, roughness: 0.26 });
        const catMat = new THREE.MeshStandardMaterial({ color: this.simParams.catCol || 0xc88033, metalness: 0.65, roughness: 0.26 });
        const anode = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.2, 0.7), anMat); anode.position.set(-1.95, 0.05, 0);
        const cathode = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.2, 0.7), catMat); cathode.position.set(1.95, 0.05, 0);
        const bridge = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.15, 12, 24, Math.PI), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.72 }));
        bridge.position.set(0, 0.55, 0);
        this.rootGroup.add(b1, b2, anode, cathode, bridge);

        // Pre-allocated ion pools inside left & right beakers (visible count scales with [Anode Ion] & [Cathode Ion])
        const anIons = [], catIons = [];
        const ionGeo = new THREE.SphereGeometry(0.085, 10, 10);
        const anIonMat = new THREE.MeshStandardMaterial({ color: 0x93c5fd, emissive: 0x1d4ed8, emissiveIntensity: 0.25 });
        const catIonMat = new THREE.MeshStandardMaterial({ color: 0xfdba74, emissive: 0xc2410c, emissiveIntensity: 0.25 });
        for (let i = 0; i < 24; i++) {
          const m1 = new THREE.Mesh(ionGeo, anIonMat);
          m1.position.set(-1.55 + (Math.random()-0.5)*1.4, -0.35 + (Math.random()-0.5)*1.5, (Math.random()-0.5)*1.4);
          this.rootGroup.add(m1); anIons.push({ m: m1, phase: Math.random()*6.28 });
          const m2 = new THREE.Mesh(ionGeo, catIonMat);
          m2.position.set(1.55 + (Math.random()-0.5)*1.4, -0.35 + (Math.random()-0.5)*1.5, (Math.random()-0.5)*1.4);
          this.rootGroup.add(m2); catIons.push({ m: m2, phase: Math.random()*6.28 });
        }

        const wirePts = [new THREE.Vector3(-1.95, 1.15, 0), new THREE.Vector3(-1.95, 2.05, 0), new THREE.Vector3(1.95, 2.05, 0), new THREE.Vector3(1.95, 1.15, 0)];
        this.rootGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(wirePts), new THREE.LineBasicMaterial({ color: 0xf59e0b })));
        const eDots = [0, 0.25, 0.5, 0.75].map(() => { const d = this._makeSphere('e', 0, 2.05, 0, 0.56, 0xfacc15); this.rootGroup.add(d); return d; });

        const anLbl = addDynLabel(this.simParams.anLabel || s.anodeLabel || 'Anode (−)', -1.95, -1.55, 0);
        const catLbl = addDynLabel(this.simParams.catLabel || s.cathodeLabel || 'Cathode (+)', 1.95, -1.55, 0);
        const flowLbl = addDynLabel('e⁻ flow →', 0, 2.4, 0);

        const updateElectro = (p) => {
          if (p.anCol) anMat.color.setHex(p.anCol);
          if (p.catCol) catMat.color.setHex(p.catCol);
          if (p.anLabel) anLbl.el.textContent = p.anLabel;
          if (p.catLabel) catLbl.el.textContent = p.catLabel;
          const cAn = p.cAn != null ? p.cAn : 1.0;
          const cCat = p.cCat != null ? p.cCat : 1.0;
          b1Mat.opacity = 0.14 + Math.min(0.32, cAn * 0.14);
          b2Mat.opacity = 0.14 + Math.min(0.35, cCat * 0.16);
          const nAn = Math.max(2, Math.min(24, Math.round(cAn * 12)));
          const nCat = Math.max(2, Math.min(24, Math.round(cCat * 12)));
          anIons.forEach((io, idx) => { io.m.visible = idx < nAn; });
          catIons.forEach((io, idx) => { io.m.visible = idx < nCat; });
          const E = p.Ecell != null ? p.Ecell : 1.1;
          if (Math.abs(E) < 0.02) flowLbl.el.textContent = `Equilibrium (E = 0.00 V)`;
          else if (E > 0) flowLbl.el.textContent = `e⁻ flow → (${E.toFixed(2)} V)`;
          else flowLbl.el.textContent = `← Reverse e⁻ (${E.toFixed(2)} V)`;
        };
        this._liveUpdateFn = updateElectro;
        updateElectro(this.simParams);

        let ePhase = 0;
        this.animFn = (t, dt) => {
          const E = this.simParams.Ecell != null ? this.simParams.Ecell : 1.1;
          const dir = E >= 0 ? 1 : -1;
          const rate = Math.abs(E) < 0.02 ? 0 : Math.min(1.8, 0.18 + Math.abs(E) * 0.42);
          ePhase = (ePhase + dt * rate * dir + 10) % 1;
          eDots.forEach((d, i) => {
            const u = (ePhase + i * 0.25) % 1;
            d.position.set(-1.95 + u * 3.9, 2.05, 0);
          });
          anIons.forEach((io) => { if (io.m.visible) io.m.position.y += Math.sin(t * 2.4 + io.phase) * 0.003; });
          catIons.forEach((io) => { if (io.m.visible) io.m.position.y += Math.cos(t * 2.4 + io.phase) * 0.003; });
        };

      // 4. COLLIGATIVE #1: BOILING POINT ELEVATION (Heated Beaker + Solute Surface Blocking + Thermometer + Boiling Bubbles)
      } else if (k === 'bp_elevation') {
        // Hotplate base
        const hotplateMat = new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0xdc2626, emissiveIntensity: 0.35, roughness: 0.4 });
        const hotplate = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.85, 0.28, 32), hotplateMat);
        hotplate.position.set(0, -1.65, 0);
        this.rootGroup.add(hotplate);

        // Glass beaker shell
        const beaker = new THREE.Mesh(
          new THREE.CylinderGeometry(1.42, 1.42, 2.6, 32, 1, true),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.16, roughness: 0.1, side: THREE.DoubleSide })
        );
        beaker.position.set(0, -0.2, 0);
        this.rootGroup.add(beaker);

        // Liquid column inside beaker (surface at y = 0.25)
        const liq = new THREE.Mesh(
          new THREE.CylinderGeometry(1.36, 1.36, 1.72, 32),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, transparent: true, opacity: 0.30, roughness: 0.2 })
        );
        liq.position.set(0, -0.62, 0);
        this.rootGroup.add(liq);

        // Side 3D Thermometer + rising mercury column + Gold Tb marker ring
        const thermTube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.8, 16), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, transparent: true, opacity: 0.35 }));
        thermTube.position.set(2.05, 0.0, 0);
        const thermBulb = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 14), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.4 }));
        thermBulb.position.set(2.05, -1.45, 0);
        const mercCol = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.0, 12), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.5 }));
        mercCol.position.set(2.05, -0.7, 0);
        const tbRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 10, 20), new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xb45309, emissiveIntensity: 0.6 }));
        tbRing.rotation.x = Math.PI / 2;
        tbRing.position.set(2.05, 0.35, 0);
        this.rootGroup.add(thermTube, thermBulb, mercCol, tbRing);

        // Pool of 40 amber non-volatile solute spheres (half crowd the surface to visually block evaporation!)
        const solutes = [];
        const solGeo = new THREE.SphereGeometry(0.13, 14, 12);
        const solMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.1 });
        for (let i = 0; i < 40; i++) {
          const m = new THREE.Mesh(solGeo, solMat);
          const ang = i * 2.39996;
          const rad = 0.22 + 1.02 * Math.sqrt(((i % 20) + 0.5) / 20);
          const onSurface = i % 2 === 0;
          const y0 = onSurface ? 0.22 : (-1.25 + Math.random() * 1.3);
          m.position.set(rad * Math.cos(ang), y0, rad * Math.sin(ang));
          this.rootGroup.add(m);
          solutes.push({ m, y0, phase: Math.random() * 6.28 });
        }

        // Pool of 26 escaping blue vapor molecules + boiling bubbles
        const vapors = [];
        const vapGeo = new THREE.SphereGeometry(0.085, 12, 10);
        const vapMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35, transparent: true, opacity: 0.85 });
        for (let i = 0; i < 26; i++) {
          const m = new THREE.Mesh(vapGeo, vapMat);
          const ang = Math.random() * 6.28, rad = Math.random() * 1.1;
          m.position.set(rad * Math.cos(ang), 0.25 + Math.random() * 1.9, rad * Math.sin(ang));
          this.rootGroup.add(m);
          vapors.push({ m, rx: rad * Math.cos(ang), rz: rad * Math.sin(ang), spd: 0.65 + Math.random() * 0.7, phase: Math.random() * 6.28 });
        }

        const topLbl = addDynLabel('Vapour Escape', 0, 2.25, 0);
        const surfLbl = addDynLabel('Solute Blocking Surface', -1.85, 0.28, 0);
        const thermLbl = addDynLabel('T vs Tb', 2.05, 1.68, 0);

        const updateBP = (p) => {
          const iVal = p.solI != null ? p.solI : 2.0;
          const mVal = p.solM != null ? p.solM : 0.5;
          const T = p.temp != null ? p.temp : 374;
          const dTb = iVal * 0.52 * mVal;
          const Tb = 373.15 + dTb;
          const isBoiling = T >= Tb;
          const activeSol = Math.min(40, Math.round(iVal * mVal * 6.5));
          solutes.forEach((sObj, idx) => { sObj.m.visible = idx < activeSol; });
          const hotFrac = Math.max(0, Math.min(1, (T - 340) / 55));
          hotplateMat.emissiveIntensity = 0.1 + hotFrac * 0.95;
          // Thermometer mercury height (350 K -> -1.2, 390 K -> +1.2)
          const tNorm = Math.max(0.08, Math.min(1.0, (T - 348) / 44));
          const colH = tNorm * 2.5;
          mercCol.scale.y = colH;
          mercCol.position.y = -1.35 + colH / 2;
          const tbNorm = Math.max(0.08, Math.min(1.0, (Tb - 348) / 44));
          tbRing.position.y = -1.35 + tbNorm * 2.5;
          topLbl.el.textContent = isBoiling ? `BOILING! (T ≥ Tb = ${Tb.toFixed(2)} K)` : `Below Tb · Vapor Lowered (Need ${Tb.toFixed(2)} K)`;
          surfLbl.el.textContent = `Solute Particles (i·m = ${(iVal * mVal).toFixed(2)})`;
          thermLbl.el.textContent = `T = ${T} K | Tb = ${Tb.toFixed(1)} K`;
        };
        this._liveUpdateFn = updateBP;
        updateBP(this.simParams);

        this.animFn = (t, dt) => {
          const iVal = this.simParams.solI != null ? this.simParams.solI : 2.0;
          const mVal = this.simParams.solM != null ? this.simParams.solM : 0.5;
          const T = this.simParams.temp != null ? this.simParams.temp : 374;
          const Tb = 373.15 + iVal * 0.52 * mVal;
          const isBoiling = T >= Tb;
          const blockFrac = Math.min(0.82, (iVal * mVal) / 10);
          const activeVap = isBoiling ? 26 : Math.max(4, Math.round(20 * (1 - blockFrac * 0.72) * Math.max(0.3, (T - 340) / 40)));
          const rate = isBoiling ? 2.1 : 0.65;
          vapors.forEach((v, idx) => {
            v.m.visible = idx < activeVap;
            if (!v.m.visible) return;
            v.m.position.y += dt * v.spd * rate;
            v.m.position.x = v.rx + Math.sin(t * 3 + v.phase) * 0.1;
            const yMin = isBoiling ? -1.35 : 0.25;
            if (v.m.position.y > 2.05) v.m.position.y = yMin;
          });
          solutes.forEach((sObj) => {
            if (!sObj.m.visible) return;
            sObj.m.position.y = sObj.y0 + Math.sin(t * (isBoiling ? 5.5 : 2.0) + sObj.phase) * (isBoiling ? 0.07 : 0.025);
          });
        };

      // 5. COLLIGATIVE #2: FREEZING POINT DEPRESSION (3D Ice Crystal Lattice Disrupted by Solute Ions)
      } else if (k === 'fp_depression') {
        // Frosted cryostat enclosure
        const frameMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 });
        this.rootGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.5, 3.1, 3.5)), frameMat));

        // 27 water molecules on a 3x3x3 ice crystal lattice + H-bond struts connecting neighbors
        const waters = [];
        const wGeo = new THREE.SphereGeometry(0.19, 14, 12);
        const wMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0369a1, emissiveIntensity: 0.28, roughness: 0.18 });
        const idxGrid = [];
        for (let ix = -1; ix <= 1; ix++) {
          for (let iy = -1; iy <= 1; iy++) {
            for (let iz = -1; iz <= 1; iz++) {
              const m = new THREE.Mesh(wGeo, wMat);
              const bx = ix * 1.05, by = iy * 0.95, bz = iz * 1.05;
              m.position.set(bx, by, bz);
              this.rootGroup.add(m);
              waters.push({
                m, bx, by, bz,
                dx: (Math.random()-0.5)*1.1, dy: (Math.random()-0.5)*1.0, dz: (Math.random()-0.5)*1.1,
                phase: Math.random()*6.28
              });
              idxGrid.push([ix, iy, iz]);
            }
          }
        }
        // H-bond crystal struts (fade out when solute melts/disrupts the lattice!)
        const strutMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.72 });
        const strutsGroup = new THREE.Group();
        for (let i = 0; i < waters.length; i++) {
          for (let j = i + 1; j < waters.length; j++) {
            const d = Math.hypot(waters[i].bx - waters[j].bx, waters[i].by - waters[j].by, waters[i].bz - waters[j].bz);
            if (d < 1.15) {
              const a = new THREE.Vector3(waters[i].bx, waters[i].by, waters[i].bz);
              const b = new THREE.Vector3(waters[j].bx, waters[j].by, waters[j].bz);
              const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, d, 6), strutMat);
              cyl.position.addVectors(a, b).multiplyScalar(0.5);
              cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3().subVectors(b, a).normalize());
              strutsGroup.add(cyl);
            }
          }
        }
        this.rootGroup.add(strutsGroup);

        // Pool of 24 orange antifreeze/salt solute ions wedging into the lattice
        const solutes = [];
        const sGeo = new THREE.SphereGeometry(0.16, 14, 12);
        const sMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0x9a3412, emissiveIntensity: 0.3, roughness: 0.25 });
        for (let i = 0; i < 24; i++) {
          const m = new THREE.Mesh(sGeo, sMat);
          const px = (Math.random()-0.5)*2.4, py = (Math.random()-0.5)*2.2, pz = (Math.random()-0.5)*2.4;
          m.position.set(px, py, pz);
          this.rootGroup.add(m);
          solutes.push({ m, px, py, pz, phase: Math.random()*6.28 });
        }

        const stateLbl = addDynLabel('Frozen Ice Crystal Lattice', 0, 1.95, 0);
        const subLbl = addDynLabel('Solute Disruption', 0, -1.9, 0);

        const updateFP = (p) => {
          const iVal = p.solI != null ? p.solI : 2.0;
          const mVal = p.solM != null ? p.solM : 0.5;
          const T = p.temp != null ? p.temp : 271;
          const dTf = iVal * 1.86 * mVal;
          const Tf = 273.15 - dTf;
          const isFrozen = T <= Tf;
          const activeSol = Math.min(24, Math.round(iVal * mVal * 4.5));
          solutes.forEach((so, idx) => { so.m.visible = idx < activeSol; });
          strutsGroup.visible = isFrozen;
          strutMat.opacity = isFrozen ? Math.max(0.28, 0.8 - (iVal * mVal) * 0.05) : 0;
          wMat.color.setHex(isFrozen ? 0xbae6fd : 0x3b82f6);
          frameMat.color.setHex(isFrozen ? 0x7dd3fc : 0xf59e0b);
          stateLbl.el.textContent = isFrozen ? `FROZEN CRYSTAL (T = ${T} K ≤ Tf = ${Tf.toFixed(1)} K)` : `MELTED / LIQUID (T = ${T} K > Tf = ${Tf.toFixed(1)} K)`;
          subLbl.el.textContent = `Antifreeze Solute Ions (ΔTf = −${dTf.toFixed(2)} K)`;
        };
        this._liveUpdateFn = updateFP;
        updateFP(this.simParams);

        this.animFn = (t) => {
          const iVal = this.simParams.solI != null ? this.simParams.solI : 2.0;
          const mVal = this.simParams.solM != null ? this.simParams.solM : 0.5;
          const T = this.simParams.temp != null ? this.simParams.temp : 271;
          const Tf = 273.15 - iVal * 1.86 * mVal;
          const isFrozen = T <= Tf;
          const disorder = isFrozen ? 0.04 : Math.min(0.62, 0.28 + (T - Tf) * 0.02);
          waters.forEach((w) => {
            if (isFrozen) {
              w.m.position.set(
                w.bx + Math.sin(t * 7 + w.phase) * 0.025,
                w.by + Math.cos(t * 6.5 + w.phase) * 0.025,
                w.bz + Math.sin(t * 6 + w.phase) * 0.025
              );
            } else {
              w.m.position.set(
                w.bx + Math.sin(t * 1.9 + w.phase) * disorder + w.dx * 0.35,
                w.by + Math.cos(t * 1.7 + w.phase) * disorder + w.dy * 0.35,
                w.bz + Math.sin(t * 2.1 + w.phase) * disorder + w.dz * 0.35
              );
            }
          });
          solutes.forEach((so) => {
            if (!so.m.visible) return;
            const amp = isFrozen ? 0.05 : 0.25;
            so.m.position.set(so.px + Math.sin(t * 1.8 + so.phase) * amp, so.py + Math.cos(t * 1.6 + so.phase) * amp, so.pz + Math.sin(t * 2.0 + so.phase) * amp);
          });
        };

      // 6. COLLIGATIVE #3: OSMOSIS & REVERSE OSMOSIS (Dual-Chamber Tank + SPM + Dynamic Liquid Levels + Movable Hydraulic Piston!)
      } else if (k === 'osmosis') {
        // Outer glass tank wireframe
        this.rootGroup.add(new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(4.4, 2.8, 2.2)),
          new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.65 })
        ));
        // Semipermeable Membrane (SPM) center divider
        const spm = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 2.76, 2.16),
          new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x047857, emissiveIntensity: 0.35, transparent: true, opacity: 0.58 })
        );
        this.rootGroup.add(spm);

        // Left liquid (Pure Solvent) & Right liquid (Solution) columns whose heights scale dynamically!
        const leftLiq = new THREE.Mesh(new THREE.BoxGeometry(2.08, 1.0, 2.08), new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.26, roughness: 0.15 }));
        const rightLiq = new THREE.Mesh(new THREE.BoxGeometry(2.08, 1.0, 2.08), new THREE.MeshStandardMaterial({ color: 0x2563eb, transparent: true, opacity: 0.34, roughness: 0.15 }));
        this.rootGroup.add(leftLiq, rightLiq);

        // Movable metallic piston on the Solution (Right) side!
        const pistonPlate = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.16, 2.06), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.78, roughness: 0.22 }));
        const pistonRod = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.45, 16), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.2 }));
        const pistonGroup = new THREE.Group();
        pistonGroup.add(pistonPlate);
        pistonRod.position.y = 0.78;
        pistonGroup.add(pistonRod);
        pistonGroup.position.set(1.12, 0.4, 0);
        this.rootGroup.add(pistonGroup);

        // Pool of 36 amber solute particles trapped strictly on the Right (Solution) side
        const solutes = [];
        const sGeo = new THREE.SphereGeometry(0.12, 12, 10);
        const sMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25 });
        for (let i = 0; i < 36; i++) {
          const m = new THREE.Mesh(sGeo, sMat);
          m.position.set(0.35 + Math.random() * 1.65, -1.15 + Math.random() * 1.45, (Math.random() - 0.5) * 1.75);
          this.rootGroup.add(m);
          solutes.push({ m, phase: Math.random() * 6.28 });
        }

        // 24 blue solvent particles that pass through the SPM (direction determined by P_ext vs pi!)
        const solvents = [];
        const wGeo = new THREE.SphereGeometry(0.08, 10, 10);
        const wMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 });
        for (let i = 0; i < 24; i++) {
          const m = new THREE.Mesh(wGeo, wMat);
          m.position.set((Math.random() - 0.5) * 4.0, -1.1 + Math.random() * 1.4, (Math.random() - 0.5) * 1.75);
          this.rootGroup.add(m);
          solvents.push({ m, phase: Math.random() * 6.28 });
        }

        const leftLbl = addDynLabel('Pure Solvent', -1.25, 1.72, 0);
        const rightLbl = addDynLabel('Solution + Piston', 1.25, 1.72, 0);
        const flowLbl = addDynLabel('Osmosis →', 0, -1.78, 0);

        const updateOsm = (p) => {
          const iVal = p.solI != null ? p.solI : 2.0;
          const mVal = p.solM != null ? p.solM : 0.5;
          const T = p.temp != null ? p.temp : 298;
          const pExt = p.pExt != null ? p.pExt : 0;
          const pi = iVal * mVal * 0.0821 * T;
          const net = pi - pExt; // >0 normal osmosis (right rises), <0 reverse osmosis (left rises)
          const shift = Math.max(-0.55, Math.min(0.55, net * 0.018));
          const leftH = 1.55 - shift;
          const rightH = 1.55 + shift;
          leftLiq.scale.y = leftH; leftLiq.position.set(-1.12, -1.38 + leftH / 2, 0);
          rightLiq.scale.y = rightH; rightLiq.position.set(1.12, -1.38 + rightH / 2, 0);
          pistonGroup.position.set(1.12, -1.38 + rightH + 0.09, 0);

          const activeSol = Math.min(36, Math.round(iVal * mVal * 6));
          solutes.forEach((so, idx) => { so.m.visible = idx < activeSol; });

          if (Math.abs(net) < 1.2) {
            flowLbl.el.textContent = `Osmotic Equilibrium (P_ext ≈ π = ${pi.toFixed(1)} atm)`;
          } else if (net > 0) {
            flowLbl.el.textContent = `Normal Osmosis → (π = ${pi.toFixed(1)} atm > P_ext)`;
          } else {
            flowLbl.el.textContent = `← REVERSE OSMOSIS / Desalination (P_ext = ${pExt} atm > π)`;
          }
          rightLbl.el.textContent = `Solution (P_ext = ${pExt} atm)`;
        };
        this._liveUpdateFn = updateOsm;
        updateOsm(this.simParams);

        this.animFn = (t, dt) => {
          const iVal = this.simParams.solI != null ? this.simParams.solI : 2.0;
          const mVal = this.simParams.solM != null ? this.simParams.solM : 0.5;
          const T = this.simParams.temp != null ? this.simParams.temp : 298;
          const pExt = this.simParams.pExt != null ? this.simParams.pExt : 0;
          const pi = iVal * mVal * 0.0821 * T;
          const net = pi - pExt;
          const vx = Math.abs(net) < 1.2 ? 0 : Math.sign(net) * Math.min(1.6, 0.25 + Math.abs(net) * 0.035);
          solvents.forEach((sv) => {
            sv.m.position.x += vx * dt;
            sv.m.position.y += Math.sin(t * 2.5 + sv.phase) * 0.004;
            if (sv.m.position.x > 2.05) sv.m.position.x = -2.05;
            if (sv.m.position.x < -2.05) sv.m.position.x = 2.05;
          });
          solutes.forEach((so) => {
            if (!so.m.visible) return;
            so.m.position.y += Math.cos(t * 2.1 + so.phase) * 0.003;
          });
        };

      } else if (k === 'micelle' || k === 'double_layer') {
        this.rootGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.65, 20, 16), new THREE.MeshStandardMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.65 })));
        for (let i = 0; i < 26; i++) {
          const phi = Math.acos(1 - 2 * (i + 0.5) / 26), theta = Math.PI * (1 + Math.sqrt(5)) * i;
          const dx = Math.sin(phi)*Math.cos(theta), dy = Math.cos(phi), dz = Math.sin(phi)*Math.sin(theta);
          this.rootGroup.add(this._makeSphere('N', dx*2.1, dy*2.1, dz*2.1, 0.55, 0x2563eb));
          this.rootGroup.add(this._makeBond([dx*0.68, dy*0.68, dz*0.68], [dx*2.0, dy*2.0, dz*2.0], 1, 0xd97706));
        }
        this._addLabel(k === 'micelle' ? 'Hydrophilic Heads (COO⁻)' : 'Stern + Diffuse Double Layer', 0, 2.55, 0);
      } else if (k === 'adsorption' || k === 'zeolite') {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.55, 3.4), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.5, roughness: 0.4 }));
        slab.position.y = -0.9; this.rootGroup.add(slab);
        for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) {
          this.rootGroup.add(this._makeSphere('H', i*0.9, -0.35, j*1.1, 0.72, 0x3b82f6));
          this.rootGroup.add(this._makeBond([i*0.9, -0.65, j*1.1], [i*0.9, -0.35, j*1.1], 0.5));
        }
        this._addLabel('Adsorbate Monolayer', 0, 0.3, 0);
      } else if (k === 'photoelectric') {
        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.8, 2.4), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.25 }));
        plate.position.x = -1.6; this.rootGroup.add(plate);
        const photon = this._makeSphere('LP', 1.8, 1.4, 0, 0.75, 0xfacc15);
        const elec = this._makeSphere('e', -1.4, 0, 0, 0.7, 0x06b6d4);
        this.rootGroup.add(photon, elec);
        this.animFn = (t) => {
          const p = (t * 0.65) % 1;
          if (p < 0.5) { const u = p*2; photon.position.set(1.8-u*3.3, 1.4-u*1.4, 0); elec.position.set(-1.45, 0, 0); }
          else { const u = (p-0.5)*2; photon.position.set(-1.5, 0, 0); elec.position.set(-1.45+u*3.4, -u*0.6, 0); }
        };
        this._addLabel('Photon (hν)', 1.2, 1.5, 0); this._addLabel('Photoelectron (KE)', 1.3, -0.8, 0);
      } else {
        const sizes = s.sizes || [1.35, 1.15, 0.98, 0.85, 0.72, 0.60];
        const lbls = s.labels || ['N³⁻', 'O²⁻', 'F⁻', 'Na⁺', 'Mg²⁺', 'Al³⁺'];
        sizes.forEach((rad, i) => {
          const x = (i - (sizes.length - 1) / 2) * 1.35;
          const col = new THREE.Color().setHSL(0.58 - i * 0.08, 0.7, 0.52);
          this.rootGroup.add(this._makeSphere('C', x, 0, 0, rad * 1.15, col.getHex()));
          this._addLabel(lbls[i] || '', x, rad * 0.7 + 0.35, 0);
        });
      }
    }

    _updateLabels() {
      if (!this.showLabels) { this.labelsEl.style.display = 'none'; return; }
      this.labelsEl.style.display = 'block';
      const w = this.container.clientWidth, h = this.container.clientHeight;
      const tmp = new THREE.Vector3();
      this.labelAnchors.forEach((item) => {
        tmp.copy(item.pos).applyMatrix4(this.rootGroup.matrixWorld).project(this.camera);
        if (tmp.z > 1) item.el.style.display = 'none';
        else {
          item.el.style.display = 'block';
          item.el.style.left = ((tmp.x * 0.5 + 0.5) * w) + 'px';
          item.el.style.top = ((-tmp.y * 0.5 + 0.5) * h) + 'px';
        }
      });
    }

    _animate() {
      let last = performance.now();
      const loop = (now) => {
        requestAnimationFrame(loop);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (this.autoRotate && !this.isDragging) this.rootGroup.rotation.y += dt * 0.34;
        if (this.animFn) this.animFn(now / 1000, dt);
        if (this.mechState.stages && this.mechState.playing) {
          const maxVal = this.mechState.stages.length - 1;
          let next = this.mechState.progress + dt * 0.42 * (this.simParams.speed || 1.0);
          if (next > maxVal + 0.45) next = 0;
          this.setMechanismProgress(Math.min(next, maxVal));
          if (this.onMechTick) this.onMechTick(this.mechState.progress);
        }
        this.renderer.render(this.scene, this.camera);
        this._updateLabels();
      };
      requestAnimationFrame(loop);
    }
  }

  global.Chem3DEngine = Chem3DEngine;
  global.CHEM_ATLAS_DATA = global.CHEM_ATLAS_DATA || [];
})(window);
