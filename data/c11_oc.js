/* Class 11 — Organic Chemistry (OC) — 30 Interactive 3D Models & Animated Mechanisms */
window.CHEM_ATLAS_DATA = (window.CHEM_ATLAS_DATA || []).concat([
  // Chapter 8: Organic Chemistry — Basic Principles & Techniques (GOC)
  {
    id: 'c11-oc-ethane-staggered', title: 'Ethane — Staggered Conformation (Newman 3D)', formula: 'CH₃—CH₃ (Dihedral 60°)',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Dihedral Angle', '60°'], ['Torsional Strain', 'Minimum (0 kJ/mol)'], ['Energy Barrier', '12.5 kJ/mol to Eclipsed'], ['Hybridization', 'sp³–sp³']],
    summary: 'In staggered ethane, the C–H bonds of the front and back carbons sit 60° apart, minimizing electron-cloud repulsion (torsional strain) and allowing σ → σ* hyperconjugation.',
    notes: ['Rotation around the C–C σ bond is nearly free at room temperature (barrier only 12.5 kJ/mol).'],
    tags: ['ethane', 'staggered', 'newman', 'conformation', 'torsional strain'],
    related: ['c11-oc-ethane-eclipsed', 'c11-oc-butane-anti'],
    scene: {
      atoms: [['C', 0, 0, -0.77], ['C', 0, 0, 0.77], ['H', 0, 1.02, -1.14], ['H', 0.88, -0.51, -1.14], ['H', -0.88, -0.51, -1.14], ['H', 0, -1.02, 1.14], ['H', 0.88, 0.51, 1.14], ['H', -0.88, 0.51, 1.14]],
      bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1],[1,7,1]]
    }
  },
  {
    id: 'c11-oc-ethane-eclipsed', title: 'Ethane — Eclipsed Conformation', formula: 'CH₃—CH₃ (Dihedral 0°)',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Dihedral Angle', '0°'], ['Relative Energy', '+12.5 kJ/mol (Max)'], ['Cause', 'Torsional strain (3 H–H)'], ['Stability', 'Least stable conformer']],
    summary: 'Front and back C–H bonds align directly behind one another (0° dihedral angle), creating maximum torsional repulsion.',
    notes: ['Infinite conformations (skew) exist between eclipsed and staggered.'],
    tags: ['ethane', 'eclipsed', 'conformation', 'torsional strain'],
    related: ['c11-oc-ethane-staggered', 'c11-oc-butane-anti'],
    scene: {
      atoms: [['C', 0, 0, -0.77], ['C', 0, 0, 0.77], ['H', 0, 1.02, -1.14], ['H', 0.88, -0.51, -1.14], ['H', -0.88, -0.51, -1.14], ['H', 0, 1.02, 1.14], ['H', 0.88, -0.51, 1.14], ['H', -0.88, -0.51, 1.14]],
      bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1],[1,7,1]]
    }
  },
  {
    id: 'c11-oc-butane-anti', title: 'n-Butane — Anti vs Gauche Conformation', formula: 'CH₃—CH₂—CH₂—CH₃',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Anti (180°)', 'Most Stable (0 kJ/mol)'], ['Gauche (60°)', '+3.8 kJ/mol (Steric)'], ['Fully Eclipsed (0°)', '+19 kJ/mol'], ['Exception', 'Ethylene glycol prefers Gauche (H-bond)']],
    summary: 'In the Anti conformer of n-butane, the two bulky terminal –CH₃ groups sit 180° apart, eliminating van der Waals steric clash.',
    notes: ['Trap: In ethylene glycol (HOCH₂CH₂OH) and 2-fluoroethanol, Gauche is MORE stable than Anti due to intramolecular H-bonding!'],
    tags: ['butane', 'anti', 'gauche', 'conformation', 'steric hindrance'],
    related: ['c11-oc-ethane-staggered', 'c11-oc-cyclohexane-chair'],
    scene: {
      atoms: [['C', -1.8, -0.5, 0], ['C', -0.6, 0.4, 0], ['C', 0.6, -0.4, 0], ['C', 1.8, 0.5, 0], ['H', -0.6, 1.05, 0.85], ['H', -0.6, 1.05, -0.85], ['H', 0.6, -1.05, 0.85], ['H', 0.6, -1.05, -0.85]],
      bonds: [[0,1,1],[1,2,1],[2,3,1],[1,4,1],[1,5,1],[2,6,1],[2,7,1]]
    }
  },
  {
    id: 'c11-oc-cyclohexane-chair', title: 'Cyclohexane — Chair Conformation (Axial/Equatorial)', formula: 'C₆H₁₂ (Chair)',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Angle Strain', 'Zero (All C–C–C = 109.5°)'], ['Torsional Strain', 'Zero (All bonds staggered)'], ['Positions', '6 Axial + 6 Equatorial'], ['Substituent Pref', 'Bulky groups prefer Equatorial']],
    summary: 'The chair conformation of cyclohexane is completely strain-free. Bulky groups (like tert-butyl) strongly prefer equatorial sites to avoid 1,3-diaxial steric repulsions.',
    notes: ['Ring flip interconverts every axial bond to equatorial and vice versa.', 'Stability order: Chair > Twist-boat > Boat > Half-chair.'],
    tags: ['cyclohexane', 'chair', 'axial', 'equatorial', 'conformation'],
    related: ['c11-oc-cyclohexane-boat', 'c12-oc-glucose-alpha'],
    scene: { builder: 'cyclohexane', args: ['chair'] }
  },
  {
    id: 'c11-oc-cyclohexane-boat', title: 'Cyclohexane — Boat Conformation (Flagpole Clash)', formula: 'C₆H₁₂ (Boat)',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Energy vs Chair', '+29 kJ/mol higher'], ['Strain Source', 'Flagpole H–H + 4 Eclipsed C–H'], ['Angle Strain', 'Near Zero'], ['Relief', 'Twists slightly to Twist-Boat']],
    summary: 'The boat conformer suffers from both eclipsed C–H bonds along the sides and steric flagpole repulsion between the C1 and C4 inward-pointing hydrogens.',
    notes: ['Always less stable than Chair unless locked by a bridged bicyclic system (like norbornane).'],
    tags: ['cyclohexane', 'boat', 'flagpole', 'conformation'],
    related: ['c11-oc-cyclohexane-chair'],
    scene: { builder: 'cyclohexane', args: ['boat'] }
  },
  {
    id: 'c11-oc-carbocation', title: 'Carbocation (sp² Planar, Empty p-Orbital)', formula: 'R₃C⁺ (6 valence e⁻)',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Hybridization', 'sp² (Trigonal Planar, 120°)'], ['Electrons', '6 e⁻ (Sextet, Diamagnetic)'], ['Stability Order', '3° > 2° > 1° > CH₃⁺'], ['Key Feature', 'Rearranges via 1,2-H/Me shift']],
    summary: 'A positively charged carbon with an empty perpendicular 2p orbital. Stabilized by +I inductive effect, hyperconjugation (more α-H), and resonance (allylic/benzylic/tropylium).',
    notes: ['Planar sp² geometry causes racemization in SN1 reactions (nucleophile attacks from top or bottom equally).', 'Cyclopropylmethyl carbocation is extraordinarily stable via σ-conjugation.'],
    tags: ['carbocation', 'sp2', 'planar', 'hyperconjugation', 'reactive intermediate'],
    related: ['c12-oc-sn1-mechanism', 'c11-oc-carbanion', 'c11-oc-free-radical'],
    scene: { builder: 'vsepr', args: ['C', 'H', 'trigonal_planar', { d: 1.5 }] }
  },
  {
    id: 'c11-oc-tbutyl-carbocation', title: 'tert-Butyl Carbocation (9 α-H Hyperconjugation)', formula: '(CH₃)₃C⁺',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['α-Hydrogens', '9 (10 resonance forms)'], ['Geometry', 'Planar around C⁺'], ['Effect', 'No-bond resonance (σ–p)'], ['SN1 Rate', 'Fastest among alkyl halides']],
    summary: 'Nine C–H σ bonds on adjacent methyl groups overlap with the vacant 2p orbital of the central sp² carbon, heavily dispersing the positive charge.',
    notes: ['More α-H atoms ⇒ more hyperconjugative structures ⇒ higher carbocation and alkene stability.'],
    tags: ['tert-butyl', 'carbocation', 'hyperconjugation', 'alpha hydrogen', 'goc'],
    related: ['c11-oc-carbocation', 'c12-oc-sn1-mechanism'],
    scene: {
      atoms: [['C', 0, 0, 0, 'C+ (sp²)'], ['C', 1.5, 0, 0], ['C', -0.75, 1.3, 0], ['C', -0.75, -1.3, 0], ['H', 1.9, 0.7, 0.6], ['H', 1.9, -0.7, 0.6], ['H', 1.9, 0, -0.8], ['H', -1.5, 1.5, 0.6], ['H', -0.2, 2.0, -0.6], ['H', -1.5, -1.5, 0.6], ['H', -0.2, -2.0, -0.6]],
      bonds: [[0,1,1],[0,2,1],[0,3,1],[1,4,1],[1,5,1],[1,6,1],[2,7,1],[2,8,1],[3,9,1],[3,10,1]]
    }
  },
  {
    id: 'c11-oc-carbanion', title: 'Methyl Carbanion (sp³ Pyramidal)', formula: ':CH₃⁻ (8 valence e⁻)',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Hybridization', 'sp³ (Trigonal Pyramidal)'], ['Electrons', '8 e⁻ (Octet, Diamagnetic)'], ['Stability Order', 'CH₃⁻ > 1° > 2° > 3°'], ['Stabilized By', '−I, −M (NO₂, CN, C=O)']],
    summary: 'Electron-rich carbon bearing a lone pair in an sp³ orbital (isoelectronic with NH₃). Electron-donating alkyl groups (+I) destabilize it, reversing the carbocation stability order.',
    notes: ['When conjugated with C=O (enolate) or phenyl ring, the carbanion rehybridizes to planar sp² for resonance.'],
    tags: ['carbanion', 'sp3', 'pyramidal', 'nucleophile', 'goc'],
    related: ['c11-oc-carbocation', 'c12-oc-aldol-mech'],
    scene: { builder: 'vsepr', args: ['C', 'H', 'trigonal_pyramidal', { angle: 107 }] }
  },
  {
    id: 'c11-oc-free-radical', title: 'Alkyl Free Radical (Unpaired Odd Electron)', formula: '·CH₃ (7 valence e⁻)',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Hybridization', 'sp² Planar (7 e⁻)'], ['Magnetism', 'Paramagnetic (1 unpaired e⁻)'], ['Stability Order', 'Benzylic > Allylic > 3° > 2° > 1°'], ['Formation', 'Homolytic cleavage (hν / ROOR)']],
    summary: 'Generated by homolytic bond fission under UV light, heat, or peroxides. Stabilized by hyperconjugation and resonance just like carbocations, but does NOT undergo rearrangement.',
    notes: ['Exam trap: Free radicals do NOT rearrange (unlike carbocations)!'],
    tags: ['free radical', 'homolysis', 'paramagnetic', 'goc'],
    related: ['c11-oc-radical-halogenation', 'c11-oc-kharasch-mech'],
    scene: { builder: 'vsepr', args: ['C', 'H', 'trigonal_planar', { d: 1.48 }] }
  },
  {
    id: 'c11-oc-carbene', title: 'Dichlorocarbene (:CCl₂) — Electrophilic Intermediate', formula: ':CCl₂ (6 e⁻, Neutral)',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Electrons', '6 valence e⁻ (Neutral)'], ['Role', 'Electrophile (Reimer-Tiemann)'], ['Singlet', 'sp² Bent, paired e⁻, vacant p'], ['Triplet', 'sp Linear, 2 unpaired e⁻']],
    summary: 'Neutral divalent carbon species with two non-bonding electrons. Singlet :CCl₂ (generated from CHCl₃ + NaOH) is the active electrophile in Reimer-Tiemann and Carbylamine reactions.',
    notes: ['For :CH₂, Triplet is more stable; for :CCl₂, Singlet is more stable due to Cl→C pπ–pπ back-donation!'],
    tags: ['carbene', 'ccl2', 'reimer tiemann', 'carbylamine', 'electrophile'],
    related: ['c12-oc-reimer-tiemann', 'c12-oc-carbylamine'],
    scene: { builder: 'vsepr', args: ['C', 'Cl', 'bent_120', { angle: 109 }] }
  },
  {
    id: 'c11-oc-inductive-chloroacetic', title: 'Inductive Effect (−I in Chloroacetic Acid)', formula: 'Cl—CH₂—COOH',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Effect Type', 'Permanent σ-bond polarization'], ['Distance Decay', 'Negligible beyond 3–4 carbons'], ['Acidity Order', 'CCl₃COOH > CHCl₂COOH > CH₂ClCOOH > CH₃COOH'], ['pKa Drop', '4.76 → 2.86 (1 Cl) → 0.65 (3 Cl)']],
    summary: 'Electronegative chlorine pulls electron density through the σ framework (−I), dispersing the negative charge of the conjugate carboxylate anion and strongly boosting acidity.',
    notes: ['−I order: −NF₃⁺ > −NR₃⁺ > −NO₂ > −CN > −COOH > −F > −Cl > −Br > −I.'],
    tags: ['inductive effect', 'acidity', 'chloroacetic acid', 'goc'],
    related: ['c12-oc-acetic-benzoic'],
    scene: {
      atoms: [['Cl', -2.4, 0.3, 0], ['C', -0.9, -0.2, 0], ['C', 0.5, 0.2, 0], ['O', 0.9, 1.35, 0], ['O', 1.4, -0.75, 0], ['H', 2.25, -0.4, 0], ['H', -0.95, -0.9, 0.85], ['H', -0.95, -0.9, -0.85]],
      bonds: [[0,1,1],[1,2,1],[2,3,2],[2,4,1],[4,5,1],[1,6,1],[1,7,1]]
    }
  },
  {
    id: 'c11-oc-phenoxide-resonance', title: 'Phenoxide Ion — Resonance & Acidity of Phenol', formula: 'C₆H₅O⁻',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Resonance Forms', '5 (Charge on O & ortho/para C)'], ['Phenol pKa', '10.0 (vs Ethanol 15.9)'], ['Directing Group', 'Strongly Activating o,p-Director'], ['Why Acidic', 'Charge delocalized without separation']],
    summary: 'Deprotonation of phenol gives the phenoxide ion, whose negative charge delocalizes into the ortho and para positions of the aromatic ring—making phenol ~10⁶ times more acidic than ethanol.',
    notes: ['Electron-withdrawing groups (−NO₂) at o/p stabilize phenoxide dramatically (Picric acid, 2,4,6-trinitrophenol, has pKa = 0.38!).'],
    tags: ['phenoxide', 'resonance', 'phenol acidity', 'mesomeric effect', 'goc'],
    related: ['c12-oc-onitrophenol', 'c12-oc-kolbe-mech'],
    scene: { builder: 'benzene', args: [{ 0: 'O' }] }
  },
  {
    id: 'c11-oc-cis-trans-butene', title: 'Geometric Isomerism (cis- vs trans-But-2-ene)', formula: 'CH₃—CH=CH—CH₃',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Condition', 'Restricted C=C rotation + abC=Cab'], ['Dipole Moment', 'cis (0.33 D) > trans (0 D)'], ['Boiling Point', 'cis (3.7 °C) > trans (0.9 °C)'], ['Melting Point', 'trans > cis (better packing)']],
    summary: 'Because rotation around the C=C π bond is locked, placing both –CH₃ groups on the same side (cis/Z) vs opposite sides (trans/E) creates distinct diastereomers with different physical properties.',
    notes: ['trans-But-2-ene is more thermodynamically stable (lower heat of hydrogenation) due to less steric repulsion.'],
    tags: ['cis trans', 'geometrical isomerism', 'ez', 'alkene', 'diastereomer'],
    related: ['c11-oc-ethene', 'c11-oc-lactic-enantiomer'],
    scene: {
      atoms: [['C', -0.67, 0, 0], ['C', 0.67, 0, 0], ['C', -1.55, 1.15, 0], ['C', 1.55, 1.15, 0], ['H', -1.25, -0.9, 0], ['H', 1.25, -0.9, 0]],
      bonds: [[0,1,2],[0,2,1],[1,3,1],[0,4,1],[1,5,1]]
    }
  },
  {
    id: 'c11-oc-lactic-enantiomer', title: 'Optical Isomerism — Chiral Lactic Acid (R/S)', formula: 'CH₃—CH(OH)—COOH',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Chiral Center', 'sp³ C with 4 different groups'], ['CIP Priority', '−OH > −COOH > −CH₃ > −H'], ['Enantiomers', 'Non-superimposable mirror images'], ['Optical Activity', 'Equal & opposite rotation (±)']],
    summary: 'A tetrahedral carbon bonded to four distinct groups lacks any plane or center of symmetry, existing as a pair of enantiomers (d/l or R/S) that rotate plane-polarized light in opposite directions.',
    notes: ['50:50 mixture of (+)- and (−)-enantiomers is a racemic mixture (optically inactive by external compensation).'],
    tags: ['chirality', 'enantiomer', 'optical isomerism', 'lactic acid', 'cip'],
    related: ['c11-oc-meso-tartaric', 'c12-oc-sn1-mechanism'],
    scene: {
      atoms: [['C', 0, 0, 0, 'C*'], ['O', 0, 1.45, 0, 'OH'], ['C', 1.38, -0.5, 0.5, 'COOH'], ['C', -1.35, -0.5, 0.55, 'CH₃'], ['H', 0, -0.55, -1.25, 'H']],
      bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1]]
    }
  },
  {
    id: 'c11-oc-meso-tartaric', title: 'Meso-Tartaric Acid (Internal Plane of Symmetry)', formula: 'HOOC—CH(OH)—CH(OH)—COOH',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Chiral Centers', '2 (One R, One S)'], ['Symmetry', 'Internal Plane (σ) present'], ['Optical Activity', 'Inactive (Internal Compensation)'], ['Isomers of Tartaric', '3 total (d, l, meso)']],
    summary: 'Despite possessing two asymmetric carbons, meso-tartaric acid is optically inactive because its top half is the exact mirror reflection of its bottom half.',
    notes: ['Meso compound + either active enantiomer are DIASTEREOMERS (different melting points and solubilities).'],
    tags: ['meso', 'tartaric acid', 'plane of symmetry', 'stereochemistry'],
    related: ['c11-oc-lactic-enantiomer'],
    scene: {
      atoms: [['C', 0, 0.77, 0, 'C2(R)'], ['C', 0, -0.77, 0, 'C3(S)'], ['C', 0, 1.95, -0.8, 'COOH'], ['C', 0, -1.95, -0.8, 'COOH'], ['O', 1.25, 0.85, 0.55, 'OH'], ['O', 1.25, -0.85, 0.55, 'OH'], ['H', -1.05, 0.85, 0.55], ['H', -1.05, -0.85, 0.55]],
      bonds: [[0,1,1],[0,2,1],[1,3,1],[0,4,1],[1,5,1],[0,6,1],[1,7,1]]
    }
  },
  {
    id: 'c11-oc-keto-enol', title: 'Keto–Enol Tautomerism (Acetylacetone)', formula: 'CH₃COCH₂COCH₃ ⇌ Enol',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['Requirement', 'Acidic α-Hydrogen'], ['Acetone Enol %', '< 0.001%'], ['Acetylacetone Enol', '~76% (H-bond + Conjugation)'], ['Type', 'Dynamic Structural Isomerism']],
    summary: 'Rapid 1,3-proton migration interconverts a keto form and an enol form. In β-diketones like acetylacetone, intramolecular H-bonding and conjugation make the enol form dominant.',
    notes: ['Phenol exists ~100% in the enol form because of aromatic stabilization energy.'],
    tags: ['tautomerism', 'keto enol', 'alpha hydrogen', 'acetylacetone'],
    related: ['c12-oc-aldol-mech'],
    scene: {
      atoms: [['C', -1.4, 0, 0], ['C', 0, -0.8, 0], ['C', 1.4, 0, 0], ['O', -1.4, 1.35, 0], ['O', 1.4, 1.35, 0], ['H', 0, 1.45, 0, 'H-bond'], ['C', -2.7, -0.7, 0], ['C', 2.7, -0.7, 0]],
      bonds: [[0,1,1.5],[1,2,1.5],[0,3,1.5],[2,4,1.5],[3,5,1],[5,4,0.5],[0,6,1],[2,7,1]]
    }
  },

  // Chapter 9: Hydrocarbons (Structures + 6 Full 3D Animated Mechanisms)
  {
    id: 'c11-oc-ethene', title: 'Ethene (C₂H₄) — Planar sp² Double Bond', formula: 'H₂C=CH₂',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'molecule',
    stats: [['Hybridization', 'sp² (Planar, 120°)'], ['C=C Length', '134 pm (1σ + 1π)'], ['Rotation', 'Restricted'], ['Reaction Type', 'Electrophilic Addition']],
    summary: 'All six atoms of ethene lie in one plane. The exposed π-electron cloud above and below the C=C plane makes alkenes nucleophiles toward electrophiles like H⁺, Br₂, and O₃.',
    notes: ['Contains 5 σ bonds and 1 π bond.'],
    tags: ['ethene', 'alkene', 'double bond', 'sp2', 'hydrocarbons'],
    related: ['c11-oc-ethyne', 'c11-oc-markovnikov-mech'],
    scene: {
      atoms: [['C', -0.67, 0, 0], ['C', 0.67, 0, 0], ['H', -1.25, 0.92, 0], ['H', -1.25, -0.92, 0], ['H', 1.25, 0.92, 0], ['H', 1.25, -0.92, 0]],
      bonds: [[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]]
    }
  },
  {
    id: 'c11-oc-ethyne', title: 'Ethyne / Acetylene (C₂H₂) — Linear Triple Bond', formula: 'H—C≡C—H',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'molecule',
    stats: [['Hybridization', 'sp (Linear, 180°)'], ['C≡C Length', '120 pm (1σ + 2π)'], ['Acidity', 'Terminal H is acidic (pKa 25)'], ['Test', 'White ppt with Ammoniacal AgNO₃']],
    summary: 'Two mutually perpendicular π bonds form a cylindrical electron cloud around the C–C σ bond. High 50% s-character makes terminal C–H protons removable by NaNH₂ or Na metal.',
    notes: ['Red-brown Cu₂C₂ precipitate with ammoniacal Cu₂Cl₂ distinguishes terminal alkynes from internal alkynes (like but-2-yne).'],
    tags: ['ethyne', 'acetylene', 'alkyne', 'triple bond', 'sp', 'acidic'],
    related: ['c11-oc-ethene', 'c11-ioc-hyb-sp'],
    scene: {
      atoms: [['H', -1.65, 0, 0], ['C', -0.6, 0, 0], ['C', 0.6, 0, 0], ['H', 1.65, 0, 0]],
      bonds: [[0,1,1],[1,2,3],[2,3,1]]
    }
  },
  {
    id: 'c11-oc-butadiene', title: '1,3-Butadiene — Conjugated Diene', formula: 'CH₂=CH—CH=CH₂',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'molecule',
    stats: [['Hybridization', 'All 4 C are sp²'], ['C2–C3 Bond', '146 pm (Partial double bond)'], ['Conformer', 's-trans (more stable)'], ['Addition', '1,2 (Kinetic) vs 1,4 (Thermodynamic)']],
    summary: 'Four parallel p-orbitals overlap continuously across all four carbons, shortening the central C2–C3 bond and lowering the heat of hydrogenation via resonance.',
    notes: ['Low temperature favors 1,2-addition (kinetic product); higher temperature favors 1,4-addition (more substituted alkene).'],
    tags: ['butadiene', 'conjugated diene', 'resonance', 'hydrocarbons'],
    related: ['c11-oc-benzene', 'c11-oc-ethene'],
    scene: {
      atoms: [['C', -1.9, -0.5, 0], ['C', -0.65, 0.35, 0], ['C', 0.65, -0.35, 0], ['C', 1.9, 0.5, 0], ['H', -2.85, -0.1, 0], ['H', -1.85, -1.55, 0], ['H', -0.65, 1.4, 0], ['H', 0.65, -1.4, 0], ['H', 2.85, 0.1, 0], ['H', 1.85, 1.55, 0]],
      bonds: [[0,1,2],[1,2,1.5],[2,3,2],[0,4,1],[0,5,1],[1,6,1],[2,7,1],[3,8,1],[3,9,1]]
    }
  },
  {
    id: 'c11-oc-cyclopropane', title: 'Cyclopropane — Baeyer Angle Strain (Banana Bonds)', formula: 'C₃H₆',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'molecule',
    stats: [['Internal Angle', '60° (vs 109.5° ideal)'], ['Ring Strain', '115 kJ/mol (High)'], ['Bond Type', 'Bent C–C "Banana" bonds'], ['Reactivity', 'Undergoes ring-opening addition']],
    summary: 'Severe geometric compression forces the C–C sp³ orbitals to overlap off-axis, creating bent bonds and high ring strain that lets cyclopropane react with H₂/Ni and Br₂ like an alkene.',
    notes: ['All three carbons are strictly coplanar with all 6 C–H bonds eclipsed.'],
    tags: ['cyclopropane', 'angle strain', 'baeyer strain', 'cycloalkane'],
    related: ['c11-oc-cyclohexane-chair'],
    scene: {
      atoms: [['C', 0, 0.88, 0], ['C', -0.76, -0.44, 0], ['C', 0.76, -0.44, 0], ['H', 0, 1.5, 0.85], ['H', 0, 1.5, -0.85], ['H', -1.35, -0.8, 0.85], ['H', -1.35, -0.8, -0.85], ['H', 1.35, -0.8, 0.85], ['H', 1.35, -0.8, -0.85]],
      bonds: [[0,1,1],[1,2,1],[2,0,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1],[2,7,1],[2,8,1]]
    }
  },
  {
    id: 'c11-oc-benzene', title: 'Benzene (C₆H₆) — Aromatic 6π Ring (Hückel 4n+2)', formula: 'C₆H₆',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'molecule',
    stats: [['Hybridization', 'sp² Planar (120°)'], ['C–C Bond Length', 'All 139 pm (BO = 1.5)'], ['Resonance Energy', '150 kJ/mol (36 kcal/mol)'], ['Hückel Rule', '4n + 2 = 6 π e⁻ (n=1)']],
    summary: 'Six delocalized π electrons circulate in two continuous toroidal clouds above and below the hexagonal σ framework, giving extraordinary aromatic stability and favoring substitution over addition.',
    notes: ['Contains 12 σ bonds and 3 delocalized π bonds.', 'Aromaticity requires: cyclic, planar, fully conjugated, and (4n+2) π electrons.'],
    tags: ['benzene', 'aromatic', 'huckel', 'resonance', 'hydrocarbons'],
    related: ['c11-oc-nitration-mech', 'c11-oc-friedel-crafts', 'c11-ioc-borazine'],
    scene: { builder: 'benzene', args: [{}] }
  },
  {
    id: 'c11-oc-toluene', title: 'Toluene (Methylbenzene) — o,p-Directing Activation', formula: 'C₆H₅—CH₃',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'molecule',
    stats: [['Directing Effect', 'Ortho / Para (+H, +I)'], ['Reactivity', '~25× faster than Benzene'], ['Side-Chain Ox', 'KMnO₄ → Benzoic Acid'], ['Etard Reaction', 'CrO₂Cl₂ → Benzaldehyde']],
    summary: 'The methyl group activates the benzene ring through +I and hyperconjugation, increasing electron density at ortho and para carbons.',
    notes: ['Cl₂ + FeCl₃ (dark) gives o/p-chlorotoluene (EAS); Cl₂ + hν gives benzyl chloride C₆H₅CH₂Cl (Free Radical)!'],
    tags: ['toluene', 'methylbenzene', 'ortho para', 'etard', 'hydrocarbons'],
    related: ['c11-oc-benzene', 'c11-oc-friedel-crafts'],
    scene: { builder: 'benzene', args: [{ 0: { type: 'CH3' } }] }
  },
  {
    id: 'c11-oc-naphthalene', title: 'Naphthalene — Fused 10π Aromatic System', formula: 'C₁₀H₈ (4n+2, n=2)',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'molecule',
    stats: [['π Electrons', '10 (Hückel n = 2)'], ['Resonance Energy', '255 kJ/mol'], ['Structure', '2 fused planar benzene rings'], ['Property', 'Sublimes readily']],
    summary: 'Two fused hexagonal aromatic rings sharing a central C–C bond, obeying Hückel’s 4n + 2 rule with 10 delocalized π electrons.',
    notes: ['Electrophilic substitution occurs preferentially at the α (C1) position.'],
    tags: ['naphthalene', 'aromatic', 'huckel', 'polycyclic'],
    related: ['c11-oc-benzene'],
    scene: {
      atoms: [
        ['C', -1.2, 1.2, 0], ['C', 0, 0.7, 0], ['C', 0, -0.7, 0], ['C', -1.2, -1.2, 0], ['C', -2.4, -0.6, 0], ['C', -2.4, 0.6, 0],
        ['C', 1.2, 1.2, 0], ['C', 2.4, 0.6, 0], ['C', 2.4, -0.6, 0], ['C', 1.2, -1.2, 0]
      ],
      bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[1,6,1.5],[6,7,1.5],[7,8,1.5],[8,9,1.5],[9,2,1.5]],
      ringPi: [[-1.2,0,0,0,0,1,0.8], [1.2,0,0,0,0,1,0.8]]
    }
  },
  {
    id: 'c11-oc-propene', title: 'Propene — Unsymmetrical Alkene (3 α-H)', formula: 'CH₃—CH=CH₂',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'molecule',
    stats: [['α-Hydrogens', '3 (Hyperconjugation)'], ['Dipole Moment', '0.36 D (Polar)'], ['Markovnikov Add', 'HBr → 2-Bromopropane'], ['Peroxide Add', 'HBr/ROOR → 1-Bromopropane']],
    summary: 'Simplest unsymmetrical alkene; methyl hyperconjugation stabilizes the secondary carbocation formed at C2 during electrophilic addition.',
    notes: ['Reactivity of alkenes with HX follows stability of the carbocation intermediate.'],
    tags: ['propene', 'alkene', 'markovnikov', 'hydrocarbons'],
    related: ['c11-oc-markovnikov-mech', 'c11-oc-kharasch-mech'],
    scene: {
      atoms: [['C', -1.5, -0.4, 0], ['C', -0.2, 0.35, 0], ['C', 1.1, -0.25, 0], ['H', -1.55, -1.25, 0.6], ['H', -1.55, -1.25, -0.6], ['H', -2.35, 0.25, 0], ['H', -0.2, 1.4, 0], ['H', 1.95, 0.3, 0], ['H', 1.2, -1.3, 0]],
      bonds: [[0,1,1],[1,2,2],[0,3,1],[0,4,1],[0,5,1],[1,6,1],[2,7,1],[2,8,1]]
    }
  },

  // 6 Animated 3D Mechanisms for Class 11 OC
  {
    id: 'c11-oc-radical-halogenation', title: 'Free Radical Chlorination of Methane (Mechanism)', formula: 'CH₄ + Cl₂ —(hν)→ CH₃Cl + HCl',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'mechanism',
    stats: [['Mechanism', 'Free Radical Substitution'], ['Steps', 'Initiation → Propagation → Termination'], ['Reactivity', 'F₂ > Cl₂ > Br₂ > I₂'], ['Selectivity', 'Br₂ is highly selective (3° >> 2° > 1°)']],
    summary: 'UV light homolytically cleaves Cl–Cl into two chlorine radicals. A Cl· abstracts H from CH₄ to form planar ·CH₃, which then captures Cl from Cl₂ to propagate the chain.',
    equation: 'CH₄ + Cl₂ —(hν / 520–670 K)→ CH₃Cl + HCl',
    reagents: 'Cl₂, UV light (hν) or heat',
    steps: ['Initiation: Cl–Cl homolytically cleaves under UV light into 2 Cl· radicals.', 'Propagation 1: Cl· abstracts H from CH₄ forming HCl + planar ·CH₃ radical (RDS).', 'Propagation 2: ·CH₃ attacks Cl₂ forming CH₃Cl and regenerating Cl·.', 'Termination: Radical-radical coupling (e.g., ·CH₃ + ·CH₃ → C₂H₆ trace byproduct).'],
    notes: ['Trace ethane (C₂H₆) proves the free radical mechanism!', 'Iodination is reversible and requires an oxidizing agent (HIO₃ or HNO₃) to destroy HI.'],
    tags: ['free radical', 'halogenation', 'chlorination', 'methane', 'mechanism'],
    related: ['c11-oc-free-radical', 'c11-oc-kharasch-mech'],
    scene: {
      stages: [
        { label: 'Approach', caption: 'Cl· radical (from UV homolysis of Cl₂) approaches tetrahedral CH₄.',
          atoms: [['C', -0.6, 0, 0], ['H', -1.5, 0.8, 0], ['H', -1.2, -0.7, 0.7], ['H', -1.2, -0.7, -0.7], ['H', 0.45, 0, 0], ['Cl', 2.4, 0, 0, 'Cl·']],
          bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1]] },
        { label: 'H-Abstraction TS‡', caption: 'C–H bond stretches while H···Cl bond forms; carbon flattens toward planar sp² radical.',
          atoms: [['C', -0.9, 0, 0], ['H', -1.1, 1.05, 0], ['H', -1.1, -0.55, 0.9], ['H', -1.1, -0.55, -0.9], ['H', 0.55, 0, 0], ['Cl', 1.9, 0, 0, 'Cl']],
          bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,0.5],[4,5,0.5]] },
        { label: 'Methyl Radical + HCl', caption: 'Planar ·CH₃ radical and HCl separate; ·CH₃ now propagates with Cl₂ to form CH₃Cl.',
          atoms: [['C', -1.4, 0, 0, '·CH₃'], ['H', -1.4, 1.05, 0], ['H', -1.4, -0.55, 0.92], ['H', -1.4, -0.55, -0.92], ['H', 1.2, 0, 0], ['Cl', 2.35, 0, 0, 'HCl']],
          bonds: [[0,1,1],[0,2,1],[0,3,1],[4,5,1]] }
      ]
    }
  },
  {
    id: 'c11-oc-markovnikov-mech', title: 'Electrophilic Addition (Markovnikov’s Rule Mechanism)', formula: 'CH₃CH=CH₂ + HBr → CH₃CH(Br)CH₃',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'mechanism',
    stats: [['Mechanism', 'Electrophilic Addition (AdE2)'], ['Intermediate', 'More stable 2° Carbocation'], ['Rate Determining', 'Step 1 (Protonation of π bond)'], ['Major Product', '2-Bromopropane']],
    summary: 'The π bond of propene attacks H⁺ of HBr at the terminal carbon so the positive charge develops on the internal secondary carbon (stabilized by 6 α-H), followed by fast Br⁻ capture.',
    equation: 'CH₃—CH=CH₂ + HBr → CH₃—CH(Br)—CH₃ (Major)',
    reagents: 'HX (HCl, HBr, HI) in absence of peroxides',
    steps: ['Step 1 (Slow/RDS): π electrons protonate at C1 to generate the more stable 2° isopropyl carbocation.', 'Step 2 (Fast): Nucleophilic Br⁻ attacks the planar sp² carbocation from either face to yield 2-bromopropane.'],
    notes: ['Because a carbocation forms, 1,2-hydride or methyl shifts CAN occur when a 3° carbocation is adjacent!', 'Reactivity order: HI > HBr > HCl > HF.'],
    tags: ['markovnikov', 'electrophilic addition', 'alkene', 'carbocation', 'mechanism'],
    related: ['c11-oc-kharasch-mech', 'c11-oc-carbocation'],
    scene: {
      stages: [
        { label: 'π-Attack on H⁺', caption: 'Electron-rich C=C π bond approaches polar Hδ⁺–Brδ⁻.',
          atoms: [['C', -1.7, -0.3, 0, 'CH₃'], ['C', -0.4, 0.3, 0, 'C2'], ['C', 0.95, 0.3, 0, 'C1'], ['H', 1.0, 2.0, 0, 'H+'], ['Br', 2.3, 2.2, 0, 'Br−']],
          bonds: [[0,1,1],[1,2,2],[3,4,1]] },
        { label: '2° Carbocation', caption: 'H adds to C1 leaving a planar 2° carbocation at C2; Br⁻ moves into attack position.',
          atoms: [['C', -1.7, -0.3, 0, 'CH₃'], ['C', -0.35, 0.25, 0, 'C2+'], ['C', 1.05, -0.25, 0, 'CH₃'], ['H', 1.3, 0.8, 0], ['Br', -0.35, 2.2, 0, 'Br−']],
          bonds: [[0,1,1],[1,2,1],[2,3,1],[1,4,0.5]] },
        { label: '2-Bromopropane', caption: 'Br⁻ bonds to C2 yielding the Markovnikov product 2-bromopropane.',
          atoms: [['C', -1.7, -0.4, 0, 'CH₃'], ['C', -0.35, 0.1, 0, 'C2'], ['C', 1.05, -0.4, 0, 'CH₃'], ['H', 1.3, 0.65, 0], ['Br', -0.35, 1.75, 0, 'Br']],
          bonds: [[0,1,1],[1,2,1],[2,3,1],[1,4,1]] }
      ]
    }
  },
  {
    id: 'c11-oc-kharasch-mech', title: 'Anti-Markovnikov Peroxide Effect (Kharasch Mechanism)', formula: 'CH₃CH=CH₂ + HBr —(ROOR)→ CH₃CH₂CH₂Br',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'mechanism',
    stats: [['Mechanism', 'Free Radical Addition'], ['Intermediate', 'More stable 2° Free Radical'], ['Works ONLY With', 'HBr (NOT HCl or HI!)'], ['Major Product', '1-Bromopropane']],
    summary: 'In the presence of benzoyl peroxide (ROOR), Br· radical adds FIRST to the terminal C1 carbon to generate the more stable 2° carbon radical at C2, reversing regioselectivity.',
    equation: 'CH₃—CH=CH₂ + HBr —(R₂O₂)→ CH₃—CH₂—CH₂Br',
    reagents: 'HBr + Organic Peroxide (PhCO–O–O–COPh)',
    steps: ['Initiation: Peroxide cleaves to RO·, which abstracts H from HBr to produce Br· radical.', 'Propagation 1: Br· attacks terminal C1 to form the more stable 2° radical CH₃–ĊH–CH₂Br.', 'Propagation 2: The 2° radical abstracts H from HBr, giving 1-bromopropane and regenerating Br·.'],
    notes: ['Classic JEE/NEET trap: Peroxide effect works ONLY for HBr! For HCl (step 2 endothermic) and HI (step 1 endothermic), the chain fails.'],
    tags: ['kharasch', 'anti markovnikov', 'peroxide effect', 'hbr', 'free radical', 'mechanism'],
    related: ['c11-oc-markovnikov-mech', 'c11-oc-radical-halogenation'],
    scene: {
      stages: [
        { label: 'Br· Approach', caption: 'Bromine radical (Br·) approaches terminal C1 of propene.',
          atoms: [['C', -1.8, -0.2, 0, 'CH₃'], ['C', -0.5, 0.3, 0, 'C2'], ['C', 0.85, 0.3, 0, 'C1'], ['Br', 2.4, 1.5, 0, 'Br·'], ['H', -0.5, -1.9, 0, 'H(Br)']],
          bonds: [[0,1,1],[1,2,2]] },
        { label: '2° Radical Intermediate', caption: 'Br bonds to C1 creating the stabilized 2° radical at C2.',
          atoms: [['C', -1.8, -0.2, 0, 'CH₃'], ['C', -0.45, 0.2, 0, 'C2·'], ['C', 0.95, -0.1, 0, 'C1'], ['Br', 2.1, 1.0, 0, 'Br'], ['H', -0.45, -1.5, 0, 'H']],
          bonds: [[0,1,1],[1,2,1],[2,3,1],[1,4,0.5]] },
        { label: '1-Bromopropane', caption: 'H transfer to C2 completes the Anti-Markovnikov product.',
          atoms: [['C', -1.8, -0.2, 0, 'CH₃'], ['C', -0.45, 0.25, 0, 'C2'], ['C', 0.95, -0.15, 0, 'C1'], ['Br', 2.2, 0.85, 0, 'Br'], ['H', -0.45, -0.95, 0, 'H']],
          bonds: [[0,1,1],[1,2,1],[2,3,1],[1,4,1]] }
      ]
    }
  },
  {
    id: 'c11-oc-ozonolysis-mech', title: 'Reductive Ozonolysis of Alkene (Mechanism)', formula: 'R₂C=CR₂ + O₃, Zn/H₂O → 2 R₂C=O',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'mechanism',
    stats: [['Intermediate', 'Molozonide → Ozonide'], ['Reductive Workup', 'Zn / H₂O or Me₂S (Aldehydes)'], ['Oxidative Workup', 'H₂O₂ (Carboxylic Acids)'], ['Use', 'Locating C=C position']],
    summary: 'Ozone undergoes 1,3-dipolar cycloaddition across the C=C double bond to form an unstable molozonide that rearranges to a 5-membered ozonide; Zn/H₂O cleaves it cleanly into carbonyls.',
    equation: 'R₂C=CR′₂ + O₃ → [Ozonide] —(Zn/H₂O)→ R₂C=O + O=CR′₂',
    reagents: '1. O₃ (CH₂Cl₂, −78 °C)  2. Zn / H₂O',
    steps: ['Concerted cycloaddition of bent O₃ across C=C gives the unstable primary ozonide (molozonide).', 'Rearrangement forms the cyclic C–O–C–O–O ozonide.', 'Reductive cleavage with Zn/H₂O breaks the O–O peroxide bond to yield two C=O fragments (preventing aldehyde over-oxidation).'],
    notes: ['Shortcut: Erase the C=C double bond and cap each carbon with =O to predict products instantly!'],
    tags: ['ozonolysis', 'ozone', 'alkene', 'carbonyl', 'mechanism'],
    related: ['c11-ioc-o3-ozone', 'c11-oc-ethene'],
    scene: {
      stages: [
        { label: 'O₃ Cycloaddition', caption: 'Bent ozone molecule aligns above the C=C π bond.',
          atoms: [['C', -0.75, -0.6, 0], ['C', 0.75, -0.6, 0], ['O', -1.0, 1.1, 0], ['O', 0, 1.85, 0], ['O', 1.0, 1.1, 0]],
          bonds: [[0,1,2],[2,3,1.5],[3,4,1.5]] },
        { label: 'Cyclic Ozonide', caption: 'C–C bond cleaves completely to form the 5-membered ozonide bridge.',
          atoms: [['C', -1.0, -0.4, 0], ['C', 1.0, -0.4, 0], ['O', 0, -1.15, 0], ['O', -0.75, 0.95, 0], ['O', 0.75, 0.95, 0]],
          bonds: [[0,2,1],[1,2,1],[0,3,1],[1,4,1],[3,4,1]] },
        { label: 'Carbonyl Products', caption: 'Zn/H₂O reduces the peroxide bridge, separating two C=O carbonyl molecules.',
          atoms: [['C', -1.85, -0.3, 0], ['C', 1.85, -0.3, 0], ['O', 0, -2.0, 0, 'ZnO'], ['O', -1.85, 1.0, 0], ['O', 1.85, 1.0, 0]],
          bonds: [[0,3,2],[1,4,2]] }
      ]
    }
  },
  {
    id: 'c11-oc-nitration-mech', title: 'Nitration of Benzene — EAS Arenium Mechanism', formula: 'C₆H₆ + HNO₃ —(H₂SO₄)→ C₆H₅NO₂ + H₂O',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'mechanism',
    stats: [['Electrophile', 'NO₂⁺ (Nitronium Ion, linear)'], ['Intermediate', 'Arenium / σ-Complex (Wheland)'], ['RDS', 'Step 1 (Loss of aromaticity)'], ['Isotope Effect', 'None (C–H breaks in fast step)']],
    summary: 'Concentrated H₂SO₄ protonates HNO₃ to generate the linear nitronium electrophile (NO₂⁺). Benzene’s π cloud attacks NO₂⁺ forming a resonance-stabilized σ-complex, then HSO₄⁻ removes H⁺ to restore aromaticity.',
    equation: 'C₆H₆ + conc. HNO₃ —(conc. H₂SO₄, 323–333 K)→ C₆H₅NO₂ + H₂O',
    reagents: 'Conc. HNO₃ + Conc. H₂SO₄ (Nitrating Mixture)',
    steps: ['Generation of Electrophile: H₂SO₄ + HNO₃ → NO₂⁺ + HSO₄⁻ + H₂O (HNO₃ acts as a BASE!).', 'Slow Step (RDS): Benzene π-electrons attack NO₂⁺ to form the tetrahedral sp³ carbon in the σ-complex.', 'Fast Step: HSO₄⁻ abstracts the proton, restoring the aromatic 6π benzene ring.'],
    notes: ['Exam trap: In the nitrating mixture, HNO₃ acts as a Brønsted BASE and H₂SO₄ acts as the acid!'],
    tags: ['nitration', 'eas', 'electrophilic aromatic substitution', 'arenium', 'benzene', 'mechanism'],
    related: ['c11-oc-benzene', 'c11-oc-friedel-crafts'],
    scene: {
      stages: [
        { label: 'NO₂⁺ Approach', caption: 'Linear nitronium electrophile (NO₂⁺) approaches the planar benzene π cloud.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['H', 2.45, 0, 0], ['N', 2.4, 0, 2.2, 'NO₂⁺']],
          bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[0,6,1]] },
        { label: 'Arenium σ-Complex', caption: 'C1 rehybridizes to sp³ tetrahedral, holding both H and NO₂ (aromaticity temporarily broken).',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['H', 2.25, 0, -0.85], ['N', 2.25, 0, 0.95, 'NO₂']],
          bonds: [[0,1,1],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1],[0,6,1],[0,7,1]] },
        { label: 'Nitrobenzene', caption: 'Fast deprotonation restores the planar aromatic 6π ring.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['H', 3.4, 1.4, -1.8, 'H+ lost'], ['N', 2.8, 0, 0, 'NO₂']],
          bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[0,7,1]] }
      ]
    }
  },
  {
    id: 'c11-oc-friedel-crafts', title: 'Friedel–Crafts Alkylation & Acylation Mechanism', formula: 'C₆H₆ + R–Cl —(Anhyd. AlCl₃)→ C₆H₅–R',
    cls: '11', branch: 'OC', chapter: 'Hydrocarbons', type: 'mechanism',
    stats: [['Catalyst', 'Anhydrous AlCl₃ (Lewis Acid)'], ['Electrophile', 'R⁺ (or R–C≡O⁺ Acylium)'], ['Fails On', 'Nitrobenzene & Aniline!'], ['Rearrangement', 'Occurs in Alkylation, NOT Acylation']],
    summary: 'Anhydrous AlCl₃ abstracts Cl⁻ from R–Cl to generate an electrophilic carbocation (or resonance-stabilized acylium ion R–C≡O⁺ in acylation), which substitutes onto the benzene ring.',
    equation: 'C₆H₆ + CH₃Cl —(Anhyd. AlCl₃)→ C₆H₅CH₃ + HCl',
    reagents: 'R–Cl or RCOCl + Anhydrous AlCl₃',
    steps: ['Lewis acid AlCl₃ coordinates with Cl to generate R⁺ (and AlCl₄⁻).', 'Benzene attacks R⁺ to form the arenium σ-complex.', 'AlCl₄⁻ removes H⁺ to yield alkylbenzene, HCl, and regenerated AlCl₃.'],
    notes: ['Aniline does NOT undergo Friedel-Crafts because basic –NH₂ forms a salt with Lewis acid AlCl₃, turning it into a strongly deactivating –NH₂⁺AlCl₃⁻ group!', 'n-Propyl chloride + AlCl₃ gives ISOPROPYLBENZENE (cumene) due to 1,2-H⁻ shift!'],
    tags: ['friedel crafts', 'alkylation', 'acylation', 'alcl3', 'benzene', 'mechanism'],
    related: ['c11-oc-nitration-mech', 'c11-ioc-al2cl6'],
    scene: {
      stages: [
        { label: 'R⁺ Generation', caption: 'AlCl₃ pulls Cl⁻ off R–Cl, generating electrophilic CH₃⁺ near benzene.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['H', 2.45, 0, 0], ['C', 2.5, 0, 2.2, 'R⁺']],
          bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[0,6,1]] },
        { label: 'σ-Complex', caption: 'C1 becomes sp³ tetrahedral upon forming the C–R σ bond.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['H', 2.25, 0, -0.85], ['C', 2.25, 0, 0.95, 'R']],
          bonds: [[0,1,1],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1],[0,6,1],[0,7,1]] },
        { label: 'Alkylbenzene', caption: 'Deprotonation restores aromaticity, forming toluene / alkylbenzene.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['H', 3.4, 1.4, -1.8, 'HCl'], ['C', 2.8, 0, 0, 'CH₃']],
          bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[0,7,1]] }
      ]
    }
  }
]);
