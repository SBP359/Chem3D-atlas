/* Extra High-Yield Class 11 & 12 Concepts: Electron Clouds, EWG/EDG, Instability, SIR/SIP, & Advanced Mechanisms (30+ Models) */
window.CHEM_ATLAS_DATA = (window.CHEM_ATLAS_DATA || []).concat([
  // 3D Electron Cloud & Electrostatic Potential Models
  {
    id: 'extra-ecloud-h2o', title: 'Water (H₂O) — 3D Electrostatic Electron Cloud', formula: '$\\text{H}_2\\text{O}\\;(\\delta^-\\text{ on O},\\;\\delta^+\\text{ on H})$',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['High e⁻ Density', 'Oxygen (χ = 3.44, red δ⁻)'], ['Low e⁻ Density', 'Hydrogens (χ = 2.20, blue δ⁺)'], ['Net Dipole', '$\\mu = 1.85\\,\\text{D}$'], ['Cloud Mode', 'Auto-enabled (toggle e⁻ Cloud)']],
    summary: '3D electrostatic potential electron cloud around water: oxygen pulls bonding density and concentrates two lone pairs on top (crimson δ⁻), leaving electron-poor hydrogens exposed (cobalt δ⁺) for hydrogen bonding.',
    notes: ['Red/warm cloud = high electron density (nucleophilic/H-bond acceptor).', 'Blue/cool cloud = electron-deficient (electrophilic/H-bond donor).'],
    tags: ['electron cloud', 'electrostatic potential', 'esp', 'water', 'polarity', 'dipole'],
    related: ['c11-ioc-h2o-bent', 'extra-ecloud-hf', 'extra-ecloud-benzene'],
    scene: { builder: 'vsepr', args: ['O', 'H', 'bent_104', { angle: 104.5, dipole: [0, 1.9, 0] }], defaultCloud: true }
  },
  {
    id: 'extra-ecloud-hf', title: 'Hydrogen Fluoride (HF) — Polar Electron Cloud', formula: '$\\text{H}^{\\delta+}\\!—\\text{F}^{\\delta-}$',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Δχ (Pauling)', '$3.98 - 2.20 = 1.78$'], ['Ionic Character', '~43%'], ['Dipole Moment', '$1.91\\,\\text{D}$'], ['Bond Energy', '$565\\,\\text{kJ mol}^{-1}$ (Strongest HX)']],
    summary: 'Extreme electronegativity difference skews the valence electron cloud heavily onto fluorine, creating a pear-shaped dipole cloud and the strongest hydrogen bonds among hydrides.',
    notes: ['Despite highest polarity, HF is a WEAK acid in water compared to HCl/HBr/HI due to its very high H–F bond dissociation enthalpy!'],
    tags: ['electron cloud', 'hf', 'polar covalent', 'electronegativity', 'dipole'],
    related: ['extra-ecloud-h2o', 'c11-pc-hbond-water'],
    scene: { atoms: [['H', -0.95, 0, 0, 'H (δ+)'], ['F', 0.85, 0, 0, 'F (δ−)']], bonds: [[0,1,1]], dipole: [2.1, 0, 0], defaultCloud: true }
  },
  {
    id: 'extra-ecloud-benzene', title: 'Benzene — Quadrupole π-Electron Cloud', formula: '$\\text{C}_6\\text{H}_6\\;(6\\pi\\;\\text{Cloud})$',
    cls: '11', branch: 'OC', chapter: 'Organic Chemistry (GOC)', type: 'molecule',
    stats: [['π Faces', 'Electron-Rich (δ⁻, attacks E⁺)'], ['Ring Rim (C–H)', 'Slightly Electron-Poor (δ⁺)'], ['Net Dipole', '$0\\,\\text{D}$ (Quadrupole)'], ['Reaction Type', 'Electrophilic Substitution']],
    summary: 'Delocalized π electron density pools above and below the hexagonal ring plane (red δ⁻ faces), explaining why electrophiles (NO₂⁺, Br⁺, R⁺) attack benzene perpendicular to the ring.',
    notes: ['Adding an EDG (–OH, –NH₂) intensifies the red π-cloud; adding an EWG (–NO₂) drains it!'],
    tags: ['electron cloud', 'benzene', 'pi cloud', 'quadrupole', 'aromatic'],
    related: ['extra-edg-mesomeric', 'extra-ewg-mesomeric'],
    scene: { builder: 'benzene', args: [{}], defaultCloud: true }
  },

  // EWG, EDG, Inductive, Mesomeric, SIR, SIP & Instability (GOC Master Pack)
  {
    id: 'extra-edg-mesomeric', title: 'EDG (+M / +R) Ring Activation — Anisole & Phenol', formula: '$+M\\;\\text{Groups: } -\\text{O}^- > -\\text{NH}_2 > -\\text{OH} > -\\text{OCH}_3$',
    cls: '11', branch: 'OC', chapter: 'Electronic Effects (EWG / EDG)', type: 'molecule',
    stats: [['Effect', 'Electron Donating (+M / +R)'], ['Electron Density', 'Surges at Ortho & Para (δ⁻)'], ['EAS Rate', 'Strongly Activated (>> Benzene)'], ['Directing', 'Ortho / Para Director']],
    summary: 'Atoms with lone pairs attached directly to the benzene ring donate electron density into the π cloud via +M resonance, creating electron-rich ortho and para hotspots that accelerate electrophilic attack.',
    notes: ['Phenol reacts with Br₂ water at room temperature WITHOUT FeBr₃ to give white ppt of 2,4,6-tribromophenol!', 'Use nonpolar CS₂ / CHCl₃ at 273 K to stop at monobromination (p-bromophenol).'],
    tags: ['edg', 'electron donating', '+m', '+r', 'mesomeric', 'activating', 'ortho para', 'goc'],
    related: ['extra-ewg-mesomeric', 'c11-oc-phenoxide-resonance'],
    scene: { builder: 'benzene', args: [{ 0: { type: 'OH' } }], defaultCloud: true }
  },
  {
    id: 'extra-ewg-mesomeric', title: 'EWG (−M / −R) Ring Deactivation — Nitrobenzene', formula: '$-M\\;\\text{Groups: } -\\text{NO}_2 > -\\text{CN} > -\\text{CHO} > -\\text{COOH}$',
    cls: '11', branch: 'OC', chapter: 'Electronic Effects (EWG / EDG)', type: 'molecule',
    stats: [['Effect', 'Electron Withdrawing (−M & −I)'], ['Depleted Sites', 'Ortho & Para carry δ⁺'], ['EAS Rate', 'Strongly Deactivated (<< Benzene)'], ['Directing', 'Meta Director (least destabilized)']],
    summary: 'Electron-withdrawing groups with multiple bonds to electronegative atoms pull π density OUT of the ring, placing positive charge at ortho and para carbons so incoming electrophiles are forced to the meta position.',
    notes: ['Nitrobenzene is so deactivated that it is used as a SOLVENT for Friedel-Crafts reactions (it will not react with RCl/AlCl₃)!', 'In SNAr (nucleophilic attack), −NO₂ at o/p ACTIVATES the ring!'],
    tags: ['ewg', 'electron withdrawing', '-m', '-r', 'deactivating', 'meta director', 'nitrobenzene', 'goc'],
    related: ['extra-edg-mesomeric', 'c12-oc-snar-mech'],
    scene: { builder: 'benzene', args: [{ 0: { type: 'NO2' } }], defaultCloud: true }
  },
  {
    id: 'extra-inductive-push-pull', title: 'Inductive Effect (+I vs −I) Electron Displacement', formula: '$-\\text{NO}_2 > -\\text{CN} > -\\text{F} > -\\text{Cl} \\quad|\\quad 3^\\circ > 2^\\circ > 1^\\circ > -\\text{CH}_3$',
    cls: '11', branch: 'OC', chapter: 'Electronic Effects (EWG / EDG)', type: 'molecule',
    stats: [['Mechanism', 'Permanent σ-bond polarization'], ['Distance Limit', 'Decays sharply after C3'], ['Stabilizes C⁺', '+I (Alkyl groups)'], ['Stabilizes C⁻', '−I (Halogens, NO₂, CN)']],
    summary: '3D electron cloud of trifluoroacetic acid (CF₃COOH): three strongly −I fluorines yank electron density away from the carboxylate oxygens through the σ chain, dropping pKa from 4.76 (CH₃COOH) all the way to 0.23!',
    notes: ['Acidity: CF₃COOH (pKa 0.23) > CCl₃COOH (0.65) > CHCl₂COOH (1.29) > CH₂ClCOOH (2.86) > CH₃COOH (4.76).'],
    tags: ['inductive effect', '+i', '-i', 'ewg', 'edg', 'trifluoroacetic acid', 'goc'],
    related: ['c11-oc-inductive-chloroacetic', 'extra-ewg-mesomeric'],
    scene: {
      atoms: [['C', -1.2, 0, 0], ['F', -1.9, 1.0, 0.7], ['F', -1.9, -1.0, 0.7], ['F', -1.9, 0, -1.1], ['C', 0.35, 0, 0], ['O', 1.0, 1.15, 0], ['O', 1.0, -1.15, 0], ['H', 1.95, -0.95, 0]],
      bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1],[4,5,2],[4,6,1],[6,7,1]], defaultCloud: true
    }
  },
  {
    id: 'extra-antiaromatic-cbd', title: 'Anti-Aromatic Instability — Cyclobutadiene (4π)', formula: '$\\text{C}_4\\text{H}_4\\;(4n\\;\\pi\\,e^-,\\;n=1)$',
    cls: '11', branch: 'OC', chapter: 'Electronic Effects (EWG / EDG)', type: 'molecule',
    stats: [['Hückel Rule', '$4n = 4\\pi\\,e^-$ (Anti-Aromatic!)'], ['Geometry', 'Rectangular (NOT square!)'], ['Stability', 'Extremely Unstable (dimerizes > 35 K)'], ['C–C Bonds', '2 short (134 pm) + 2 long (156 pm)']],
    summary: 'Cyclic, planar, fully conjugated systems with 4n π electrons suffer severe electronic destabilization (anti-aromaticity). Cyclobutadiene distorts from a square into a rectangle to avoid degenerate triplet diradical instability.',
    notes: ['Stability order: Aromatic (4n+2) >> Non-Aromatic >> Anti-Aromatic (4n)!', 'Cyclopentadienyl cation (4π) is also strongly anti-aromatic and almost impossible to form.'],
    tags: ['antiaromatic', 'instability', 'cyclobutadiene', '4n pi', 'huckel', 'goc'],
    related: ['extra-nonaromatic-cot', 'extra-tropylium-aromatic'],
    scene: {
      atoms: [['C', -0.95, 0.67, 0], ['C', 0.95, 0.67, 0], ['C', 0.95, -0.67, 0], ['C', -0.95, -0.67, 0], ['H', -1.75, 1.35, 0], ['H', 1.75, 1.35, 0], ['H', 1.75, -1.35, 0], ['H', -1.75, -1.35, 0]],
      bonds: [[0,1,1],[1,2,2],[2,3,1],[3,0,2],[0,4,1],[1,5,1],[2,6,1],[3,7,1]]
    }
  },
  {
    id: 'extra-nonaromatic-cot', title: 'Cyclooctatetraene (COT) — Non-Aromatic Tub Escape', formula: '$\\text{C}_8\\text{H}_8\\;(8\\pi\\;\\text{Non-Planar Tub})$',
    cls: '11', branch: 'OC', chapter: 'Electronic Effects (EWG / EDG)', type: 'molecule',
    stats: [['π Electrons', '8 (4n if planar → Anti-aromatic)'], ['Actual Shape', 'Puckered Tub (Non-Aromatic!)'], ['Why It Buckles', 'Escapes 8π anti-aromatic instability'], ['With 2 K', 'Forms planar 10π Aromatic $\\text{COT}^{2-}$!']],
    summary: 'If cyclooctatetraene stayed flat, its 8π electrons would make it violently anti-aromatic. Instead, it folds into a 3D tub shape, breaking conjugation to become a stable non-aromatic polyene.',
    notes: ['High-yield JEE trap: COT is NON-AROMATIC (not anti-aromatic!), whereas adding 2 electrons gives flat aromatic COT²⁻ (10π = 4(2)+2).'],
    tags: ['cyclooctatetraene', 'cot', 'non-aromatic', 'tub shape', 'instability', 'goc'],
    related: ['extra-antiaromatic-cbd', 'c11-oc-benzene'],
    scene: {
      atoms: [['C', 1.5, 0.45, 0.6], ['C', 0.6, 0.45, 1.5], ['C', -0.6, -0.45, 1.5], ['C', -1.5, -0.45, 0.6], ['C', -1.5, 0.45, -0.6], ['C', -0.6, 0.45, -1.5], ['C', 0.6, -0.45, -1.5], ['C', 1.5, -0.45, -0.6]],
      bonds: [[0,1,2],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,6,1],[6,7,2],[7,0,1]]
    }
  },
  {
    id: 'extra-tropylium-aromatic', title: 'Tropylium Cation (C₇H₇⁺) — 6π Aromatic Ion', formula: '$\\text{C}_7\\text{H}_7^+\\;(6\\pi,\\;\\text{Planar Heptagon})$',
    cls: '11', branch: 'OC', chapter: 'Electronic Effects (EWG / EDG)', type: 'molecule',
    stats: [['π Electrons', '6 (4n + 2, n = 1, Aromatic!)'], ['Geometry', 'Planar Regular Heptagon'], ['Stability', 'Forms crystalline ionic salt with Br⁻'], ['Compare', 'Cyclopentadienyl anion $\\text{C}_5\\text{H}_5^-$ (6π)']],
    summary: 'Removing H⁻ from cycloheptatriene creates a flat, fully conjugated 7-carbon ring with 6π electrons—so stable that tropylium bromide behaves like an ionic salt soluble in water!',
    notes: ['Cyclopentadiene (pKa 16) is extraordinarily acidic for a hydrocarbon because deprotonation yields aromatic 6π C₅H₅⁻!'],
    tags: ['tropylium', 'aromatic ion', 'huckel', 'carbocation stability', 'goc'],
    related: ['c11-oc-benzene', 'extra-antiaromatic-cbd'],
    scene: {
      atoms: Array.from({length:7}, (_,i)=>['C', 1.65*Math.cos(i*2*Math.PI/7), 1.65*Math.sin(i*2*Math.PI/7), 0]),
      bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,6,1.5],[6,0,1.5]],
      ringPi: [[0,0,0,0,0,1,1.1]], defaultCloud: true
    }
  },
  {
    id: 'extra-sir-ortho', title: 'Steric Inhibition of Resonance (SIR / Ortho Effect)', formula: '2,6-Dimethyl-N,N-dimethylaniline / o-Substituted Benzoic Acid',
    cls: '11', branch: 'OC', chapter: 'Electronic Effects (EWG / EDG)', type: 'molecule',
    stats: [['Cause', 'Bulky ortho groups twist –COOH / –NMe₂ out of plane'], ['Result in Acid', 'Loss of ring→COOH +M makes acid STRONGER'], ['Result in Amine', 'Loss of N→ring resonance makes base STRONGER'], ['Key Rule', 'Resonance requires COPLANARITY']],
    summary: 'Bulky ortho substituents sterically twist an attached –COOH, –NO₂, or –N(CH₃)₂ group perpendicular to the benzene ring, shutting off π-orbital overlap (resonance) completely.',
    notes: ['Explains why 2,6-dimethyl-N,N-dimethylaniline is a MUCH stronger base than N,N-dimethylaniline (lone pair can no longer delocalize into the ring!).'],
    tags: ['sir', 'steric inhibition of resonance', 'ortho effect', 'acidity', 'basicity', 'goc'],
    related: ['c12-oc-acetic-benzoic', 'extra-sip-pyridine'],
    scene: {
      atoms: [
        ['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0],
        ['C', 2.8, 0, 0, 'Twisted COOH'], ['O', 3.4, 0, 1.1], ['O', 3.4, 0, -1.1],
        ['C', 1.4, 2.5, 0, 'o-CH₃'], ['C', 1.4, -2.5, 0, 'o-CH₃']
      ],
      bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[0,6,1],[6,7,2],[6,8,1],[1,9,1],[5,10,1]]
    }
  },
  {
    id: 'extra-sip-pyridine', title: 'Steric Inhibition of Protonation (SIP)', formula: '2,6-Di-tert-butylpyridine / o-Toluidine',
    cls: '11', branch: 'OC', chapter: 'Electronic Effects (EWG / EDG)', type: 'molecule',
    stats: [['Effect', 'Bulky ortho groups block H⁺ & solvation of –NH₃⁺'], ['Result', 'Decreases Basicity in water'], ['Classic Example', 'o-Toluidine < Aniline (SIP > +I)'], ['Contrast', 'SIR increases basicity; SIP decreases it']],
    summary: 'When bulky ortho groups crowd an –NH₂ or pyridine nitrogen, protonation generates a congested –NH₃⁺ ion that cannot be stabilized by water solvation, lowering aqueous basicity.',
    notes: ['Ortho-substituted anilines (even with +I –CH₃ or +M –OCH₃) are WEAKER bases than aniline in water due to SIP!'],
    tags: ['sip', 'steric inhibition of protonation', 'basicity', 'ortho effect', 'goc'],
    related: ['extra-sir-ortho', 'c12-oc-aniline-basicity'],
    scene: {
      atoms: [
        ['N', 1.4, 0, 0, 'N (Blocked)'], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0],
        ['C', 1.5, 2.5, 0, 't-Bu'], ['C', 1.5, -2.5, 0, 't-Bu']
      ],
      bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[1,6,1],[5,7,1]]
    }
  },
  {
    id: 'extra-bredts-rule', title: 'Bredt’s Rule — Bridgehead Carbocation & Alkene Instability', formula: 'Norbornane Bridgehead (Bicyclo[2.2.1]heptane)',
    cls: '11', branch: 'OC', chapter: 'Electronic Effects (EWG / EDG)', type: 'molecule',
    stats: [['Rule', 'No C=C double bond or planar C⁺ at small bridgehead'], ['Why Unstable', 'Rigid bicyclic cage cannot flatten to sp² (120°)'], ['SN1 / SN2', '1-Bromonorbornane fails BOTH SN1 & SN2!'], ['Exception', 'Rings ≥ 8 carbons can accommodate twist']],
    summary: 'In small bridged bicyclic rings like norbornane, the bridgehead carbon is locked in a pyramidal geometry and cannot flatten to sp², making bridgehead alkenes and bridgehead carbocations impossibly strained.',
    notes: ['1-Chlorobicyclo[2.2.1]heptane is ~10¹³ times slower in SN1 than tert-butyl chloride!'],
    tags: ['bredts rule', 'bridgehead', 'instability', 'norbornane', 'sn1', 'goc'],
    related: ['sn1-mechanism', 'c11-oc-carbocation'],
    scene: {
      atoms: [['C', -1.3, 0, 0, 'Bridgehead'], ['C', 1.3, 0, 0, 'Bridgehead'], ['C', 0, 1.25, 0, 'C7 Bridge'], ['C', -0.65, -0.5, 1.15], ['C', 0.65, -0.5, 1.15], ['C', -0.65, -0.5, -1.15], ['C', 0.65, -0.5, -1.15]],
      bonds: [[0,2,1],[1,2,1],[0,3,1],[3,4,1],[4,1,1],[0,5,1],[5,6,1],[6,1,1]]
    }
  },
  {
    id: 'extra-dancing-resonance', title: 'Dancing Resonance (Cyclopropylmethyl Carbocation)', formula: '$(\\text{c-C}_3\\text{H}_5)_3\\text{C}^+\\;(\\sigma\\text{-Conjugation})$',
    cls: '11', branch: 'OC', chapter: 'Electronic Effects (EWG / EDG)', type: 'molecule',
    stats: [['Stability', 'MORE stable than Triphenylmethyl (Ph₃C⁺)!'], ['Mechanism', 'Bent cyclopropane σ-bonds donate into empty 2p'], ['Geometry', 'Bisected conformation required'], ['Order', '(c-Pr)₃C⁺ > (c-Pr)₂CH⁺ > Ph₃C⁺ > t-Bu⁺']],
    summary: 'Cyclopropane’s strained, high-p-character bent "banana" C–C bonds overlap directly with an adjacent empty carbocation 2p orbital (σ-conjugation / dancing resonance), conferring extraordinary stability.',
    notes: ['Classic JEE Advanced rank-booster: Tris(cyclopropyl)methyl carbocation outranks Ph₃C⁺ in stability!'],
    tags: ['dancing resonance', 'cyclopropylmethyl', 'carbocation stability', 'sigma conjugation', 'goc'],
    related: ['c11-oc-cyclopropane', 'c11-oc-tbutyl-carbocation'],
    scene: {
      atoms: [['C', 0, 0, 0, 'C⁺'], ['C', 1.35, 0, 0], ['C', 2.4, 0.85, 0.4], ['C', 2.4, -0.85, -0.4], ['C', -1.35, 0, 0], ['C', -2.4, 0.85, -0.4], ['C', -2.4, -0.85, 0.4]],
      bonds: [[0,1,1.5],[1,2,1],[2,3,1],[3,1,1],[0,4,1.5],[4,5,1],[5,6,1],[6,4,1]], defaultCloud: true
    }
  },
  {
    id: 'extra-backbonding-ccl3', title: 'd-Orbital Back-Bonding (CCl₃⁻ vs CF₃⁻ Stability)', formula: '$\\text{CCl}_3^- > \\text{CF}_3^-$ (dπ–pπ Stabilization)',
    cls: '11', branch: 'IOC', chapter: 'Chemical Bonding & VSEPR', type: 'molecule',
    stats: [['Expected by −I', 'CF₃⁻ > CCl₃⁻ (since EN F > Cl)'], ['Actual Stability', 'CCl₃⁻ > CF₃⁻ (CHCl₃ more acidic than CHF₃!)'], ['Reason', 'Vacant 3d orbitals on Cl accept C⁻ lone pair'], ['Also Explains', 'Trisilylamine N(SiH₃)₃ is PLANAR (sp²)!']],
    summary: 'Although fluorine is more electronegative than chlorine, chloroform (CHCl₃) is more acidic than fluoroform (CHF₃) because chlorine’s vacant 3d orbitals delocalize the carbanion lone pair via pπ–dπ back-bonding.',
    notes: ['Same pπ–dπ back-bonding makes N(SiH₃)₃ planar and weakly basic, whereas N(CH₃)₃ is pyramidal and strongly basic!'],
    tags: ['back bonding', 'ccl3-', 'chloroform acidity', 'd orbital', 'trisilylamine'],
    related: ['c11-ioc-bf3-planar', 'c11-oc-carbanion'],
    scene: { builder: 'vsepr', args: ['C', 'Cl', 'trigonal_pyramidal', { angle: 109 }], defaultCloud: true }
  },
  {
    id: 'extra-ambident-cn-no2', title: 'Ambident Nucleophiles (KCN vs AgCN & KNO₂ vs AgNO₂)', formula: '$\\text{R–X} + \\text{KCN} \\to \\text{R–CN} \\;|\\; + \\text{AgCN} \\to \\text{R–NC}$',
    cls: '12', branch: 'OC', chapter: 'Haloalkanes & Haloarenes', type: 'molecule',
    stats: [['KCN (Ionic)', 'Attacks via C → Nitrile (R–C≡N)'], ['AgCN (Covalent)', 'C is blocked by Ag → Attacks via N (R–N≡C)'], ['KNO₂ (Ionic)', 'Attacks via O⁻ → Alkyl Nitrite (R–O–N=O)'], ['AgNO₂ (Covalent)', 'Attacks via N LP → Nitroalkane (R–NO₂)']],
    summary: 'Ambident nucleophiles possess two distinct nucleophilic donor atoms. Ionic reagents (KCN, KNO₂) expose the more charged/stronger-bond-forming site, while covalent silver salts force attack through the free nitrogen lone pair.',
    notes: ['One of the most frequently tested CBSE Class 12 Board reasoning questions!'],
    tags: ['ambident nucleophile', 'kcn', 'agcn', 'kno2', 'agno2', 'haloalkanes'],
    related: ['sn2-mechanism', 'c12-oc-carbylamine'],
    scene: { atoms: [['C', -0.6, 0, 0, 'C (KCN)'], ['N', 0.6, 0, 0, 'N (AgCN)']], bonds: [[0,1,3]], lonePairs: [[-1.55,0,0],[1.55,0,0]], defaultCloud: true }
  },

  // Advanced Animated 3D Mechanisms
  {
    id: 'extra-ngp-mustard', title: 'Neighboring Group Participation (NGP / Retention)', formula: 'Double SN2 = 100% Retention + Massive Rate Boost',
    cls: '12', branch: 'OC', chapter: 'Haloalkanes & Haloarenes', type: 'mechanism',
    stats: [['Stereochemistry', 'Double Inversion = 100% RETENTION!'], ['Rate Boost', '10³ to 10¹¹ times faster'], ['Intermediate', 'Cyclic Episulfonium / Bridged Ion'], ['Groups', '–SR, –NR₂, –COO⁻, Phenyl (β-position)']],
    summary: 'An internal nucleophile (like sulfur in mustard gas) performs an intramolecular backside SN2 attack to expel Cl⁻ and form a cyclic 3-membered episulfonium ion; the external nucleophile then opens the ring from the backside—two inversions equal net 100% retention!',
    equation: 'RS–CH₂CH₂–Cl → [Cyclic RS⁺] —(Nu⁻)→ RS–CH₂CH₂–Nu (Retention)',
    reagents: 'β-Heteroatom substrate (–SR, –O⁻, –NMe₂) + Nucleophile',
    notes: ['NGP is also called Anchimeric Assistance.'],
    tags: ['ngp', 'neighboring group participation', 'anchimeric assistance', 'retention', 'mechanism'],
    related: ['sn2-mechanism', 'sn1-mechanism'],
    scene: {
      stages: [
        { label: 'Internal Backside Attack', caption: 'Sulfur lone pair attacks Cα from backside to expel Cl⁻.',
          atoms: [['S', -1.2, 1.3, 0, 'S:'], ['C', -0.75, 0, 0, 'Cβ'], ['C', 0.75, 0, 0, 'Cα'], ['Cl', 2.2, 0, 0, 'Cl'], ['O', 0.75, -2.5, 0, 'Nu⁻']],
          bonds: [[0,1,1],[1,2,1],[2,3,1]] },
        { label: 'Cyclic Episulfonium Ion', caption: 'First inversion complete: strained 3-membered bridged ring forms.',
          atoms: [['S', 0, 1.2, 0, 'S⁺'], ['C', -0.75, 0, 0], ['C', 0.75, 0, 0], ['Cl', 3.1, 0.5, 0, 'Cl⁻'], ['O', 0.75, -1.9, 0, 'Nu⁻']],
          bonds: [[0,1,1],[0,2,1],[1,2,1],[2,4,0.5]] },
        { label: 'Ring Opening (Net Retention)', caption: 'Second backside SN2 attack opens ring → 2 inversions = 100% Retention.',
          atoms: [['S', -1.2, 1.3, 0, 'S'], ['C', -0.75, 0, 0], ['C', 0.75, 0, 0], ['Cl', 3.4, 0.8, 0, 'Cl⁻'], ['O', 0.75, -1.45, 0, 'Nu']],
          bonds: [[0,1,1],[1,2,1],[2,4,1]] }
      ]
    }
  },
  {
    id: 'extra-pinacol-mech', title: 'Pinacol–Pinacolone Rearrangement (1,2-Shift)', formula: '(CH₃)₂C(OH)–C(OH)(CH₃)₂ —(H⁺)→ (CH₃)₃C–CO–CH₃',
    cls: '12', branch: 'OC', chapter: 'Alcohols, Phenols & Ethers', type: 'mechanism',
    stats: [['Migratory Aptitude', 'H > p-MeO–Ph > Ph > 3° > 2° > Me'], ['Driving Force', 'Formation of resonance-stabilized C=OH⁺'], ['Intermediate', 'More stable 3° Carbocation'], ['Product', 'Ketone (Pinacolone)']],
    summary: 'Acid protonates one –OH of a vicinal diol (forming the more stable carbocation on water loss), triggering a concerted 1,2-alkyl/aryl shift driven by the oxygen lone pair collapsing into a C=O double bond.',
    equation: 'Pinacol —(dil. H₂SO₄, Δ)→ Pinacolone (3,3-Dimethylbutan-2-one) + H₂O',
    reagents: 'Conc./Dil. H₂SO₄, Heat',
    notes: ['In unsymmetrical pinacols: 1) Remove the –OH that gives the MORE stable carbocation; 2) Migrate the group with HIGHER migratory aptitude (electron-rich aryl > alkyl).'],
    tags: ['pinacol', 'pinacolone', 'rearrangement', '1,2 shift', 'carbocation', 'mechanism'],
    related: ['c11-oc-carbocation', 'extra-beckmann-mech'],
    scene: {
      stages: [
        { label: 'Carbocation Formed', caption: 'Loss of H₂O leaves 3° carbocation next to C–OH.',
          atoms: [['C', -0.8, 0, 0, 'C–OH'], ['C', 0.8, 0, 0, 'C⁺'], ['O', -1.4, 1.3, 0, 'OH'], ['C', -1.4, -1.25, 0, 'Me(mig)'], ['C', 1.6, 1.1, 0, 'Me'], ['C', 1.6, -1.1, 0, 'Me']],
          bonds: [[0,1,1],[0,2,1],[0,3,1],[1,4,1],[1,5,1]] },
        { label: '1,2-Methyl Shift', caption: 'Methyl migrates to C⁺ as oxygen lone pair forms C=O.',
          atoms: [['C', -0.8, 0, 0], ['C', 0.8, 0, 0], ['O', -1.3, 1.3, 0, '=OH⁺'], ['C', 0.1, -1.3, 0, 'Me‡'], ['C', 1.7, 1.1, 0], ['C', 1.8, -0.7, 0]],
          bonds: [[0,1,1],[0,2,1.5],[0,3,0.5],[1,3,0.5],[1,4,1],[1,5,1]] },
        { label: 'Pinacolone Ketone', caption: 'Deprotonation yields tert-butyl methyl ketone.',
          atoms: [['C', -0.9, 0, 0, 'C=O'], ['C', 0.75, 0, 0], ['O', -1.3, 1.32, 0, '=O'], ['C', 1.4, -1.25, 0, 'Me'], ['C', 1.6, 1.15, 0], ['C', 1.9, 0, 0.9]],
          bonds: [[0,1,1],[0,2,2],[1,3,1],[1,4,1],[1,5,1]] }
      ]
    }
  },
  {
    id: 'extra-beckmann-mech', title: 'Beckmann Rearrangement (Oxime → Amide, Anti-Shift)', formula: 'R₂C=N–OH —(H⁺ / PCl₅)→ R–CONHR',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'mechanism',
    stats: [['Stereospecificity', 'Strictly ANTI group (trans to –OH) migrates!'], ['Industrial Use', 'Cyclohexanone oxime → Caprolactam → Nylon-6!'], ['Catalyst', 'H₂SO₄, PCl₅, SOCl₂, or TsCl'], ['Configuration', '100% Retention of migrating group']],
    summary: 'In acid, the group strictly ANTI (180° opposite) to the leaving –OH₂⁺ migrates from carbon to nitrogen—regardless of normal migratory aptitude—followed by hydration and tautomerization to an amide.',
    equation: 'Cyclohexanone Oxime —(H₂SO₄)→ ε-Caprolactam (Ring Expansion to 7-ring)',
    reagents: 'Conc. H₂SO₄, PCl₅, or Polyphosphoric Acid',
    notes: ['Exam trap: Migratory aptitude does NOT decide Beckmann—only geometric ANTI position to –OH decides!'],
    tags: ['beckmann', 'oxime', 'caprolactam', 'nylon 6', 'anti migration', 'mechanism'],
    related: ['extra-pinacol-mech', 'c12-oc-nylon-66'],
    scene: {
      stages: [
        { label: 'Protonated Oxime', caption: 'R(anti) sits 180° opposite leaving –OH₂⁺.',
          atoms: [['C', -0.7, 0, 0], ['N', 0.7, 0, 0], ['O', 1.5, 1.1, 0, 'OH₂⁺'], ['C', -1.6, -1.1, 0, 'R(anti)'], ['C', -1.6, 1.1, 0, 'R(syn)']],
          bonds: [[0,1,2],[1,2,1],[0,3,1],[0,4,1]] },
        { label: 'Anti-1,2-Migration', caption: 'R(anti) migrates directly to N as H₂O departs.',
          atoms: [['C', -0.8, 0, 0], ['N', 0.65, 0, 0], ['O', 2.8, 1.8, 0, 'H₂O'], ['C', 1.8, -0.7, 0, 'R'], ['C', -2.0, 0.7, 0, 'R′']],
          bonds: [[0,1,2],[1,3,1],[0,4,1]] },
        { label: 'Amide Product', caption: 'Water attack and tautomerization give N-substituted amide.',
          atoms: [['C', -0.7, 0, 0], ['N', 0.75, -0.2, 0, 'NH'], ['O', -0.9, 1.3, 0, '=O'], ['C', 2.0, 0.3, 0, 'R'], ['C', -1.9, -0.7, 0, 'R′']],
          bonds: [[0,1,1],[0,2,2],[1,3,1],[0,4,1]] }
      ]
    }
  },
  {
    id: 'extra-wittig-mech', title: 'Wittig Reaction (Carbonyl → Exact Alkene)', formula: 'R₂C=O + Ph₃P⁺–C⁻HR′ → R₂C=CHR′ + Ph₃P=O',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'mechanism',
    stats: [['Reagent', 'Phosphorus Ylide (Ph₃P=CHR′)'], ['Intermediate', '4-Membered Oxaphosphetane Ring'], ['Driving Force', 'Very strong P=O bond (540 kJ/mol)'], ['Advantage', 'Zero ambiguity in C=C position!']],
    summary: 'Phosphorus ylide undergoes [2+2] cycloaddition with an aldehyde or ketone to form a 4-membered oxaphosphetane ring, which collapses into an alkene at the exact C=O site plus triphenylphosphine oxide.',
    equation: 'R₂C=O + Ph₃P=CH₂ → R₂C=CH₂ + Ph₃P=O',
    reagents: 'Ph₃P=CHR′ (from Ph₃P + R′CH₂Br + n-BuLi)',
    notes: ['Unstabilized ylides give predominantly Z (cis) alkenes; stabilized ylides (with –COOR) give E (trans) alkenes!'],
    tags: ['wittig', 'ylide', 'oxaphosphetane', 'alkene synthesis', 'named reaction', 'mechanism'],
    related: ['c12-oc-carbonyl-add-mech'],
    scene: {
      stages: [
        { label: 'Ylide + Carbonyl', caption: 'Nucleophilic ylide carbon aligns with C=O carbon; P aligns with O.',
          atoms: [['C', -0.8, 0.8, 0, 'C=O'], ['O', 0.8, 0.8, 0], ['C', -0.8, -1.1, 0, 'CH₂⁻'], ['P', 0.8, -1.1, 0, 'PPh₃⁺']],
          bonds: [[0,1,2],[2,3,1.5]] },
        { label: 'Oxaphosphetane Ring', caption: '4-membered cyclic intermediate forms.',
          atoms: [['C', -0.75, 0.7, 0], ['O', 0.75, 0.7, 0], ['C', -0.75, -0.7, 0], ['P', 0.75, -0.7, 0]],
          bonds: [[0,1,1],[1,3,1],[3,2,1],[2,0,1]] },
        { label: 'Alkene + Ph₃P=O', caption: 'Ring cleaves cleanly into C=C alkene and thermodynamic Ph₃P=O.',
          atoms: [['C', -1.5, 0.65, 0], ['O', 1.6, 0.75, 0], ['C', -1.5, -0.65, 0], ['P', 1.6, -0.75, 0, 'Ph₃P=O']],
          bonds: [[0,2,2],[1,3,2]] }
      ]
    }
  },
  {
    id: 'extra-diels-alder', title: 'Diels–Alder [4+2] Pericyclic Cycloaddition', formula: '1,3-Diene (4π) + Dienophile (2π) —(Δ)→ Cyclohexene',
    cls: '12', branch: 'OC', chapter: 'Hydrocarbons & Pericyclic', type: 'mechanism',
    stats: [['Mechanism', 'Single-step Concerted (6π aromatic TS‡)'], ['Diene Requirement', 'Must adopt s-cis conformation!'], ['Stereochemistry', '100% Syn + Endo Rule favored'], ['Electronic Match', 'EDG on Diene + EWG on Dienophile']],
    summary: 'A conjugated s-cis diene and an electron-poor alkene (dienophile) react thermally in a single concerted step, converting 3 π bonds into 2 new σ bonds + 1 π bond to build a 6-membered cyclohexene ring.',
    equation: '1,3-Butadiene + Ethene —(Δ)→ Cyclohexene',
    reagents: 'Heat (Δ), no catalyst required',
    notes: ['Electron-donating groups on the diene and electron-withdrawing groups (–CHO, –CN, –COOR) on the dienophile dramatically accelerate the reaction.'],
    tags: ['diels alder', 'cycloaddition', 'pericyclic', 'cyclohexene', 's-cis', 'mechanism'],
    related: ['c11-oc-butadiene'],
    scene: {
      stages: [
        { label: 's-cis Diene + Dienophile', caption: '4π s-cis diene (left) approaches 2π dienophile (right) suprafacially.',
          atoms: [['C', -1.2, 1.35, 0], ['C', -1.9, 0.65, 0], ['C', -1.9, -0.65, 0], ['C', -1.2, -1.35, 0], ['C', 1.6, 0.7, 0], ['C', 1.6, -0.7, 0]],
          bonds: [[0,1,2],[1,2,1],[2,3,2],[4,5,2]] },
        { label: '6π Aromatic TS‡', caption: 'Six electrons shift cyclically in one concerted step.',
          atoms: [['C', -0.7, 1.2, 0], ['C', -1.4, 0.6, 0], ['C', -1.4, -0.6, 0], ['C', -0.7, -1.2, 0], ['C', 0.9, 0.65, 0], ['C', 0.9, -0.65, 0]],
          bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,5,0.5],[4,5,1.5],[4,0,0.5]] },
        { label: 'Cyclohexene Ring', caption: 'Two new C–C σ bonds lock the 6-membered ring.',
          atoms: [['C', 0.65, 1.25, 0], ['C', -0.7, 1.25, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.25, 0], ['C', 0.65, -1.25, 0], ['C', 1.4, 0, 0]],
          bonds: [[0,1,1],[1,2,2],[2,3,1],[3,4,1],[4,5,1],[5,0,1]] }
      ]
    }
  },
  {
    id: 'extra-perkin-condensation', title: 'Perkin Condensation (Cinnamic Acid Synthesis)', formula: 'PhCHO + (CH₃CO)₂O —(CH₃COONa, Δ)→ PhCH=CHCOOH',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'molecule',
    stats: [['Reactants', 'Aromatic Aldehyde + Aliphatic Anhydride'], ['Base', 'Sodium salt of the SAME acid (CH₃COONa)'], ['Product', 'α,β-Unsaturated Aromatic Acid (Cinnamic Acid)'], ['Requirement', 'Anhydride must have ≥ 2 α-H']],
    summary: 'Aldol-like condensation of an aromatic aldehyde (no α-H) with an aliphatic acid anhydride catalyzed by its sodium carboxylate salt yields trans-cinnamic acid.',
    notes: ['Always use the sodium salt corresponding to the anhydride (e.g., CH₃COONa with Ac₂O) to avoid mixed-anhydride side products.'],
    tags: ['perkin', 'cinnamic acid', 'benzaldehyde', 'anhydride', 'named reaction'],
    related: ['c12-oc-aldol-mech', 'c12-oc-cannizzaro-mech'],
    scene: { builder: 'benzene', args: [{ 0: { type: 'CHO' } }] }
  },
  {
    id: 'extra-baeyer-villiger', title: 'Baeyer–Villiger Oxidation (Ketone → Ester)', formula: 'R–CO–R′ + R″CO₃H (mCPBA) → R–COO–R′',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'mechanism',
    stats: [['Reagent', 'Peroxyacid (mCPBA, CF₃CO₃H)'], ['Migratory Aptitude', 'H > 3° > Cyclohexyl > 2° ≈ Ph > 1° > Me'], ['Cyclic Ketone', 'Expands to Lactone (Cyclic Ester)!'], ['Stereochemistry', '100% Retention of migrating group']],
    summary: 'Peroxyacid inserts an oxygen atom directly next to the carbonyl carbon on the side of the MORE electron-rich (higher migratory aptitude) group via the Criegee intermediate.',
    equation: 'Ph–CO–CH₃ + mCPBA → Ph–O–CO–CH₃ (Phenyl acetate, Ph migrates over Me)',
    reagents: 'mCPBA (meta-chloroperoxybenzoic acid) or CF₃CO₃H',
    notes: ['Aldehydes give carboxylic acids because H has the highest migratory aptitude!'],
    tags: ['baeyer villiger', 'mcpba', 'migratory aptitude', 'lactone', 'named reaction', 'mechanism'],
    related: ['extra-pinacol-mech', 'extra-beckmann-mech'],
    scene: {
      stages: [
        { label: 'Criegee Intermediate', caption: 'Peroxyacid adds to ketone C=O; more electron-rich group prepares to migrate.',
          atoms: [['C', -1.5, -0.3, 0, 'R(3°/Ph)'], ['C', 0, 0, 0], ['O', 0, 1.35, 0], ['C', 1.4, -0.4, 0, 'Me'], ['O', -0.1, -1.4, 0.6, 'O(ins)']],
          bonds: [[0,1,1],[1,2,1],[1,3,1],[1,4,1]] },
        { label: 'O-Inserted Ester', caption: 'Oxygen inserts cleanly between C=O and the migrating group with retention.',
          atoms: [['C', -2.0, -0.2, 0, 'R'], ['C', 0.45, 0, 0, 'C=O'], ['O', 0.45, 1.35, 0], ['C', 1.85, -0.4, 0, 'Me'], ['O', -0.8, -0.2, 0, 'O']],
          bonds: [[0,4,1],[4,1,1],[1,2,2],[1,3,1]] }
      ]
    }
  },
  {
    id: 'extra-michael-gilman', title: '1,2 vs 1,4 Conjugate Addition (Grignard vs Gilman)', formula: 'Hard RLi/RMgX → 1,2-Add | Soft R₂CuLi → 1,4-Michael Add',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'molecule',
    stats: [['Hard Nucleophile', 'RLi, RMgBr → Attacks C=O directly (1,2)'], ['Soft Nucleophile', 'Gilman (R₂CuLi), Enolates → Attacks β-C (1,4)'], ['Substrate', 'α,β-Unsaturated Carbonyl (Enone)'], ['HSAB Principle', 'Hard–Hard & Soft–Soft match']],
    summary: 'In conjugated enones (C=C–C=O), hard organolithium/Grignard reagents attack the hard carbonyl carbon (1,2-addition), while soft Gilman cuprates (R₂CuLi) selectively attack the soft β-carbon (1,4-conjugate addition).',
    notes: ['NaBH₄ reduces C=O selectively (1,2); LiAlH₄ can reduce both; H₂/Pd reduces C=C selectively.'],
    tags: ['gilman', 'michael addition', 'conjugate addition', '1,4 addition', 'enone', 'hsab'],
    related: ['c12-oc-grignard-mech', 'c12-oc-aldol-mech'],
    scene: {
      atoms: [['C', -2.1, -0.3, 0, 'Cβ (Soft 1,4)'], ['C', -0.8, 0.3, 0, 'Cα'], ['C', 0.55, -0.3, 0, 'C=O (Hard 1,2)'], ['O', 0.7, -1.6, 0], ['C', 1.8, 0.4, 0, 'R']],
      bonds: [[0,1,2],[1,2,1],[2,3,2],[2,4,1]], defaultCloud: true
    }
  },
  {
    id: 'extra-hofmann-elim', title: 'Hofmann Exhaustive Methylation & Elimination', formula: 'R–NH₂ —(excess MeI, Ag₂O/H₂O, Δ)→ Less Substituted Alkene',
    cls: '12', branch: 'OC', chapter: 'Amines', type: 'molecule',
    stats: [['Leaving Group', 'Bulky −N⁺(CH₃)₃ (Poor LG)'], ['Product', 'HOFMANN (Least Substituted Alkene!)'], ['Mechanism', 'E2 (Carbanion-like TS‡)'], ['Reagent', 'Excess CH₃I, then moist Ag₂O, Δ']],
    summary: 'Exhaustive methylation converts an amine into a bulky quaternary ammonium hydroxide; heating drives E2 elimination at the LEAST sterically hindered, most acidic β-hydrogen to give the Hofmann alkene.',
    notes: ['Contrast: Alkyl bromide + alc. KOH → Zaitsev (more substituted); Quaternary ammonium OH⁻ + Δ → Hofmann (less substituted)!'],
    tags: ['hofmann elimination', 'quaternary ammonium', 'less substituted alkene', 'amines'],
    related: ['c12-oc-e2-mechanism', 'c12-oc-hoffmann-bromamide'],
    scene: { builder: 'vsepr', args: ['N', 'C', 'tetrahedral'] }
  },
  {
    id: 'extra-enolate-cloud', title: 'Enolate Ion — Ambident Delocalized Electron Cloud', formula: '$[\\text{CH}_2=\\text{CH}—\\text{O}^- \\leftrightarrow ^-\\text{CH}_2—\\text{CH}=\\text{O}]$',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'molecule',
    stats: [['Hybridization', 'All 3 atoms (Cα, C, O) are sp² Planar'], ['Major Contributor', 'Negative charge on electronegative O'], ['Soft Attack Site', 'α-Carbon (forms C–C bonds in Aldol)'], ['Hard Attack Site', 'Oxygen (O-silylation / O-acylation)']],
    summary: '3D electron cloud of an enolate ion showing negative charge spread continuously across the α-carbon and carbonyl oxygen, enabling C–C bond formation in Aldol, Claisen, and alkylation reactions.',
    notes: ['Kinetic enolate (LDA, −78 °C, THF) forms at the LESS substituted α-carbon; Thermodynamic enolate (NaOEt, RT) forms at the MORE substituted α-carbon!'],
    tags: ['enolate', 'electron cloud', 'kinetic vs thermodynamic', 'aldol', 'goc'],
    related: ['c12-oc-aldol-mech', 'c11-oc-keto-enol'],
    scene: { atoms: [['C', -1.3, 0, 0, 'Cα (δ−)'], ['C', 0, 0.55, 0], ['O', 1.25, -0.1, 0, 'O (δ−)'], ['H', -1.8, -0.9, 0], ['H', -1.9, 0.85, 0], ['H', 0.05, 1.6, 0]], bonds: [[0,1,1.5],[1,2,1.5],[0,3,1],[0,4,1],[1,5,1]], defaultCloud: true }
  }
]);
