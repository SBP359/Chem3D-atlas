/* Chem3D Atlas — Three.js 3D Chemistry Engine (Molecules, Mechanisms, Orbitals, Lattices, Coordination, PC Sims) */
(function (global) {
  'use strict';

  const CPK = {
    H:  { c: 0xffffff, r: 0.28 }, He: { c: 0xd9ffff, r: 0.30 },
    Li: { c: 0xcc80ff, r: 0.48 }, Be: { c: 0xc2ff00, r: 0.42 },
    B:  { c: 0xffb5b5, r: 0.40 }, C:  { c: 0x333333, r: 0.42 },
    N:  { c: 0x3050f8, r: 0.40 }, O:  { c: 0xff2626, r: 0.38 },
    F:  { c: 0x90e050, r: 0.36 }, Ne: { c: 0xb3e3f5, r: 0.36 },
    Na: { c: 0xab5cf2, r: 0.56 }, Mg: { c: 0x8aff00, r: 0.50 },
    Al: { c: 0xbfa6a6, r: 0.48 }, Si: { c: 0xf0c8a0, r: 0.46 },
    P:  { c: 0xff8000, r: 0.46 }, S:  { c: 0xead430, r: 0.45 },
    Cl: { c: 0x1ff01f, r: 0.44 }, Ar: { c: 0x80d1e3, r: 0.44 },
    K:  { c: 0x8f40d4, r: 0.60 }, Ca: { c: 0x3dff00, r: 0.54 },
    Ti: { c: 0xbfc2c7, r: 0.52 }, Cr: { c: 0x8a99c7, r: 0.52 },
    Mn: { c: 0x9c7ac7, r: 0.52 }, Fe: { c: 0xe06633, r: 0.52 },
    Co: { c: 0xf090a0, r: 0.50 }, Ni: { c: 0x50d050, r: 0.50 },
    Cu: { c: 0xc88033, r: 0.50 }, Zn: { c: 0x7d80b0, r: 0.50 },
    Br: { c: 0xa62929, r: 0.48 }, Ag: { c: 0xc0c0c0, r: 0.52 },
    I:  { c: 0x940094, r: 0.52 }, Xe: { c: 0x429eb0, r: 0.54 },
    Cs: { c: 0x57178f, r: 0.64 }, Pt: { c: 0xd0d0e0, r: 0.52 },
    Au: { c: 0xffd123, r: 0.52 },
    R:  { c: 0x64748b, r: 0.44 }, Nu: { c: 0x06b6d4, r: 0.44 },
    LG: { c: 0xa855f7, r: 0.46 }, X:  { c: 0x22c55e, r: 0.44 },
    M:  { c: 0x94a3b8, r: 0.52 }, e:  { c: 0x38bdf8, r: 0.22 },
    LP: { c: 0xfacc15, r: 0.26 }
  };

  function elInfo(el) {
    const clean = (el || 'C').replace(/[0-9+\-δ‡*]/g, '');
    return CPK[el] || CPK[clean] || { c: 0x888888, r: 0.40 };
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
        const pts = [[k, k, k], [k, -k, -k], [-k, k, -k], [-k, -k, k]];
        pts.forEach((p, i) => add(getL(i), p[0], p[1], p[2]));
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
        const pts = [[d,0,0],[-d,0,0],[0,d,0],[0,-d,0],[0,0,d],[0,0,-d]];
        pts.forEach((p, i) => add(getL(i), p[0], p[1], p[2]));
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
        const pts = [[d,0.18,0.12],[-d,0,0],[0,d,0.18],[0,-d,0],[0.18,0,d],[0,0,-d]];
        pts.forEach((p, i) => add(getL(i), p[0], p[1], p[2]));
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
          const dirs = [[0.55, 0.55, 0.6], [0.55, -0.55, -0.6], [0.65, 0, -0.55]];
          dirs.forEach((dd) => {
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
        const [ , cx, cy, cz ] = atoms[i];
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
        const a1 = i * 0.62;
        const a2 = a1 + Math.PI;
        const p1 = atoms.length;
        atoms.push(['P', r * Math.cos(a1), y, r * Math.sin(a1), i % 4 === 0 ? 'P' : '']);
        const p2 = atoms.length;
        atoms.push(['P', r * Math.cos(a2), y, r * Math.sin(a2), '']);
        const b1 = atoms.length;
        const baseEl1 = i % 2 === 0 ? 'N' : 'O';
        const baseEl2 = i % 2 === 0 ? 'O' : 'N';
        atoms.push([baseEl1, 0.52 * Math.cos(a1), y, 0.52 * Math.sin(a1), i === 6 ? (i % 2 === 0 ? 'A' : 'G') : '']);
        const b2 = atoms.length;
        atoms.push([baseEl2, 0.52 * Math.cos(a2), y, 0.52 * Math.sin(a2), i === 6 ? (i % 2 === 0 ? 'T' : 'C') : '']);
        bonds.push([p1, b1, 1], [p2, b2, 1], [b1, b2, 0.5]);
        if (i > 0) {
          bonds.push([p1 - 4, p1, 1], [p2 - 4, p2, 1]);
        }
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
      const pairs = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
      pairs.forEach(([i, j]) => {
        const mx = (pPts[i][0] + pPts[j][0]) * 0.68;
        const my = (pPts[i][1] + pPts[j][1]) * 0.68;
        const mz = (pPts[i][2] + pPts[j][2]) * 0.68;
        const ox = atoms.length;
        atoms.push(['O', mx, my, mz]);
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
        bonds: [
          [0, 2, 0.5], [1, 2, 0.5], [0, 3, 0.5], [1, 3, 0.5],
          [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1]
        ]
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
        bonds: [
          [0, 2, 1], [1, 2, 4], [1, 3, 1], [0, 3, 4],
          [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1]
        ]
      };
    },

    pyranose(beta = false) {
      // Chair D-glucose ring (C1-C2-C3-C4-C5-O5)
      const atoms = [
        ['C', 1.35, -0.25, 0.0, 'C1'],
        ['C', 0.65, 0.25, 1.2, 'C2'],
        ['C', -0.75, -0.25, 1.15, 'C3'],
        ['C', -1.35, 0.25, -0.05, 'C4'],
        ['C', -0.65, -0.25, -1.2, 'C5'],
        ['O', 0.72, 0.22, -1.15, 'O5'],
        // C1-OH (axial alpha or equatorial beta)
        ['O', beta ? 2.65 : 1.4, beta ? -0.05 : -1.55, 0.0, beta ? 'β-OH' : 'α-OH'],
        // C2, C3, C4 equatorial OH
        ['O', 1.35, 0.05, 2.38, 'OH'],
        ['O', -1.45, -0.05, 2.32, 'OH'],
        ['O', -2.65, 0.05, -0.1, 'OH'],
        // C6-OH
        ['C', -1.35, -0.05, -2.48, 'C6'],
        ['O', -0.6, -0.7, -3.45, 'OH']
      ];
      const bonds = [
        [0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],
        [0,6,1],[1,7,1],[2,8,1],[3,9,1],[4,10,1],[10,11,1]
      ];
      return { atoms, bonds };
    }
  };

  /* ---------- Main 3D Viewport Engine ---------- */
  class Chem3DEngine {
    constructor(containerEl, labelsEl) {
      this.container = containerEl;
      this.labelsEl = labelsEl;
      this.styleMode = 'ball-stick'; // 'ball-stick' | 'spacefill' | 'wireframe'
      this.autoRotate = true;
      this.showLabels = true;
      this.extraMode = false;
      this.darkMode = false;

      this.currentSpec = null;
      this.animFn = null;
      this.mechState = { playing: false, progress: 0, stages: null, meshes: [], bondGroup: null };
      this.labelAnchors = [];

      // Camera orbit state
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

      this.ambientLight = new THREE.AmbientLight(0xffffff, 0.68);
      this.scene.add(this.ambientLight);
      const dir1 = new THREE.DirectionalLight(0xffffff, 0.72);
      dir1.position.set(8, 12, 10);
      this.scene.add(dir1);
      const dir2 = new THREE.DirectionalLight(0x93c5fd, 0.35);
      dir2.position.set(-10, -6, -8);
      this.scene.add(dir2);

      this.rootGroup = new THREE.Group();
      this.scene.add(this.rootGroup);
      this._updateCamera();

      this._onResize = () => {
        const nw = this.container.clientWidth || 600;
        const nh = this.container.clientHeight || 400;
        this.camera.aspect = nw / nh;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(nw, nh);
      };
      window.addEventListener('resize', this._onResize);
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
      this.labelsEl.innerHTML = '';
      this.labelAnchors = [];
      this.animFn = null;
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
      if (this.styleMode === 'spacefill') r *= 2.15;
      else if (this.styleMode === 'wireframe') r *= 0.35;
      const geo = new THREE.SphereGeometry(r, 24, 20);
      const mat = new THREE.MeshStandardMaterial({
        color: customColor !== null ? customColor : info.c,
        roughness: 0.32,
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
          const segs = 5;
          for (let s = 0; s < segs; s++) {
            const t0 = (s + 0.15) / segs;
            const t1 = (s + 0.72) / segs;
            const a = new THREE.Vector3().lerpVectors(v1, v2, t0).add(offsetVec);
            const b = new THREE.Vector3().lerpVectors(v1, v2, t1).add(offsetVec);
            const dSeg = new THREE.Vector3().subVectors(b, a);
            const geo = new THREE.CylinderGeometry(rad * 0.78, rad * 0.78, dSeg.length(), 10);
            const mat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4, transparent: true, opacity: 0.9 });
            const m = new THREE.Mesh(geo, mat);
            m.position.addVectors(a, b).multiplyScalar(0.5);
            m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dSeg.clone().normalize());
            group.add(m);
          }
          return;
        }
        const geo = new THREE.CylinderGeometry(rad, rad, len, 12);
        const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.42, metalness: 0.1 });
        const m = new THREE.Mesh(geo, mat);
        m.position.copy(mid).add(offsetVec);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        group.add(m);
      };

      const perp = new THREE.Vector3(0, 1, 0);
      if (Math.abs(dir.clone().normalize().dot(perp)) > 0.92) perp.set(1, 0, 0);
      const side = new THREE.Vector3().crossVectors(dir, perp).normalize();

      if (order === 0.5) {
        addCyl(new THREE.Vector3(), r, 0xf59e0b, true);
      } else if (order === 1.5) {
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
        // Coordinate bond with arrow cone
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

    _addAxes(size = 2.6) {
      const colors = [0xef4444, 0x22c55e, 0x3b82f6];
      const dirs = [[1,0,0],[0,1,0],[0,0,1]];
      const names = ['x', 'y', 'z'];
      dirs.forEach((d, i) => {
        const pts = [new THREE.Vector3(-d[0]*size, -d[1]*size, -d[2]*size), new THREE.Vector3(d[0]*size, d[1]*size, d[2]*size)];
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        const mat = new THREE.LineBasicMaterial({ color: colors[i], transparent: true, opacity: 0.55 });
        this.rootGroup.add(new THREE.Line(geo, mat));
        this._addLabel(names[i], d[0]*(size+0.25), d[1]*(size+0.25), d[2]*(size+0.25));
      });
    }

    loadConcept(item, keepCamera = false) {
      this.currentSpec = item;
      this.clearScene();
      const s = item.scene || {};
      const t = item.type || 'molecule';

      if (t === 'molecule' || t === 'complex') {
        this._renderMolecule(s);
      } else if (t === 'mechanism') {
        this._renderMechanism(s);
      } else if (t === 'orbital') {
        this._renderOrbital(s);
      } else if (t === 'lattice') {
        this._renderLattice(s);
      } else if (t === 'pc_model') {
        this._renderPCModel(s);
      }

      if (!keepCamera) {
        this.resetCamera(s.camRadius || (t === 'lattice' ? 8.2 : 7.4));
      }
    }

    _resolveMolData(s) {
      if (s.builder && Builders[s.builder]) {
        return Builders[s.builder](...(s.args || []));
      }
      return s;
    }

    _renderMolecule(s) {
      const data = this._resolveMolData(s);
      const atoms = data.atoms || [];
      const bonds = data.bonds || [];
      const lonePairs = data.lonePairs || s.lonePairs || [];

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

      // Lone pairs (shown by default or toggled with extraMode)
      if (lonePairs.length > 0 && !this.extraMode) {
        lonePairs.forEach(([lx, ly, lz]) => {
          const dir = new THREE.Vector3(lx, ly, lz);
          const len = dir.length() || 1;
          const lobeGeo = new THREE.SphereGeometry(0.46, 20, 16);
          lobeGeo.scale(0.68, 1.15, 0.68);
          const lobeMat = new THREE.MeshStandardMaterial({
            color: 0xfacc15, transparent: true, opacity: 0.34, roughness: 0.25
          });
          const lobe = new THREE.Mesh(lobeGeo, lobeMat);
          lobe.position.set(lx * 0.82, ly * 0.82, lz * 0.82);
          lobe.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
          this.rootGroup.add(lobe);
          // Two electron dots inside lone pair
          const perp = new THREE.Vector3(0, 0, 1);
          if (Math.abs(dir.clone().normalize().dot(perp)) > 0.9) perp.set(1, 0, 0);
          const side = new THREE.Vector3().crossVectors(dir, perp).normalize().multiplyScalar(0.14);
          [-1, 1].forEach((sgn) => {
            const dot = new THREE.Mesh(
              new THREE.SphereGeometry(0.08, 10, 10),
              new THREE.MeshBasicMaterial({ color: 0xeab308 })
            );
            dot.position.set(lx * 0.95 + side.x * sgn, ly * 0.95 + side.y * sgn, lz * 0.95 + side.z * sgn);
            this.rootGroup.add(dot);
          });
          this._addLabel('LP', lx * 1.25, ly * 1.25, lz * 1.25);
        });
      }

      // Aromatic pi rings
      (data.ringPi || s.ringPi || []).forEach(([cx, cy, cz, nx, ny, nz, r]) => {
        [-0.36, 0.36].forEach((off) => {
          const torus = new THREE.Mesh(
            new THREE.TorusGeometry(r, 0.08, 12, 36),
            new THREE.MeshStandardMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.38 })
          );
          torus.position.set(cx + nx * off, cy + ny * off, cz + nz * off);
          torus.lookAt(cx + nx * (off + 1), cy + ny * (off + 1), cz + nz * (off + 1));
          this.rootGroup.add(torus);
        });
      });

      // Optional dipole vector
      const dip = data.dipole || s.dipole;
      if (dip) {
        const dv = new THREE.Vector3(...dip);
        const arrow = new THREE.ArrowHelper(dv.clone().normalize(), new THREE.Vector3(0, -1.8, 0), dv.length(), 0xef4444, 0.35, 0.22);
        this.rootGroup.add(arrow);
        this._addLabel('μ', dv.x * 0.6, -1.8 + dv.y * 0.6 + 0.3, dv.z * 0.6);
      }

      // Optional coordination polyhedron wireframe
      if (s.polyhedron && atoms.length >= 5) {
        const ligPts = atoms.slice(1).map((a) => new THREE.Vector3(a[1], a[2], a[3]));
        const lineMat = new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.32 });
        for (let i = 0; i < ligPts.length; i++) {
          for (let j = i + 1; j < ligPts.length; j++) {
            if (ligPts[i].distanceTo(ligPts[j]) < 2.8) {
              const g = new THREE.BufferGeometry().setFromPoints([ligPts[i], ligPts[j]]);
              this.rootGroup.add(new THREE.Line(g, lineMat));
            }
          }
        }
      }
    }

    /* ---------- 3D Animated Mechanism Renderer ---------- */
    _renderMechanism(s) {
      const stages = s.stages || [];
      if (!stages.length) return;
      const baseAtoms = stages[0].atoms;
      const meshes = baseAtoms.map((a) => {
        const m = this._makeSphere(a[0], a[1], a[2], a[3]);
        this.rootGroup.add(m);
        const lbl = a[4] !== undefined ? a[4] : a[0];
        this._addLabel(lbl, a[1], a[2] + elInfo(a[0]).r + 0.18, a[3]);
        return m;
      });
      const bondGroup = new THREE.Group();
      this.rootGroup.add(bondGroup);
      this.mechState = { playing: true, progress: 0, stages, meshes, bondGroup, lastStageIdx: -1 };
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

      const sA = ms.stages[idx];
      const sB = ms.stages[idx + 1];

      ms.meshes.forEach((m, i) => {
        const a = sA.atoms[i] || sA.atoms[0];
        const b = sB.atoms[i] || a;
        const x = a[1] + (b[1] - a[1]) * t;
        const y = a[2] + (b[2] - a[2]) * t;
        const z = a[3] + (b[3] - a[3]) * t;
        m.position.set(x, y, z);
        if (this.labelAnchors[i]) {
          this.labelAnchors[i].pos.set(x, y + elInfo(a[0]).r + 0.18, z);
        }
      });

      // Rebuild bonds for active stage (snap to nearest stage for crisp partial/solid transition)
      const activeIdx = Math.round(ms.progress);
      while (ms.bondGroup.children.length > 0) {
        const c = ms.bondGroup.children[0];
        ms.bondGroup.remove(c);
      }
      const activeBonds = ms.stages[activeIdx].bonds || [];
      activeBonds.forEach((b) => {
        const m1 = ms.meshes[b[0]], m2 = ms.meshes[b[1]];
        if (!m1 || !m2) return;
        ms.bondGroup.add(this._makeBond(
          [m1.position.x, m1.position.y, m1.position.z],
          [m2.position.x, m2.position.y, m2.position.z],
          b[2] || 1
        ));
      });
    }

    /* ---------- 3D Orbitals, Hybridization, MOT, CFT ---------- */
    _renderOrbital(s) {
      const k = s.orbitalType || '2pz';
      const posMat = () => new THREE.MeshStandardMaterial({ color: 0x2563eb, transparent: true, opacity: 0.76, roughness: 0.28 });
      const negMat = () => new THREE.MeshStandardMaterial({ color: 0xea580c, transparent: true, opacity: 0.76, roughness: 0.28 });
      const addLobe = (dir, scaleY = 1.6, scaleR = 0.72, positive = true, dist = 1.05, origin = [0,0,0]) => {
        const geo = new THREE.SphereGeometry(0.75, 24, 20);
        geo.scale(scaleR, scaleY, scaleR);
        const m = new THREE.Mesh(geo, positive ? posMat() : negMat());
        const v = new THREE.Vector3(...dir).normalize();
        m.position.set(origin[0] + v.x * dist, origin[1] + v.y * dist, origin[2] + v.z * dist);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
        this.rootGroup.add(m);
        return m;
      };

      if (k !== 'bohr' && k !== 'rutherford' && k !== 'periodic_3d' && k !== 'aufbau_3d') {
        this._addAxes(2.7);
      }

      if (k === '1s') {
        this.rootGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.45, 32, 24), posMat()));
        this._addLabel('1s (+)', 0, 1.75, 0);
      } else if (k === '2s') {
        this.rootGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 20), negMat()));
        const outer = new THREE.Mesh(new THREE.SphereGeometry(1.85, 32, 24), new THREE.MeshStandardMaterial({ color: 0x2563eb, transparent: true, opacity: 0.34, roughness: 0.25 }));
        this.rootGroup.add(outer);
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
        const torus = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.32, 18, 40), negMat());
        this.rootGroup.add(torus);
        this._addLabel('dz² torus (−)', 1.25, 0, 0);
      } else if (k === '4fz3') {
        addLobe([0,1,0], 1.65, 0.52, true, 1.35);
        addLobe([0,-1,0], 1.65, 0.52, false, 1.35);
        const t1 = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.22, 16, 36), negMat());
        t1.rotation.x = Math.PI / 2; t1.position.y = 0.55;
        const t2 = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.22, 16, 36), posMat());
        t2.rotation.x = Math.PI / 2; t2.position.y = -0.55;
        this.rootGroup.add(t1, t2);
      } else if (k === 'sp' || k === 'sp2' || k === 'sp3' || k === 'sp3d' || k === 'sp3d2') {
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
      } else if (k === 'sigma' || k === 'sigma_star' || k === 'pi' || k === 'pi_star' || k === 'mo_o2' || k === 'mo_n2') {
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
            this._addLabel('2 Unpaired e⁻ in π*2p (Paramagnetic)', 0, 1.75, 0);
          }
        } else if (k === 'pi_star') {
          addLobe([-0.4, 1, 0], 1.25, 0.55, true, 0.85, [-1.2,0,0]);
          addLobe([-0.4, -1, 0], 1.25, 0.55, false, 0.85, [-1.2,0,0]);
          addLobe([0.4, 1, 0], 1.25, 0.55, false, 0.85, [1.2,0,0]);
          addLobe([0.4, -1, 0], 1.25, 0.55, true, 0.85, [1.2,0,0]);
          this._addLabel('π* Antibonding (2 Nodes)', 0, 1.85, 0);
        }
      } else if (k === 'bohr' || k === 'rutherford' || k === 'debroglie' || k === 'quantum_shells') {
        const nuc = this._makeSphere('O', 0, 0, 0, 1.15, 0xef4444);
        this.rootGroup.add(nuc);
        this._addLabel('Nucleus (+Ze)', 0, 0.65, 0);
        const radii = k === 'rutherford' ? [1.6, 2.2, 2.8] : [1.2, 2.0, 2.9];
        const electrons = [];
        radii.forEach((rad, i) => {
          const pts = [];
          const segs = 90;
          for (let j = 0; j <= segs; j++) {
            const a = (j / segs) * Math.PI * 2;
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
        // Show d-orbitals + approaching ligands
        this.rootGroup.add(this._makeSphere('Co', 0, 0, 0, 0.9));
        addLobe([1,0,0], 1.35, 0.45, true, 1.0); addLobe([-1,0,0], 1.35, 0.45, true, 1.0);
        addLobe([0,1,0], 1.35, 0.45, true, 1.0); addLobe([0,-1,0], 1.35, 0.45, true, 1.0);
        const ligPts = k === 'cft_oct'
          ? [[2.4,0,0],[-2.4,0,0],[0,2.4,0],[0,-2.4,0],[0,0,2.4],[0,0,-2.4]]
          : [[1.6,1.6,1.6],[1.6,-1.6,-1.6],[-1.6,1.6,-1.6],[-1.6,-1.6,1.6]];
        ligPts.forEach((p) => {
          this.rootGroup.add(this._makeSphere('N', p[0], p[1], p[2], 0.75, 0x10b981));
        });
        this._addLabel(k === 'cft_oct' ? 'eg (axial, higher E)' : 't2 (near ligands, higher E)', 0, 2.75, 0);
      } else if (k === 'periodic_3d') {
        // 3D Periodic Trend Bar Height Map (Atomic Radius across periods 2-4, groups 1-18 simplified)
        const rows = [
          [1.52, 1.12, 0.85, 0.77, 0.75, 0.73, 0.72, 0.70],
          [1.86, 1.60, 1.43, 1.18, 1.10, 1.04, 0.99, 0.97],
          [2.27, 1.97, 1.35, 1.22, 1.21, 1.17, 1.14, 1.10],
          [2.48, 2.15, 1.67, 1.40, 1.41, 1.37, 1.33, 1.30]
        ];
        const syms = [
          ['Li','Be','B','C','N','O','F','Ne'],
          ['Na','Mg','Al','Si','P','S','Cl','Ar'],
          ['K','Ca','Ga','Ge','As','Se','Br','Kr'],
          ['Rb','Sr','In','Sn','Sb','Te','I','Xe']
        ];
        rows.forEach((row, r) => {
          row.forEach((val, c) => {
            const h = val * 1.15;
            const col = new THREE.Color().setHSL(0.62 - (val - 0.65) * 0.28, 0.72, 0.52);
            const box = new THREE.Mesh(
              new THREE.BoxGeometry(0.52, h, 0.52),
              new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 })
            );
            box.position.set((c - 3.5) * 0.72, h / 2 - 1.2, (r - 1.5) * 0.85);
            this.rootGroup.add(box);
            if (c === 0 || c === 7) this._addLabel(syms[r][c], box.position.x, h - 0.95, box.position.z);
          });
        });
      }
    }

    /* ---------- 3D Crystal Lattice Renderer ---------- */
    _renderLattice(s) {
      const k = s.latticeType || 'fcc';
      const a = 2.6;
      const half = a / 2;
      const boxGeo = new THREE.BoxGeometry(a, a, a);
      const edges = new THREE.EdgesGeometry(boxGeo);
      const wire = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: this.darkMode ? 0x64748b : 0x334155, transparent: true, opacity: 0.65 }));
      this.rootGroup.add(wire);

      const addAt = (el, fx, fy, fz, scale = 0.85, col = null, lbl = '') => {
        const x = (fx - 0.5) * a, y = (fy - 0.5) * a, z = (fz - 0.5) * a;
        this.rootGroup.add(this._makeSphere(el, x, y, z, scale, col));
        if (lbl) this._addLabel(lbl, x, y + 0.45, z);
      };

      const corners = [[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1],[1,1,1]];
      const faces = [[0.5,0.5,0],[0.5,0.5,1],[0.5,0,0.5],[0.5,1,0.5],[0,0.5,0.5],[1,0.5,0.5]];
      const edgeMids = [
        [0.5,0,0],[0.5,1,0],[0.5,0,1],[0.5,1,1],
        [0,0.5,0],[1,0.5,0],[0,0.5,1],[1,0.5,1],
        [0,0,0.5],[1,0,0.5],[0,1,0.5],[1,1,0.5]
      ];
      const tet4 = [[0.25,0.25,0.25],[0.75,0.75,0.25],[0.75,0.25,0.75],[0.25,0.75,0.75]];
      const tet8 = [...tet4, [0.75,0.75,0.75],[0.25,0.25,0.75],[0.25,0.75,0.25],[0.75,0.25,0.25]];

      if (k === 'sc') {
        corners.forEach((p) => addAt('Fe', p[0], p[1], p[2], 1.05));
      } else if (k === 'bcc') {
        corners.forEach((p) => addAt('Fe', p[0], p[1], p[2], 0.95));
        addAt('Fe', 0.5, 0.5, 0.5, 1.05, 0xf59e0b, 'Body Center');
      } else if (k === 'fcc') {
        corners.forEach((p) => addAt('Cu', p[0], p[1], p[2], 0.88));
        faces.forEach((p, i) => addAt('Cu', p[0], p[1], p[2], 0.88, 0x3b82f6, i === 0 ? 'Face' : ''));
      } else if (k === 'hcp') {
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
        this._addLabel('A Layer', 1.7, 1.45, 0);
        this._addLabel('B Layer', 1.2, 0, 0);
        this._addLabel('A Layer', 1.7, -1.45, 0);
      } else if (k === 'nacl') {
        corners.forEach((p) => addAt('Cl', p[0], p[1], p[2], 0.92));
        faces.forEach((p) => addAt('Cl', p[0], p[1], p[2], 0.92));
        edgeMids.forEach((p) => addAt('Na', p[0], p[1], p[2], 0.62));
        addAt('Na', 0.5, 0.5, 0.5, 0.65, null, 'Na+');
        this._addLabel('Cl− (FCC)', half + 0.3, half + 0.3, half);
      } else if (k === 'cscl') {
        corners.forEach((p) => addAt('Cl', p[0], p[1], p[2], 0.95));
        addAt('Cs', 0.5, 0.5, 0.5, 1.05, null, 'Cs+ (CN=8)');
      } else if (k === 'zns') {
        corners.forEach((p) => addAt('S', p[0], p[1], p[2], 0.85));
        faces.forEach((p) => addAt('S', p[0], p[1], p[2], 0.85));
        tet4.forEach((p, i) => addAt('Zn', p[0], p[1], p[2], 0.65, null, i === 0 ? 'Zn2+ (Td)' : ''));
      } else if (k === 'caf2') {
        corners.forEach((p) => addAt('Ca', p[0], p[1], p[2], 0.85));
        faces.forEach((p) => addAt('Ca', p[0], p[1], p[2], 0.85));
        tet8.forEach((p, i) => addAt('F', p[0], p[1], p[2], 0.56, null, i === 0 ? 'F− (all 8 Td)' : ''));
      } else if (k === 'na2o') {
        corners.forEach((p) => addAt('O', p[0], p[1], p[2], 0.88));
        faces.forEach((p) => addAt('O', p[0], p[1], p[2], 0.88));
        tet8.forEach((p, i) => addAt('Na', p[0], p[1], p[2], 0.56, null, i === 0 ? 'Na+ (8 Td)' : ''));
      } else if (k === 'diamond' || k === 'quartz') {
        const el = k === 'diamond' ? 'C' : 'Si';
        const pts = [...corners, ...faces, ...tet4];
        pts.forEach((p) => addAt(el, p[0], p[1], p[2], 0.72));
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
          const ringCenters = [[0,0],[1.5*r, 0.866*r],[1.5*r, -0.866*r],[-1.5*r, 0.866*r],[-1.5*r, -0.866*r]];
          const seen = new Map();
          const pts = [];
          ringCenters.forEach(([cx, cz]) => {
            for (let i = 0; i < 6; i++) {
              const ang = (i * Math.PI) / 3;
              const x = cx + r * Math.cos(ang), z = cz + r * Math.sin(ang);
              const key = `${x.toFixed(2)},${z.toFixed(2)}`;
              if (!seen.has(key)) {
                seen.set(key, pts.length);
                pts.push([x, y, z]);
                this.rootGroup.add(this._makeSphere('C', x, y, z, 0.58));
              }
            }
          });
          for (let i = 0; i < pts.length; i++) {
            for (let j = i + 1; j < pts.length; j++) {
              const d = Math.hypot(pts[i][0]-pts[j][0], pts[i][2]-pts[j][2]);
              if (d < r * 1.15) this.rootGroup.add(this._makeBond(pts[i], pts[j], 1.5));
            }
          }
          if (li === 0) this._addLabel('van der Waals gap (340 pm)', 0, 0, 0);
        });
      } else if (k === 'c60') {
        this.rootGroup.remove(wire);
        const ico = new THREE.IcosahedronGeometry(2.0, 1);
        const pos = ico.attributes.position;
        const uniq = [];
        for (let i = 0; i < pos.count; i++) {
          const v = new THREE.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i));
          if (!uniq.some((u) => u.distanceTo(v) < 0.1)) uniq.push(v);
        }
        uniq.forEach((v) => this.rootGroup.add(this._makeSphere('C', v.x, v.y, v.z, 0.48)));
        for (let i = 0; i < uniq.length; i++) {
          for (let j = i + 1; j < uniq.length; j++) {
            if (uniq[i].distanceTo(uniq[j]) < 1.25) {
              this.rootGroup.add(this._makeBond([uniq[i].x,uniq[i].y,uniq[i].z], [uniq[j].x,uniq[j].y,uniq[j].z], 1));
            }
          }
        }
        this._addLabel('C60 Fullerene (sp²)', 0, 2.35, 0);
      } else if (k === 'ice') {
        this.rootGroup.remove(wire);
        const r = 1.65;
        const oxy = [];
        for (let i = 0; i < 6; i++) {
          const ang = (i * Math.PI) / 3;
          oxy.push([r * Math.cos(ang), i % 2 === 0 ? 0.35 : -0.35, r * Math.sin(ang)]);
        }
        oxy.forEach((o, i) => {
          this.rootGroup.add(this._makeSphere('O', o[0], o[1], o[2], 0.85));
          const nxt = oxy[(i + 1) % 6];
          this.rootGroup.add(this._makeBond(o, nxt, 0.5));
          const mx = o[0] + (nxt[0]-o[0])*0.36, my = o[1] + (nxt[1]-o[1])*0.36, mz = o[2] + (nxt[2]-o[2])*0.36;
          this.rootGroup.add(this._makeSphere('H', mx, my, mz, 0.72));
        });
        this._addLabel('Open Hexagonal H-Bond Cage', 0, 0, 0);
      } else if (k === 'schottky' || k === 'frenkel' || k === 'fcenter') {
        this.rootGroup.remove(wire);
        for (let ix = -1; ix <= 1; ix++) {
          for (let iy = -1; iy <= 1; iy++) {
            for (let iz = -1; iz <= 1; iz++) {
              const isCat = (ix + iy + iz) % 2 === 0;
              if (k === 'schottky' && ((ix === 0 && iy === 0 && iz === 0) || (ix === 1 && iy === 0 && iz === 0))) {
                const vac = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true }));
                vac.position.set(ix * 1.15, iy * 1.15, iz * 1.15);
                this.rootGroup.add(vac);
                this._addLabel(ix === 0 ? 'Cation Vacancy' : 'Anion Vacancy', ix * 1.15, 0.55, iz * 1.15);
                continue;
              }
              if (k === 'frenkel' && ix === 0 && iy === 0 && iz === 0) {
                const vac = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true }));
                this.rootGroup.add(vac);
                this.rootGroup.add(this._makeSphere('Ag', 0.58, 0.58, 0.58, 0.75, 0xf59e0b));
                this._addLabel('Interstitial Cation', 0.58, 1.05, 0.58);
                continue;
              }
              if (k === 'fcenter' && ix === 0 && iy === 0 && iz === 0) {
                const eOrb = new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 16), new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xd97706, emissiveIntensity: 0.6 }));
                this.rootGroup.add(eOrb);
                this._addLabel('F-Center (Trapped e⁻)', 0, 0.62, 0);
                continue;
              }
              this.rootGroup.add(this._makeSphere(isCat ? 'Na' : 'Cl', ix * 1.15, iy * 1.15, iz * 1.15, isCat ? 0.62 : 0.78));
            }
          }
        }
      } else if (k === 'tet_void' || k === 'oct_void' || k === 'steel') {
        this.rootGroup.remove(wire);
        if (k === 'tet_void') {
          const pts = [[1.2,1.2,1.2],[1.2,-1.2,-1.2],[-1.2,1.2,-1.2],[-1.2,-1.2,1.2]];
          pts.forEach((p) => this.rootGroup.add(this._makeSphere('Cu', p[0], p[1], p[2], 1.35, 0x94a3b8)));
          this.rootGroup.add(this._makeSphere('e', 0, 0, 0, 1.4, 0xef4444));
          this._addLabel('Tetrahedral Void (r/R = 0.225)', 0, 0.55, 0);
        } else {
          const pts = [[1.6,0,0],[-1.6,0,0],[0,1.6,0],[0,-1.6,0],[0,0,1.6],[0,0,-1.6]];
          pts.forEach((p) => this.rootGroup.add(this._makeSphere('Fe', p[0], p[1], p[2], 1.25, 0x94a3b8)));
          this.rootGroup.add(this._makeSphere(k === 'steel' ? 'C' : 'e', 0, 0, 0, 1.35, k === 'steel' ? 0x111827 : 0xef4444));
          this._addLabel(k === 'steel' ? 'Interstitial Carbon in Fe' : 'Octahedral Void (r/R = 0.414)', 0, 0.65, 0);
        }
      }
    }

    /* ---------- 3D Physical Chemistry Concept Visualizer ---------- */
    _renderPCModel(s) {
      const k = s.simType || 'gas_box';

      if (k === 'gas_box' || k === 'equilibrium_box' || k === 'le_chatelier' || k === 'buffer_box' || k === 'molarity_box' || k === 'entropy_diffusion' || k === 'collision_theory') {
        const boxSize = 3.2;
        const wire = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(boxSize, boxSize, boxSize)),
          new THREE.LineBasicMaterial({ color: this.darkMode ? 0x64748b : 0x334155, transparent: true, opacity: 0.55 })
        );
        this.rootGroup.add(wire);
        const particles = [];
        const count = 28;
        for (let i = 0; i < count; i++) {
          const isB = i >= count / 2;
          const col = k === 'gas_box' ? 0x3b82f6 : (isB ? 0xef4444 : 0x10b981);
          const m = new THREE.Mesh(
            new THREE.SphereGeometry(0.18, 14, 12),
            new THREE.MeshStandardMaterial({ color: col, roughness: 0.3 })
          );
          const x = k === 'entropy_diffusion' ? (isB ? 0.8 : -0.8) + (Math.random() - 0.5) * 0.8 : (Math.random() - 0.5) * (boxSize - 0.5);
          m.position.set(x, (Math.random() - 0.5) * (boxSize - 0.5), (Math.random() - 0.5) * (boxSize - 0.5));
          this.rootGroup.add(m);
          particles.push({ m, vx: (Math.random()-0.5)*2.4, vy: (Math.random()-0.5)*2.4, vz: (Math.random()-0.5)*2.4 });
        }
        const lim = boxSize / 2 - 0.22;
        this.animFn = (_t, dt) => {
          particles.forEach((p) => {
            p.m.position.x += p.vx * dt; p.m.position.y += p.vy * dt; p.m.position.z += p.vz * dt;
            if (Math.abs(p.m.position.x) > lim) p.vx *= -1;
            if (Math.abs(p.m.position.y) > lim) p.vy *= -1;
            if (Math.abs(p.m.position.z) > lim) p.vz *= -1;
          });
        };
        this._addLabel(s.boxLabel || 'Dynamic 3D Molecular System', 0, boxSize / 2 + 0.35, 0);
      } else if (k === 'pes_catalyst' || k === 'maxwell_boltzmann' || k === 'vdw_surface' || k === 'raoult_surface' || k === 'arrhenius_3d' || k === 'first_order_3d' || k === 'carnot_pv' || k === 'hess_cycle') {
        // Parametric 3D Surface / Curve
        const segX = 36, segZ = 24;
        const geo = new THREE.PlaneGeometry(5.2, 3.6, segX, segZ);
        geo.rotateX(-Math.PI / 2);
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), z = pos.getZ(i);
          let y = 0;
          if (k === 'pes_catalyst') {
            const cat = (z + 1.8) / 3.6; // 0 = uncatalyzed, 1 = catalyzed
            const barrier = 2.1 - 1.15 * cat;
            y = barrier * Math.exp(-x * x * 0.65) - 0.28 * x;
          } else if (k === 'maxwell_boltzmann' || k === 'arrhenius_3d') {
            const v = Math.max(0.05, (x + 2.6) * 0.75);
            const T = 0.7 + (z + 1.8) * 0.45;
            y = 2.4 * (v * v / Math.pow(T, 1.5)) * Math.exp(-(v * v) / (2 * T));
          } else if (k === 'vdw_surface' || k === 'carnot_pv') {
            const V = Math.max(0.65, (x + 3.2) * 0.65);
            const T = 0.8 + (z + 1.8) * 0.42;
            y = Math.min(2.4, (1.4 * T) / V - 0.55 / (V * V));
          } else if (k === 'raoult_surface') {
            const xA = (x + 2.6) / 5.2;
            const dev = (z / 1.8) * 0.9 * xA * (1 - xA);
            y = 0.6 + 1.3 * xA + dev;
          } else if (k === 'first_order_3d') {
            const t = (x + 2.6) * 0.7;
            const rateK = 0.35 + (z + 1.8) * 0.28;
            y = 2.2 * Math.exp(-rateK * t);
          } else if (k === 'hess_cycle') {
            y = 1.4 * Math.sin(x * 0.9) * Math.cos(z * 0.7) + 0.5;
          }
          pos.setY(i, y - 0.8);
        }
        geo.computeVertexNormals();
        const mat = new THREE.MeshStandardMaterial({
          color: 0x2563eb, roughness: 0.35, metalness: 0.1, side: THREE.DoubleSide, wireframe: false, transparent: true, opacity: 0.85
        });
        this.rootGroup.add(new THREE.Mesh(geo, mat));
        const wireMat = new THREE.MeshBasicMaterial({ color: this.darkMode ? 0x93c5fd : 0x1e3a8a, wireframe: true, transparent: true, opacity: 0.25 });
        this.rootGroup.add(new THREE.Mesh(geo, wireMat));
        this._addLabel(s.axisX || 'Reaction Coordinate / Variable', 0, -1.25, 2.1);
        this._addLabel(s.axisY || 'Energy / Value', -2.7, 1.2, 0);
      } else if (k === 'daniell_cell' || k === 'electrolytic_cell' || k === 'she_cell' || k === 'fuel_cell' || k === 'lead_battery') {
        // Two half-cell beakers + electrodes + salt bridge + animated electrons
        const beakerMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.25, roughness: 0.2 });
        const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.0, 1.8), beakerMat); b1.position.set(-1.55, -0.3, 0);
        const b2 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.0, 1.8), beakerMat); b2.position.set(1.55, -0.3, 0);
        this.rootGroup.add(b1, b2);

        const anode = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.2, 0.7), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6, roughness: 0.3 }));
        anode.position.set(-1.95, 0.05, 0);
        const cathode = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.2, 0.7), new THREE.MeshStandardMaterial({ color: 0xc88033, metalness: 0.6, roughness: 0.3 }));
        cathode.position.set(1.95, 0.05, 0);
        this.rootGroup.add(anode, cathode);

        // Salt bridge U-tube
        const bridge = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.15, 12, 24, Math.PI), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.72 }));
        bridge.position.set(0, 0.55, 0);
        this.rootGroup.add(bridge);

        // External wire
        const wirePts = [new THREE.Vector3(-1.95, 1.15, 0), new THREE.Vector3(-1.95, 2.05, 0), new THREE.Vector3(1.95, 2.05, 0), new THREE.Vector3(1.95, 1.15, 0)];
        this.rootGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(wirePts), new THREE.LineBasicMaterial({ color: 0xf59e0b })));

        const eDots = [0, 0.33, 0.66].map(() => {
          const d = this._makeSphere('e', 0, 2.05, 0, 0.6, 0xfacc15);
          this.rootGroup.add(d);
          return d;
        });
        this.animFn = (t) => {
          eDots.forEach((d, i) => {
            const p = ((t * 0.45 + i * 0.33) % 1);
            d.position.set(-1.95 + p * 3.9, 2.05, 0);
          });
        };
        this._addLabel(s.anodeLabel || 'Anode (−) Oxidation', -1.95, -1.6, 0);
        this._addLabel(s.cathodeLabel || 'Cathode (+) Reduction', 1.95, -1.6, 0);
        this._addLabel('e⁻ flow →', 0, 2.38, 0);
      } else if (k === 'micelle' || k === 'double_layer') {
        // 3D Amphiphilic Micelle Sphere
        const core = new THREE.Mesh(new THREE.SphereGeometry(0.65, 20, 16), new THREE.MeshStandardMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.65 }));
        this.rootGroup.add(core);
        const n = 26;
        for (let i = 0; i < n; i++) {
          const phi = Math.acos(1 - 2 * (i + 0.5) / n);
          const theta = Math.PI * (1 + Math.sqrt(5)) * i;
          const dx = Math.sin(phi) * Math.cos(theta), dy = Math.cos(phi), dz = Math.sin(phi) * Math.sin(theta);
          const head = this._makeSphere('N', dx * 2.1, dy * 2.1, dz * 2.1, 0.55, 0x2563eb);
          this.rootGroup.add(head);
          this.rootGroup.add(this._makeBond([dx * 0.68, dy * 0.68, dz * 0.68], [dx * 2.0, dy * 2.0, dz * 2.0], 1, 0xd97706));
        }
        this._addLabel(k === 'micelle' ? 'Hydrophilic Heads (COO⁻)' : 'Stern + Diffuse Double Layer', 0, 2.55, 0);
        this._addLabel(k === 'micelle' ? 'Hydrophobic Oil Core' : 'Charged Colloid Core', 0, 0, 0);
      } else if (k === 'osmosis' || k === 'bp_elevation' || k === 'fp_depression') {
        const mem = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.8, 2.6), new THREE.MeshStandardMaterial({ color: 0x10b981, transparent: true, opacity: 0.45 }));
        this.rootGroup.add(mem);
        const pts = [];
        for (let i = 0; i < 24; i++) {
          const isSolute = i < 8;
          const m = this._makeSphere(isSolute ? 'Na' : 'O', isSolute ? 1.0 + Math.random()*1.1 : (Math.random()-0.5)*3.4, (Math.random()-0.5)*2.2, (Math.random()-0.5)*2.0, isSolute ? 0.65 : 0.42, isSolute ? 0xf59e0b : 0x3b82f6);
          this.rootGroup.add(m);
          pts.push({ m, isSolute, phase: Math.random()*6.28 });
        }
        this.animFn = (t) => {
          pts.forEach((p) => {
            p.m.position.y += Math.sin(t * 2 + p.phase) * 0.004;
            if (!p.isSolute) p.m.position.x = ((p.m.position.x + 1.8 + 0.008) % 3.6) - 1.8;
          });
        };
        this._addLabel('Pure Solvent', -1.4, 1.75, 0);
        this._addLabel('Solution (Solute + Solvent)', 1.4, 1.75, 0);
        this._addLabel('SPM', 0, -1.7, 0);
      } else if (k === 'adsorption' || k === 'zeolite') {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.55, 3.4), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.5, roughness: 0.4 }));
        slab.position.y = -0.9;
        this.rootGroup.add(slab);
        for (let i = -2; i <= 2; i++) {
          for (let j = -1; j <= 1; j++) {
            this.rootGroup.add(this._makeSphere('H', i * 0.9, -0.35, j * 1.1, 0.72, 0x3b82f6));
            this.rootGroup.add(this._makeBond([i * 0.9, -0.65, j * 1.1], [i * 0.9, -0.35, j * 1.1], 0.5));
          }
        }
        this._addLabel('Adsorbate Monolayer', 0, 0.3, 0);
        this._addLabel('Solid Adsorbent (Catalyst Surface)', 0, -1.45, 0);
      } else if (k === 'photoelectric') {
        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.8, 2.4), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.25 }));
        plate.position.x = -1.6;
        this.rootGroup.add(plate);
        const photon = this._makeSphere('LP', 1.8, 1.4, 0, 0.75, 0xfacc15);
        const elec = this._makeSphere('e', -1.4, 0, 0, 0.7, 0x06b6d4);
        this.rootGroup.add(photon, elec);
        this.animFn = (t) => {
          const p = (t * 0.65) % 1;
          if (p < 0.5) {
            const u = p * 2;
            photon.position.set(1.8 - u * 3.3, 1.4 - u * 1.4, 0);
            elec.position.set(-1.45, 0, 0);
          } else {
            const u = (p - 0.5) * 2;
            photon.position.set(-1.5, 0, 0);
            elec.position.set(-1.45 + u * 3.4, -u * 0.6, 0);
          }
        };
        this._addLabel('Incident Photon (hν)', 1.2, 1.5, 0);
        this._addLabel('Ejected Photoelectron (KE)', 1.3, -0.8, 0);
      } else {
        // Isoelectronic / Lanthanoid / Shielding / Aufbau 3D Bar or Shell Visual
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
      if (!this.showLabels) {
        this.labelsEl.style.display = 'none';
        return;
      }
      this.labelsEl.style.display = 'block';
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      const tmp = new THREE.Vector3();
      this.labelAnchors.forEach((item) => {
        tmp.copy(item.pos).applyMatrix4(this.rootGroup.matrixWorld).project(this.camera);
        if (tmp.z > 1) {
          item.el.style.display = 'none';
        } else {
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
        const elapsed = now / 1000;

        if (this.autoRotate && !this.isDragging) {
          this.rootGroup.rotation.y += dt * 0.36;
        }
        if (this.animFn) {
          this.animFn(elapsed, dt);
        }
        if (this.mechState.stages && this.mechState.playing) {
          const maxVal = this.mechState.stages.length - 1;
          let next = this.mechState.progress + dt * 0.42;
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
