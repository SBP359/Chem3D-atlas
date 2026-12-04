/* Class 12 — Physical Chemistry (PC) — 32 Interactive 3D Models */
window.CHEM_ATLAS_DATA = (window.CHEM_ATLAS_DATA || []).concat([
  // Solid State (14 Lattices, Voids & Defects)
  {
    id: 'c12-pc-sc-lattice', title: 'Simple Cubic (SC / Primitive) Unit Cell', formula: 'Z = 1, CN = 6',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['Atoms / Cell (Z)', '8 × ⅛ = 1'], ['Relation (a, r)', 'a = 2r'], ['Packing Efficiency', '52.4%'], ['Example', 'Polonium (Po)']],
    summary: 'Atoms sit solely at the 8 corners of the cube, touching along the cube edges (a = 2r), leaving 47.6% empty space.',
    notes: ['Lowest packing efficiency among cubic lattices; Coordination Number = 6.'],
    tags: ['simple cubic', 'sc', 'unit cell', 'solid state', 'lattice'],
    related: ['c12-pc-bcc-lattice', 'c12-pc-fcc-lattice'],
    scene: { latticeType: 'sc' }
  },
  {
    id: 'c12-pc-bcc-lattice', title: 'Body-Centered Cubic (BCC) Unit Cell', formula: 'Z = 2, CN = 8',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['Atoms / Cell (Z)', '8(⅛) + 1 = 2'], ['Relation (a, r)', '√3 a = 4r'], ['Packing Efficiency', '68.0%'], ['Examples', 'Na, K, Cr, α-Fe, W']],
    summary: 'One central atom touches all 8 corner atoms along the body diagonal (length √3a = 4r), giving Coordination Number 8.',
    notes: ['Density formula: d = (Z × M) / (a³ × NA).'],
    tags: ['bcc', 'body centered cubic', 'unit cell', 'solid state'],
    related: ['c12-pc-sc-lattice', 'c12-pc-fcc-lattice', 'c12-pc-cscl-lattice'],
    scene: { latticeType: 'bcc' }
  },
  {
    id: 'c12-pc-fcc-lattice', title: 'Face-Centered Cubic (FCC / CCP) Unit Cell', formula: 'Z = 4, CN = 12',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['Atoms / Cell (Z)', '8(⅛) + 6(½) = 4'], ['Relation (a, r)', '√2 a = 4r'], ['Packing Efficiency', '74.0% (Max)'], ['Stacking', 'ABCABC... (Cu, Ag, Au, Al)']],
    summary: 'Atoms occupy all 8 corners and all 6 face centers, touching along face diagonals (√2a = 4r) to achieve maximum 74% close packing.',
    notes: ['Contains 4 octahedral voids and 8 tetrahedral voids per unit cell (N oct, 2N tet).'],
    tags: ['fcc', 'ccp', 'face centered cubic', 'close packing', 'solid state'],
    related: ['c12-pc-hcp-lattice', 'c12-pc-tet-void', 'c12-pc-oct-void'],
    scene: { latticeType: 'fcc' }
  },
  {
    id: 'c12-pc-hcp-lattice', title: 'Hexagonal Close Packing (HCP) — ABAB Layers', formula: 'Z = 6, CN = 12',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['Atoms / Cell (Z)', '6'], ['Coordination No', '12 (6 same + 3 up + 3 down)'], ['Packing Efficiency', '74.0%'], ['Examples', 'Mg, Zn, Ti, Be']],
    summary: 'Alternating A–B–A–B hexagonal layers align the third layer directly over the first, achieving 74% maximum sphere packing identical to CCP.',
    notes: ['CCP = ABCABC; HCP = ABABAB. Both have CN = 12 and 74% efficiency.'],
    tags: ['hcp', 'hexagonal close packing', 'abab', 'solid state'],
    related: ['c12-pc-fcc-lattice'],
    scene: { latticeType: 'hcp' }
  },
  {
    id: 'c12-pc-tet-void', title: 'Tetrahedral Void (CN = 4)', formula: 'r_void / R = 0.225',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['Radius Ratio', '0.225'], ['Number per FCC', '8 (2 on each body diagonal)'], ['Distance from Corner', '√3 a / 4'], ['Occupied In', 'ZnS (50%), CaF₂ (100%)']],
    summary: 'A small interstitial cavity enclosed by four close-packed spheres arranged at the corners of a regular tetrahedron.',
    notes: ['Every close-packed lattice of N spheres contains exactly 2N tetrahedral voids.'],
    tags: ['tetrahedral void', 'interstitial', 'radius ratio', 'solid state'],
    related: ['c12-pc-oct-void', 'c12-pc-zns-lattice'],
    scene: { latticeType: 'tet_void' }
  },
  {
    id: 'c12-pc-oct-void', title: 'Octahedral Void (CN = 6)', formula: 'r_void / R = 0.414',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['Radius Ratio', '0.414'], ['Number per FCC', '4 (1 body center + 12×¼ edges)'], ['Larger Than Tet', 'Yes (0.414 > 0.225)'], ['Occupied In', 'NaCl (100% Oct voids)']],
    summary: 'An interstitial pocket surrounded by six close-packed spheres (two opposing triangles), located at the body center and all 12 edge centers of an FCC cell.',
    notes: ['Every close-packed lattice of N spheres contains exactly N octahedral voids.'],
    tags: ['octahedral void', 'interstitial', 'radius ratio', 'solid state'],
    related: ['c12-pc-tet-void', 'c12-pc-nacl-lattice'],
    scene: { latticeType: 'oct_void' }
  },
  {
    id: 'c12-pc-nacl-lattice', title: 'NaCl (Rock Salt) Ionic Crystal Lattice', formula: 'NaCl (6 : 6 Coordination)',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['Cl⁻ Sites', 'FCC Lattice (4 ions)'], ['Na⁺ Sites', 'All 4 Octahedral Voids'], ['Formula Units (Z)', '4 per unit cell'], ['Relation', 'r(Na⁺) + r(Cl⁻) = a / 2']],
    summary: 'Two interpenetrating FCC lattices of Na⁺ and Cl⁻ where every ion is octahedrally coordinated by six oppositely charged neighbors.',
    notes: ['Under high pressure, NaCl (6:6) transforms to CsCl-type (8:8) structure.'],
    tags: ['nacl', 'rock salt', 'ionic crystal', 'solid state'],
    related: ['c12-pc-cscl-lattice', 'c12-pc-schottky-defect'],
    scene: { latticeType: 'nacl' }
  },
  {
    id: 'c12-pc-cscl-lattice', title: 'CsCl Ionic Crystal Lattice (8 : 8)', formula: 'CsCl (Simple Cubic Cl⁻ + Body Cs⁺)',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['Coordination', '8 : 8'], ['Formula Units (Z)', '1 per unit cell'], ['Relation', 'r(Cs⁺) + r(Cl⁻) = √3 a / 2'], ['Trap', 'NOT a BCC Bravais lattice!']],
    summary: 'Cl⁻ ions sit at the 8 corners of a simple cubic cell with one Cs⁺ at the body center. Because corner and center ions differ, the lattice is Simple Cubic with a 2-ion basis.',
    notes: ['Heating CsCl above 760 K converts it to the NaCl (6:6) structure.'],
    tags: ['cscl', 'cesium chloride', 'ionic crystal', 'solid state'],
    related: ['c12-pc-nacl-lattice', 'c12-pc-bcc-lattice'],
    scene: { latticeType: 'cscl' }
  },
  {
    id: 'c12-pc-zns-lattice', title: 'ZnS (Zinc Blende / Sphalerite) Lattice', formula: 'ZnS (4 : 4 Coordination)',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['S²⁻ Sites', 'FCC (4 ions)'], ['Zn²⁺ Sites', 'Alternate ½ Tetrahedral Voids (4)'], ['Coordination', '4 : 4'], ['Z', '4 formula units']],
    summary: 'Sulfide ions form an FCC array while smaller Zn²⁺ ions fill half of the tetrahedral voids alternately, giving a diamond-like tetrahedral geometry.',
    notes: ['Same structure adopted by CuCl, CuBr, CuI, and AgI.'],
    tags: ['zns', 'zinc blende', 'tetrahedral', 'solid state'],
    related: ['c12-pc-caf2-lattice', 'c11-ioc-diamond'],
    scene: { latticeType: 'zns' }
  },
  {
    id: 'c12-pc-caf2-lattice', title: 'CaF₂ (Fluorite) Crystal Lattice (8 : 4)', formula: 'CaF₂',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['Ca²⁺ Sites', 'FCC (4 ions, CN = 8)'], ['F⁻ Sites', 'ALL 8 Tetrahedral Voids (CN = 4)'], ['Coordination', '8 : 4'], ['Z', '4 CaF₂ units']],
    summary: 'Calcium ions occupy FCC lattice points while fluoride anions occupy every single tetrahedral void (all 8), yielding an 8:4 coordination ratio.',
    notes: ['Also seen in SrF₂, BaF₂, and UO₂.'],
    tags: ['caf2', 'fluorite', 'solid state', 'lattice'],
    related: ['c12-pc-na2o-lattice', 'c12-pc-zns-lattice'],
    scene: { latticeType: 'caf2' }
  },
  {
    id: 'c12-pc-na2o-lattice', title: 'Na₂O (Antifluorite) Crystal Lattice (4 : 8)', formula: 'Na₂O',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['O²⁻ Sites', 'FCC (4 ions, CN = 8)'], ['Na⁺ Sites', 'ALL 8 Tetrahedral Voids (CN = 4)'], ['Coordination', '4 : 8 (Reverse of Fluorite)'], ['Z', '4 Na₂O units']],
    summary: 'The exact inverse of fluorite: oxide anions form the FCC framework while Na⁺ cations fill all 8 tetrahedral voids.',
    notes: ['Also shown by Li₂O, K₂O, and Na₂S.'],
    tags: ['na2o', 'antifluorite', 'solid state', 'lattice'],
    related: ['c12-pc-caf2-lattice'],
    scene: { latticeType: 'na2o' }
  },
  {
    id: 'c12-pc-schottky-defect', title: 'Schottky Defect (Paired Vacancy)', formula: 'Equal Cation + Anion Vacancies',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['Density Effect', 'DECREASES'], ['Condition', 'High CN & Similar Ion Sizes'], ['Examples', 'NaCl, KCl, CsCl, AgBr'], ['Neutrality', 'Preserved (1:1 missing)']],
    summary: 'Equal numbers of cations and anions are missing from their regular lattice sites, lowering crystal density while preserving electrical neutrality.',
    notes: ['AgBr is the famous exam exception that shows BOTH Schottky and Frenkel defects!'],
    tags: ['schottky defect', 'vacancy', 'density', 'solid state'],
    related: ['c12-pc-frenkel-defect', 'c12-pc-fcenter-defect'],
    scene: { latticeType: 'schottky' }
  },
  {
    id: 'c12-pc-frenkel-defect', title: 'Frenkel Defect (Dislocation / Interstitial)', formula: 'Cation → Interstitial Site',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['Density Effect', 'UNCHANGED'], ['Condition', 'Low CN & Large Size Difference'], ['Examples', 'ZnS, AgCl, AgBr, AgI'], ['Dielectric Constant', 'Increases']],
    summary: 'A smaller cation (e.g., Ag⁺ or Zn²⁺) leaves its normal lattice site and slips into an interstitial void, leaving a vacancy behind without changing crystal mass or density.',
    notes: ['Does not occur in pure alkali halides (NaCl, KCl) because cations are too large to fit into interstitial voids.'],
    tags: ['frenkel defect', 'interstitial', 'dislocation', 'solid state'],
    related: ['c12-pc-schottky-defect', 'c12-pc-fcenter-defect'],
    scene: { latticeType: 'frenkel' }
  },
  {
    id: 'c12-pc-fcenter-defect', title: 'Metal Excess F-Center Defect (Color Centers)', formula: 'Anion Vacancy + Trapped e⁻',
    cls: '12', branch: 'PC', chapter: 'Solid State', type: 'lattice',
    stats: [['Type', 'Non-stoichiometric Metal Excess'], ['Color of NaCl', 'Yellow (Na vapor)'], ['Color of LiCl / KCl', 'Pink / Violet'], ['Magnetism', 'Paramagnetic (unpaired e⁻)']],
    summary: 'When NaCl is heated in sodium vapor, Cl⁻ ions diffuse to the surface while electrons get trapped in the resulting anion vacancies (F-centers), absorbing visible light to impart color.',
    notes: ['F stands for Farbenzentre (German for color center).', 'Heating white ZnO turns it yellow due to excess interstitial Zn²⁺ and electrons.'],
    tags: ['f-center', 'metal excess', 'color center', 'non-stoichiometric', 'solid state'],
    related: ['c12-pc-schottky-defect', 'c12-pc-frenkel-defect'],
    scene: { latticeType: 'fcenter' }
  },

  // Chapter 1: Solutions
  {
    id: 'c12-pc-raoult-law', title: 'Raoult’s Law & Positive/Negative Deviations (3D)', formula: 'P_total = P°A χA + P°B χB',
    cls: '12', branch: 'PC', chapter: 'Solutions', type: 'pc_model',
    stats: [['Ideal Solution', 'ΔHmix = 0, ΔVmix = 0'], ['+ve Deviation', 'A–B weaker (Ethanol + Acetone)'], ['−ve Deviation', 'A–B stronger (CHCl₃ + Acetone)'], ['Azeotropes', 'Constant-boiling mixtures']],
    summary: '3D vapor pressure surface comparing ideal linear Raoult behavior against positive deviation (minimum-boiling azeotrope) and negative deviation (maximum-boiling azeotrope).',
    notes: ['CHCl₃ + Acetone forms H-bonds between solute and solvent ⇒ ΔHmix < 0, negative deviation, maximum-boiling azeotrope.', '95% Ethanol + 5% Water is a minimum-boiling azeotrope.'],
    tags: ['raoults law', 'ideal solution', 'azeotrope', 'vapor pressure', 'solutions'],
    related: ['c12-pc-bp-elevation', 'c12-pc-osmosis'],
    scene: { simType: 'raoult_surface', axisX: 'Mole Fraction (χA)', axisY: 'Vapor Pressure (P)' }
  },
  {
    id: 'c12-pc-bp-elevation', title: 'Elevation of Boiling Point (Colligative)', formula: 'ΔTb = i · Kb · m',
    cls: '12', branch: 'PC', chapter: 'Solutions', type: 'pc_model',
    stats: [['Cause', 'Non-volatile solute blocks surface'], ['Vapor Pressure', 'Lowered at all T'], ['Depends On', 'Number of solute particles (i·m)'], ['Kb', 'Ebullioscopic Constant']],
    summary: 'Non-volatile solute molecules occupy part of the liquid surface, reducing escaping solvent tendency (vapor pressure) so a higher temperature is needed to reach 1 atm.',
    notes: ['Colligative properties depend strictly on particle count, NOT chemical identity.'],
    tags: ['boiling point elevation', 'colligative', 'ebullioscopy', 'solutions'],
    related: ['c12-pc-fp-depression', 'c12-pc-osmosis'],
    scene: { simType: 'bp_elevation' }
  },
  {
    id: 'c12-pc-fp-depression', title: 'Depression of Freezing Point (Antifreeze)', formula: 'ΔTf = i · Kf · m',
    cls: '12', branch: 'PC', chapter: 'Solutions', type: 'pc_model',
    stats: [['Formula', 'ΔTf = i · Kf · m'], ['Kf (Water)', '1.86 K kg mol⁻¹'], ['Application', 'Ethylene glycol antifreeze, road salt'], ['Van’t Hoff (i)', 'CaCl₂ (i=3) > NaCl (i=2) > Urea (i=1)']],
    summary: 'Solute particles disrupt solvent crystal formation and lower solution vapor pressure so equilibrium with solid solvent occurs at a lower freezing temperature.',
    notes: ['0.1 M CaCl₂ has ~3× the freezing point depression of 0.1 M glucose.'],
    tags: ['freezing point depression', 'colligative', 'cryoscopy', 'antifreeze'],
    related: ['c12-pc-bp-elevation', 'c12-pc-vant-hoff-dimer'],
    scene: { simType: 'fp_depression' }
  },
  {
    id: 'c12-pc-osmosis', title: 'Osmosis & Reverse Osmosis (3D SPM)', formula: 'π = i · C · R · T',
    cls: '12', branch: 'PC', chapter: 'Solutions', type: 'pc_model',
    stats: [['Flow Direction', 'Pure Solvent → Solution (via SPM)'], ['Reverse Osmosis', 'Apply P > π on solution side'], ['Best For', 'Polymers & Proteins molar mass'], ['Isotonic', '0.9% (w/v) NaCl with RBCs']],
    summary: 'Solvent passes spontaneously through a semipermeable membrane (SPM) toward higher solute concentration. Applying external pressure exceeding π reverses the flow to desalinate seawater.',
    notes: ['Osmotic pressure is preferred for macromolecules because π is measurable at room temp even for tiny molarities, avoiding thermal denaturation.'],
    tags: ['osmosis', 'reverse osmosis', 'osmotic pressure', 'isotonic', 'solutions'],
    related: ['c12-pc-raoult-law', 'c12-pc-bp-elevation'],
    scene: { simType: 'osmosis' }
  },
  {
    id: 'c12-pc-vant-hoff-dimer', title: 'Van’t Hoff Factor (i < 1): Acetic Acid Dimer', formula: '2 CH₃COOH ⇌ (CH₃COOH)₂ (in Benzene)',
    cls: '12', branch: 'PC', chapter: 'Solutions', type: 'molecule',
    stats: [['In Benzene', 'i ≈ 0.5 (Dimerization)'], ['Observed Mass', '~120 g/mol (2× normal 60)'], ['Bonding', 'Two intermolecular H-bonds'], ['Relation', 'α = (1 − i) / (1 − 1/n)']],
    summary: 'In nonpolar solvents like benzene, carboxylic acids pair up via twin hydrogen bonds into cyclic dimers, halving particle count (i = 0.5) and doubling apparent molar mass.',
    notes: ['Dissociation (NaCl in H₂O): i > 1, M_obs < M_calc. Association (Acetic acid in benzene): i < 1, M_obs > M_calc.'],
    tags: ['vant hoff factor', 'dimer', 'acetic acid', 'abnormal molar mass', 'solutions'],
    related: ['c12-oc-acetic-benzoic', 'c12-pc-fp-depression'],
    scene: {
      atoms: [
        ['C', -2.7, 0, 0], ['C', -1.35, 0, 0], ['O', -0.75, 1.05, 0], ['O', -0.75, -1.05, 0], ['H', 0.15, -1.05, 0],
        ['C', 2.7, 0, 0], ['C', 1.35, 0, 0], ['O', 0.75, -1.05, 0], ['O', 0.75, 1.05, 0], ['H', -0.15, 1.05, 0]
      ],
      bonds: [[0,1,1],[1,2,2],[1,3,1],[3,4,1],[4,7,0.5],[5,6,1],[6,7,2],[6,8,1],[8,9,1],[9,2,0.5]]
    }
  },

  // Chapter 2: Electrochemistry
  {
    id: 'c12-pc-daniell-cell', title: 'Daniell Galvanic Cell (3D Cutaway)', formula: 'Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)',
    cls: '12', branch: 'PC', chapter: 'Electrochemistry', type: 'pc_model',
    stats: [['E°cell', '+1.10 V'], ['Anode (LOAN)', 'Left, Oxidation, Anode, Negative (Zn)'], ['Cathode', 'Right, Reduction, Positive (Cu)'], ['Nernst Eq', 'E = E° − (0.059/n) log Q']],
    summary: 'Spontaneous redox energy converts into electrical current: Zn oxidizes releasing electrons through the external wire to reduce Cu²⁺ on the copper cathode, while the KCl/KNO₃ salt bridge maintains neutrality.',
    notes: ['If E_ext > 1.10 V, cell reverses into an electrolytic cell (Cu dissolves, Zn deposits).', 'ΔG° = −nFE°cell = −RT ln K.'],
    tags: ['daniell cell', 'galvanic cell', 'nernst equation', 'salt bridge', 'electrochemistry'],
    related: ['c12-pc-she-cell', 'c12-pc-electrolytic-cell'],
    scene: { simType: 'daniell_cell', anodeLabel: 'Zn Anode (−)', cathodeLabel: 'Cu Cathode (+)' }
  },
  {
    id: 'c12-pc-she-cell', title: 'Standard Hydrogen Electrode (SHE)', formula: 'Pt(s) | H₂(g, 1 bar) | H⁺(1 M)',
    cls: '12', branch: 'PC', chapter: 'Electrochemistry', type: 'pc_model',
    stats: [['Assigned E°', '0.00 V (at all T)'], ['Conditions', '1 bar H₂, 1 M H⁺, 298 K'], ['Electrode', 'Platinized Pt foil'], ['Role', 'Universal Reference Half-Cell']],
    summary: 'A coated platinum electrode immersed in 1 M H⁺ with H₂ gas bubbled at 1 bar. Assigned E° = 0.00 V by convention to measure standard reduction potentials of all other electrodes.',
    notes: ['Acts as anode when coupled with Cu²⁺/Cu (+0.34 V) and as cathode when coupled with Zn²⁺/Zn (−0.76 V).'],
    tags: ['she', 'hydrogen electrode', 'standard potential', 'electrochemistry'],
    related: ['c12-pc-daniell-cell'],
    scene: { simType: 'she_cell', anodeLabel: 'SHE (E° = 0.00 V)', cathodeLabel: 'Test Half-Cell' }
  },
  {
    id: 'c12-pc-electrolytic-cell', title: 'Electrolytic Cell & Faraday’s Laws', formula: 'w = ZIt = (E × I × t) / 96500',
    cls: '12', branch: 'PC', chapter: 'Electrochemistry', type: 'pc_model',
    stats: [['Polarity', 'Anode (+), Cathode (−)'], ['1 Faraday', '96,487 C/mol e⁻ (~96500)'], ['Aqueous NaCl', 'H₂ at Cathode, Cl₂ at Anode'], ['Molten NaCl', 'Na at Cathode, Cl₂ at Anode']],
    summary: 'External DC voltage drives a non-spontaneous redox reaction. In aqueous NaCl, Cl₂ evolves at the anode instead of O₂ due to oxygen overpotential.',
    notes: ['Always remember: Oxidation ALWAYS happens at the Anode and Reduction ALWAYS at the Cathode in EVERY cell—only the (+/−) signs flip!'],
    tags: ['electrolysis', 'faraday law', 'overpotential', 'electrochemistry'],
    related: ['c12-pc-daniell-cell', 'c12-pc-fuel-cell'],
    scene: { simType: 'electrolytic_cell', anodeLabel: 'Anode (+) Cl₂(g)', cathodeLabel: 'Cathode (−) Na/H₂' }
  },
  {
    id: 'c12-pc-fuel-cell', title: 'H₂–O₂ Fuel Cell (Apollo Space Cell)', formula: '2H₂(g) + O₂(g) → 2H₂O(l)',
    cls: '12', branch: 'PC', chapter: 'Electrochemistry', type: 'pc_model',
    stats: [['Efficiency', '~70% (vs ~40% thermal)'], ['Electrolyte', 'Conc. aq. NaOH / KOH'], ['Catalyst', 'Porous C with Pt / Pd'], ['Byproduct', 'Pure drinkable Water']],
    summary: 'Continuously converts chemical energy of hydrogen and oxygen combustion directly into electricity without pollution, using porous carbon electrodes with Pt/Pd catalysts.',
    notes: ['Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻; Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻.'],
    tags: ['fuel cell', 'hydrogen', 'electrochemistry', 'clean energy'],
    related: ['c12-pc-lead-battery', 'c12-pc-daniell-cell'],
    scene: { simType: 'fuel_cell', anodeLabel: 'H₂ Fuel Anode', cathodeLabel: 'O₂ Oxidant Cathode' }
  },
  {
    id: 'c12-pc-lead-battery', title: 'Lead Storage Battery (Rechargeable Secondary Cell)', formula: 'Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O',
    cls: '12', branch: 'PC', chapter: 'Electrochemistry', type: 'pc_model',
    stats: [['Anode', 'Spongy Lead (Pb)'], ['Cathode', 'Pb grid packed with PbO₂'], ['Electrolyte', '38% H₂SO₄ solution'], ['Discharge Effect', 'H₂SO₄ density drops']],
    summary: 'During discharge, both Pb and PbO₂ convert into insoluble PbSO₄ while consuming H₂SO₄. Applying external voltage reverses both electrode reactions to recharge the battery.',
    notes: ['Mercury button cell maintains constant 1.35 V because overall reaction involves no ions in solution whose concentration changes.'],
    tags: ['lead storage battery', 'secondary cell', 'rechargeable', 'electrochemistry'],
    related: ['c12-pc-fuel-cell', 'c12-pc-daniell-cell'],
    scene: { simType: 'lead_battery', anodeLabel: 'Pb Grid Anode', cathodeLabel: 'PbO₂ Cathode' }
  },

  // Chapter 3: Chemical Kinetics
  {
    id: 'c12-pc-collision-theory', title: 'Collision Theory (Threshold Energy & Orientation)', formula: 'Rate = P · Z_AB · e^(−Ea/RT)',
    cls: '12', branch: 'PC', chapter: 'Chemical Kinetics', type: 'pc_model',
    stats: [['Effective Collision', 'E ≥ Threshold + Proper Orientation'], ['Steric Factor (P)', 'Accounts for orientation'], ['Molecularity', 'Always whole number (1, 2, 3)'], ['Order', 'Experimental (can be 0, fraction)']],
    summary: 'Not every molecular collision yields products: colliding molecules must possess kinetic energy ≥ threshold energy AND collide in the proper geometric orientation (e.g., backside in SN2).',
    notes: ['Order applies to complex & elementary reactions; Molecularity applies ONLY to elementary steps and never exceeds 3.'],
    tags: ['collision theory', 'steric factor', 'order', 'molecularity', 'kinetics'],
    related: ['c12-pc-pes-catalyst', 'c12-oc-sn2-mechanism'],
    scene: { simType: 'collision_theory', boxLabel: 'Effective Collisions (E ≥ Ea & Orientation P)' }
  },
  {
    id: 'c12-pc-pes-catalyst', title: 'Activation Energy & Catalyst 3D PES Surface', formula: 'k = A · e^(−Ea / RT)',
    cls: '12', branch: 'PC', chapter: 'Chemical Kinetics', type: 'pc_model',
    stats: [['Catalyst Action', 'Alternate path with lower Ea'], ['ΔH & ΔG', 'UNCHANGED by catalyst'], ['Equilibrium K', 'UNCHANGED (speeds both f & b)'], ['Ea = E_TS − E_R', 'Activation barrier']],
    summary: '3D potential energy surface showing how a catalyst carves a lower-energy mountain pass (lower Ea) between reactants and products without shifting reactant/product energy levels.',
    notes: ['Lowering Ea increases the fraction of molecules exceeding the barrier exponentially.'],
    tags: ['activation energy', 'catalyst', 'potential energy surface', 'arrhenius', 'kinetics'],
    related: ['c12-pc-arrhenius', 'c12-pc-collision-theory'],
    scene: { simType: 'pes_catalyst', axisX: 'Reaction Coordinate →', axisY: 'Potential Energy (E)' }
  },
  {
    id: 'c12-pc-arrhenius', title: 'Arrhenius Temperature Dependence (3D)', formula: 'ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂)',
    cls: '12', branch: 'PC', chapter: 'Chemical Kinetics', type: 'pc_model',
    stats: [['Plot', 'ln k vs 1/T (Slope = −Ea/R)'], ['Rule of Thumb', 'Rate ~2× per +10 K rise'], ['Fraction e^(−Ea/RT)', 'Molecules with E ≥ Ea'], ['Zero Ea', 'k = A (Temp independent)']],
    summary: 'Raising temperature shifts the Boltzmann energy distribution rightward, sharply expanding the tail area of molecules possessing energy ≥ Ea.',
    notes: ['Higher Ea reactions are MORE sensitive to temperature changes!'],
    tags: ['arrhenius', 'temperature', 'rate constant', 'kinetics'],
    related: ['c12-pc-pes-catalyst', 'c11-pc-maxwell-boltzmann'],
    scene: { simType: 'arrhenius_3d', axisX: 'Kinetic Energy (E)', axisY: 'Fraction of Molecules' }
  },
  {
    id: 'c12-pc-first-order', title: 'First-Order Exponential Decay 3D Surface', formula: 'k = (2.303 / t) log([R]₀ / [R])',
    cls: '12', branch: 'PC', chapter: 'Chemical Kinetics', type: 'pc_model',
    stats: [['Half-Life (t½)', '0.693 / k (Independent of [R]₀!)'], ['Zero Order t½', '[R]₀ / 2k (∝ [R]₀)'], ['99.9% Completion', 't₉₉.₉% = 10 × t½'], ['Examples', 'Radioactive decay, N₂O₅, Ester hydrolysis']],
    summary: 'In first-order kinetics, concentration decays exponentially and never strictly reaches zero. Crucially, the half-life t½ is completely independent of initial concentration.',
    notes: ['Pseudo-first-order example: Acid hydrolysis of ethyl acetate or inversion of cane sugar (water in huge excess).'],
    tags: ['first order', 'half life', 'radioactive decay', 'kinetics'],
    related: ['c12-pc-arrhenius'],
    scene: { simType: 'first_order_3d', axisX: 'Time (t) →', axisY: 'Concentration [R]' }
  },

  // Surface Chemistry
  {
    id: 'c12-pc-adsorption', title: 'Physisorption vs Chemisorption on Catalyst Surface', formula: 'x/m = k · P^(1/n) (Freundlich)',
    cls: '12', branch: 'PC', chapter: 'Surface Chemistry', type: 'pc_model',
    stats: [['Physisorption', 'van der Waals, 20–40 kJ/mol, Multilayer'], ['Chemisorption', 'Chemical bond, 80–240 kJ/mol, Unilayer'], ['Thermodynamics', 'ΔH < 0, ΔS < 0, ΔG < 0'], ['Temp Effect', 'Physi ↓; Chemi first ↑ then ↓']],
    summary: 'Surface atoms have unbalanced residual inward forces that attract gas/solute molecules. Physisorption is reversible and nonspecific; chemisorption is specific, irreversible, and requires activation energy.',
    notes: ['Adsorption is ALWAYS exothermic (ΔH < 0) and decreases entropy (ΔS < 0).'],
    tags: ['adsorption', 'physisorption', 'chemisorption', 'freundlich', 'surface chemistry'],
    related: ['c12-pc-zeolite', 'c12-pc-micelle'],
    scene: { simType: 'adsorption' }
  },
  {
    id: 'c12-pc-micelle', title: 'Soap Micelle — 3D Amphiphilic Sphere', formula: 'C₁₇H₃₅COO⁻ Na⁺ (CMC & Kraft T)',
    cls: '12', branch: 'PC', chapter: 'Surface Chemistry', type: 'pc_model',
    stats: [['Type', 'Associated Colloid'], ['Threshold Conc', 'CMC (Critical Micelle Conc.)'], ['Threshold Temp', 'Kraft Temperature (Tk)'], ['Structure', 'Hydrophobic core + Ionic shell']],
    summary: 'Above the CMC and Kraft temperature, soap anions self-assemble into spherical micelles with grease-dissolving hydrocarbon tails tucked inside and water-loving –COO⁻ heads facing outward.',
    notes: ['Typical soap micelle contains ~100 stearate ions.'],
    tags: ['micelle', 'soap', 'cmc', 'kraft temperature', 'colloid', 'surface chemistry'],
    related: ['c12-pc-double-layer'],
    scene: { simType: 'micelle' }
  },
  {
    id: 'c12-pc-double-layer', title: 'Helmholtz Electrical Double Layer & Zeta Potential', formula: 'AgI / I⁻ (Fixed) + K⁺ (Diffused)',
    cls: '12', branch: 'PC', chapter: 'Surface Chemistry', type: 'pc_model',
    stats: [['Zeta Potential', 'Potential across fixed & diffused layers'], ['Hardy-Schulze', 'Higher valency ion coagulates faster'], ['Coagulating Power', 'Al³⁺ > Ba²⁺ > Na⁺ (for −ve sol)'], ['Gold Number', 'Lower = better protective colloid']],
    summary: 'Colloidal particles preferentially adsorb a common ion from solution (fixed layer), attracting counter-ions (diffused layer). The resulting Zeta potential prevents coagulation.',
    notes: ['AgNO₃ added to excess KI gives negatively charged [AgI]I⁻ sol; KI added to excess AgNO₃ gives positively charged [AgI]Ag⁺ sol.'],
    tags: ['zeta potential', 'double layer', 'hardy schulze', 'colloid', 'coagulation'],
    related: ['c12-pc-micelle'],
    scene: { simType: 'double_layer' }
  },
  {
    id: 'c12-pc-zeolite', title: 'Zeolite Shape-Selective Catalyst (ZSM-5)', formula: 'Aluminosilicate Honeycomb Cage',
    cls: '12', branch: 'PC', chapter: 'Surface Chemistry', type: 'pc_model',
    stats: [['Structure', '3D Si–O–Al microporous pores'], ['Key Catalyst', 'ZSM-5 (Alcohols → Gasoline)'], ['Mechanism', 'Pore-size shape selectivity'], ['Water Softening', 'Permutit (Na⁺ ion exchange)']],
    summary: 'Microporous aluminosilicates with honeycomb cavities of molecular dimensions; only reactant/product molecules matching the pore size can enter and exit.',
    notes: ['ZSM-5 dehydrates alcohols directly into high-octane gasoline hydrocarbons.'],
    tags: ['zeolite', 'zsm-5', 'shape selective catalysis', 'surface chemistry'],
    related: ['c12-pc-adsorption', 'c11-ioc-silicate-tetra'],
    scene: { simType: 'zeolite' }
  }
]);
