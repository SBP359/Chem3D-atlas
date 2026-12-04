/* Class 11 — Inorganic Chemistry (IOC) — 52 Interactive 3D Models */
window.CHEM_ATLAS_DATA = (window.CHEM_ATLAS_DATA || []).concat([
  // Chapter 3: Periodicity
  {
    id: 'c11-ioc-periodic-3d', title: '3D Periodic Trends (Atomic Radius Map)', formula: 'Period 2–5 × Groups',
    cls: '11', branch: 'IOC', chapter: 'Classification & Periodicity', type: 'orbital',
    stats: [['Across Period', 'Radius ↓, IE ↑, EN ↑'], ['Down Group', 'Radius ↑, IE ↓, EN ↓'], ['Highest EN', 'Fluorine (4.0)'], ['Highest EA', 'Chlorine (Cl > F)']],
    summary: '3D height map showing atomic radius shrinking across each period due to rising effective nuclear charge (Zeff) and expanding sharply down each group as new shells are added.',
    notes: ['Exception: Electron gain enthalpy of Cl (−349 kJ/mol) is MORE negative than F (−328 kJ/mol) due to compact 2p inter-electronic repulsion in F.', 'IE₁ exceptions: Be > B (2s² full) and N > O (2p³ half-filled).'],
    tags: ['periodic trends', 'atomic radius', 'ionization enthalpy', 'electronegativity'],
    related: ['c11-ioc-isoelectronic', 'c11-ioc-shielding'],
    scene: { orbitalType: 'periodic_3d', camRadius: 9.2 }
  },
  {
    id: 'c11-ioc-isoelectronic', title: 'Isoelectronic Series 3D Size Comparison', formula: 'N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺',
    cls: '11', branch: 'IOC', chapter: 'Classification & Periodicity', type: 'pc_model',
    stats: [['Electrons', 'All have 10 e⁻'], ['Protons (Z)', '7, 8, 9, 11, 12, 13'], ['Trend', 'Radius ∝ 1 / Z'], ['Largest / Smallest', 'N³⁻ (171 pm) / Al³⁺ (53 pm)']],
    summary: 'Species with identical electron counts shrink dramatically as nuclear charge (Z) increases, pulling the 10-electron cloud tighter toward the nucleus.',
    notes: ['Always compare Z/e ratio: higher Z/e ⇒ smaller ionic radius.', 'Cations are always smaller than their parent neutral atom; anions are always larger.'],
    tags: ['isoelectronic', 'ionic radius', 'periodicity', 'zeff'],
    related: ['c11-ioc-periodic-3d', 'c12-ioc-lanthanoid-contraction'],
    scene: { simType: 'isoelectronic_3d', sizes: [1.45, 1.25, 1.08, 0.85, 0.68, 0.54], labels: ['N³⁻ (Z=7)', 'O²⁻ (8)', 'F⁻ (9)', 'Na⁺ (11)', 'Mg²⁺ (12)', 'Al³⁺ (13)'] }
  },
  {
    id: 'c11-ioc-shielding', title: 'Shielding Effect & Zeff Shell Model', formula: 'Zeff = Z − σ',
    cls: '11', branch: 'IOC', chapter: 'Classification & Periodicity', type: 'orbital',
    stats: [['Shielding Order', 's > p > d > f'], ['Penetration', 's penetrates closest'], ['Consequence', 'd-block & lanthanoid contraction'], ['Inert Pair Effect', 'ns² reluctant in Tl, Pb, Bi']],
    summary: 'Inner-shell electrons screen outer valence electrons from full nuclear attraction. Poor shielding by diffuse d and f orbitals increases Zeff sharply in heavier p-block elements.',
    notes: ['Explains why Ga has a slightly smaller atomic radius than Al (d-block contraction).', 'Drives Inert Pair Effect: lower oxidation state (+1 in Tl, +2 in Pb, +3 in Bi) becomes more stable down the group.'],
    tags: ['shielding', 'slater', 'zeff', 'inert pair effect', 'periodicity'],
    related: ['c11-ioc-periodic-3d', 'c12-ioc-lanthanoid-contraction'],
    scene: { orbitalType: 'quantum_shells' }
  },
  {
    id: 'c11-ioc-diagonal-rel', title: 'Diagonal Relationship (Li–Mg & Be–Al)', formula: 'Similar Charge/Radius Ratio',
    cls: '11', branch: 'IOC', chapter: 'Classification & Periodicity', type: 'pc_model',
    stats: [['Pairs', 'Li–Mg, Be–Al, B–Si'], ['Cause', 'Similar polarizing power (q/r²)'], ['Li & Mg', 'Form nitrides (Li₃N, Mg₃N₂)'], ['Be & Al', 'Amphoteric oxides & covalent chlorides']],
    summary: 'Moving right decreases radius while moving down increases it, so diagonally adjacent Period 2 and Period 3 elements share matching ionic potentials and chemical properties.',
    notes: ['Both BeO and Al₂O₃ are amphoteric; both BeCl₂ and AlCl₃ form Cl-bridged covalent structures and act as Lewis acids.', 'Both Li₂CO₃ and MgCO₃ decompose on heating to oxide + CO₂.'],
    tags: ['diagonal relationship', 'lithium', 'magnesium', 'beryllium', 'aluminium'],
    related: ['c11-ioc-becl2-linear', 'c11-ioc-al2cl6'],
    scene: { simType: 'isoelectronic_3d', sizes: [0.92, 0.90, 0.72, 0.75], labels: ['Li⁺ (76 pm)', 'Mg²⁺ (72 pm)', 'Be²⁺ (45 pm)', 'Al³⁺ (53 pm)'] }
  },

  // Chapter 4: Chemical Bonding & VSEPR (All 13+ Geometries + Hybridization + MOT)
  {
    id: 'c11-ioc-becl2-linear', title: 'BeCl₂ — Linear (VSEPR AB₂)', formula: 'BeCl₂ (Gas Phase)',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp'], ['Geometry', 'Linear'], ['Bond Angle', '180°'], ['Dipole Moment', '0 D (Nonpolar)']],
    summary: 'In the vapor phase above 1200 K, BeCl₂ exists as a linear monomer with two bond pairs and zero lone pairs on Be, resulting in a 180° angle and exact cancellation of bond dipoles.',
    notes: ['Electron-deficient (4 valence e⁻ around Be) ⇒ strong Lewis acid.', 'In the solid state, BeCl₂ polymerizes into a tetrahedral sp³ Cl-bridged chain!'],
    tags: ['becl2', 'vsepr', 'linear', 'sp', '180'],
    related: ['c11-ioc-co2-linear', 'c11-ioc-becl2-polymer'],
    scene: { builder: 'vsepr', args: ['Be', 'Cl', 'linear'] }
  },
  {
    id: 'c11-ioc-co2-linear', title: 'Carbon Dioxide (CO₂) — Linear Double Bond', formula: 'O=C=O',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp'], ['Geometry', 'Linear'], ['Bond Angle', '180°'], ['Dipole Moment', '0 D (Symmetric)']],
    summary: 'Carbon forms two σ bonds and two mutually perpendicular pπ–pπ bonds with oxygen atoms. Individual C=O bond dipoles cancel completely.',
    notes: ['Contains 2 σ and 2 π bonds.', 'Isoelectronic and isostructural with N₂O, N₃⁻, and CS₂.'],
    tags: ['co2', 'linear', 'sp', 'dipole', 'vsepr'],
    related: ['c11-ioc-becl2-linear', 'c11-ioc-so2-bent'],
    scene: { builder: 'vsepr', args: ['C', 'O', 'linear', { order: 2 }] }
  },
  {
    id: 'c11-ioc-bf3-planar', title: 'Boron Trifluoride (BF₃) — Trigonal Planar', formula: 'BF₃',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp²'], ['Geometry', 'Trigonal Planar'], ['Bond Angle', '120°'], ['Dipole Moment', '0 D']],
    summary: 'Three fluorine atoms lie at the corners of an equilateral triangle around sp² boron. Empty 2p orbital on B accepts pπ–pπ back-donation from F lone pairs.',
    notes: ['Lewis acidity order: BF₃ < BCl₃ < BBr₃ < BI₃ (opposite of electronegativity due to strong 2p–2p back-bonding in BF₃!).', 'Upon reacting with F⁻, BF₃ becomes tetrahedral BF₄⁻ (sp² → sp³).'],
    tags: ['bf3', 'trigonal planar', 'sp2', 'back bonding', 'lewis acid', 'vsepr'],
    related: ['c11-ioc-co3-planar', 'c11-ioc-hyb-sp2'],
    scene: { builder: 'vsepr', args: ['B', 'F', 'trigonal_planar'] }
  },
  {
    id: 'c11-ioc-so2-bent', title: 'Sulfur Dioxide (SO₂) — Bent (AB₂E)', formula: 'SO₂',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp²'], ['Shape', 'Bent / V-shaped'], ['Lone Pairs', '1 on S'], ['Bond Angle', '119.5° (Polar, μ ≠ 0)']],
    summary: 'With 2 bond pairs and 1 lone pair on sp² sulfur, SO₂ adopts a bent shape. Both S–O bonds are identical (143 pm) due to resonance.',
    notes: ['Contains one pπ–pπ and one dπ–pπ bond.', 'Unlike nonpolar linear CO₂, bent SO₂ has a net dipole moment (1.62 D).'],
    tags: ['so2', 'bent', 'vsepr', 'sp2', 'lone pair', 'resonance'],
    related: ['c11-ioc-co2-linear', 'c11-ioc-o3-ozone'],
    scene: { builder: 'vsepr', args: ['S', 'O', 'bent_120', { order: 1.5, angle: 119.5 }] }
  },
  {
    id: 'c11-ioc-ch4-tetra', title: 'Methane (CH₄) — Ideal Tetrahedral', formula: 'CH₄',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³'], ['Geometry', 'Tetrahedral'], ['Bond Angle', '109.5° (109°28′)'], ['Dipole Moment', '0 D']],
    summary: 'Four equivalent C–H sp³–s σ bonds point toward the vertices of a regular tetrahedron, minimizing bond-pair repulsion.',
    notes: ['Prototype for all AB₄ tetrahedral species: NH₄⁺, BF₄⁻, CCl₄, SiH₄, SO₄²⁻.'],
    tags: ['ch4', 'methane', 'tetrahedral', 'sp3', '109.5', 'vsepr'],
    related: ['c11-ioc-nh3-pyramidal', 'c11-ioc-h2o-bent', 'c11-ioc-hyb-sp3'],
    scene: { builder: 'vsepr', args: ['C', 'H', 'tetrahedral'] }
  },
  {
    id: 'c11-ioc-nh3-pyramidal', title: 'Ammonia (NH₃) — Trigonal Pyramidal (AB₃E)', formula: 'NH₃',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³'], ['Shape', 'Trigonal Pyramidal'], ['Lone Pairs', '1 on N'], ['Bond Angle', '107° (compressed)']],
    summary: 'One lone pair on nitrogen exerts greater repulsion than bonding pairs (LP–BP > BP–BP), compressing the H–N–H angle from 109.5° down to 107°.',
    notes: ['Bond angle decreases down Group 15: NH₃ (107°) > PH₃ (93.6°) > AsH₃ (91.8°) > SbH₃ (91.3°) (Drago’s rule!).', 'Dipole moment of NH₃ (1.47 D) >> NF₃ (0.23 D).'],
    tags: ['nh3', 'ammonia', 'trigonal pyramidal', 'sp3', '107', 'vsepr'],
    related: ['c11-ioc-ch4-tetra', 'c11-ioc-h2o-bent', 'c11-ioc-dipole-nh3-nf3'],
    scene: { builder: 'vsepr', args: ['N', 'H', 'trigonal_pyramidal', { angle: 107, dipole: [0, 1.8, 0] }] }
  },
  {
    id: 'c11-ioc-h2o-bent', title: 'Water (H₂O) — Bent / V-Shaped (AB₂E₂)', formula: 'H₂O',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³'], ['Shape', 'Bent / Angular'], ['Lone Pairs', '2 on O'], ['Bond Angle', '104.5°']],
    summary: 'Two lone pairs on sp³ oxygen create strong LP–LP > LP–BP > BP–BP repulsion, compressing the H–O–H bond angle to 104.5°.',
    notes: ['Highly polar (μ = 1.85 D) because bond dipoles and lone-pair dipoles reinforce.', 'Compare bond angles: CH₄ (109.5°) > NH₃ (107°) > H₂O (104.5°) > H₂S (92.1°).'],
    tags: ['h2o', 'water', 'bent', 'sp3', '104.5', 'vsepr'],
    related: ['c11-ioc-nh3-pyramidal', 'c11-pc-hbond-water'],
    scene: { builder: 'vsepr', args: ['O', 'H', 'bent_104', { angle: 104.5, dipole: [0, 1.9, 0] }] }
  },
  {
    id: 'c11-ioc-pcl5-tbp', title: 'Phosphorus Pentachloride (PCl₅) — TBP', formula: 'PCl₅ (Gas/Liquid)',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³d'], ['Geometry', 'Trigonal Bipyramidal'], ['Bond Angles', '90° (ax-eq), 120° (eq-eq)'], ['Bond Lengths', 'Axial (219 pm) > Eq (204 pm)']],
    summary: 'Axial P–Cl bonds experience three 90° bond-pair repulsions from equatorial bonds (vs only two 90° repulsions for equatorial bonds), making axial bonds longer and weaker.',
    notes: ['On heating, PCl₅ loses the two weaker axial Cl atoms first: PCl₅ → PCl₃ + Cl₂.', 'In SOLID state, PCl₅ exists as ionic [PCl₄]⁺ (tetrahedral) and [PCl₆]⁻ (octahedral)!'],
    tags: ['pcl5', 'trigonal bipyramidal', 'sp3d', 'axial', 'equatorial', 'vsepr'],
    related: ['c11-ioc-sf4-seesaw', 'c11-ioc-clf3-tshaped', 'c11-ioc-hyb-sp3d'],
    scene: { builder: 'vsepr', args: ['P', 'Cl', 'trigonal_bipyramidal'] }
  },
  {
    id: 'c11-ioc-sf4-seesaw', title: 'Sulfur Tetrafluoride (SF₄) — See-Saw (AB₄E)', formula: 'SF₄',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³d'], ['Shape', 'See-Saw (Disphenoidal)'], ['Lone Pairs', '1 (Equatorial!)'], ['Angles', '< 180° (173°), < 120° (101.6°)']],
    summary: 'The lone pair strictly occupies an EQUATORIAL position (only two 90° repulsions instead of three), bending both axial and equatorial S–F bonds away from it.',
    notes: ['Exam favorite: Lone pairs in sp³d ALWAYS enter equatorial sites first (Bent’s Rule).', 'Highly reactive fluorinating agent; polar (μ ≠ 0).'],
    tags: ['sf4', 'seesaw', 'sp3d', 'equatorial lone pair', 'vsepr'],
    related: ['c11-ioc-pcl5-tbp', 'c11-ioc-clf3-tshaped'],
    scene: { builder: 'vsepr', args: ['S', 'F', 'seesaw'] }
  },
  {
    id: 'c11-ioc-clf3-tshaped', title: 'Chlorine Trifluoride (ClF₃) — T-Shaped (AB₃E₂)', formula: 'ClF₃',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³d'], ['Shape', 'Bent T-Shaped'], ['Lone Pairs', '2 (both Equatorial)'], ['F–Cl–F Angle', '87.5° (< 90°)']],
    summary: 'Both lone pairs occupy equatorial positions of the trigonal bipyramid, leaving three fluorine atoms in a slightly bent T-shape.',
    notes: ['Same T-shape seen in BrF₃ and ICl₃.', 'LP–BP repulsion bends the axial F–Cl–F angle from 180° to 175° (87.5° with eq F).'],
    tags: ['clf3', 't-shaped', 'sp3d', 'interhalogen', 'vsepr'],
    related: ['c11-ioc-sf4-seesaw', 'c11-ioc-xef2-linear'],
    scene: { builder: 'vsepr', args: ['Cl', 'F', 't_shaped'] }
  },
  {
    id: 'c11-ioc-xef2-linear', title: 'Xenon Difluoride (XeF₂) — Linear (AB₂E₃)', formula: 'XeF₂',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³d'], ['Shape', 'Linear'], ['Lone Pairs', '3 (all Equatorial)'], ['Dipole Moment', '0 D']],
    summary: 'All three lone pairs sit symmetrically 120° apart in the equatorial plane, forcing the two Xe–F bonds into exact 180° axial alignment.',
    notes: ['Isostructural with I₃⁻, ICl₂⁻, and Br₃⁻.', 'Prepared by heating Xe (excess) + F₂ at 673 K, 1 bar.'],
    tags: ['xef2', 'linear', 'sp3d', 'noble gas', 'xenon', 'vsepr'],
    related: ['c11-ioc-i3-linear', 'c11-ioc-xef4-sqplanar'],
    scene: { builder: 'vsepr', args: ['Xe', 'F', 'linear_tbp'] }
  },
  {
    id: 'c11-ioc-sf6-octa', title: 'Sulfur Hexafluoride (SF₆) — Octahedral', formula: 'SF₆',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³d²'], ['Geometry', 'Regular Octahedral'], ['Bond Angles', 'All 90° & 180°'], ['Dipole Moment', '0 D (Inert)']],
    summary: 'Six equivalent S–F bonds completely shield the central sulfur atom, making SF₆ kinetically inert even toward boiling water (unlike SF₄).',
    notes: ['Sterically protected against nucleophilic attack by H₂O.', 'All six S–F bond lengths are identical (156 pm).'],
    tags: ['sf6', 'octahedral', 'sp3d2', 'vsepr', 'inert'],
    related: ['c11-ioc-brf5-sqpyr', 'c11-ioc-xef4-sqplanar', 'c11-ioc-hyb-sp3d2'],
    scene: { builder: 'vsepr', args: ['S', 'F', 'octahedral'], polyhedron: true }
  },
  {
    id: 'c11-ioc-brf5-sqpyr', title: 'Bromine Pentafluoride (BrF₅) — Square Pyramidal', formula: 'BrF₅',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³d²'], ['Shape', 'Square Pyramidal (AB₅E)'], ['Lone Pairs', '1 (Axial)'], ['F_ax–Br–F_eq', '84.8° (< 90°)']],
    summary: 'One lone pair occupies an axial site of the octahedron, pushing the four basal F atoms slightly upward toward the apical fluorine.',
    notes: ['Same geometry in IF₅, ClF₅, and XeOF₄.', 'Polar molecule (μ ≠ 0).'],
    tags: ['brf5', 'square pyramidal', 'sp3d2', 'interhalogen', 'vsepr'],
    related: ['c11-ioc-sf6-octa', 'c11-ioc-xef4-sqplanar'],
    scene: { builder: 'vsepr', args: ['Br', 'F', 'square_pyramidal'] }
  },
  {
    id: 'c11-ioc-xef4-sqplanar', title: 'Xenon Tetrafluoride (XeF₄) — Square Planar', formula: 'XeF₄',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³d²'], ['Shape', 'Square Planar (AB₄E₂)'], ['Lone Pairs', '2 (Trans, 180° apart)'], ['Dipole Moment', '0 D']],
    summary: 'Two lone pairs sit trans (180° apart) above and below the molecular plane to minimize LP–LP repulsion, leaving four F atoms in a flat square.',
    notes: ['Isostructural with ICl₄⁻.', 'Hydrolyzes with water to give Xe, XeO₃, HF, and O₂.'],
    tags: ['xef4', 'square planar', 'sp3d2', 'xenon', 'vsepr'],
    related: ['c11-ioc-xef2-linear', 'c11-ioc-xef6-distorted'],
    scene: { builder: 'vsepr', args: ['Xe', 'F', 'square_planar'] }
  },
  {
    id: 'c11-ioc-if7-pentbipyr', title: 'Iodine Heptafluoride (IF₇) — Pentagonal Bipyramidal', formula: 'IF₇',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³d³'], ['Geometry', 'Pentagonal Bipyramidal'], ['Bond Angles', '72° (eq), 90° (ax-eq)'], ['Lone Pairs', '0']],
    summary: 'Five equatorial fluorines form a flat pentagon (72° apart) with two axial fluorines perpendicular to the ring.',
    notes: ['Only neutral interhalogen of XX′₇ type because I is large enough and F is small enough.', 'Axial I–F bonds are slightly SHORTER than equatorial I–F bonds (opposite of PCl₅!).'],
    tags: ['if7', 'pentagonal bipyramidal', 'sp3d3', 'interhalogen', 'vsepr'],
    related: ['c11-ioc-xef6-distorted', 'c11-ioc-pcl5-tbp'],
    scene: { builder: 'vsepr', args: ['I', 'F', 'pentagonal_bipyramidal'] }
  },
  {
    id: 'c11-ioc-xef6-distorted', title: 'Xenon Hexafluoride (XeF₆) — Distorted Octahedral', formula: 'XeF₆',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³d³'], ['Shape', 'Distorted Octahedral (Capped)'], ['Lone Pairs', '1 (Stereochemically active)'], ['Prep', 'Xe + F₂ (1:20), 573 K, 60 bar']],
    summary: 'Six bond pairs and one lone pair around Xe produce a capped/distorted octahedral geometry in the gas phase.',
    notes: ['Partial hydrolysis gives XeOF₄ and XeO₂F₂; complete hydrolysis yields explosive XeO₃.', 'Reacts with glass (SiO₂) to form XeOF₄ and SiF₄.'],
    tags: ['xef6', 'distorted octahedral', 'sp3d3', 'xenon', 'vsepr'],
    related: ['c11-ioc-xef4-sqplanar', 'c12-ioc-xeo3'],
    scene: { builder: 'vsepr', args: ['Xe', 'F', 'distorted_octahedral'] }
  },
  {
    id: 'c11-ioc-i3-linear', title: 'Triiodide Ion (I₃⁻) — Linear (AB₂E₃)', formula: 'I₃⁻',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³d (central I)'], ['Shape', 'Linear (180°)'], ['Lone Pairs', '3 on central I'], ['Why F₃⁻ Doesn’t Exist', 'F lacks d-orbitals']],
    summary: 'Formed when I⁻ donates a lone pair to I₂. The central iodine holds 3 equatorial lone pairs and 2 axial iodine atoms in a linear array.',
    notes: ['Explains why I₂ dissolves readily in aqueous KI solution (forming brown KI₃).', '3-center 4-electron (3c-4e) hypervalent bonding model.'],
    tags: ['triiodide', 'i3-', 'linear', 'sp3d', 'vsepr'],
    related: ['c11-ioc-xef2-linear'],
    scene: { builder: 'vsepr', args: ['I', 'I', 'linear_tbp', { d: 1.9 }] }
  },
  {
    id: 'c11-ioc-nh4-tetra', title: 'Ammonium Ion (NH₄⁺) — Tetrahedral', formula: 'NH₄⁺',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³'], ['Geometry', 'Regular Tetrahedral'], ['Bond Angle', '109.5°'], ['Bonds', '3 covalent + 1 coordinate (all equal)']],
    summary: 'Once NH₃ donates its lone pair to H⁺, all four N–H bonds become completely equivalent and the bond angle opens from 107° to 109.5°.',
    notes: ['Isoelectronic and isostructural with CH₄ and BH₄⁻.'],
    tags: ['nh4+', 'ammonium', 'tetrahedral', 'coordinate bond', 'vsepr'],
    related: ['c11-ioc-nh3-pyramidal', 'c11-ioc-ch4-tetra'],
    scene: { builder: 'vsepr', args: ['N', 'H', 'tetrahedral'] }
  },
  {
    id: 'c11-ioc-so4-tetra', title: 'Sulfate Ion (SO₄²⁻) — Tetrahedral Resonance', formula: 'SO₄²⁻',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp³'], ['Geometry', 'Tetrahedral (109.5°)'], ['Bond Order', '1.5 (all 4 equal)'], ['π-Bonding', 'dπ–pπ']],
    summary: 'Resonance delocalizes the two S=O double bonds equally over all four oxygen atoms, giving four identical S–O bonds of bond order 1.5.',
    notes: ['Isoelectronic & isostructural with ClO₄⁻ and PO₄³⁻.'],
    tags: ['sulfate', 'so4', 'tetrahedral', 'resonance', 'bond order'],
    related: ['c12-ioc-h2so4', 'c11-ioc-co3-planar'],
    scene: { builder: 'vsepr', args: ['S', 'O', 'tetrahedral', { order: 1.5 }] }
  },
  {
    id: 'c11-ioc-co3-planar', title: 'Carbonate Ion (CO₃²⁻) — Trigonal Planar Resonance', formula: 'CO₃²⁻',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp²'], ['Geometry', 'Trigonal Planar (120°)'], ['Bond Order', '4/3 = 1.33'], ['Formal Charge / O', '−2/3']],
    summary: 'Three equivalent resonance structures delocalize one π bond across all three C–O bonds, yielding identical bond lengths (128 pm).',
    notes: ['Bond order formula for resonance: (Total bonds) / (Total σ-positions) = 4/3 = 1.33.', 'Isostructural with NO₃⁻ and SO₃.'],
    tags: ['carbonate', 'co3', 'resonance', 'bond order', 'trigonal planar'],
    related: ['c11-ioc-no3-planar', 'c11-ioc-bf3-planar'],
    scene: { builder: 'vsepr', args: ['C', 'O', 'trigonal_planar', { order: 1.5 }] }
  },
  {
    id: 'c11-ioc-no3-planar', title: 'Nitrate Ion (NO₃⁻) — Trigonal Planar', formula: 'NO₃⁻',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp²'], ['Geometry', 'Trigonal Planar (120°)'], ['Bond Order', '1.33'], ['Dipole Moment', '0 D']],
    summary: 'Planar ion with delocalized pπ–pπ bonding across three equivalent N–O bonds.',
    notes: ['Brown ring test detects NO₃⁻ via [Fe(H₂O)₅(NO)]²⁺ complex.'],
    tags: ['nitrate', 'no3-', 'trigonal planar', 'resonance'],
    related: ['c11-ioc-co3-planar', 'c12-ioc-hno3'],
    scene: { builder: 'vsepr', args: ['N', 'O', 'trigonal_planar', { order: 1.5 }] }
  },
  {
    id: 'c11-ioc-o3-ozone', title: 'Ozone (O₃) — Bent Resonance Hybrid', formula: 'O₃',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Hybridization', 'sp² (central O)'], ['Shape', 'Bent (116.8°)'], ['Bond Order', '1.5 (128 pm)'], ['Magnetism', 'Diamagnetic']],
    summary: 'Both O–O bonds are identical (128 pm), intermediate between O–O single (148 pm) and O=O double (121 pm) due to resonance.',
    notes: ['Thermodynamically unstable (ΔH > 0, ΔS > 0 for O₃ → O₂ ⇒ ΔG < 0) and a powerful oxidizing agent.', 'Used in alkene ozonolysis to cleave C=C double bonds.'],
    tags: ['ozone', 'o3', 'bent', 'resonance', 'diamagnetic'],
    related: ['c11-ioc-so2-bent', 'c11-oc-ozonolysis-mech'],
    scene: { builder: 'vsepr', args: ['O', 'O', 'bent_120', { order: 1.5, angle: 117 }] }
  },

  // Hybridization & MOT
  {
    id: 'c11-ioc-hyb-sp', title: 'sp Hybrid Orbitals (50% s-character)', formula: '1s + 1p → 2 sp',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'orbital',
    stats: [['s-Character', '50%'], ['Geometry', 'Linear (180°)'], ['Unhybridized', 'Two p orbitals (2 π bonds)'], ['Examples', 'C₂H₂, BeCl₂, CO₂, HCN']],
    summary: 'Mixing one s and one p orbital produces two collinear sp lobes 180° apart. High 50% s-character makes sp carbon significantly more electronegative than sp² or sp³ carbon.',
    notes: ['Explains why terminal alkynes (HC≡CH) are weakly acidic compared to alkenes and alkanes.'],
    tags: ['sp', 'hybridization', 'linear', 'electronegativity'],
    related: ['c11-ioc-hyb-sp2', 'c11-oc-ethyne'],
    scene: { orbitalType: 'sp' }
  },
  {
    id: 'c11-ioc-hyb-sp2', title: 'sp² Hybrid Orbitals (33.3% s-character)', formula: '1s + 2p → 3 sp²',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'orbital',
    stats: [['s-Character', '33.3%'], ['Geometry', 'Trigonal Planar (120°)'], ['Unhybridized', 'One p orbital (1 π bond)'], ['Examples', 'C₂H₄, BF₃, Benzene, Graphite']],
    summary: 'Three coplanar sp² lobes point 120° apart, leaving one perpendicular unhybridized p orbital available for π-bond formation.',
    notes: ['Carbonyl carbon (>C=O) and carbocations (R₃C⁺) are sp² planar.'],
    tags: ['sp2', 'hybridization', 'trigonal planar'],
    related: ['c11-ioc-hyb-sp', 'c11-ioc-hyb-sp3', 'c11-oc-ethene'],
    scene: { orbitalType: 'sp2' }
  },
  {
    id: 'c11-ioc-hyb-sp3', title: 'sp³ Hybrid Orbitals (25% s-character)', formula: '1s + 3p → 4 sp³',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'orbital',
    stats: [['s-Character', '25%'], ['Geometry', 'Tetrahedral (109.5°)'], ['Unhybridized p', '0'], ['Examples', 'CH₄, NH₃, H₂O, Diamond']],
    summary: 'Mixing one s and all three p orbitals yields four equivalent tetrahedral lobes separated by 109.5°.',
    notes: ['Forms only σ bonds (saturated carbon frameworks).'],
    tags: ['sp3', 'hybridization', 'tetrahedral'],
    related: ['c11-ioc-ch4-tetra', 'c11-ioc-hyb-sp3d'],
    scene: { orbitalType: 'sp3' }
  },
  {
    id: 'c11-ioc-hyb-sp3d', title: 'sp³d Hybrid Orbitals (TBP)', formula: 's + 3p + dz² → 5 sp³d',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'orbital',
    stats: [['d-Orbital Used', 'dz²'], ['Geometry', 'Trigonal Bipyramidal'], ['Non-equivalent', '2 Axial (p+d) vs 3 Eq (s+p²)'], ['Examples', 'PCl₅, SF₄, ClF₃, XeF₂']],
    summary: 'Five hybrid orbitals divided into two non-equivalent sets: three equatorial (120°) with more s-character and two longer axial (180°) with pure pd character.',
    notes: ['Bent’s Rule: More electronegative atoms prefer axial sites; lone pairs prefer equatorial sites.'],
    tags: ['sp3d', 'hybridization', 'dz2', 'bents rule'],
    related: ['c11-ioc-pcl5-tbp', 'c11-ioc-hyb-sp3d2'],
    scene: { orbitalType: 'sp3d' }
  },
  {
    id: 'c11-ioc-hyb-sp3d2', title: 'sp³d² Hybrid Orbitals (Octahedral)', formula: 's + 3p + dz² + dx²−y²',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'orbital',
    stats: [['d-Orbitals Used', 'dz² and dx²−y² (eg set)'], ['Geometry', 'Octahedral (90°)'], ['Equivalence', 'All 6 lobes identical'], ['Examples', 'SF₆, BrF₅, XeF₄']],
    summary: 'Six completely equivalent lobes directed along ±x, ±y, and ±z axes.',
    notes: ['Outer-orbital complexes use ns, np, nd (sp³d²); inner-orbital complexes use (n−1)d, ns, np (d²sp³).'],
    tags: ['sp3d2', 'd2sp3', 'hybridization', 'octahedral'],
    related: ['c11-ioc-sf6-octa', 'c12-ioc-co-nh3-6'],
    scene: { orbitalType: 'sp3d2' }
  },
  {
    id: 'c11-ioc-mo-sigma', title: 'σ Bonding Molecular Orbital (LCAO)', formula: 'ψ_σ = ψ_A + ψ_B',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'orbital',
    stats: [['Overlap', 'Constructive (In-phase)'], ['Symmetry', 'Cylindrical around z-axis'], ['Nodes Between Nuclei', '0'], ['Energy', 'Lower than atomic orbitals']],
    summary: 'Constructive head-on interference concentrates electron density directly between the two nuclei, shielding nuclear repulsion and stabilizing the bond.',
    notes: ['Rotation around a single σ bond is free because cylindrical symmetry is preserved.'],
    tags: ['sigma', 'mot', 'molecular orbital', 'bonding'],
    related: ['c11-ioc-mo-sigma-star', 'c11-ioc-mo-pi'],
    scene: { orbitalType: 'sigma' }
  },
  {
    id: 'c11-ioc-mo-sigma-star', title: 'σ* Antibonding Molecular Orbital', formula: 'ψ_σ* = ψ_A − ψ_B',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'orbital',
    stats: [['Overlap', 'Destructive (Out-of-phase)'], ['Nodal Plane', '1 perpendicular between nuclei'], ['Energy', 'Higher than atomic orbitals'], ['Effect', 'Destabilizes bond']],
    summary: 'Destructive interference cancels electron density between the nuclei, creating a nodal plane and pulling electron density outward.',
    notes: ['He₂ has 2e⁻ in σ1s and 2e⁻ in σ*1s ⇒ Bond Order = (2−2)/2 = 0 ⇒ He₂ does not exist.'],
    tags: ['sigma star', 'antibonding', 'mot', 'nodal plane'],
    related: ['c11-ioc-mo-sigma', 'c11-ioc-mo-pi-star'],
    scene: { orbitalType: 'sigma_star' }
  },
  {
    id: 'c11-ioc-mo-pi', title: 'π Bonding Molecular Orbital', formula: 'Sideways p–p Overlap',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'orbital',
    stats: [['Overlap', 'Lateral (Sideways)'], ['Nodal Plane', 'Contains internuclear axis'], ['Rotation', 'Restricted (breaks π)'], ['Strength', 'Weaker than σ']],
    summary: 'Parallel p-orbitals overlap laterally above and below the internuclear axis, creating two electron clouds that lock atoms against free rotation (causing cis–trans isomerism).',
    notes: ['C₂ molecule in vapor phase has ONLY two π bonds (no σ bond!) according to MOT.'],
    tags: ['pi', 'mot', 'molecular orbital', 'sideways overlap'],
    related: ['c11-ioc-mo-pi-star', 'c11-oc-ethene'],
    scene: { orbitalType: 'pi' }
  },
  {
    id: 'c11-ioc-mo-pi-star', title: 'π* Antibonding Molecular Orbital', formula: 'Out-of-phase p–p',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'orbital',
    stats: [['Nodal Planes', '2 (mutually perpendicular)'], ['Occupancy in O₂', '2 unpaired electrons'], ['Role in Carbonyls', 'Accepts metal dπ back-bonding'], ['Energy', 'Higher than π']],
    summary: 'Four lobes bent away from the internuclear region with two perpendicular nodal planes. Crucial for explaining O₂ paramagnetism and metal-carbonyl synergic bonding.',
    notes: ['Removing an e⁻ from π* of O₂ gives O₂⁺ (BO rises from 2.0 to 2.5, bond shortens!).'],
    tags: ['pi star', 'antibonding', 'mot', 'oxygen', 'back bonding'],
    related: ['c11-ioc-mo-o2', 'c12-ioc-metal-carbonyl'],
    scene: { orbitalType: 'pi_star' }
  },
  {
    id: 'c11-ioc-mo-o2', title: 'O₂ Paramagnetic MOT Model', formula: 'O₂ (16 e⁻, BO = 2)',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'orbital',
    stats: [['Bond Order', '2.0'], ['Unpaired e⁻', '2 (in π*2px, π*2py)'], ['Magnetism', 'Paramagnetic'], ['Stability Order', 'O₂⁺ > O₂ > O₂⁻ > O₂²⁻']],
    summary: 'Valence Bond Theory falsely predicted O₂ to be diamagnetic. MOT places the last two electrons unpaired in degenerate π*2p antibonding orbitals, explaining liquid O₂’s attraction to magnets.',
    notes: ['Bond orders: O₂⁺ (2.5), O₂ (2.0), O₂⁻ superoxide (1.5), O₂²⁻ peroxide (1.0, diamagnetic).'],
    tags: ['o2', 'oxygen', 'paramagnetic', 'mot', 'bond order'],
    related: ['c11-ioc-mo-n2', 'c11-ioc-mo-pi-star'],
    scene: { orbitalType: 'mo_o2' }
  },
  {
    id: 'c11-ioc-mo-n2', title: 'N₂ Triple Bond MOT Model', formula: 'N≡N (14 e⁻, BO = 3)',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'orbital',
    stats: [['Bond Order', '3.0 (1σ + 2π)'], ['Unpaired e⁻', '0 (Diamagnetic)'], ['Bond Enthalpy', '941 kJ/mol (Very Inert)'], ['s–p Mixing', 'π2p < σ2pz (≤ 14 e⁻)']],
    summary: 'Because of s–p mixing in molecules with ≤ 14 electrons (B₂, C₂, N₂), π2p lies below σ2pz. N₂ achieves the maximum bond order of 3, making it remarkably unreactive at room temperature.',
    notes: ['Both N₂⁺ and N₂⁻ have bond order 2.5 (weaker than N₂).', 'Isoelectronic with CO, CN⁻, and NO⁺ (all have BO = 3).'],
    tags: ['n2', 'nitrogen', 'triple bond', 'mot', 'sp mixing'],
    related: ['c11-ioc-mo-o2', 'c11-ioc-co-triple'],
    scene: { orbitalType: 'mo_n2' }
  },
  {
    id: 'c11-ioc-dipole-nh3-nf3', title: 'Dipole Moment Paradox: NH₃ vs NF₃', formula: 'μ(NH₃)=1.47 D >> μ(NF₃)=0.23 D',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['NH₃ Dipole', '1.47 D (Vectors Add)'], ['NF₃ Dipole', '0.23 D (Vectors Oppose)'], ['Both Shapes', 'Trigonal Pyramidal (sp³)'], ['Angle', 'NH₃ (107°) > NF₃ (102.5°)']],
    summary: 'Even though F is far more electronegative than H, NF₃ has a tiny dipole moment because the three N→F bond dipoles pull downward, opposing the upward nitrogen lone-pair orbital dipole.',
    notes: ['Classic NCERT & JEE/NEET question: In NH₃, H→N bond dipoles and the N lone pair point in the SAME direction.'],
    tags: ['dipole moment', 'nh3', 'nf3', 'lone pair', 'polarity'],
    related: ['c11-ioc-nh3-pyramidal', 'c11-ioc-h2o-bent'],
    scene: { builder: 'vsepr', args: ['N', 'F', 'trigonal_pyramidal', { angle: 102.5, dipole: [0, -0.55, 0] }] }
  },

  // Hydrogen, s-Block & p-Block (Groups 13 & 14)
  {
    id: 'c11-ioc-ice-cage', title: 'Ice Hexagonal H-Bonded Cage Structure', formula: 'H₂O(s)',
    cls: '11', branch: 'IOC', chapter: 'Hydrogen & s-Block', type: 'lattice',
    stats: [['Coordination', '4 H-bonds per O'], ['Density', '0.917 g/cm³ (< liquid water)'], ['Max Water Density', '4 °C (277 K)'], ['Open Cavities', 'Hexagonal rings']],
    summary: 'In ice, tetrahedral H-bonding locks water molecules into an open hexagonal cage with large empty voids, making ice less dense than liquid water so it floats.',
    notes: ['At 4 °C, thermal expansion balances cage collapse, producing maximum density of water.'],
    tags: ['ice', 'hydrogen bond', 'hexagonal cage', 'water density'],
    related: ['c11-pc-hbond-water', 'c11-ioc-h2o-bent'],
    scene: { latticeType: 'ice' }
  },
  {
    id: 'c11-ioc-becl2-polymer', title: 'Solid BeCl₂ Polymeric Bridge Chain', formula: '(BeCl₂)n',
    cls: '11', branch: 'IOC', chapter: 'Hydrogen & s-Block', type: 'molecule',
    stats: [['Solid Hybridization', 'sp³ (Tetrahedral Be)'], ['Gas Hybridization', 'sp (Linear monomer)'], ['Bridge Bond', '3c-4e Coordinate Cl bridge'], ['Dimer', 'Be₂Cl₄ in vapor < 1200 K']],
    summary: 'To complete its octet in the solid state, electron-deficient BeCl₂ forms infinite chains where each chlorine donates a lone pair to an adjacent tetrahedral beryllium atom.',
    notes: ['Classic hybridization change with state: Solid (sp³) → Dimer vapor (sp²) → High-T monomer (sp).'],
    tags: ['becl2', 'polymer', 's-block', 'bridge bond'],
    related: ['c11-ioc-becl2-linear', 'c11-ioc-al2cl6'],
    scene: {
      atoms: [['Be', -1.8, 0, 0], ['Cl', -0.9, 0.9, 0], ['Cl', -0.9, -0.9, 0], ['Be', 0, 0, 0], ['Cl', 0.9, 0, 0.9], ['Cl', 0.9, 0, -0.9], ['Be', 1.8, 0, 0]],
      bonds: [[0,1,1],[0,2,1],[1,3,4],[2,3,4],[3,4,1],[3,5,1],[4,6,4],[5,6,4]]
    }
  },
  {
    id: 'c11-ioc-b2h6-diborane', title: 'Diborane (B₂H₆) — 3c–2e Banana Bonds', formula: 'B₂H₆',
    cls: '11', branch: 'IOC', chapter: 'p-Block (Groups 13 & 14)', type: 'molecule',
    stats: [['Hybridization', 'sp³ (both B)'], ['Terminal B–H', '4 (2c–2e, 119 pm, coplanar)'], ['Bridge B–H–B', '2 (3c–2e, 134 pm, ⊥ plane)'], ['Max Coplanar Atoms', '6 (2 B + 4 terminal H)']],
    summary: 'Electron-deficient diborane links two BH₂ units through two curved 3-center 2-electron (3c–2e) "banana" hydrogen bridges perpendicular to the terminal B–H plane.',
    notes: ['Bridge B–H bonds are longer and weaker than terminal B–H bonds.', 'Restricted rotation around B···B; reacts with NH₃ at high T to form borazine (B₃N₃H₆).'],
    tags: ['diborane', 'b2h6', 'banana bond', '3c-2e', 'boron', 'p-block'],
    related: ['c11-ioc-borazine', 'c11-ioc-al2cl6'],
    scene: { builder: 'b2h6', args: [] }
  },
  {
    id: 'c11-ioc-h3bo3-boric', title: 'Orthoboric Acid (H₃BO₃) — Monobasic Lewis Acid', formula: 'B(OH)₃',
    cls: '11', branch: 'IOC', chapter: 'p-Block (Groups 13 & 14)', type: 'molecule',
    stats: [['Hybridization', 'sp² (Planar)'], ['Basicity', 'Monobasic (NOT tribasic!)'], ['Acid Type', 'Weak Lewis Acid (accepts OH⁻)'], ['Solid State', '2D H-bonded slippery sheets']],
    summary: 'Boric acid is a planar trigonal B(OH)₃ unit that forms 2D hydrogen-bonded sheets (giving it a soapy touch). It does NOT donate H⁺; instead it accepts OH⁻ from water to form [B(OH)₄]⁻.',
    notes: ['Trap: H₃BO₃ is a WEAK MONOBASIC LEWIS acid, never a protic tribasic acid.', 'Adding cis-diols (glycerol/mannitol) chelates [B(OH)₄]⁻ so it can be titrated with NaOH.'],
    tags: ['boric acid', 'h3bo3', 'lewis acid', 'monobasic', 'p-block'],
    related: ['c11-ioc-b2h6-diborane', 'c11-ioc-bf3-planar'],
    scene: {
      atoms: [['B', 0, 0, 0], ['O', 1.38, 0, 0], ['O', -0.69, 1.2, 0], ['O', -0.69, -1.2, 0], ['H', 1.85, 0.85, 0], ['H', -1.65, 1.18, 0], ['H', -0.2, -2.05, 0]],
      bonds: [[0,1,1],[0,2,1],[0,3,1],[1,4,1],[2,5,1],[3,6,1]]
    }
  },
  {
    id: 'c11-ioc-borazine', title: 'Borazine (B₃N₃H₆) — Inorganic Benzene', formula: 'B₃N₃H₆',
    cls: '11', branch: 'IOC', chapter: 'p-Block (Groups 13 & 14)', type: 'molecule',
    stats: [['Hybridization', 'sp² (all B & N)'], ['Geometry', 'Planar Hexagonal Ring'], ['Isoelectronic With', 'Benzene (C₆H₆)'], ['Reactivity', 'More reactive than benzene']],
    summary: 'Alternating B and N atoms form an aromatic 6π-electron planar ring via coordinate N→B π-donation. Unlike nonpolar benzene, polar Bδ⁺–Nδ⁻ bonds make it susceptible to addition (e.g., HCl).',
    notes: ['Prepared by heating B₂H₆ + NH₃ (1:2 ratio) at ~473 K.', 'HCl adds across B–N to give B₃N₃H₉Cl₃ (Cl goes to B, H goes to N).'],
    tags: ['borazine', 'inorganic benzene', 'b3n3h6', 'p-block'],
    related: ['c11-ioc-b2h6-diborane', 'c11-oc-benzene'],
    scene: { builder: 'borazine', args: [] }
  },
  {
    id: 'c11-ioc-al2cl6', title: 'Aluminium Chloride Dimer (Al₂Cl₆)', formula: 'Al₂Cl₆',
    cls: '11', branch: 'IOC', chapter: 'p-Block (Groups 13 & 14)', type: 'molecule',
    stats: [['Hybridization', 'sp³ (Tetrahedral Al)'], ['Bridge Bond', '3c–4e Coordinate (Cl → Al)'], ['Terminal vs Bridge', 'Bridge Al–Cl is longer'], ['Role', 'Friedel-Crafts Catalyst']],
    summary: 'Anhydrous AlCl₃ dimerizes to Al₂Cl₆ via two chlorine lone-pair bridges (3c–4e, NOT electron-deficient like B₂H₆!), satisfying the octet of both Al atoms.',
    notes: ['Trap: B₂H₆ has 3c–2e bonds; Al₂Cl₆ has 3c–4e bonds!', 'In water, AlCl₃ hydrolyzes to acidic [Al(H₂O)₆]³⁺.'],
    tags: ['al2cl6', 'alcl3', 'dimer', '3c-4e', 'friedel crafts', 'p-block'],
    related: ['c11-ioc-b2h6-diborane', 'c11-oc-friedel-crafts'],
    scene: { builder: 'al2cl6', args: [] }
  },
  {
    id: 'c11-ioc-diamond', title: 'Diamond — 3D sp³ Covalent Network', formula: 'C (Diamond)',
    cls: '11', branch: 'IOC', chapter: 'p-Block (Groups 13 & 14)', type: 'lattice',
    stats: [['Hybridization', 'sp³ (Tetrahedral)'], ['C–C Bond Length', '154 pm'], ['Conductivity', 'Electrical Insulator'], ['Unit Cell', 'FCC + ½ Td voids (Z=8)']],
    summary: 'Every carbon is tetrahedrally bonded to four other carbons in a rigid 3D covalent network, making diamond the hardest known natural substance with a very high melting point.',
    notes: ['No free delocalized electrons ⇒ electrical insulator, but extraordinary thermal conductor.', 'Thermodynamically slightly less stable than graphite (ΔfH° = +1.9 kJ/mol).'],
    tags: ['diamond', 'allotrope', 'sp3', 'covalent network', 'carbon'],
    related: ['c11-ioc-graphite', 'c11-ioc-c60'],
    scene: { latticeType: 'diamond' }
  },
  {
    id: 'c11-ioc-graphite', title: 'Graphite — Layered 2D sp² Hexagonal Sheets', formula: 'C (Graphite)',
    cls: '11', branch: 'IOC', chapter: 'p-Block (Groups 13 & 14)', type: 'lattice',
    stats: [['Hybridization', 'sp² (Planar Hexagons)'], ['C–C Length', '141.5 pm'], ['Interlayer Gap', '340 pm (van der Waals)'], ['Conductivity', 'Good Conductor (delocalized π)']],
    summary: 'Flat hexagonal layers of sp² carbon held together by weak van der Waals forces allow sheets to slide easily (dry lubricant), while mobile π electrons conduct electricity along layers.',
    notes: ['Thermodynamically the most stable allotrope of carbon (ΔfH° = 0).'],
    tags: ['graphite', 'allotrope', 'sp2', 'lubricant', 'conductor'],
    related: ['c11-ioc-diamond', 'c11-ioc-c60'],
    scene: { latticeType: 'graphite' }
  },
  {
    id: 'c11-ioc-c60', title: 'Buckminsterfullerene (C₆₀) — Soccer Ball', formula: 'C₆₀',
    cls: '11', branch: 'IOC', chapter: 'p-Block (Groups 13 & 14)', type: 'lattice',
    stats: [['Hybridization', 'sp² (All 60 C)'], ['Rings', '20 Hexagons + 12 Pentagons'], ['Aromaticity', 'Delocalized π cage'], ['Dangling Bonds', 'Zero (Purest allotrope)']],
    summary: 'A closed geodesic dome of 60 sp² carbon atoms with 20 six-membered rings and 12 five-membered rings (no two pentagons share an edge).',
    notes: ['High-yield fact: C₆₀ has 20 hexagons and 12 pentagons; a 6-ring fuses with both 5- and 6-rings, while a 5-ring fuses ONLY with 6-rings.'],
    tags: ['fullerene', 'c60', 'buckyball', 'allotrope', 'carbon'],
    related: ['c11-ioc-graphite', 'c11-ioc-diamond'],
    scene: { latticeType: 'c60' }
  },
  {
    id: 'c11-ioc-quartz-sio2', title: 'Silica / Quartz (SiO₂) — 3D Covalent Network', formula: '(SiO₂)n',
    cls: '11', branch: 'IOC', chapter: 'p-Block (Groups 13 & 14)', type: 'lattice',
    stats: [['Hybridization', 'sp³ Si (Tetrahedral)'], ['Why Not Gas Like CO₂', 'Si cannot form strong pπ–pπ'], ['Si–O–Si', '8-membered rings'], ['Attacked By', 'HF (forms SiF₄) & strong NaOH']],
    summary: 'Unlike discrete linear O=C=O molecules, silicon’s larger 3p orbitals poorly overlap with oxygen’s 2p orbitals, so Si forms four strong single Si–O σ bonds in an infinite 3D SiO₄ network.',
    notes: ['HF etches glass via SiO₂ + 4HF → SiF₄ + 2H₂O.'],
    tags: ['silica', 'quartz', 'sio2', 'silicate', 'p-block'],
    related: ['c11-ioc-silicate-tetra', 'c11-ioc-co2-linear'],
    scene: { latticeType: 'quartz' }
  },
  {
    id: 'c11-ioc-silicate-tetra', title: 'Orthosilicate Unit (SiO₄⁴⁻) & Silicates', formula: 'SiO₄⁴⁻',
    cls: '11', branch: 'IOC', chapter: 'p-Block (Groups 13 & 14)', type: 'molecule',
    stats: [['Basic Unit', 'Tetrahedral SiO₄⁴⁻'], ['Pyrosilicate', 'Si₂O₇⁶⁻ (1 O shared)'], ['Chain / Cyclic', '(SiO₃²⁻)n (2 O shared)'], ['Sheet Silicate', '(Si₂O₅²⁻)n (3 O shared)']],
    summary: 'The discrete tetrahedral SiO₄⁴⁻ anion is the building block of all silicate minerals (mica, asbestos, feldspar, zeolites), classified by how many corner oxygens are shared.',
    notes: ['Sharing 4 corner oxygens gives neutral 3D quartz (SiO₂).', 'Replacing some Si⁴⁺ with Al³⁺ produces aluminosilicates (zeolites).'],
    tags: ['silicate', 'sio4', 'tetrahedral', 'zeolite', 'p-block'],
    related: ['c11-ioc-quartz-sio2', 'c12-pc-zeolite'],
    scene: { builder: 'vsepr', args: ['Si', 'O', 'tetrahedral'], polyhedron: true }
  },
  {
    id: 'c11-ioc-silicones', title: 'Silicones (Polysiloxane Chain)', formula: '—[R₂Si—O]n—',
    cls: '11', branch: 'IOC', chapter: 'p-Block (Groups 13 & 14)', type: 'molecule',
    stats: [['Backbone', 'Strong Si–O–Si linkages'], ['Chain Builder', 'R₂SiCl₂ hydrolysis'], ['Chain Stopper', 'R₃SiCl'], ['Cross-Linker', 'RSiCl₃']],
    summary: 'Organosilicon polymers with a thermally stable inorganic Si–O–Si backbone shielded by water-repelling hydrophobic alkyl (–CH₃) side groups.',
    notes: ['Hydrophobic, biocompatible, electrically insulating, and resistant to oxidation at high temperatures.'],
    tags: ['silicones', 'polysiloxane', 'r2sicl2', 'p-block'],
    related: ['c11-ioc-silicate-tetra'],
    scene: {
      atoms: [['Si', -2.2, 0, 0], ['O', -1.1, 0.7, 0], ['Si', 0, 0, 0], ['O', 1.1, 0.7, 0], ['Si', 2.2, 0, 0], ['C', -2.2, -1.1, 0.8], ['C', -2.2, -1.1, -0.8], ['C', 0, -1.1, 0.8], ['C', 0, -1.1, -0.8], ['C', 2.2, -1.1, 0.8], ['C', 2.2, -1.1, -0.8]],
      bonds: [[0,1,1],[1,2,1],[2,3,1],[3,4,1],[0,5,1],[0,6,1],[2,7,1],[2,8,1],[4,9,1],[4,10,1]]
    }
  },
  {
    id: 'c11-ioc-co-triple', title: 'Carbon Monoxide (CO) — Coordinate Triple Bond', formula: ':C≡O:',
    cls: '11', branch: 'IOC', chapter: 'p-Block (Groups 13 & 14)', type: 'molecule',
    stats: [['Bond Order', '3.0 (112.8 pm)'], ['Dipole Moment', '0.11 D (Tiny, O→C)'], ['Toxicity', '300× stronger Hb binding than O₂'], ['Ligand Type', 'Strong-field π-acceptor']],
    summary: 'CO has a triple bond consisting of two covalent bonds and one O→C coordinate bond. The lone pair on carbon makes CO a powerful σ-donor / π-acceptor ligand.',
    notes: ['Water gas = CO + H₂ (syngas); Producer gas = CO + N₂.', 'Excellent reducing agent in blast furnace metallurgy (Fe₂O₃ + 3CO → 2Fe + 3CO₂).'],
    tags: ['co', 'carbon monoxide', 'triple bond', 'syngas', 'carbonyl'],
    related: ['c11-ioc-mo-n2', 'c12-ioc-metal-carbonyl'],
    scene: { atoms: [['C', -0.7, 0, 0, 'C (δ−)'], ['O', 0.7, 0, 0, 'O (δ+)']], bonds: [[0,1,3]], lonePairs: [[-1.6, 0, 0], [1.6, 0, 0]] }
  }
]);
