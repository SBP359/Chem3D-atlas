/* Class 12 — Inorganic Chemistry (IOC) — 34 Interactive 3D Models */
window.CHEM_ATLAS_DATA = (window.CHEM_ATLAS_DATA || []).concat([
  // p-Block Elements (Groups 15, 16, 17, 18)
  {
    id: 'c12-ioc-p4-white', title: 'White Phosphorus (P₄) — Strained Tetrahedron', formula: 'P₄ (60° Angle Strain)',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['Geometry', 'Discrete Tetrahedron'], ['P–P–P Angle', '60° (Severe angle strain)'], ['P–P Bonds', '6 single bonds, 4 lone pairs'], ['Reactivity', 'Catches fire in air (stored in H₂O)']],
    summary: 'Four phosphorus atoms form a strained tetrahedral cage with 60° bond angles, making white phosphorus waxy, toxic, chemiluminescent in the dark, and spontaneously flammable in air.',
    notes: ['Dissolves in boiling NaOH to give PH₃ (phosphine) + NaH₂PO₂ (disproportionation).'],
    tags: ['white phosphorus', 'p4', 'angle strain', 'group 15', 'p-block'],
    related: ['c12-ioc-p4o10-cage', 'c12-ioc-p4o6-cage'],
    scene: { builder: 'p4_tetra', args: [] }
  },
  {
    id: 'c12-ioc-p4-red', title: 'Red Phosphorus — Polymeric P₄ Chain', formula: '(P₄)n',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['Structure', 'Linked P₄ tetrahedra chains'], ['Reactivity', 'Much less reactive than white P'], ['Solubility', 'Insoluble in H₂O and CS₂'], ['Prep', 'Heat white P at 573 K (inert atm)']],
    summary: 'Opening one P–P bond per P₄ unit links tetrahedra into long polymeric chains, relieving angle strain so red phosphorus is odorless, non-poisonous, and does not glow in the dark.',
    notes: ['Black phosphorus is the thermodynamically most stable allotrope of phosphorus.'],
    tags: ['red phosphorus', 'polymer', 'allotrope', 'group 15'],
    related: ['c12-ioc-p4-white'],
    scene: {
      atoms: [['P', -2.2, 0, 0], ['P', -1.2, 0.9, 0.6], ['P', -1.2, -0.9, 0.6], ['P', -0.4, 0, -0.6], ['P', 0.8, 0, 0.6], ['P', 1.8, 0.9, -0.6], ['P', 1.8, -0.9, -0.6], ['P', 2.6, 0, 0.4]],
      bonds: [[0,1,1],[0,2,1],[0,3,1],[1,2,1],[1,3,1],[2,3,1],[3,4,1],[4,5,1],[4,6,1],[5,6,1],[5,7,1],[6,7,1]]
    }
  },
  {
    id: 'c12-ioc-p4o6-cage', title: 'Phosphorus Trioxide Cage (P₄O₆)', formula: 'P₄O₆ (Oxidation State +3)',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['P–O–P Bridges', '6 (Zero P–P bonds!)'], ['P=O Terminal', '0'], ['Lone Pairs on P', '4 (1 per P)'], ['Hydrolysis', 'Gives H₃PO₃ (cold water)']],
    summary: 'Inserting one bridging oxygen atom into each of the six edges of the P₄ tetrahedron yields the adamantane-like P₄O₆ cage with zero P–P bonds.',
    notes: ['Count check: P₄O₆ has 12 P–O single bonds, 6 P–O–P linkages, 0 P=O bonds, and 0 P–P bonds.'],
    tags: ['p4o6', 'phosphorus oxide', 'adamantane cage', 'group 15'],
    related: ['c12-ioc-p4o10-cage', 'c12-ioc-p4-white'],
    scene: { builder: 'p4o_cage', args: [false] }
  },
  {
    id: 'c12-ioc-p4o10-cage', title: 'Phosphorus Pentoxide Cage (P₄O₁₀)', formula: 'P₄O₁₀ (Oxidation State +5)',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['P–O–P Bridges', '6 (12 single P–O bonds)'], ['P=O Terminal', '4 (dπ–pπ double bonds)'], ['Total Bonds', '16 σ + 4 π'], ['Role', 'Powerful Dehydrating Agent']],
    summary: 'Built from P₄O₆ by capping all four phosphorus atoms with terminal P=O double bonds. Dehydrates HNO₃ to N₂O₅ and H₂SO₄ to SO₃.',
    notes: ['Exam favorite: Number of P–O–P linkages = 6; number of P=O bonds = 4; P–P bonds = 0.'],
    tags: ['p4o10', 'dehydrating agent', 'phosphorus oxide', 'group 15'],
    related: ['c12-ioc-p4o6-cage', 'c12-ioc-h3po4'],
    scene: { builder: 'p4o_cage', args: [true] }
  },
  {
    id: 'c12-ioc-h3po4', title: 'Oxoacids of Phosphorus (H₃PO₄, H₃PO₃, H₃PO₂)', formula: 'H₃PO₄ (Tribasic) vs H₃PO₃ (Dibasic) vs H₃PO₂ (Monobasic)',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['H₃PO₄', '1 P=O, 3 P–OH (Basicity = 3)'], ['H₃PO₃', '1 P=O, 2 P–OH, 1 P–H (Basicity = 2)'], ['H₃PO₂', '1 P=O, 1 P–OH, 2 P–H (Basicity = 1)'], ['Reducing Power', 'H₃PO₂ > H₃PO₃ >> H₃PO₄']],
    summary: 'Only hydrogens attached to oxygen (P–OH) are ionizable as H⁺! Hydrogens directly bonded to phosphorus (P–H) are non-ionizable and confer strong reducing power (e.g., reducing AgNO₃ to metallic Ag).',
    notes: ['All phosphorus oxoacids have tetrahedral sp³ P with at least one P=O and one P–OH bond.'],
    tags: ['h3po4', 'h3po3', 'h3po2', 'oxoacids', 'basicity', 'group 15'],
    related: ['c12-ioc-p4o10-cage'],
    scene: {
      atoms: [['P', 0, 0, 0], ['O', 0, 1.5, 0, '=O'], ['O', 1.35, -0.5, 0.5], ['O', -1.2, -0.5, 0.8], ['O', -0.15, -0.5, -1.4], ['H', 2.0, -0.1, 0.9], ['H', -1.8, -0.1, 1.3], ['H', -0.2, -0.1, -2.2]],
      bonds: [[0,1,2],[0,2,1],[0,3,1],[0,4,1],[2,5,1],[3,6,1],[4,7,1]]
    }
  },
  {
    id: 'c12-ioc-hno3', title: 'Nitric Acid (HNO₃) — Planar sp² Oxoacid', formula: 'HO—NO₂',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['Hybridization', 'sp² Planar N'], ['Prep', 'Ostwald Process (NH₃ + O₂/Pt)'], ['Passivates', 'Cr and Al (oxide film)'], ['Aqua Regia', '3 HCl : 1 HNO₃ (dissolves Au, Pt)']],
    summary: 'Planar molecule with two equivalent terminal N–O bonds (121 pm, resonance) and one longer N–OH bond (140.6 pm).',
    notes: ['Dilute HNO₃ + Cu → NO; Conc. HNO₃ + Cu → NO₂; Dilute HNO₃ + Zn → N₂O.'],
    tags: ['hno3', 'nitric acid', 'ostwald', 'aqua regia', 'group 15'],
    related: ['c11-ioc-no3-planar', 'c11-oc-nitration-mech'],
    scene: {
      atoms: [['N', 0, 0, 0], ['O', 1.25, 0.75, 0], ['O', 1.25, -0.75, 0], ['O', -1.4, 0, 0], ['H', -1.9, 0.85, 0]],
      bonds: [[0,1,1.5],[0,2,1.5],[0,3,1],[3,4,1]]
    }
  },
  {
    id: 'c12-ioc-s8-crown', title: 'Rhombic / Monoclinic Sulfur (S₈ Crown Ring)', formula: 'S₈ (Puckered Ring)',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['Shape', 'Puckered 8-membered Crown'], ['S–S–S Angle', '107° (sp³ S)'], ['Transition Temp', '369 K (α-Rhombic ⇌ β-Monoclinic)'], ['At 1000 K', 'S₂ gas (Paramagnetic like O₂!)']],
    summary: 'Eight sulfur atoms link into a crown-shaped puckered ring. Both α-rhombic (stable < 369 K) and β-monoclinic (> 369 K) consist of S₈ rings packed differently.',
    notes: ['High-yield trap: At ~1000 K, S₂ is the dominant species and is PARAMAGNETIC (two unpaired electrons in π* orbitals, just like O₂).'],
    tags: ['s8', 'crown sulfur', 'allotrope', 'paramagnetic s2', 'group 16'],
    related: ['c11-ioc-mo-o2', 'c12-ioc-h2so4'],
    scene: { builder: 's8_ring', args: [] }
  },
  {
    id: 'c12-ioc-h2so4', title: 'Sulfuric Acid (H₂SO₄) — Contact Process', formula: '(HO)₂SO₂',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['Hybridization', 'sp³ Tetrahedral S'], ['Catalyst', 'V₂O₅ (Contact Process)'], ['S=O Bonds', '2 (dπ–pπ)'], ['Properties', 'Strong dehydrating & oxidizing']],
    summary: 'Tetrahedral sulfur bonded to two terminal =O and two –OH groups. Extensive intermolecular H-bonding makes concentrated H₂SO₄ dense and viscous.',
    notes: ['Charring of sugar: C₁₂H₂₂O₁₁ —(conc. H₂SO₄)→ 12C + 11H₂O.'],
    tags: ['h2so4', 'sulfuric acid', 'contact process', 'group 16'],
    related: ['c12-ioc-marshalls-acid', 'c12-ioc-oleum'],
    scene: {
      atoms: [['S', 0, 0, 0], ['O', 0, 1.25, 0.9], ['O', 0, 1.25, -0.9], ['O', 1.3, -0.9, 0], ['O', -1.3, -0.9, 0], ['H', 2.0, -0.4, 0], ['H', -2.0, -0.4, 0]],
      bonds: [[0,1,2],[0,2,2],[0,3,1],[0,4,1],[3,5,1],[4,6,1]]
    }
  },
  {
    id: 'c12-ioc-marshalls-acid', title: 'Marshall’s Acid (H₂S₂O₈) — Peroxo Linkage', formula: 'HO₃S—O—O—SO₃H',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['S Oxidation State', '+6 (NOT +7!)'], ['Key Bond', 'One —O—O— Peroxo bridge'], ['S–S Bond', '0'], ['Hydrolysis', 'Yields H₂O₂ + 2 H₂SO₄']],
    summary: 'Peroxodisulfuric acid links two –SO₃H tetrahedra via a central –O–O– peroxide bridge. Counting O as −2 naively gives +7 (impossible for Group 16 S), proving the peroxide bond.',
    notes: ['Exam favorite: Maximum oxidation state of S is +6. Two peroxide oxygens have oxidation state −1 each.'],
    tags: ['marshalls acid', 'h2s2o8', 'peroxo', 'oxidation state', 'group 16'],
    related: ['c12-ioc-caros-acid', 'c12-ioc-oleum'],
    scene: {
      atoms: [['S', -1.8, 0, 0], ['O', -0.65, 0.35, 0], ['O', 0.65, -0.35, 0], ['S', 1.8, 0, 0], ['O', -2.2, 1.2, 0.6], ['O', -2.2, -1.2, 0.6], ['O', -2.4, 0, -1.2], ['O', 2.2, 1.2, -0.6], ['O', 2.2, -1.2, -0.6], ['O', 2.4, 0, 1.2]],
      bonds: [[0,1,1],[1,2,1],[2,3,1],[0,4,2],[0,5,2],[0,6,1],[3,7,2],[3,8,2],[3,9,1]]
    }
  },
  {
    id: 'c12-ioc-caros-acid', title: 'Caro’s Acid (H₂SO₅) — Peroxomonosulfuric Acid', formula: 'HO—SO₂—O—OH',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['S Oxidation State', '+6 (NOT +8!)'], ['Peroxo Bond', 'One —O—O—H group'], ['Basicity', 'Dibasic (2 OH)'], ['Name', 'Peroxomonosulfuric acid']],
    summary: 'Contains one –O–O–H peroxo linkage directly attached to tetrahedral S(+6), making it a powerful oxidizer.',
    notes: ['Naive calculation gives S = +8; actual oxidation state is +6 with two −1 peroxo oxygens.'],
    tags: ['caros acid', 'h2so5', 'peroxo', 'oxidation state', 'group 16'],
    related: ['c12-ioc-marshalls-acid', 'c12-ioc-h2so4'],
    scene: {
      atoms: [['S', -0.6, 0, 0], ['O', -0.6, 1.35, 0.5], ['O', -0.6, -1.35, 0.5], ['O', -1.9, 0, -0.6], ['H', -2.6, 0.6, -0.6], ['O', 0.75, 0, -0.4], ['O', 1.95, 0.5, 0.2], ['H', 2.55, -0.2, 0.5]],
      bonds: [[0,1,2],[0,2,2],[0,3,1],[3,4,1],[0,5,1],[5,6,1],[6,7,1]]
    }
  },
  {
    id: 'c12-ioc-oleum', title: 'Oleum / Pyrosulfuric Acid (H₂S₂O₇)', formula: 'HO₃S—O—SO₃H',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['Bridge', 'One S—O—S linkage'], ['S Oxidation State', '+6'], ['Contact Process', 'SO₃ + H₂SO₄ → H₂S₂O₇'], ['S=O Bonds', '4']],
    summary: 'Fuming sulfuric acid formed by absorbing SO₃ in concentrated H₂SO₄ during the Contact Process, featuring a single oxygen bridge between two tetrahedral sulfur atoms.',
    notes: ['No S–S bond and no O–O peroxo bond (unlike Marshall’s acid).'],
    tags: ['oleum', 'h2s2o7', 'pyrosulfuric acid', 'contact process', 'group 16'],
    related: ['c12-ioc-h2so4', 'c12-ioc-marshalls-acid'],
    scene: {
      atoms: [['S', -1.4, 0, 0], ['O', 0, 0.65, 0], ['S', 1.4, 0, 0], ['O', -1.8, 1.1, 0.8], ['O', -1.8, -1.1, 0.8], ['O', -2.1, 0, -1.1], ['O', 1.8, 1.1, -0.8], ['O', 1.8, -1.1, -0.8], ['O', 2.1, 0, 1.1]],
      bonds: [[0,1,1],[1,2,1],[0,3,2],[0,4,2],[0,5,1],[2,6,2],[2,7,2],[2,8,1]]
    }
  },
  {
    id: 'c12-ioc-so3-trimer', title: 'SO₃ Planar Monomer & Cyclic Trimer (S₃O₉)', formula: 'S₃O₉ (Solid α-SO₃)',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['Monomer SO₃', 'sp² Trigonal Planar (0 D)'], ['Trimer S₃O₉', 'sp³ S, 6-membered S–O ring'], ['S–O–S Bridges', '3 in S₃O₉'], ['S=O Terminal', '6 in S₃O₉']],
    summary: 'Gas-phase SO₃ is trigonal planar (sp²) with one pπ–pπ and two dπ–pπ bonds; in the solid state it cyclizes into the puckered S₃O₉ trimer ring with zero S–S bonds.',
    notes: ['Exam trap: S₃O₉ has 3 S–O–S bridges, 6 terminal S=O bonds, and ZERO S–S bonds.'],
    tags: ['so3', 's3o9', 'trimer', 'group 16', 'p-block'],
    related: ['c12-ioc-oleum', 'c11-ioc-so2-bent'],
    scene: {
      atoms: [['S', 1.4, 0, 0], ['O', 0.7, 1.2, 0], ['S', -0.7, 1.2, 0], ['O', -1.4, 0, 0], ['S', -0.7, -1.2, 0], ['O', 0.7, -1.2, 0], ['O', 2.2, 0, 0.9], ['O', 2.2, 0, -0.9], ['O', -1.1, 2.0, 0.9], ['O', -1.1, 2.0, -0.9], ['O', -1.1, -2.0, 0.9], ['O', -1.1, -2.0, -0.9]],
      bonds: [[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[0,6,2],[0,7,2],[2,8,2],[2,9,2],[4,10,2],[4,11,2]]
    }
  },
  {
    id: 'c12-ioc-icl4-sqplanar', title: 'Tetrachloroiodate Ion (ICl₄⁻) — Square Planar', formula: 'ICl₄⁻ (sp³d², 2 LP)',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['Hybridization', 'sp³d²'], ['Shape', 'Square Planar'], ['Lone Pairs', '2 (Axial trans)'], ['Isoelectronic With', 'XeF₄']],
    summary: 'Polyhalide anion with four equatorial I–Cl bonds and two trans lone pairs above and below the plane.',
    notes: ['All interhalogens (XX′, XX′₃, XX′₅, XX′₇) are covalent, diamagnetic, and more reactive than X₂ (except F₂).'],
    tags: ['icl4-', 'interhalogen', 'square planar', 'group 17'],
    related: ['c11-ioc-xef4-sqplanar', 'c11-ioc-clf3-tshaped'],
    scene: { builder: 'vsepr', args: ['I', 'Cl', 'square_planar'] }
  },
  {
    id: 'c12-ioc-xeo3', title: 'Xenon Trioxide (XeO₃) — Pyramidal', formula: 'XeO₃ (sp³, 1 LP)',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['Hybridization', 'sp³'], ['Shape', 'Trigonal Pyramidal'], ['Bonding', '3 σ + 3 dπ–pπ'], ['Property', 'Colorless explosive solid']],
    summary: 'Product of complete hydrolysis of XeF₄ or XeF₆. Contains three Xe=O double bonds and one lone pair on Xe.',
    notes: ['XeF₆ + 3H₂O → XeO₃ + 6HF.'],
    tags: ['xeo3', 'xenon', 'noble gas', 'pyramidal', 'group 18'],
    related: ['c12-ioc-xeof4', 'c12-ioc-xeo4'],
    scene: { builder: 'vsepr', args: ['Xe', 'O', 'trigonal_pyramidal', { order: 2, angle: 103 }] }
  },
  {
    id: 'c12-ioc-xeof4', title: 'Xenon Oxytetrafluoride (XeOF₄) — Square Pyramidal', formula: 'XeOF₄ (sp³d², 1 LP)',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['Hybridization', 'sp³d²'], ['Shape', 'Square Pyramidal'], ['Lone Pairs', '1 (Opposite Xe=O)'], ['Prep', 'XeF₆ + H₂O → XeOF₄ + 2HF']],
    summary: 'Partial hydrolysis of XeF₆ gives colorless volatile liquid XeOF₄ with four basal fluorines, one apical double-bonded oxygen, and one trans lone pair.',
    notes: ['Isostructural with BrF₅ and IF₅.'],
    tags: ['xeof4', 'xenon', 'square pyramidal', 'group 18'],
    related: ['c12-ioc-xeo3', 'c11-ioc-brf5-sqpyr'],
    scene: { builder: 'vsepr', args: ['Xe', ['O','F','F','F','F'], 'square_pyramidal'] }
  },
  {
    id: 'c12-ioc-xeo4', title: 'Xenon Tetroxide (XeO₄) — Tetrahedral', formula: 'XeO₄ (sp³, 0 LP)',
    cls: '12', branch: 'IOC', chapter: 'p-Block (Groups 15–18)', type: 'molecule',
    stats: [['Hybridization', 'sp³'], ['Shape', 'Regular Tetrahedral'], ['Xe Oxidation State', '+8 (Max for Xe)'], ['π Bonds', '4 dπ–pπ']],
    summary: 'All eight valence electrons of xenon participate in four equivalent Xe=O double bonds in a symmetric tetrahedral arrangement.',
    notes: ['Zero lone pairs on Xe; dipole moment = 0 D.'],
    tags: ['xeo4', 'xenon', 'tetrahedral', 'group 18'],
    related: ['c12-ioc-xeo3', 'c12-ioc-xeof4'],
    scene: { builder: 'vsepr', args: ['Xe', 'O', 'tetrahedral', { order: 2 }] }
  },

  // Chapter 4: d- and f-Block Elements
  {
    id: 'c12-ioc-mno4', title: 'Permanganate Ion (MnO₄⁻) — d³s Tetrahedral', formula: 'MnO₄⁻ (Mn +7, d⁰)',
    cls: '12', branch: 'IOC', chapter: 'd- and f-Block Elements', type: 'molecule',
    stats: [['Geometry', 'Tetrahedral (d³s)'], ['d-Electrons', '3d⁰ (Diamagnetic)'], ['Intense Purple Color', 'Ligand → Metal Charge Transfer'], ['n-Factor', 'Acid: 5, Neutral: 3, Base: 1']],
    summary: 'Even though Mn(+7) has zero d-electrons (no d–d transitions possible!), KMnO₄ is intensely purple due to O(2p) → Mn(3d) Ligand-to-Metal Charge Transfer (LMCT).',
    notes: ['In acidic medium: MnO₄⁻ (+7) → Mn²⁺ (+2, colorless, n=5); in neutral/faintly alkaline: → MnO₂ (+4, brown, n=3).'],
    tags: ['kmno4', 'permanganate', 'lmct', 'charge transfer', 'd-block'],
    related: ['c12-ioc-cr2o7', 'c12-ioc-cro4'],
    scene: { builder: 'vsepr', args: ['Mn', 'O', 'tetrahedral', { order: 1.5 }], polyhedron: true }
  },
  {
    id: 'c12-ioc-cr2o7', title: 'Dichromate Ion (Cr₂O₇²⁻) — Cr–O–Cr Bridge', formula: 'Cr₂O₇²⁻ (Orange, Cr +6)',
    cls: '12', branch: 'IOC', chapter: 'd- and f-Block Elements', type: 'molecule',
    stats: [['Geometry', '2 corner-sharing Tetrahedra'], ['Cr–O–Cr Angle', '126°'], ['Bond Lengths', '6 Terminal (163 pm) < 2 Bridge (179 pm)'], ['pH Equilibrium', 'Acid → Orange Cr₂O₇²⁻; Base → Yellow CrO₄²⁻']],
    summary: 'Two tetrahedral CrO₄ units share a single bridging oxygen atom. Six terminal Cr–O bonds are equivalent by resonance (163 pm), while the two bridging Cr–O bonds are longer (179 pm).',
    notes: ['Color (orange) arises from LMCT (Cr⁶⁺ is d⁰, diamagnetic).', 'Used in chromyl chloride test (CrO₂Cl₂ red vapors) for Cl⁻ ions!'],
    tags: ['dichromate', 'k2cr2o7', 'cr2o7', 'lmct', 'd-block'],
    related: ['c12-ioc-cro4', 'c12-ioc-mno4'],
    scene: {
      atoms: [['Cr', -1.45, 0, 0], ['O', 0, 0.72, 0, 'O(bridge)'], ['Cr', 1.45, 0, 0], ['O', -1.9, 1.0, 0.9], ['O', -1.9, -1.0, 0.9], ['O', -2.1, 0, -1.1], ['O', 1.9, 1.0, -0.9], ['O', 1.9, -1.0, -0.9], ['O', 2.1, 0, 1.1]],
      bonds: [[0,1,1],[1,2,1],[0,3,1.5],[0,4,1.5],[0,5,1.5],[2,6,1.5],[2,7,1.5],[2,8,1.5]]
    }
  },
  {
    id: 'c12-ioc-cro4', title: 'Chromate Ion (CrO₄²⁻) — Yellow Tetrahedral', formula: 'CrO₄²⁻ (Cr +6, d⁰)',
    cls: '12', branch: 'IOC', chapter: 'd- and f-Block Elements', type: 'molecule',
    stats: [['Geometry', 'Regular Tetrahedral'], ['Color', 'Bright Yellow (LMCT)'], ['Stable In', 'Alkaline Medium (OH⁻)'], ['Bond Order', '1.5 (All 4 Cr–O equal)']],
    summary: 'In basic solution, orange dichromate converts reversibly to yellow tetrahedral chromate (Cr₂O₇²⁻ + 2OH⁻ ⇌ 2CrO₄²⁻ + H₂O).',
    notes: ['Cr oxidation state stays +6 in BOTH chromate and dichromate (it is an acid-base equilibrium, NOT redox!).'],
    tags: ['chromate', 'cro4', 'yellow', 'd-block'],
    related: ['c12-ioc-cr2o7', 'c12-ioc-cro5-butterfly'],
    scene: { builder: 'vsepr', args: ['Cr', 'O', 'tetrahedral', { order: 1.5 }], polyhedron: true }
  },
  {
    id: 'c12-ioc-cro5-butterfly', title: 'Chromium Pentoxide (CrO₅) — Butterfly Peroxide', formula: 'CrO(O₂)₂ (Deep Blue)',
    cls: '12', branch: 'IOC', chapter: 'd- and f-Block Elements', type: 'molecule',
    stats: [['Cr Oxidation State', '+6 (NOT +10!)'], ['Structure', 'Pentagonal Pyramidal Butterfly'], ['Peroxo Linkages', '2 (Four O at −1, One =O at −2)'], ['Test', 'Confirmatory test for H₂O₂ / Cr₂O₇²⁻']],
    summary: 'Acidified K₂Cr₂O₇ reacts with H₂O₂ in ether to produce deep blue CrO₅, featuring one apical Cr=O and two side-on peroxo (O–O) butterfly wings.',
    notes: ['Classic JEE/NEET oxidation-state trap: Cr is +6, never +10!'],
    tags: ['cro5', 'butterfly structure', 'peroxide', 'oxidation state', 'd-block'],
    related: ['c12-ioc-cr2o7', 'c11-pc-h2o2-disprop'],
    scene: {
      atoms: [['Cr', 0, 0, 0], ['O', 0, 1.55, 0, '=O (−2)'], ['O', -1.45, -0.35, 0.72, 'O(−1)'], ['O', -1.45, -0.35, -0.72, 'O(−1)'], ['O', 1.45, -0.35, 0.72, 'O(−1)'], ['O', 1.45, -0.35, -0.72, 'O(−1)']],
      bonds: [[0,1,2],[0,2,1],[0,3,1],[2,3,1],[0,4,1],[0,5,1],[4,5,1]]
    }
  },
  {
    id: 'c12-ioc-lanthanoid-contraction', title: 'Lanthanoid Contraction (3D Radius Drop)', formula: 'La³⁺ (106 pm) → Lu³⁺ (85 pm)',
    cls: '12', branch: 'IOC', chapter: 'd- and f-Block Elements', type: 'pc_model',
    stats: [['Cause', 'Poor shielding by 4f electrons'], ['Consequence 1', 'Zr (160 pm) ≈ Hf (159 pm)'], ['Consequence 2', 'Basicity La(OH)₃ > Lu(OH)₃'], ['Common Ox State', '+3 (Ce⁴⁺ oxidizer, Eu²⁺ reducer)']],
    summary: 'Steady decrease in atomic and ionic radii across the 4f series (La to Lu) caused by imperfect mutual shielding of 4f orbitals as nuclear charge increases by +1 per step.',
    notes: ['Makes 4d and 5d transition pairs (Zr/Hf, Nb/Ta, Mo/W) almost identical in size and extremely hard to separate.', 'Actinoid contraction is even GREATER because 5f shields worse than 4f.'],
    tags: ['lanthanoid contraction', 'f-block', '4f', 'zr hf', 'shielding'],
    related: ['c11-pc-4fz3-orbital', 'c11-ioc-shielding'],
    scene: { simType: 'lanthanoid_3d', sizes: [1.32, 1.22, 1.12, 1.02, 0.92, 0.82], labels: ['La³⁺', 'Ce³⁺', 'Nd³⁺', 'Gd³⁺', 'Ho³⁺', 'Lu³⁺'] }
  },
  {
    id: 'c12-ioc-interstitial-steel', title: 'Interstitial Compound (Fe–C Steel Lattice)', formula: 'TiC, Mn₄N, Fe₃H, Steel',
    cls: '12', branch: 'IOC', chapter: 'd- and f-Block Elements', type: 'lattice',
    stats: [['Guest Atoms', 'Small H, B, C, N in metal voids'], ['Stoichiometry', 'Non-stoichiometric'], ['Melting Point', 'Higher than pure metal'], ['Conductivity', 'Retains metallic conductivity']],
    summary: 'Small non-metal atoms (H, C, N) slip into octahedral/tetrahedral voids of transition metal lattices, locking slip planes to create extreme hardness and high melting points.',
    notes: ['Chemically inert compared to pure metals while preserving metallic luster and conductivity.'],
    tags: ['interstitial compound', 'steel', 'd-block', 'voids'],
    related: ['c12-pc-oct-void'],
    scene: { latticeType: 'steel' }
  },

  // Chapter 5: Coordination Compounds (12 Models)
  {
    id: 'c12-ioc-co-nh3-6', title: 'Hexaamminecobalt(III) [Co(NH₃)₆]³⁺ — Inner Orbital', formula: '[Co(NH₃)₆]³⁺ (d²sp³, Low Spin)',
    cls: '12', branch: 'IOC', chapter: 'Coordination Compounds', type: 'complex',
    stats: [['Hybridization', 'd²sp³ (Inner Orbital)'], ['Config (Co³⁺ d⁶)', 't₂g⁶ eg⁰ (Paired)'], ['Magnetism', 'Diamagnetic (μ = 0 BM)'], ['Ligand Strength', 'NH₃ strong-field for Co³⁺']],
    summary: 'Strong-field NH₃ forces all six 3d electrons of Co³⁺ to pair in t₂g, freeing two inner 3d orbitals for d²sp³ octahedral bonding.',
    notes: ['Contrast with [CoF₆]³⁻: weak-field F⁻ leaves 4 unpaired electrons (t₂g⁴ eg², sp³d² outer-orbital, paramagnetic, μ = 4.9 BM).'],
    tags: ['coordination', 'd2sp3', 'inner orbital', 'low spin', 'octahedral'],
    related: ['c12-ioc-cft-octahedral', 'c12-ioc-ni-cn-4'],
    scene: { builder: 'vsepr', args: ['Co', 'N', 'octahedral', { order: 4 }], polyhedron: true }
  },
  {
    id: 'c12-ioc-ni-cl-4', title: 'Tetrachloridonickelate(II) [NiCl₄]²⁻ — Tetrahedral', formula: '[NiCl₄]²⁻ (sp³, Paramagnetic)',
    cls: '12', branch: 'IOC', chapter: 'Coordination Compounds', type: 'complex',
    stats: [['Hybridization', 'sp³ (Tetrahedral)'], ['Config (Ni²⁺ d⁸)', '2 Unpaired e⁻'], ['Magnetic Moment', 'μ = √8 = 2.83 BM'], ['Ligand', 'Cl⁻ (Weak field)']],
    summary: 'Weak-field Cl⁻ cannot pair the two unpaired 3d electrons of Ni²⁺ (3d⁸), so the complex adopts sp³ tetrahedral geometry and is paramagnetic.',
    notes: ['Classic NCERT contrast: [NiCl₄]²⁻ is tetrahedral & paramagnetic, while [Ni(CN)₄]²⁻ is square planar & diamagnetic!'],
    tags: ['nicl4', 'tetrahedral', 'sp3', 'paramagnetic', 'coordination'],
    related: ['c12-ioc-ni-cn-4', 'c12-ioc-cft-tetrahedral'],
    scene: { builder: 'vsepr', args: ['Ni', 'Cl', 'tetrahedral', { order: 4 }], polyhedron: true }
  },
  {
    id: 'c12-ioc-ni-cn-4', title: 'Tetracyanidonickelate(II) [Ni(CN)₄]²⁻ — Square Planar', formula: '[Ni(CN)₄]²⁻ (dsp², Diamagnetic)',
    cls: '12', branch: 'IOC', chapter: 'Coordination Compounds', type: 'complex',
    stats: [['Hybridization', 'dsp² (Square Planar)'], ['Config (Ni²⁺ d⁸)', '0 Unpaired e⁻ (Paired)'], ['Magnetic Moment', '0 BM (Diamagnetic)'], ['Ligand', 'CN⁻ (Strong field)']],
    summary: 'Strong-field CN⁻ forces the two unpaired electrons in 3d⁸ to pair up, vacating the 3dx²−y² orbital for dsp² square planar coordination.',
    notes: ['Also compare [Ni(CO)₄]: Ni is 0 oxidation state (3d¹⁰), sp³ tetrahedral, and diamagnetic!'],
    tags: ['nicn4', 'square planar', 'dsp2', 'diamagnetic', 'coordination'],
    related: ['c12-ioc-ni-cl-4', 'c12-ioc-cisplatin'],
    scene: { builder: 'vsepr', args: ['Ni', 'C', 'square_planar', { order: 4 }] }
  },
  {
    id: 'c12-ioc-cisplatin', title: 'Cisplatin vs Transplatin — Geometrical Isomers', formula: 'cis-[Pt(NH₃)₂Cl₂] (Anti-Cancer)',
    cls: '12', branch: 'IOC', chapter: 'Coordination Compounds', type: 'complex',
    stats: [['Geometry', 'Square Planar (dsp²)'], ['Cis Isomer', 'Adjacent Cl (90°), Polar, Active'], ['Trans Isomer', 'Opposite Cl (180°), Nonpolar, Inactive'], ['Medical Use', 'Chemotherapy (binds DNA)']],
    summary: 'In cis-[Pt(NH₃)₂Cl₂], identical ligands sit 90° apart so it can cross-link adjacent guanine bases on DNA to halt tumor growth; the trans isomer cannot.',
    notes: ['Tetrahedral complexes [MA₂B₂] do NOT show cis–trans geometrical isomerism because all positions are equivalent (109.5°).'],
    tags: ['cisplatin', 'geometrical isomerism', 'square planar', 'anticancer', 'coordination'],
    related: ['c12-ioc-fac-mer', 'c12-ioc-co-en-3'],
    scene: {
      atoms: [['Pt', 0, 0, 0], ['Cl', 1.65, 0, 0, 'Cl (cis)'], ['Cl', 0, 0, 1.65, 'Cl (cis)'], ['N', -1.65, 0, 0, 'NH₃'], ['N', 0, 0, -1.65, 'NH₃']],
      bonds: [[0,1,4],[0,2,4],[0,3,4],[0,4,4]]
    }
  },
  {
    id: 'c12-ioc-fac-mer', title: 'fac- & mer-[Co(NH₃)₃(NO₂)₃] — Octahedral Isomers', formula: '[MA₃B₃] Facial / Meridional',
    cls: '12', branch: 'IOC', chapter: 'Coordination Compounds', type: 'complex',
    stats: [['Type', 'Geometrical Isomerism (MA₃B₃)'], ['fac (Facial)', '3 identical ligands on 1 triangular face (all 90°)'], ['mer (Meridional)', '3 identical ligands around meridian (includes 180°)'], ['Optical Activity', 'Both optically inactive']],
    summary: 'In [MA₃B₃] octahedral complexes, placing three identical ligands at 90° to each other forms one triangular octahedral face (fac); placing two at 180° forms a meridian (mer).',
    notes: ['Only MA₃B₃ type octahedral complexes exhibit fac–mer isomerism.'],
    tags: ['fac', 'mer', 'geometrical isomerism', 'octahedral', 'coordination'],
    related: ['c12-ioc-cisplatin', 'c12-ioc-co-en-3'],
    scene: {
      atoms: [['Co', 0, 0, 0], ['N', 1.7, 0, 0, 'NH₃ (fac)'], ['N', 0, 1.7, 0, 'NH₃ (fac)'], ['N', 0, 0, 1.7, 'NH₃ (fac)'], ['O', -1.7, 0, 0, 'NO₂'], ['O', 0, -1.7, 0, 'NO₂'], ['O', 0, 0, -1.7, 'NO₂']],
      bonds: [[0,1,4],[0,2,4],[0,3,4],[0,4,4],[0,5,4],[0,6,4]], polyhedron: true
    }
  },
  {
    id: 'c12-ioc-co-en-3', title: 'Optical Isomerism: Δ/Λ-[Co(en)₃]³⁺ (Propeller)', formula: '[Co(H₂NCH₂CH₂NH₂)₃]³⁺',
    cls: '12', branch: 'IOC', chapter: 'Coordination Compounds', type: 'complex',
    stats: [['Ligand', 'en (Bidentate Chelate)'], ['Chirality', 'No plane/center of symmetry'], ['Isomers', 'd (Δ) & l (Λ) Enantiomers'], ['Chelate Effect', 'High thermodynamic stability (ΔS > 0)']],
    summary: 'Three bidentate ethylenediamine (en) chelate rings wrap around octahedral Co³⁺ like a 3-bladed propeller, creating non-superimposable left- and right-handed optical isomers.',
    notes: ['In [CoCl₂(en)₂]⁺, ONLY the cis-isomer is optically active; the trans-isomer has a plane of symmetry and is optically inactive!'],
    tags: ['optical isomerism', 'chelate', 'en', 'enantiomer', 'coordination'],
    related: ['c12-ioc-edta-chelate', 'c12-ioc-fac-mer'],
    scene: {
      atoms: [
        ['Co', 0, 0, 0],
        ['N', 1.6, 0, 0], ['N', 0, 1.6, 0], ['C', 1.4, 1.1, 0.45], ['C', 0.9, 1.4, -0.45],
        ['N', -1.6, 0, 0], ['N', 0, 0, 1.6], ['C', -1.2, 0.45, 1.2], ['C', -0.9, -0.45, 1.4],
        ['N', 0, -1.6, 0], ['N', 0, 0, -1.6], ['C', 0.45, -1.2, -1.2], ['C', -0.45, -1.4, -0.9]
      ],
      bonds: [[0,1,4],[0,2,4],[1,3,1],[3,4,1],[4,2,1],[0,5,4],[0,6,4],[5,7,1],[7,8,1],[8,6,1],[0,9,4],[0,10,4],[9,11,1],[11,12,1],[12,10,1]]
    }
  },
  {
    id: 'c12-ioc-edta-chelate', title: '[Ca(EDTA)]²⁻ — Hexadentate Chelate Complex', formula: '[Ca(EDTA)]²⁻ (6 Donor Atoms)',
    cls: '12', branch: 'IOC', chapter: 'Coordination Compounds', type: 'complex',
    stats: [['Denticity', 'Hexadentate (2 N + 4 COO⁻)'], ['Chelate Rings', '5 five-membered rings'], ['Application', 'Water hardness estimation & Pb poisoning'], ['Stability', 'Huge entropic Chelate Effect']],
    summary: 'A single EDTA⁴⁻ ligand wraps completely around a metal ion using two nitrogen and four carboxylate oxygen donor atoms, forming five stable 5-membered chelate rings.',
    notes: ['Used in medicine to treat lead poisoning (Ca-EDTA exchanges Ca²⁺ for toxic Pb²⁺).'],
    tags: ['edta', 'hexadentate', 'chelate', 'water hardness', 'coordination'],
    related: ['c12-ioc-co-en-3'],
    scene: { builder: 'vsepr', args: ['Ca', ['N','N','O','O','O','O'], 'octahedral', { order: 4 }], polyhedron: true }
  },
  {
    id: 'c12-ioc-cft-octahedral', title: 'Crystal Field Splitting — Octahedral (Δo)', formula: 't₂g (−0.4 Δo) vs eg (+0.6 Δo)',
    cls: '12', branch: 'IOC', chapter: 'Coordination Compounds', type: 'orbital',
    stats: [['Higher Set', 'eg (dx²−y², dz²) — axial clash'], ['Lower Set', 't₂g (dxy, dyz, dxz) — between axes'], ['Strong Field', 'Δo > P ⇒ Low Spin (CN⁻, CO)'], ['Weak Field', 'Δo < P ⇒ High Spin (I⁻, Br⁻, F⁻)']],
    summary: 'Six axial ligands repel the axial eg orbitals strongly and raise their energy by +0.6 Δo, while lowering the inter-axial t₂g orbitals by −0.4 Δo to conserve the barycenter.',
    notes: ['Spectrochemical series (weak → strong): I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CN⁻ < CO.', 'Color absorbed (λ) is inversely proportional to Δo!'],
    tags: ['cft', 'crystal field theory', 'octahedral', 't2g', 'eg', 'spectrochemical'],
    related: ['c12-ioc-cft-tetrahedral', 'c11-pc-3dx2y2-orbital'],
    scene: { orbitalType: 'cft_oct' }
  },
  {
    id: 'c12-ioc-cft-tetrahedral', title: 'Crystal Field Splitting — Tetrahedral (Δt)', formula: 'Δt = (4/9) Δo',
    cls: '12', branch: 'IOC', chapter: 'Coordination Compounds', type: 'orbital',
    stats: [['Inverted Order', 't₂ (+0.4 Δt) > e (−0.6 Δt)'], ['Magnitude', 'Δt ≈ 4/9 Δo (Always small)'], ['Spin State', 'Almost ALWAYS High Spin'], ['Reason', 'Only 4 ligands, none directly on axes']],
    summary: 'Four tetrahedral ligands approach closer to the inter-axial t₂ orbitals than the axial e orbitals, inverting the octahedral splitting order with a much smaller gap (4/9 Δo).',
    notes: ['Because Δt is almost always smaller than pairing energy P, low-spin tetrahedral complexes are rarely observed.'],
    tags: ['cft', 'tetrahedral', 'crystal field', 'high spin', 'coordination'],
    related: ['c12-ioc-cft-octahedral', 'c12-ioc-ni-cl-4'],
    scene: { orbitalType: 'cft_tet' }
  },
  {
    id: 'c12-ioc-jahn-teller', title: 'Jahn–Teller Distortion in [Cu(H₂O)₆]²⁺', formula: '[Cu(H₂O)₆]²⁺ (d⁹, z-out)',
    cls: '12', branch: 'IOC', chapter: 'Coordination Compounds', type: 'complex',
    stats: [['Config (Cu²⁺ d⁹)', 't₂g⁶ eg³ (Unsymmetrical eg!)'], ['Distortion', '2 Axial bonds LONGER than 4 Eq'], ['Color', 'Pale Blue'], ['Also Seen In', 'High-spin d⁴ (Cr²⁺, Mn³⁺)']],
    summary: 'Asymmetric occupancy of the eg orbitals (dz² filled with 2 e⁻, dx²−y² with 1 e⁻) shields axial ligands more strongly, elongating the two axial Cu–O bonds along the z-axis.',
    notes: ['Strong Jahn-Teller distortion occurs whenever eg is unevenly filled (d⁹, high-spin d⁴, low-spin d⁷).'],
    tags: ['jahn teller', 'copper', 'd9', 'octahedral distortion', 'coordination'],
    related: ['c12-ioc-cft-octahedral', 'c11-pc-3dz2-orbital'],
    scene: {
      atoms: [['Cu', 0, 0, 0], ['O', 1.5, 0, 0], ['O', -1.5, 0, 0], ['O', 0, 0, 1.5], ['O', 0, 0, -1.5], ['O', 0, 2.35, 0, 'Axial (Long)'], ['O', 0, -2.35, 0, 'Axial (Long)']],
      bonds: [[0,1,4],[0,2,4],[0,3,4],[0,4,4],[0,5,0.5],[0,6,0.5]], polyhedron: true
    }
  },
  {
    id: 'c12-ioc-metal-carbonyl', title: 'Metal Carbonyls & Synergic Bonding (Cr(CO)₆ / Fe(CO)₅)', formula: 'M ⇄ C≡O (σ-donor + π-acceptor)',
    cls: '12', branch: 'IOC', chapter: 'Coordination Compounds', type: 'complex',
    stats: [['Geometries', 'Ni(CO)₄ Td; Fe(CO)₅ TBP; Cr(CO)₆ Oct'], ['Synergic Bond', 'CO→M (σ) + M(dπ)→CO(π*)'], ['Bond Length Effect', 'M–C shortens; C–O lengthens!'], ['EAN Rule', 'All obey 18-electron rule']],
    summary: 'CO donates a lone pair from carbon into a vacant metal orbital (σ bond), while filled metal d-orbitals back-donate into vacant π* orbitals of CO—mutually strengthening the M–C bond.',
    notes: ['More negative charge on metal (e.g., [V(CO)₆]⁻ vs [Mn(CO)₆]⁺) ⇒ stronger π-back-bonding ⇒ stronger M–C and WEAKER/LONGER C–O bond!'],
    tags: ['metal carbonyl', 'synergic bonding', 'back bonding', 'fe(co)5', 'cr(co)6'],
    related: ['c11-ioc-co-triple', 'c11-ioc-mo-pi-star'],
    scene: {
      atoms: [['Cr', 0, 0, 0], ['C', 1.5, 0, 0], ['O', 2.6, 0, 0], ['C', -1.5, 0, 0], ['O', -2.6, 0, 0], ['C', 0, 1.5, 0], ['O', 0, 2.6, 0], ['C', 0, -1.5, 0], ['O', 0, -2.6, 0], ['C', 0, 0, 1.5], ['O', 0, 0, 2.6], ['C', 0, 0, -1.5], ['O', 0, 0, -2.6]],
      bonds: [[0,1,4],[1,2,3],[0,3,4],[3,4,3],[0,5,4],[5,6,3],[0,7,4],[7,8,3],[0,9,4],[9,10,3],[0,11,4],[11,12,3]]
    }
  },
  {
    id: 'c12-ioc-ferrocene', title: 'Ferrocene [Fe(η⁵-C₅H₅)₂] — Organometallic Sandwich', formula: 'Fe(C₅H₅)₂ (18 e⁻)',
    cls: '12', branch: 'IOC', chapter: 'Coordination Compounds', type: 'complex',
    stats: [['Type', 'π-Bonded Organometallic'], ['Hapticity', 'η⁵ (All 5 C of each ring bind Fe)'], ['Electrons', '6(Fe²⁺) + 2×6(Cp⁻) = 18 e⁻'], ['Stability', 'Orange crystalline aromatic solid']],
    summary: 'An iron(II) ion is sandwiched symmetrically between two parallel aromatic cyclopentadienyl (C₅H₅⁻) rings via delocalized π-electron clouds.',
    notes: ['Zeise’s salt K[PtCl₃(η²-C₂H₄)] was the first organometallic π-complex discovered.'],
    tags: ['ferrocene', 'sandwich compound', 'organometallic', 'hapticity', 'coordination'],
    related: ['c12-ioc-metal-carbonyl'],
    scene: {
      atoms: [
        ['Fe', 0, 0, 0],
        ['C', 1.15, 1.35, 0], ['C', 0.35, 1.35, 1.1], ['C', -0.93, 1.35, 0.68], ['C', -0.93, 1.35, -0.68], ['C', 0.35, 1.35, -1.1],
        ['C', 1.15, -1.35, 0], ['C', 0.35, -1.35, 1.1], ['C', -0.93, -1.35, 0.68], ['C', -0.93, -1.35, -0.68], ['C', 0.35, -1.35, -1.1]
      ],
      bonds: [[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,1,1.5],[6,7,1.5],[7,8,1.5],[8,9,1.5],[9,10,1.5],[10,6,1.5],[0,1,0.5],[0,3,0.5],[0,6,0.5],[0,8,0.5]]
    }
  }
]);
