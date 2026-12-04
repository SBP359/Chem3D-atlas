/* Class 11 — Physical Chemistry (PC) — 34 Interactive 3D Models */
window.CHEM_ATLAS_DATA = (window.CHEM_ATLAS_DATA || []).concat([
  // Chapter 1: Some Basic Concepts of Chemistry
  {
    id: 'c11-pc-mole-cube', title: 'Avogadro Number & Molar Volume Lattice', formula: '1 mol = 6.022 × 10²³',
    cls: '11', branch: 'PC', chapter: 'Some Basic Concepts of Chemistry', type: 'pc_model',
    stats: [['Avogadro Constant', '6.022 × 10²³ mol⁻¹'], ['Molar Volume (STP)', '22.4 L (22.7 L bar)'], ['Mass of 1 mol', 'Molar Mass (g)'], ['Unit', 'mol']],
    summary: 'One mole represents exactly 6.02214076 × 10²³ elementary entities (atoms, molecules, or ions). In gases at STP, 1 mole of any ideal gas occupies the same molar volume regardless of molecular mass.',
    notes: ['1 amu (u) = 1/12th mass of one C-12 atom = 1.66 × 10⁻²⁴ g.', 'At 0 °C & 1 atm: Vm = 22.4 L; at 0 °C & 1 bar (IUPAC STP): Vm = 22.7 L.', 'Limiting reagent completely consumes first and dictates maximum product yield.'],
    tags: ['mole concept', 'avogadro', 'stoichiometry', 'stp', 'molar volume'],
    related: ['c11-pc-molarity-dilution', 'c11-pc-kmt-gas'],
    scene: { simType: 'molarity_box', boxLabel: '1 Mole Particle Ensemble (NA = 6.022×10²³)' }
  },
  {
    id: 'c11-pc-multiple-proportions', title: 'Law of Multiple Proportions (CO vs CO₂)', formula: 'CO & CO₂',
    cls: '11', branch: 'PC', chapter: 'Some Basic Concepts of Chemistry', type: 'molecule',
    stats: [['C:O Mass in CO', '12 : 16'], ['C:O Mass in CO₂', '12 : 32'], ['O Mass Ratio', '1 : 2 (simple whole)'], ['Proposed By', 'John Dalton (1803)']],
    summary: 'When two elements combine to form more than one compound, the masses of one element that combine with a fixed mass of the other bear a simple whole-number ratio (e.g., 16 g : 32 g = 1 : 2 for oxygen in CO and CO₂).',
    notes: ['Valid for CO/CO₂, H₂O/H₂O₂, NO/NO₂/N₂O₅.', 'Not obeyed when isotopes of the same element are used inconsistently.'],
    tags: ['dalton', 'multiple proportions', 'co', 'co2', 'stoichiometry'],
    related: ['c11-ioc-co2-linear', 'c11-ioc-co-triple'],
    scene: { atoms: [['C', -1.8, 0, 0], ['O', -0.5, 0, 0], ['O', 0.9, 0, 0], ['C', 2.1, 0, 0], ['O', 3.3, 0, 0]], bonds: [[0,1,3], [2,3,2], [3,4,2]] }
  },
  {
    id: 'c11-pc-empirical-molecular', title: 'Empirical vs Molecular Formula (CH₂O)', formula: 'CH₂O (Formaldehyde unit)',
    cls: '11', branch: 'PC', chapter: 'Some Basic Concepts of Chemistry', type: 'molecule',
    stats: [['Empirical Formula', 'CH₂O (30 g/mol)'], ['Glucose (n=6)', 'C₆H₁₂O₆ (180 g/mol)'], ['Acetic Acid (n=2)', 'C₂H₄O₂ (60 g/mol)'], ['Relation', 'MF = n × EF']],
    summary: 'The empirical formula gives the simplest whole-number ratio of atoms (CH₂O), while the molecular formula gives the exact count of atoms in a molecule (n = Molar Mass / Empirical Formula Mass).',
    notes: ['Formaldehyde (n=1), acetic acid (n=2), lactic acid (n=3), and glucose (n=6) share the exact same empirical formula CH₂O.', 'Vapor density (VD) = Molar Mass / 2.'],
    tags: ['empirical formula', 'molecular formula', 'ch2o', 'stoichiometry'],
    related: ['c12-oc-glucose-alpha'],
    scene: { atoms: [['C', 0, 0, 0], ['O', 0, 1.35, 0], ['H', -1.05, -0.65, 0], ['H', 1.05, -0.65, 0]], bonds: [[0,1,2], [0,2,1], [0,3,1]] }
  },
  {
    id: 'c11-pc-molarity-dilution', title: 'Molarity & Dilution Particle Model', formula: 'M₁V₁ = M₂V₂',
    cls: '11', branch: 'PC', chapter: 'Some Basic Concepts of Chemistry', type: 'pc_model',
    stats: [['Molarity (M)', 'mol solute / L soln'], ['Molality (m)', 'mol solute / kg solvent'], ['Temp Effect', 'M changes; m constant'], ['Dilution Law', 'M₁V₁ = M₂V₂']],
    summary: 'Diluting a solution adds solvent without changing the number of moles of solute. Molality (m) and mole fraction (χ) are temperature-independent because they depend only on mass.',
    notes: ['Molarity decreases as temperature increases because solution volume expands.', 'Relation: m = (1000 M) / (1000 d − M · M_solute).'],
    tags: ['molarity', 'molality', 'dilution', 'concentration'],
    related: ['c12-pc-raoult-law', 'c12-pc-osmosis'],
    scene: { simType: 'molarity_box', boxLabel: 'Solute Particles in Solvent Volume' }
  },

  // Chapter 2: Structure of Atom
  {
    id: 'c11-pc-rutherford', title: 'Rutherford Nuclear Atom Model', formula: 'α-Scattering Model',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Nucleus Radius', '~10⁻¹⁵ m (1 fm)'], ['Atom Radius', '~10⁻¹⁰ m (1 Å)'], ['Volume Ratio', '10⁻¹⁵'], ['Flaw', 'Maxwell radiation collapse']],
    summary: 'Gold foil α-particle scattering proved that almost all mass and positive charge sit in a tiny dense nucleus, while electrons revolve in mostly empty space.',
    notes: ['1 in ~20,000 α-particles deflected by ~180° proved a compact positive nucleus.', 'Failed to explain atomic stability and discrete line spectra of hydrogen.'],
    tags: ['rutherford', 'alpha scattering', 'nucleus', 'atomic structure'],
    related: ['c11-pc-bohr-atom', 'c11-pc-debroglie'],
    scene: { orbitalType: 'rutherford' }
  },
  {
    id: 'c11-pc-bohr-atom', title: 'Bohr Quantized Hydrogen Atom', formula: 'mvr = nh / 2π',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Radius (rn)', '0.529 × n²/Z Å'], ['Energy (En)', '−13.6 × Z²/n² eV'], ['Angular Momentum', 'nh / 2π'], ['Valid For', '1-e⁻ species (H, He⁺, Li²⁺)']],
    summary: 'Electrons occupy discrete stationary circular orbits without radiating energy. Photons are emitted or absorbed only when an electron transitions between quantized shells (ΔE = hν).',
    notes: ['Lyman (UV, n₁=1), Balmer (Visible, n₁=2), Paschen (IR, n₁=3).', 'Fails for multi-electron atoms, Zeeman effect (magnetic), and Stark effect (electric).'],
    tags: ['bohr', 'hydrogen spectrum', 'lyman', 'balmer', 'quantized'],
    related: ['c11-pc-rutherford', 'c11-pc-debroglie', 'c11-pc-photoelectric'],
    scene: { orbitalType: 'bohr' }
  },
  {
    id: 'c11-pc-photoelectric', title: 'Photoelectric Effect 3D Visualizer', formula: 'hν = hν₀ + ½mv²',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'pc_model',
    stats: [['Work Function', 'W₀ = hν₀'], ['Threshold Freq', 'ν₀ (metal specific)'], ['KE Depends On', 'Frequency (ν) only'], ['Current Depends On', 'Intensity']],
    summary: 'Incident photons with energy hν greater than the metal work function (W₀) instantaneously eject photoelectrons. Excess photon energy converts directly into maximum kinetic energy.',
    notes: ['Increasing light intensity increases number of ejected electrons (photocurrent), NOT their kinetic energy.', 'Cs and K have low work functions and show photoelectric effect with visible light.'],
    tags: ['photoelectric', 'einstein', 'photon', 'work function', 'threshold frequency'],
    related: ['c11-pc-bohr-atom', 'c11-pc-debroglie'],
    scene: { simType: 'photoelectric' }
  },
  {
    id: 'c11-pc-debroglie', title: 'de Broglie Standing Electron Wave', formula: 'λ = h / mv',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Wavelength', 'λ = h / p'], ['Standing Wave', '2πr = nλ'], ['Number of Waves', 'Equal to n'], ['Heisenberg', 'Δx · Δp ≥ h / 4π']],
    summary: 'Matter exhibits wave-particle duality. An electron in the nth Bohr orbit forms a constructive standing wave with exactly n complete wavelengths around the circumference (2πr = nλ).',
    notes: ['Explains why Bohr angular momentum is quantized: mvr = nh/2π.', 'Heisenberg Uncertainty Principle rules out exact classical trajectories for electrons.'],
    tags: ['de broglie', 'matter wave', 'standing wave', 'heisenberg', 'duality'],
    related: ['c11-pc-bohr-atom', 'c11-pc-1s-orbital'],
    scene: { orbitalType: 'debroglie' }
  },
  {
    id: 'c11-pc-1s-orbital', title: '1s Atomic Orbital (Spherical)', formula: 'n=1, l=0, m=0',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Shape', 'Spherical'], ['Radial Nodes (n−l−1)', '0'], ['Angular Nodes (l)', '0'], ['Total Nodes (n−1)', '0']],
    summary: 'The lowest-energy 1s orbital is spherically symmetric with maximum electron probability density near the nucleus and zero nodal surfaces.',
    notes: ['Probability density ψ² is non-directional (independent of θ and φ).', 'Radial probability distribution 4πr²ψ² peaks at r = a₀ = 52.9 pm for H.'],
    tags: ['1s', 'orbital', 's orbital', 'quantum numbers', 'nodes'],
    related: ['c11-pc-2s-orbital', 'c11-pc-2pz-orbital'],
    scene: { orbitalType: '1s' }
  },
  {
    id: 'c11-pc-2s-orbital', title: '2s Atomic Orbital (1 Radial Node)', formula: 'n=2, l=0, m=0',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Shape', 'Concentric Spheres'], ['Radial Nodes', '1 (spherical shell)'], ['Angular Nodes', '0'], ['Phase Change', 'Inner (−) to Outer (+)']],
    summary: 'The 2s orbital contains an inner spherical lobe and an outer shell of opposite wavefunction phase separated by one spherical radial node where ψ² = 0.',
    notes: ['In multi-electron atoms, 2s penetrates closer to the nucleus than 2p, making E(2s) < E(2p).', 'In hydrogen (1-e⁻), 2s and 2p are strictly degenerate.'],
    tags: ['2s', 'radial node', 'orbital', 'penetration'],
    related: ['c11-pc-1s-orbital', 'c11-pc-2pz-orbital'],
    scene: { orbitalType: '2s' }
  },
  {
    id: 'c11-pc-2px-orbital', title: '2px Atomic Orbital', formula: 'n=2, l=1, along X',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Shape', 'Dumbbell along X'], ['Angular Nodes', '1 (yz plane)'], ['Radial Nodes', '0'], ['Max Electrons', '2']],
    summary: 'Two opposing lobes of opposite wavefunction sign oriented along the x-axis, separated by the yz nodal plane passing through the nucleus.',
    notes: ['All three 2p orbitals (2px, 2py, 2pz) are degenerate in the absence of an external field.', 'Each p orbital has l = 1, giving 1 planar angular node.'],
    tags: ['2px', 'p orbital', 'dumbbell', 'nodal plane'],
    related: ['c11-pc-2py-orbital', 'c11-pc-2pz-orbital'],
    scene: { orbitalType: '2px' }
  },
  {
    id: 'c11-pc-2py-orbital', title: '2py Atomic Orbital', formula: 'n=2, l=1, along Y',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Shape', 'Dumbbell along Y'], ['Angular Nodes', '1 (xz plane)'], ['Radial Nodes', '0'], ['Directional', 'Yes (90° to px, pz)']],
    summary: 'Dumbbell-shaped p orbital oriented along the y-axis with the xz plane as its angular nodal plane.',
    notes: ['Sideways overlap of two parallel 2py orbitals forms a π bond.'],
    tags: ['2py', 'p orbital', 'dumbbell', 'pi bond'],
    related: ['c11-pc-2px-orbital', 'c11-pc-2pz-orbital'],
    scene: { orbitalType: '2py' }
  },
  {
    id: 'c11-pc-2pz-orbital', title: '2pz Atomic Orbital', formula: 'n=2, l=1, m=0',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Shape', 'Dumbbell along Z'], ['Angular Nodes', '1 (xy plane)'], ['Radial Nodes', '0'], ['Bond Type', 'Head-on σ along z']],
    summary: 'By IUPAC convention, the z-axis is the internuclear axis; head-on overlap of 2pz orbitals forms a σ molecular orbital.',
    notes: ['Only 2pz corresponds uniquely to magnetic quantum number m_l = 0.'],
    tags: ['2pz', 'p orbital', 'sigma', 'quantum numbers'],
    related: ['c11-pc-2px-orbital', 'c11-ioc-mo-sigma'],
    scene: { orbitalType: '2pz' }
  },
  {
    id: 'c11-pc-3dxy-orbital', title: '3dxy Atomic Orbital (t₂g)', formula: 'n=3, l=2 (between X,Y)',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Shape', 'Cloverleaf (4 lobes)'], ['Orientation', '45° between X & Y'], ['Angular Nodes', '2 (xz & yz planes)'], ['CFT Set', 't₂g (Octahedral)']],
    summary: 'Four lobes lying in the xy-plane bisecting the x and y axes. Because lobes point between axes, it experiences less repulsion from axial octahedral ligands.',
    notes: ['Total nodes = n − 1 = 2 (0 radial + 2 angular).', 'Part of the lower-energy t₂g triplet in octahedral crystal fields.'],
    tags: ['3dxy', 'd orbital', 'cloverleaf', 't2g', 'cft'],
    related: ['c11-pc-3dx2y2-orbital', 'c11-pc-3dz2-orbital', 'c12-ioc-cft-octahedral'],
    scene: { orbitalType: '3dxy' }
  },
  {
    id: 'c11-pc-3dyz-orbital', title: '3dyz Atomic Orbital (t₂g)', formula: 'n=3, l=2 (between Y,Z)',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Shape', 'Cloverleaf (4 lobes)'], ['Orientation', 'Between Y & Z axes'], ['Angular Nodes', '2 (xy & xz planes)'], ['CFT Set', 't₂g']],
    summary: 'Four-lobed d orbital lying in the yz-plane with lobes directed between the y and z axes.',
    notes: ['Degenerate with dxy and dxz in octahedral complexes (t₂g set).'],
    tags: ['3dyz', 'd orbital', 't2g'],
    related: ['c11-pc-3dxy-orbital', 'c11-pc-3dxz-orbital'],
    scene: { orbitalType: '3dyz' }
  },
  {
    id: 'c11-pc-3dxz-orbital', title: '3dxz Atomic Orbital (t₂g)', formula: 'n=3, l=2 (between X,Z)',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Shape', 'Cloverleaf (4 lobes)'], ['Orientation', 'Between X & Z axes'], ['Angular Nodes', '2 (xy & yz planes)'], ['CFT Set', 't₂g']],
    summary: 'Four-lobed d orbital in the xz-plane pointing at 45° between the x and z axes.',
    notes: ['Participates in dπ–pπ back-bonding with ligands like CO and CN⁻.'],
    tags: ['3dxz', 'd orbital', 't2g', 'back bonding'],
    related: ['c11-pc-3dxy-orbital', 'c12-ioc-metal-carbonyl'],
    scene: { orbitalType: '3dxz' }
  },
  {
    id: 'c11-pc-3dx2y2-orbital', title: '3dx²−y² Atomic Orbital (eg)', formula: 'n=3, l=2 (along X,Y)',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Shape', 'Cloverleaf along axes'], ['Orientation', 'Directly on X & Y'], ['Angular Nodes', '2 (y = ±x planes)'], ['CFT Set', 'eg (Higher Energy)']],
    summary: 'Four lobes pointing directly along the x and y axes. Experiences strong head-on electrostatic repulsion from ligands in octahedral and square-planar complexes.',
    notes: ['Highest-energy d-orbital in square-planar complexes like [Ni(CN)₄]²⁻.', 'Used in dsp² and d²sp³ hybridization.'],
    tags: ['dx2-y2', 'd orbital', 'eg', 'cft', 'square planar'],
    related: ['c11-pc-3dz2-orbital', 'c12-ioc-cft-octahedral'],
    scene: { orbitalType: '3dx2y2' }
  },
  {
    id: 'c11-pc-3dz2-orbital', title: '3dz² Atomic Orbital (eg)', formula: 'n=3, l=2, m=0',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Shape', 'Dumbbell + Torus Ring'], ['Orientation', 'Along Z + xy ring'], ['Angular Nodes', '2 (Conical surfaces)'], ['CFT Set', 'eg']],
    summary: 'Unique d-orbital consisting of two large lobes along the z-axis surrounded by a negative-phase equatorial doughnut (torus) in the xy-plane.',
    notes: ['Has 2 conical nodal surfaces (NOT planar nodal planes!) at θ = 54.7° and 125.3°.', 'Key orbital in sp³d (trigonal bipyramidal) hybridization and Jahn-Teller z-elongation.'],
    tags: ['dz2', 'd orbital', 'torus', 'conical node', 'eg', 'sp3d'],
    related: ['c11-pc-3dx2y2-orbital', 'c12-ioc-jahn-teller'],
    scene: { orbitalType: '3dz2' }
  },
  {
    id: 'c11-pc-4fz3-orbital', title: '4f Atomic Orbital (7-fold Degenerate)', formula: 'n=4, l=3',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'orbital',
    stats: [['Subshell', '4f (7 orbitals)'], ['Angular Nodes', '3'], ['Max Electrons', '14'], ['Shielding', 'Very Poor']],
    summary: 'Complex multi-lobed f-orbital with three angular nodes. Diffuse shape causes poor nuclear shielding, directly driving lanthanoid contraction across the 4f series.',
    notes: ['Poor shielding order: s > p > d > f.', 'First appears at principal quantum number n = 4.'],
    tags: ['4f', 'f orbital', 'lanthanoid contraction', 'shielding'],
    related: ['c12-ioc-lanthanoid-contraction', 'c11-ioc-shielding'],
    scene: { orbitalType: '4fz3' }
  },
  {
    id: 'c11-pc-aufbau-nplusl', title: 'Aufbau (n + l) Filling & Energy Stack', formula: '1s < 2s < 2p < 3s < 3p < 4s < 3d',
    cls: '11', branch: 'PC', chapter: 'Structure of Atom', type: 'pc_model',
    stats: [['Rule', 'Lower (n + l) fills first'], ['Tie-breaker', 'Lower n fills first'], ['Exceptions', 'Cr (3d⁵4s¹), Cu (3d¹⁰4s¹)'], ['Pauli & Hund', 'Max 2e⁻; max spin']],
    summary: 'Subshells fill in order of increasing (n + l). Half-filled (d⁵) and fully filled (d¹⁰) subshells gain extra exchange energy and symmetry stability.',
    notes: ['4s fills before 3d (4+0=4 < 3+2=5), but during ionization electrons are ALWAYS removed from 4s first!', 'Hund’s rule maximizes parallel spins before pairing in degenerate orbitals.'],
    tags: ['aufbau', 'hund', 'pauli', 'electronic configuration', 'cr', 'cu'],
    related: ['c11-pc-bohr-atom', 'c11-ioc-periodic-3d'],
    scene: { simType: 'aufbau_3d', sizes: [0.55, 0.72, 0.88, 1.0, 1.12, 1.25], labels: ['1s', '2s', '2p', '3s', '3p', '4s/3d'] }
  },

  // Chapter 5: States of Matter & Thermodynamics
  {
    id: 'c11-pc-kmt-gas', title: 'Kinetic Molecular Theory (3D Gas Box)', formula: 'PV = ⅓ mN u²rms',
    cls: '11', branch: 'PC', chapter: 'States of Matter', type: 'pc_model',
    stats: [['Avg KE / mol', '(3/2) RT'], ['urms', '√(3RT / M)'], ['Collisions', 'Perfectly Elastic'], ['Ideal Condition', 'High T, Low P']],
    summary: 'Gas molecules are in continuous random elastic motion. Average translational kinetic energy depends strictly on absolute temperature (T), not on gas identity.',
    notes: ['Speed order at same T: ump < uavg < urms (ratio 1 : 1.128 : 1.224).', 'Real gases deviate at high pressure and low temperature.'],
    tags: ['kmt', 'ideal gas', 'rms speed', 'kinetic theory'],
    related: ['c11-pc-maxwell-boltzmann', 'c11-pc-vdw-surface'],
    scene: { simType: 'gas_box', boxLabel: 'Elastic Gas Collisions (KE ∝ T)' }
  },
  {
    id: 'c11-pc-maxwell-boltzmann', title: 'Maxwell-Boltzmann Speed Distribution (3D)', formula: 'f(v, T)',
    cls: '11', branch: 'PC', chapter: 'States of Matter', type: 'pc_model',
    stats: [['Most Probable', '√(2RT / M)'], ['Temp Increase', 'Peak lowers & shifts right'], ['Area Under Curve', 'Always 1 (Total Fraction)'], ['Molar Mass ↑', 'Peak sharpens & shifts left']],
    summary: '3D distribution showing how molecular speed spread flattens and shifts toward higher velocities as temperature rises, dramatically increasing the high-energy tail.',
    notes: ['Directly explains why a 10 °C rise roughly doubles reaction rate (Arrhenius kinetics).', 'Lighter gases (H₂, He) have broader, right-shifted distributions than heavy gases (Cl₂).'],
    tags: ['maxwell boltzmann', 'speed distribution', 'temperature', 'kinetics'],
    related: ['c11-pc-kmt-gas', 'c12-pc-arrhenius'],
    scene: { simType: 'maxwell_boltzmann', axisX: 'Molecular Speed (v) →', axisY: 'Fraction f(v)' }
  },
  {
    id: 'c11-pc-vdw-surface', title: 'van der Waals Real Gas 3D P–V–T Surface', formula: '(P + an²/V²)(V − nb) = nRT',
    cls: '11', branch: 'PC', chapter: 'States of Matter', type: 'pc_model',
    stats: [['Constant a', 'Intermolecular attraction'], ['Constant b', 'Excluded volume (4 × Vmol)'], ['Compressibility Z', 'PV / nRT'], ['Boyle Temp', 'Tb = a / Rb']],
    summary: 'Corrects ideal gas behavior for finite molecular volume (b) and attractive intermolecular forces (a). Below critical temperature Tc, real gases can be liquefied by pressure alone.',
    notes: ['High a ⇒ easier liquefaction (e.g., NH₃, SO₂, CO₂ liquefy easily; H₂, He have tiny a).', 'Z < 1 means attractions dominate (more compressible); Z > 1 means repulsions dominate.'],
    tags: ['van der waals', 'real gas', 'compressibility', 'critical temperature'],
    related: ['c11-pc-kmt-gas', 'c11-pc-carnot-pv'],
    scene: { simType: 'vdw_surface', axisX: 'Volume (V) →', axisY: 'Pressure (P)' }
  },
  {
    id: 'c11-pc-hbond-water', title: 'Hydrogen Bonding Network in Water', formula: 'H₂O ··· H–O–H',
    cls: '11', branch: 'PC', chapter: 'States of Matter', type: 'molecule',
    stats: [['H-Bond Energy', '10–40 kJ/mol'], ['Atoms Required', 'H bonded to F, O, or N'], ['Max H-Bonds / H₂O', '4 (2 donor, 2 acceptor)'], ['Effect', 'Anomalous high BP (100 °C)']],
    summary: 'Each water molecule can form up to four tetrahedral hydrogen bonds (two via its H atoms and two via its O lone pairs), explaining water’s high boiling point and surface tension.',
    notes: ['Intermolecular H-bonding raises boiling point (p-nitrophenol); intramolecular H-bonding lowers BP and makes o-nitrophenol steam-volatile.', 'HF has stronger individual H-bonds, but H₂O has higher BP due to 4 H-bonds per molecule vs 2 in HF.'],
    tags: ['hydrogen bonding', 'water', 'intermolecular forces', 'boiling point'],
    related: ['c11-ioc-ice-cage', 'c12-oc-onitrophenol'],
    scene: {
      atoms: [['O', 0, 0, 0], ['H', 0.78, 0.58, 0], ['H', -0.78, 0.58, 0], ['O', 2.2, 1.35, 0], ['H', 2.8, 0.75, 0.4], ['H', 2.4, 2.15, -0.3], ['O', -2.2, 1.35, 0], ['H', -2.9, 1.0, 0.4], ['H', -2.1, 2.2, -0.3]],
      bonds: [[0,1,1],[0,2,1],[1,3,0.5],[3,4,1],[3,5,1],[2,6,0.5],[6,7,1],[6,8,1]]
    }
  },
  {
    id: 'c11-pc-dipole-dispersion', title: 'Dipole–Dipole & London Dispersion Forces', formula: 'δ⁺—δ⁻ ··· δ⁺—δ⁻',
    cls: '11', branch: 'PC', chapter: 'States of Matter', type: 'molecule',
    stats: [['Dipole-Dipole', 'E ∝ 1/r³ (stationary)'], ['London Dispersion', 'E ∝ 1/r⁶ (all molecules)'], ['Polarizability', 'Increases with molar mass'], ['Example', 'HCl···HCl']],
    summary: 'Polar molecules align head-to-tail via permanent dipole–dipole attractions, while nonpolar molecules attract via instantaneous induced dipoles (London forces).',
    notes: ['Boiling point of halogens rises F₂ < Cl₂ < Br₂ < I₂ purely due to increasing London dispersion forces.'],
    tags: ['dipole', 'london forces', 'van der waals', 'intermolecular'],
    related: ['c11-pc-hbond-water', 'c11-ioc-dipole-nh3-nf3'],
    scene: {
      atoms: [['H', -2.1, 0, 0, 'H (δ+)'], ['Cl', -0.8, 0, 0, 'Cl (δ−)'], ['H', 0.9, 0, 0, 'H (δ+)'], ['Cl', 2.2, 0, 0, 'Cl (δ−)']],
      bonds: [[0,1,1], [1,2,0.5], [2,3,1]]
    }
  },
  {
    id: 'c11-pc-hess-law', title: 'Enthalpy & Hess’s Law 3D State Surface', formula: 'ΔH = ΔH₁ + ΔH₂ + ΔH₃',
    cls: '11', branch: 'PC', chapter: 'Thermodynamics', type: 'pc_model',
    stats: [['Enthalpy (H)', 'State Function (U + PV)'], ['Path Dependence', 'Independent of path'], ['ΔH vs ΔU', 'ΔH = ΔU + ΔngRT'], ['Exothermic', 'ΔH < 0']],
    summary: 'Because enthalpy is a state function, the total enthalpy change of a reaction is identical whether it proceeds in one direct step or through a sequence of intermediate steps.',
    notes: ['Work (w) and heat (q) are path functions; U, H, S, and G are state functions.', 'Born-Haber cycle is a classic application of Hess’s Law to find lattice enthalpy.'],
    tags: ['hess law', 'enthalpy', 'thermodynamics', 'state function', 'born haber'],
    related: ['c11-pc-carnot-pv', 'c11-pc-entropy-diffusion'],
    scene: { simType: 'hess_cycle', axisX: 'Reaction Path Coordinate', axisY: 'Enthalpy H' }
  },
  {
    id: 'c11-pc-carnot-pv', title: 'Reversible vs Irreversible P–V Work (3D)', formula: 'w_rev = −2.303 nRT log(V₂/V₁)',
    cls: '11', branch: 'PC', chapter: 'Thermodynamics', type: 'pc_model',
    stats: [['First Law', 'ΔU = q + w'], ['Isothermal Ideal', 'ΔU = 0, q = −w'], ['Adiabatic', 'q = 0, ΔU = w'], ['Max Work', '|w_rev| > |w_irrev|']],
    summary: 'Isothermal reversible expansion extracts maximum work from an ideal gas (area under the smooth P–V isotherm), whereas irreversible expansion against constant P_ext does less work.',
    notes: ['IUPAC sign convention: work done ON the system is positive (+w); work done BY the system is negative (−w).', 'Adiabatic curve is steeper than isothermal curve by factor γ = Cp/Cv.'],
    tags: ['pv work', 'isothermal', 'adiabatic', 'thermodynamics', 'first law'],
    related: ['c11-pc-hess-law', 'c11-pc-entropy-diffusion'],
    scene: { simType: 'carnot_pv', axisX: 'Volume (V)', axisY: 'Pressure (P)' }
  },
  {
    id: 'c11-pc-entropy-diffusion', title: 'Entropy (ΔS) & Gibbs Spontaneity (ΔG)', formula: 'ΔG = ΔH − TΔS',
    cls: '11', branch: 'PC', chapter: 'Thermodynamics', type: 'pc_model',
    stats: [['Spontaneous', 'ΔG < 0 (const T, P)'], ['Equilibrium', 'ΔG = 0 (ΔG° = −RT ln K)'], ['2nd Law', 'ΔS_total = ΔS_sys + ΔS_surr > 0'], ['Order of S', 'Gas >> Liquid > Solid']],
    summary: 'Spontaneous mixing increases accessible microstates and entropy (ΔS > 0). Gibbs free energy combines enthalpy and entropy to predict spontaneity at constant T and P.',
    notes: ['If ΔH < 0 and ΔS > 0: spontaneous at ALL temperatures.', 'If ΔH > 0 and ΔS > 0: spontaneous only at HIGH temperature (T > ΔH/ΔS).'],
    tags: ['entropy', 'gibbs free energy', 'spontaneity', 'second law', 'diffusion'],
    related: ['c11-pc-hess-law', 'c11-pc-dynamic-eq'],
    scene: { simType: 'entropy_diffusion', boxLabel: 'Spontaneous Gas Mixing (ΔS > 0)' }
  },

  // Chapters 6 & 7: Equilibrium & Redox
  {
    id: 'c11-pc-dynamic-eq', title: 'Dynamic Chemical Equilibrium 3D Model', formula: 'r_forward = r_backward',
    cls: '11', branch: 'PC', chapter: 'Equilibrium', type: 'pc_model',
    stats: [['Condition', 'r_f = r_b ≠ 0'], ['Kp & Kc', 'Kp = Kc(RT)^Δng'], ['Reaction Quotient', 'Q < K ⇒ Forward'], ['Catalyst Effect', 'No change in K']],
    summary: 'At chemical equilibrium, forward and reverse reactions continue at identical rates, keeping macroscopic concentrations constant in a closed vessel.',
    notes: ['K depends ONLY on temperature (van’t Hoff equation).', 'Pure solids and pure liquids have unit activity and are omitted from Kc/Kp expressions.'],
    tags: ['equilibrium', 'kc', 'kp', 'dynamic', 'reaction quotient'],
    related: ['c11-pc-le-chatelier', 'c11-pc-buffer-action'],
    scene: { simType: 'equilibrium_box', boxLabel: 'Dynamic Forward ⇌ Reverse Equilibrium' }
  },
  {
    id: 'c11-pc-le-chatelier', title: 'Le Chatelier Principle (Haber Process)', formula: 'N₂ + 3H₂ ⇌ 2NH₃  (ΔH = −92 kJ)',
    cls: '11', branch: 'PC', chapter: 'Equilibrium', type: 'pc_model',
    stats: [['Δng', '2 − 4 = −2'], ['High Pressure', 'Shifts Forward (fewer moles)'], ['Low Temp', 'Favors Exothermic NH₃'], ['Catalyst', 'Fe + Mo promoter']],
    summary: 'Disturbing an equilibrium by changing concentration, pressure, or temperature shifts the system in the direction that counteracts the applied stress.',
    notes: ['Inert gas at constant VOLUME: zero shift. Inert gas at constant PRESSURE: shifts toward more gas moles.', 'Haber process runs at ~700 K (optimum) and ~200 atm to balance rate and yield.'],
    tags: ['le chatelier', 'haber process', 'ammonia', 'equilibrium shift'],
    related: ['c11-pc-dynamic-eq', 'c11-ioc-nh3-pyramidal'],
    scene: { simType: 'le_chatelier', boxLabel: 'N₂ + 3H₂ ⇌ 2NH₃ (4 mol → 2 mol)' }
  },
  {
    id: 'c11-pc-hydronium-acid', title: 'Hydronium Ion (H₃O⁺) & Brønsted Proton Transfer', formula: 'H₂O + H⁺ → H₃O⁺',
    cls: '11', branch: 'PC', chapter: 'Equilibrium', type: 'molecule',
    stats: [['Geometry', 'Trigonal Pyramidal'], ['Hybridization', 'sp³ (1 LP on O)'], ['Kw (298 K)', '1.0 × 10⁻¹⁴'], ['Conjugate Pair', 'Differs by 1 H⁺']],
    summary: 'Free protons do not exist in aqueous solution; H⁺ coordinates to a lone pair on water to form pyramidal H₃O⁺. Strong acids produce weak conjugate bases.',
    notes: ['pH + pOH = 14 at 298 K (Kw increases with temperature, so neutral pH drops below 7 when heated!).', 'Lewis acid = electron-pair acceptor (BF₃, AlCl₃); Lewis base = donor (NH₃, H₂O).'],
    tags: ['hydronium', 'h3o+', 'bronsted lowry', 'ph', 'acid base'],
    related: ['c11-pc-buffer-action', 'c11-ioc-h2o-bent'],
    scene: { builder: 'vsepr', args: ['O', 'H', 'trigonal_pyramidal', { d: 1.45, angle: 113 }] }
  },
  {
    id: 'c11-pc-buffer-action', title: 'Buffer Solution & Henderson-Hasselbalch', formula: 'pH = pKa + log([Salt]/[Acid])',
    cls: '11', branch: 'PC', chapter: 'Equilibrium', type: 'pc_model',
    stats: [['Acidic Buffer', 'CH₃COOH + CH₃COONa'], ['Basic Buffer', 'NH₄OH + NH₄Cl'], ['Max Capacity', 'When [Salt] = [Acid] (pH = pKa)'], ['Effective Range', 'pKa ± 1']],
    summary: 'A buffer resists pH changes upon small additions of strong acid or base because its reserve weak acid neutralizes added OH⁻ and its conjugate base neutralizes added H⁺.',
    notes: ['Diluting a buffer does NOT change the [Salt]/[Acid] ratio, so pH stays virtually unchanged.', 'Human blood is buffered at pH 7.4 by H₂CO₃ / HCO₃⁻.'],
    tags: ['buffer', 'henderson hasselbalch', 'ionic equilibrium', 'ph'],
    related: ['c11-pc-hydronium-acid', 'c11-pc-common-ion'],
    scene: { simType: 'buffer_box', boxLabel: 'Weak Acid (HA) + Conjugate Base (A⁻) Buffer' }
  },
  {
    id: 'c11-pc-common-ion', title: 'Common Ion Effect & Solubility Product (Ksp)', formula: 'AgCl(s) ⇌ Ag⁺ + Cl⁻',
    cls: '11', branch: 'PC', chapter: 'Equilibrium', type: 'lattice',
    stats: [['Precipitation', 'Ionic Product Qsp > Ksp'], ['Saturated', 'Qsp = Ksp'], ['Common Ion', 'Suppresses solubility'], ['Application', 'Salt analysis Group II vs IV']],
    summary: 'Adding a strong electrolyte sharing a common ion (e.g., NaCl to AgCl) shifts the dissolution equilibrium backward, precipitating the sparingly soluble salt.',
    notes: ['In Group II qualitative analysis, HCl suppresses H₂S ionization so only low-Ksp sulfides (CuS, PbS) precipitate.', 'For AB₂ salt (CaF₂): Ksp = 4s³.'],
    tags: ['ksp', 'solubility product', 'common ion', 'precipitation', 'ionic equilibrium'],
    related: ['c11-pc-buffer-action', 'c12-pc-nacl-lattice'],
    scene: { latticeType: 'nacl' }
  },
  {
    id: 'c11-pc-redox-transfer', title: 'Redox Electron Transfer (Zn + Cu²⁺)', formula: 'Zn + Cu²⁺ → Zn²⁺ + Cu',
    cls: '11', branch: 'PC', chapter: 'Redox Reactions', type: 'pc_model',
    stats: [['Oxidation', 'Loss of e⁻ (Zn → Zn²⁺ + 2e⁻)'], ['Reduction', 'Gain of e⁻ (Cu²⁺ + 2e⁻ → Cu)'], ['Reducing Agent', 'Zn (gets oxidized)'], ['E°cell', '+1.10 V (Spontaneous)']],
    summary: 'Redox reactions involve simultaneous oxidation (increase in oxidation number) and reduction (decrease in oxidation number) driven by differences in standard reduction potentials.',
    notes: ['Lower E°red species acts as a stronger reducing agent (Li is strongest in aqueous solution).', 'Remember OIL RIG: Oxidation Is Loss, Reduction Is Gain.'],
    tags: ['redox', 'oxidation', 'reduction', 'electron transfer', 'electrode potential'],
    related: ['c12-pc-daniell-cell', 'c11-pc-h2o2-disprop'],
    scene: { simType: 'daniell_cell', anodeLabel: 'Zn → Zn²⁺ + 2e⁻', cathodeLabel: 'Cu²⁺ + 2e⁻ → Cu' }
  },
  {
    id: 'c11-pc-h2o2-disprop', title: 'Hydrogen Peroxide (Open-Book & Disproportionation)', formula: '2H₂O₂ → 2H₂O + O₂',
    cls: '11', branch: 'PC', chapter: 'Redox Reactions', type: 'molecule',
    stats: [['O Oxidation State', '−1 (intermediate)'], ['Dihedral Angle', '111.5° (gas) / 90.2° (solid)'], ['Structure', 'Non-planar Open-Book'], ['Reaction Type', 'Disproportionation']],
    summary: 'H₂O₂ has a non-planar open-book geometry due to lone-pair repulsion on adjacent oxygen atoms. Because O is in the −1 state, it simultaneously oxidizes to O₂ (0) and reduces to H₂O (−2).',
    notes: ['Acts as BOTH oxidizing and reducing agent in acidic and basic media.', 'Stored in dark wax-lined bottles because light and alkali catalyze decomposition.'],
    tags: ['h2o2', 'open book', 'disproportionation', 'redox', 'peroxide'],
    related: ['c11-pc-redox-transfer', 'c12-ioc-cro5-butterfly'],
    scene: {
      atoms: [['O', -0.74, 0, 0], ['O', 0.74, 0, 0], ['H', -1.15, 0.85, 0.25], ['H', 1.15, -0.35, 0.82]],
      bonds: [[0,1,1], [0,2,1], [1,3,1]]
    }
  }
]);
