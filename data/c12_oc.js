/* Class 12 — Organic Chemistry (OC) — 46 Interactive 3D Models & Animated Reaction Mechanisms */
window.CHEM_ATLAS_DATA = (window.CHEM_ATLAS_DATA || []).concat([
  // Chapter 6: Haloalkanes & Haloarenes (Substitution & Elimination Mechanisms)
  {
    id: 'sn2-mechanism', title: 'SN2 Reaction Mechanism (Walden Inversion)', formula: 'OH⁻ + CH₃Br → CH₃OH + Br⁻',
    cls: '12', branch: 'OC', chapter: 'Haloalkanes & Haloarenes', type: 'mechanism',
    stats: [['Kinetics', '2nd Order: Rate = k[R–X][Nu⁻]'], ['Stereochemistry', '100% Walden Inversion'], ['Substrate Order', 'CH₃X > 1° > 2° >> 3° (Unreactive)'], ['Solvent', 'Polar Aprotic (DMSO, Acetone, DMF)']],
    summary: 'Bimolecular nucleophilic substitution proceeds in a single concerted step: the nucleophile attacks strictly 180° opposite the leaving group, passing through a planar pentacoordinate trigonal-bipyramidal transition state before flipping the carbon umbrella inside-out.',
    equation: 'HO⁻ + CH₃—Br → [HO···CH₃···Br]‡ → HO—CH₃ + Br⁻',
    reagents: 'Strong Nucleophile (OH⁻, CN⁻, RO⁻, I⁻) in Polar Aprotic Solvent',
    steps: ['Backside Approach: Nucleophile approaches the σ* antibonding lobe 180° opposite the C–Br bond to minimize steric & electronic clash.', 'Pentacoordinate TS‡: C–O partially forms while C–Br partially breaks; the three C–H bonds flatten into a trigonal plane (sp²-like).', 'Walden Inversion: Br⁻ departs completely and the three C–H bonds invert like an umbrella in wind (R → S or S → R).'],
    notes: ['NO carbocation intermediate ⇒ NO rearrangement!', 'Allylic and benzylic halides react VERY fast in SN2 due to π-stabilization of the TS‡.', 'Neopentyl halide ((CH₃)₃CCH₂Br) is 1° yet almost unreactive in SN2 due to severe β-branching steric hindrance!'],
    tags: ['sn2', 'walden inversion', 'nucleophilic substitution', 'backside attack', 'mechanism'],
    related: ['sn1-mechanism', 'c12-oc-e2-mechanism', 'c12-oc-williamson-mech'],
    scene: {
      stages: [
        { label: 'Backside Approach', caption: 'OH⁻ nucleophile approaches tetrahedral CH₃Br from 180° opposite the leaving Br atom.',
          atoms: [['C', 0.2, 0, 0], ['Br', 1.85, 0, 0, 'Br (LG)'], ['H', -0.25, 1.0, 0], ['H', -0.25, -0.5, 0.86], ['H', -0.25, -0.5, -0.86], ['O', -2.6, 0, 0, 'OH⁻']],
          bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1]] },
        { label: 'Pentacoordinate TS‡', caption: 'Single-step Transition State: C–O forms while C–Br breaks; three H atoms flatten into a 120° plane.',
          atoms: [['C', 0, 0, 0, 'C‡'], ['Br', 2.05, 0, 0, 'Brδ−'], ['H', 0, 1.08, 0], ['H', 0, -0.54, 0.94], ['H', 0, -0.54, -0.94], ['O', -2.0, 0, 0, 'HOδ−']],
          bonds: [[0,1,0.5],[0,5,0.5],[0,2,1],[0,3,1],[0,4,1]] },
        { label: 'Walden Inversion Product', caption: 'Br⁻ leaves completely and the umbrella of three H atoms flips to inverted CH₃OH.',
          atoms: [['C', -0.2, 0, 0], ['Br', 2.9, 0, 0, 'Br⁻'], ['H', 0.25, 1.0, 0], ['H', 0.25, -0.5, 0.86], ['H', 0.25, -0.5, -0.86], ['O', -1.75, 0, 0, 'HO']],
          bonds: [[0,5,1],[0,2,1],[0,3,1],[0,4,1]] }
      ]
    }
  },
  {
    id: 'sn1-mechanism', title: 'SN1 Reaction Mechanism (Carbocation & Racemization)', formula: '(CH₃)₃C—Br + H₂O → (CH₃)₃C—OH + HBr',
    cls: '12', branch: 'OC', chapter: 'Haloalkanes & Haloarenes', type: 'mechanism',
    stats: [['Kinetics', '1st Order: Rate = k[R–X]'], ['Intermediate', 'Planar sp² Carbocation'], ['Substrate Order', '3° > 2° > 1° > CH₃X'], ['Stereochemistry', 'Racemization (±, slight net inversion)']],
    summary: 'Unimolecular substitution occurs in two steps: slow heterolytic ionization forms a planar sp² carbocation (RDS), followed by fast nucleophilic attack from BOTH front and back faces to yield a racemic mixture.',
    equation: '(CH₃)₃C—Br —(Slow)→ (CH₃)₃C⁺ + Br⁻ —(Fast, OH⁻)→ (CH₃)₃C—OH',
    reagents: 'Polar Protic Solvent (H₂O, EtOH, AcOH) to solvate ions',
    steps: ['Step 1 (Slow/RDS): C–Br bond breaks heterolytically; rate depends ONLY on substrate concentration (independent of [Nu⁻]).', 'Intermediate: Planar sp² tert-butyl carbocation forms (rearrangements via 1,2-H/Me shift possible).', 'Step 2 (Fast): Nucleophile attacks either face of the empty 2p orbital equally, producing racemization (d + l).'],
    notes: ['Bridgehead halides (like 1-bromonorbornane) fail BOTH SN1 (cannot flatten to planar sp²) and SN2 (blocked backside)!', 'Leaving group order for BOTH SN1 & SN2: R–I > R–Br > R–Cl >> R–F.'],
    tags: ['sn1', 'carbocation', 'racemization', 'nucleophilic substitution', 'mechanism'],
    related: ['sn2-mechanism', 'c11-oc-tbutyl-carbocation', 'c12-oc-e1-mechanism'],
    scene: {
      stages: [
        { label: 'Tetrahedral 3° Halide', caption: 'Bulky tetrahedral tert-butyl bromide solvated in polar protic solvent.',
          atoms: [['C', -0.2, 0, 0], ['Br', 1.6, 0, 0, 'Br'], ['C', -0.8, 1.35, 0, 'CH₃'], ['C', -0.8, -0.68, 1.18, 'CH₃'], ['C', -0.8, -0.68, -1.18, 'CH₃'], ['O', -3.0, 0.2, 0, 'H₂O']],
          bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1]] },
        { label: 'Planar sp² Carbocation (RDS)', caption: 'Slow C–Br cleavage yields planar sp² carbocation; both faces are now open to attack.',
          atoms: [['C', 0, 0, 0, 'C⁺ (sp²)'], ['Br', 3.1, 0, 0, 'Br⁻'], ['C', 0, 1.48, 0, 'CH₃'], ['C', 0, -0.74, 1.28, 'CH₃'], ['C', 0, -0.74, -1.28, 'CH₃'], ['O', -2.3, 0, 0, 'Nu']],
          bonds: [[0,2,1],[0,3,1],[0,4,1],[0,5,0.5]] },
        { label: 'Racemic Alcohol Product', caption: 'Fast nucleophilic capture from front or back face yields racemic (±) alcohol.',
          atoms: [['C', 0.1, 0, 0], ['Br', 3.3, 0, 0, 'Br⁻'], ['C', 0.65, 1.35, 0, 'CH₃'], ['C', 0.65, -0.68, 1.18, 'CH₃'], ['C', 0.65, -0.68, -1.18, 'CH₃'], ['O', -1.45, 0, 0, 'OH']],
          bonds: [[0,2,1],[0,3,1],[0,4,1],[0,5,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-e2-mechanism', title: 'E2 Elimination Mechanism (Anti-Periplanar Zaitsev)', formula: 'R–CH₂–CH₂–Br + alc. KOH → R–CH=CH₂',
    cls: '12', branch: 'OC', chapter: 'Haloalkanes & Haloarenes', type: 'mechanism',
    stats: [['Kinetics', '2nd Order: k[R–X][Base]'], ['Stereochemistry', 'Strict Anti-Periplanar (180° H & X)'], ['Regioselectivity', 'Zaitsev (More substituted alkene)'], ['Bulky Base (t-BuO⁻)', 'Gives Hofmann (Less substituted)']],
    summary: 'Concerted single-step β-elimination: strong base (alc. KOH / EtO⁻) abstracts a β-proton exactly 180° anti-periplanar to the departing halide as the C=C π bond forms simultaneously.',
    equation: 'CH₃—CH₂—CH(Br)—CH₃ + alc. KOH (Δ) → CH₃—CH=CH—CH₃ (80%, Zaitsev)',
    reagents: 'Alcoholic KOH / NaOEt, Heat (Δ)',
    steps: ['Anti-Periplanar Alignment: β-H and leaving Br align 180° opposite each other.', 'Concerted TS‡: Base pulls β-H, C–H electrons collapse into the C=C π bond, and Br⁻ departs simultaneously.', 'Alkene Product: Planar sp² alkene forms (Zaitsev major with small base; Hofmann major with bulky t-BuOK or poor LG like –F).'],
    notes: ['Exam contrast: Aqueous KOH favors SUBSTITUTION (alcohol); Alcoholic KOH favors ELIMINATION (alkene)!'],
    tags: ['e2', 'elimination', 'zaitsev', 'hofmann', 'anti periplanar', 'alc koh', 'mechanism'],
    related: ['c12-oc-e1-mechanism', 'sn2-mechanism'],
    scene: {
      stages: [
        { label: 'Anti-Periplanar Alignment', caption: 'β-H (top-left) and leaving Br (bottom-right) sit 180° anti-periplanar; base approaches β-H.',
          atoms: [['C', -0.75, 0, 0, 'Cβ'], ['C', 0.75, 0, 0, 'Cα'], ['H', -0.75, 1.15, 0, 'Hβ'], ['Br', 0.75, -1.55, 0, 'Br'], ['O', -0.75, 2.75, 0, 'Base⁻'], ['H', -1.5, -0.5, 0.7], ['H', 1.5, 0.5, 0.7]],
          bonds: [[0,1,1],[0,2,1],[1,3,1],[0,5,1],[1,6,1]] },
        { label: 'Concerted E2 TS‡', caption: 'Base pulls β-H while C=C π bond forms and C–Br cleaves simultaneously.',
          atoms: [['C', -0.7, 0, 0], ['C', 0.7, 0, 0], ['H', -0.7, 1.7, 0], ['Br', 0.7, -2.05, 0], ['O', -0.7, 2.55, 0, 'B'], ['H', -1.45, -0.45, 0.65], ['H', 1.45, 0.45, 0.65]],
          bonds: [[0,1,1.5],[0,2,0.5],[2,4,0.5],[1,3,0.5],[0,5,1],[1,6,1]] },
        { label: 'Planar Alkene + B–H + Br⁻', caption: 'C=C double bond completes; B–H and Br⁻ depart.',
          atoms: [['C', -0.67, 0, 0], ['C', 0.67, 0, 0], ['H', -0.67, 2.15, 0], ['Br', 0.67, -2.75, 0, 'Br⁻'], ['O', -0.67, 3.05, 0, 'B–H'], ['H', -1.4, -0.6, 0], ['H', 1.4, 0.6, 0]],
          bonds: [[0,1,2],[2,4,1],[0,5,1],[1,6,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-e1-mechanism', title: 'E1 Elimination Mechanism (Carbocation Two-Step)', formula: '(CH₃)₃C—Br —(EtOH, Δ)→ (CH₃)₂C=CH₂',
    cls: '12', branch: 'OC', chapter: 'Haloalkanes & Haloarenes', type: 'mechanism',
    stats: [['Kinetics', '1st Order: Rate = k[R–X]'], ['Intermediate', 'Carbocation (Rearrangement possible)'], ['Favored By', '3° Substrate, Weak Base, High Heat'], ['Product', 'Always Zaitsev Alkene']],
    summary: 'Shares the exact same rate-determining carbocation step as SN1, followed by fast β-proton loss to a weak base (solvent) at elevated temperature to give the more substituted alkene.',
    equation: '(CH₃)₃C—Br —(EtOH, Δ)→ (CH₃)₂C=CH₂ + HBr',
    reagents: 'Polar Protic Solvent + Heat (Δ)',
    steps: ['Step 1 (Slow/RDS): C–Br heterolysis generates a 3° carbocation.', 'Step 2 (Fast): Weak base abstracts a β-proton to form the most substituted (Zaitsev) alkene.'],
    notes: ['Higher temperature ALWAYS favors Elimination (E1/E2) over Substitution (SN1/SN2) because ΔS > 0 (more product molecules ⇒ −TΔS more negative).'],
    tags: ['e1', 'elimination', 'carbocation', 'zaitsev', 'mechanism'],
    related: ['sn1-mechanism', 'c12-oc-e2-mechanism'],
    scene: {
      stages: [
        { label: 'Ionization', caption: 'C–Br bond breaks to generate planar carbocation.',
          atoms: [['C', -0.75, 0, 0, 'Cβ'], ['C', 0.75, 0, 0, 'Cα'], ['H', -0.75, 1.1, 0, 'Hβ'], ['Br', 1.7, -1.3, 0, 'Br'], ['H', -1.5, -0.5, 0.6], ['H', 1.5, 0.5, 0.6]],
          bonds: [[0,1,1],[0,2,1],[1,3,1],[0,4,1],[1,5,1]] },
        { label: 'Carbocation Intermediate', caption: 'Br⁻ departs; adjacent β-C–H hyperconjugates into empty p-orbital.',
          atoms: [['C', -0.72, 0, 0], ['C', 0.72, 0, 0, 'C⁺'], ['H', -0.72, 1.25, 0, 'Hβ'], ['Br', 2.6, -2.1, 0, 'Br⁻'], ['H', -1.5, -0.5, 0.5], ['H', 1.5, 0.5, 0.4]],
          bonds: [[0,1,1],[0,2,0.5],[0,4,1],[1,5,1]] },
        { label: 'Alkene Formed', caption: 'Proton loss yields planar C=C double bond.',
          atoms: [['C', -0.67, 0, 0], ['C', 0.67, 0, 0], ['H', -0.67, 2.35, 0, 'H⁺'], ['Br', 2.9, -2.4, 0, 'Br⁻'], ['H', -1.4, -0.6, 0], ['H', 1.4, 0.6, 0]],
          bonds: [[0,1,2],[0,4,1],[1,5,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-snar-mech', title: 'SNAr — Nucleophilic Aromatic Substitution (Dow / Meisenheimer)', formula: 'Ar–Cl + OH⁻ → Ar–OH + Cl⁻',
    cls: '12', branch: 'OC', chapter: 'Haloalkanes & Haloarenes', type: 'mechanism',
    stats: [['Mechanism', 'Addition–Elimination'], ['Intermediate', 'Meisenheimer Carbanion Complex'], ['Activated By', '−NO₂ at Ortho / Para (NOT Meta!)'], ['Dow Process', '623 K, 300 atm (unactivated PhCl)']],
    summary: 'Chlorobenzene resists normal SN1/SN2 because of C–Cl partial double-bond character. Strong −M groups (–NO₂) at ortho/para stabilize the anionic Meisenheimer intermediate, dropping reaction temperature from 623 K to warm water for 2,4,6-trinitrochlorobenzene!',
    equation: '2,4,6-(NO₂)₃C₆H₂Cl + H₂O (Warm) → Picric Acid + HCl',
    reagents: 'NaOH (623 K for PhCl; 368 K for 2,4-dinitro; Warm H₂O for 2,4,6-trinitro)',
    steps: ['Addition (RDS): OH⁻ attacks the C–Cl carbon to form a resonance-stabilized anionic Meisenheimer complex.', 'Elimination: Aromaticity snaps back by expelling Cl⁻.'],
    notes: ['Meta-NO₂ has almost NO activating effect in SNAr because negative charge lands ONLY on ortho and para carbons!'],
    tags: ['snar', 'meisenheimer', 'dow process', 'haloarene', 'picric acid', 'mechanism'],
    related: ['c12-oc-chlorobenzene', 'sn2-mechanism'],
    scene: {
      stages: [
        { label: 'OH⁻ Approach', caption: 'Nucleophile approaches C1–Cl of nitro-activated chlorobenzene.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['Cl', 2.75, 0, 0], ['O', 2.3, 0, 2.2, 'OH⁻']],
          bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[0,6,1]] },
        { label: 'Meisenheimer Complex', caption: 'Tetrahedral sp³ C1 holds both Cl and OH; negative charge delocalizes into o/p NO₂ groups.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['Cl', 2.35, 0, -1.0], ['O', 2.35, 0, 1.0, 'OH']],
          bonds: [[0,1,1],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1],[0,6,1],[0,7,1]] },
        { label: 'Phenol Product', caption: 'Cl⁻ is expelled and the aromatic 6π ring is restored.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['Cl', 3.4, 0, -2.2, 'Cl⁻'], ['O', 2.75, 0, 0, 'OH']],
          bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[0,7,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-wurtz-coupling', title: 'Wurtz & Wurtz–Fittig Coupling', formula: '2 R–X + 2 Na —(Dry Ether)→ R—R + 2 NaX',
    cls: '12', branch: 'OC', chapter: 'Haloalkanes & Haloarenes', type: 'mechanism',
    stats: [['Solvent', 'Strictly Dry Ether (No H₂O!)'], ['Best For', 'Symmetrical even-carbon alkanes'], ['Wurtz-Fittig', 'Ar–X + R–X + 2Na → Ar–R'], ['Fittig', '2 Ar–X + 2Na → Biphenyl']],
    summary: 'Sodium metal reduces alkyl halides in dry ether to couple two alkyl chains into a symmetrical higher alkane with double the carbon count.',
    equation: '2 CH₃—Br + 2 Na —(Dry Ether)→ CH₃—CH₃ + 2 NaBr',
    reagents: 'Na metal, Dry Ether',
    notes: ['Methane (CH₄) can NEVER be prepared by Wurtz reaction.', 'Unsymmetrical R–X + R′–X yields an inseparable mixture of 3 alkanes (R–R, R′–R′, R–R′).'],
    tags: ['wurtz', 'wurtz fittig', 'fittig', 'coupling', 'dry ether', 'named reaction'],
    related: ['c12-oc-grignard-mech'],
    scene: {
      stages: [
        { label: '2 Alkyl Halides + Na', caption: 'Two CH₃Br molecules approach sodium in anhydrous ether.',
          atoms: [['C', -1.9, 0, 0], ['Br', -0.6, 0.9, 0], ['C', 1.9, 0, 0], ['Br', 0.6, -0.9, 0], ['Na', 0, 0, 1.4]],
          bonds: [[0,1,1],[2,3,1]] },
        { label: 'Radical / Carbanion Coupling', caption: 'Na removes Br⁻ as NaBr while the two carbon centers couple.',
          atoms: [['C', -0.95, 0, 0], ['Br', -0.8, 1.6, 0.7], ['C', 0.95, 0, 0], ['Br', 0.8, -1.6, 0.7], ['Na', 0, 0, 1.9]],
          bonds: [[0,2,0.5]] },
        { label: 'Symmetrical Alkane (R–R)', caption: 'New C–C σ bond completes the coupled alkane.',
          atoms: [['C', -0.77, 0, 0], ['Br', -1.2, 2.2, 1.2, 'NaBr'], ['C', 0.77, 0, 0], ['Br', 1.2, -2.2, 1.2, 'NaBr'], ['Na', 0, 0, 2.4]],
          bonds: [[0,2,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-finkelstein-swarts', title: 'Finkelstein & Swarts Halogen Exchange', formula: 'R–Cl + NaI —(Dry Acetone)→ R–I + NaCl↓',
    cls: '12', branch: 'OC', chapter: 'Haloalkanes & Haloarenes', type: 'mechanism',
    stats: [['Finkelstein', 'NaI / Dry Acetone → Alkyl Iodide (SN2)'], ['Driving Force', 'NaCl / NaBr precipitates in acetone'], ['Swarts Reaction', 'AgF / Hg₂F₂ / SbF₃ → Alkyl Fluoride'], ['Stereochemistry', 'Inversion (SN2)']],
    summary: 'Finkelstein prepares pure alkyl iodides via SN2 exchange driven forward by Le Chatelier precipitation of NaCl/NaBr in dry acetone; Swarts prepares alkyl fluorides using heavy metal fluorides.',
    equation: 'R—Br + NaI —(Dry Acetone)→ R—I + NaBr↓',
    reagents: 'Finkelstein: NaI / Dry Acetone | Swarts: AgF, Hg₂F₂, CoF₂, or SbF₃',
    notes: ['Direct fluorination of alkanes is violently explosive, making Swarts the standard method for R–F.'],
    tags: ['finkelstein', 'swarts', 'halogen exchange', 'sn2', 'named reaction'],
    related: ['sn2-mechanism'],
    scene: {
      stages: [
        { label: 'I⁻ Approach', caption: 'Iodide nucleophile approaches R–Cl in dry acetone.',
          atoms: [['C', 0, 0, 0], ['Cl', 1.75, 0, 0], ['I', -2.6, 0, 0, 'I⁻'], ['H', -0.4, 1.0, 0], ['H', -0.4, -0.8, 0.7]],
          bonds: [[0,1,1],[0,3,1],[0,4,1]] },
        { label: 'Exchange TS‡', caption: 'Concerted SN2 halogen exchange.',
          atoms: [['C', 0, 0, 0], ['Cl', 2.0, 0, 0], ['I', -2.0, 0, 0], ['H', 0, 1.05, 0], ['H', 0, -0.85, 0.75]],
          bonds: [[0,1,0.5],[0,2,0.5],[0,3,1],[0,4,1]] },
        { label: 'Alkyl Iodide + NaCl↓', caption: 'Cl⁻ precipitates out as insoluble NaCl in acetone, driving equilibrium to 100% R–I.',
          atoms: [['C', 0, 0, 0], ['Cl', 3.0, 0, 0, 'NaCl↓'], ['I', -1.9, 0, 0], ['H', 0.4, 1.0, 0], ['H', 0.4, -0.8, 0.7]],
          bonds: [[0,2,1],[0,3,1],[0,4,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-grignard-mech', title: 'Grignard Reagent (R–MgX) Carbonyl Addition', formula: 'R–MgX + R′₂C=O —(H₃O⁺)→ Alcohol',
    cls: '12', branch: 'OC', chapter: 'Haloalkanes & Haloarenes', type: 'mechanism',
    stats: [['Polarity Reversal', 'Cδ⁻—Mgδ⁺X (Nucleophilic Carbon!)'], ['With HCHO', '1° Alcohol'], ['With Other RCHO', '2° Alcohol'], ['With Ketone', '3° Alcohol']],
    summary: 'Electropositive magnesium reverses carbon’s polarity (Umpolung), turning R–MgX into a powerful carbanion-like nucleophile that forms new C–C bonds with aldehydes, ketones, esters, and CO₂.',
    equation: 'CH₃MgBr + H₂C=O —(1. Dry Ether, 2. H₃O⁺)→ CH₃CH₂OH',
    reagents: 'R–MgX in strictly anhydrous Dry Ether (followed by H₃O⁺)',
    notes: ['Must exclude ALL traces of moisture/alcohol/acid: R–MgX + H₂O → R–H (alkane) + Mg(OH)X instantly!'],
    tags: ['grignard', 'rmgx', 'umpolung', 'nucleophilic addition', 'alcohol synthesis', 'mechanism'],
    related: ['c12-oc-carbonyl-add-mech', 'c12-oc-wurtz-coupling'],
    scene: {
      stages: [
        { label: 'Approach to C=O', caption: 'Nucleophilic Rδ⁻ of R–MgBr approaches electrophilic carbonyl carbon at ~107°.',
          atoms: [['C', 0.5, 0, 0, 'C=O'], ['O', 0.5, 1.3, 0], ['H', 1.5, -0.6, 0], ['C', -2.1, -0.9, 0, 'Rδ⁻'], ['Mg', -2.1, 0.85, 0, 'MgBr']],
          bonds: [[0,1,2],[0,2,1],[3,4,1]] },
        { label: 'Alkoxide Intermediate', caption: 'New C–C bond forms while C=O π electrons shift onto oxygen (coordinated to Mg²⁺).',
          atoms: [['C', 0.35, -0.1, 0], ['O', 0.35, 1.3, 0, 'O⁻'], ['H', 1.35, -0.65, 0], ['C', -1.05, -0.55, 0, 'R'], ['Mg', -0.9, 1.75, 0, 'MgBr⁺']],
          bonds: [[0,1,1],[0,2,1],[0,3,1],[1,4,0.5]] },
        { label: 'Alcohol Product', caption: 'Acidic workup (H₃O⁺) protonates the alkoxide to give the alcohol.',
          atoms: [['C', 0.35, -0.1, 0], ['O', 0.35, 1.3, 0, 'OH'], ['H', 1.35, -0.65, 0], ['C', -1.05, -0.55, 0, 'R'], ['Mg', -2.6, 2.3, 0, 'Mg(OH)Br']],
          bonds: [[0,1,1],[0,2,1],[0,3,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-chlorobenzene', title: 'Chlorobenzene — Partial Double Bond & o,p-Directing', formula: 'C₆H₅—Cl',
    cls: '12', branch: 'OC', chapter: 'Haloalkanes & Haloarenes', type: 'molecule',
    stats: [['C–Cl Length', '169 pm (vs 177 pm in CH₃Cl)'], ['Dipole Moment', '1.69 D (< 1.86 D in CH₃Cl)'], ['EAS Directing', 'Ortho/Para (+M) yet Deactivating (−I)'], ['SN1/SN2', 'Extremely Unreactive']],
    summary: 'Lone-pair resonance from Cl into the benzene ring gives the C–Cl bond partial double-bond character, shortening and strengthening it against nucleophilic substitution.',
    notes: ['Unique exam exception: Halogens are the ONLY substituents that are RING-DEACTIVATING (−I > +M) yet ORTHO/PARA-DIRECTING (+M controls orientation)!'],
    tags: ['chlorobenzene', 'haloarene', 'resonance', 'deactivating', 'ortho para'],
    related: ['c12-oc-snar-mech', 'c12-oc-ddt'],
    scene: { builder: 'benzene', args: [{ 0: 'Cl' }] }
  },
  {
    id: 'c12-oc-ddt', title: 'DDT (p,p′-Dichlorodiphenyltrichloroethane)', formula: '(ClC₆H₄)₂CH—CCl₃',
    cls: '12', branch: 'OC', chapter: 'Haloalkanes & Haloarenes', type: 'molecule',
    stats: [['Synthesis', 'Chloral (CCl₃CHO) + 2 Chlorobenzene / H₂SO₄'], ['Chlorine Atoms', '5 (2 aryl + 3 aliphatic)'], ['Property', 'Non-biodegradable insecticide'], ['Impact', 'Bioaccumulates in fat tissue']],
    summary: 'First chlorinated organic insecticide, prepared by acid-catalyzed condensation of chloral with two equivalents of chlorobenzene.',
    notes: ['Banned widely due to extreme chemical stability and bioaccumulation in food chains.'],
    tags: ['ddt', 'polyhalogen', 'chlorobenzene', 'chloral'],
    related: ['c12-oc-chlorobenzene'],
    scene: {
      atoms: [['C', 0, 0, 0], ['C', 0, -1.45, 0], ['Cl', 1.2, -2.0, 0.7], ['Cl', -1.2, -2.0, 0.7], ['Cl', 0, -2.0, -1.3], ['C', -1.3, 0.75, 0], ['C', 1.3, 0.75, 0], ['Cl', -2.7, 1.5, 0], ['Cl', 2.7, 1.5, 0]],
      bonds: [[0,1,1],[1,2,1],[1,3,1],[1,4,1],[0,5,1],[0,6,1],[5,7,1],[6,8,1]]
    }
  },

  // Chapter 7: Alcohols, Phenols & Ethers
  {
    id: 'c12-oc-alkene-hydration', title: 'Acid-Catalyzed Hydration of Alkenes (Mechanism)', formula: 'CH₃CH=CH₂ + H₂O —(H⁺)→ CH₃CH(OH)CH₃',
    cls: '12', branch: 'OC', chapter: 'Alcohols, Phenols & Ethers', type: 'mechanism',
    stats: [['Regioselectivity', 'Markovnikov'], ['Intermediate', 'Carbocation (Rearranges!)'], ['Step 1', 'Protonation of π bond (RDS)'], ['Step 3', 'Deprotonation of oxonium ion']],
    summary: 'Dilute H₂SO₄ protonates the alkene to form the more stable carbocation, followed by nucleophilic attack of water and loss of H⁺ to regenerate the acid catalyst.',
    equation: 'CH₃—CH=CH₂ + H₂O —(H⁺)→ CH₃—CH(OH)—CH₃',
    reagents: 'Dil. H₂SO₄ / H₂O',
    steps: ['Protonation of C=C forms the more stable carbocation.', 'H₂O attacks carbocation to form protonated alcohol (R–OH₂⁺).', 'Deprotonation restores H⁺ catalyst and yields the Markovnikov alcohol.'],
    notes: ['Use Oxymercuration–Demercuration (Hg(OAc)₂, NaBH₄) for Markovnikov alcohol WITHOUT carbocation rearrangement!'],
    tags: ['hydration', 'alkene', 'alcohol', 'markovnikov', 'mechanism'],
    related: ['c12-oc-hydroboration-mech', 'c12-oc-ethanol-dehydration'],
    scene: {
      stages: [
        { label: 'Protonation', caption: 'Alkene π bond captures H₃O⁺ proton.',
          atoms: [['C', -1.6, -0.2, 0], ['C', -0.3, 0.3, 0], ['C', 1.0, 0.3, 0], ['H', 1.1, 1.9, 0, 'H⁺'], ['O', -0.3, -2.1, 0, 'H₂O']],
          bonds: [[0,1,1],[1,2,2]] },
        { label: 'Water Attack on C⁺', caption: 'Water lone pair attacks the 2° carbocation at C2.',
          atoms: [['C', -1.6, -0.2, 0], ['C', -0.3, 0.2, 0, 'C⁺'], ['C', 1.05, -0.2, 0], ['H', 1.4, 0.8, 0], ['O', -0.3, -1.4, 0, 'OH₂⁺']],
          bonds: [[0,1,1],[1,2,1],[2,3,1],[1,4,0.5]] },
        { label: '2-Propanol', caption: 'Deprotonation yields 2-propanol.',
          atoms: [['C', -1.6, -0.1, 0], ['C', -0.3, 0.3, 0], ['C', 1.05, -0.1, 0], ['H', 1.4, 0.9, 0], ['O', -0.3, -1.2, 0, 'OH']],
          bonds: [[0,1,1],[1,2,1],[2,3,1],[1,4,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-hydroboration-mech', title: 'Hydroboration–Oxidation (Syn Anti-Markovnikov)', formula: 'R–CH=CH₂ —(1. BH₃/THF, 2. H₂O₂/OH⁻)→ R–CH₂CH₂OH',
    cls: '12', branch: 'OC', chapter: 'Alcohols, Phenols & Ethers', type: 'mechanism',
    stats: [['Regioselectivity', 'Anti-Markovnikov'], ['Stereochemistry', 'Strict SYN Addition (same face)'], ['Intermediate', '4-Center Cyclic TS (NO Carbocation!)'], ['Rearrangement', 'ZERO rearrangement']],
    summary: 'BH₃ adds across the alkene in a single concerted 4-membered cyclic transition state with boron attaching to the less sterically hindered terminal carbon; alkaline H₂O₂ then replaces C–B with C–OH with complete retention of configuration.',
    equation: '3 R–CH=CH₂ + BH₃ → (RCH₂CH₂)₃B —(H₂O₂/OH⁻)→ 3 RCH₂CH₂OH',
    reagents: '1. B₂H₆ / THF   2. H₂O₂ / aq. NaOH',
    notes: ['No carbocation forms, so NO skeletal rearrangement ever occurs!'],
    tags: ['hydroboration', 'anti markovnikov', 'syn addition', 'alcohol', 'mechanism'],
    related: ['c12-oc-alkene-hydration'],
    scene: {
      stages: [
        { label: '4-Center Syn Approach', caption: 'B–H aligns parallel above C=C; B approaches less hindered C1, H approaches C2.',
          atoms: [['C', -1.6, -0.3, 0, 'R'], ['C', -0.3, 0.1, 0, 'C2'], ['C', 1.05, 0.1, 0, 'C1'], ['B', 1.05, 1.85, 0, 'BH₂'], ['H', -0.3, 1.85, 0]],
          bonds: [[0,1,1],[1,2,2],[3,4,1]] },
        { label: 'Cyclic 4-Membered TS‡', caption: 'Concerted syn addition: C1–B and C2–H form on the SAME face.',
          atoms: [['C', -1.6, -0.3, 0, 'R'], ['C', -0.3, 0, 0], ['C', 1.05, 0, 0], ['B', 1.05, 1.45, 0], ['H', -0.3, 1.3, 0]],
          bonds: [[0,1,1],[1,2,1.5],[2,3,0.5],[1,4,0.5],[3,4,0.5]] },
        { label: 'Anti-Markovnikov Alcohol', caption: 'H₂O₂/OH⁻ oxidizes C1–B to C1–OH with retention of stereochemistry.',
          atoms: [['C', -1.6, -0.3, 0, 'R'], ['C', -0.3, 0, 0], ['C', 1.05, 0, 0], ['O', 1.05, 1.45, 0, 'OH'], ['H', -0.3, 1.1, 0]],
          bonds: [[0,1,1],[1,2,1],[2,3,1],[1,4,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-ethanol-dehydration', title: 'Acid Dehydration of Ethanol (443 K vs 413 K)', formula: 'CH₃CH₂OH —(H₂SO₄, 443 K)→ CH₂=CH₂ + H₂O',
    cls: '12', branch: 'OC', chapter: 'Alcohols, Phenols & Ethers', type: 'mechanism',
    stats: [['At 443 K', 'Ethene (Elimination)'], ['At 413 K', 'Diethyl Ether (SN2 Bimolecular)'], ['Ease of Dehydration', '3° > 2° > 1° Alcohol'], ['Key Step', 'Protonation converts −OH to good LG (−OH₂⁺)']],
    summary: 'Because –OH is a poor leaving group, H₂SO₄ first protonates it into –OH₂⁺. At 443 K elimination gives ethene; at 413 K with excess ethanol, a second ethanol attacks via SN2 to form diethyl ether.',
    equation: 'CH₃CH₂OH —(Conc. H₂SO₄, 443 K)→ CH₂=CH₂ + H₂O',
    reagents: 'Conc. H₂SO₄ at 443 K (alkene) or 413 K (ether)',
    steps: ['Fast Protonation: Ethanol becomes ethyl oxonium ion (CH₃CH₂–OH₂⁺).', 'Slow Step (RDS): Loss of H₂O forms ethyl carbocation (or E2-like transition state).', 'Fast Deprotonation: Loss of H⁺ yields ethene and regenerates H⁺.'],
    notes: ['Temperature trap: 413 K → Ether; 443 K → Alkene!'],
    tags: ['dehydration', 'ethanol', 'ethene', '443k', '413k', 'mechanism'],
    related: ['c12-oc-alkene-hydration', 'c12-oc-williamson-mech'],
    scene: {
      stages: [
        { label: 'Protonated Ethanol', caption: 'Acid protonates –OH into good leaving group –OH₂⁺.',
          atoms: [['C', -0.75, 0, 0], ['C', 0.75, 0, 0], ['O', 1.75, 0.9, 0, 'OH₂⁺'], ['H', -0.75, -1.1, 0, 'Hβ']],
          bonds: [[0,1,1],[1,2,1],[0,3,1]] },
        { label: 'Water Loss', caption: 'H₂O departs generating carbocationic character.',
          atoms: [['C', -0.7, 0, 0], ['C', 0.7, 0, 0, 'C⁺'], ['O', 2.6, 1.5, 0, 'H₂O'], ['H', -0.7, -1.3, 0]],
          bonds: [[0,1,1],[1,2,0.5],[0,3,0.5]] },
        { label: 'Ethene', caption: 'β-Proton leaves to form planar C=C double bond.',
          atoms: [['C', -0.67, 0, 0], ['C', 0.67, 0, 0], ['O', 3.0, 2.0, 0, 'H₂O'], ['H', -0.67, -2.3, 0, 'H⁺']],
          bonds: [[0,1,2]] }
      ]
    }
  },
  {
    id: 'c12-oc-williamson-mech', title: 'Williamson Ether Synthesis (SN2)', formula: 'R–O⁻Na⁺ + R′–X → R–O–R′ + NaX',
    cls: '12', branch: 'OC', chapter: 'Alcohols, Phenols & Ethers', type: 'mechanism',
    stats: [['Mechanism', 'Strict SN2'], ['Alkyl Halide Must Be', '1° (Primary) or Methyl!'], ['If 3° Halide Used', 'E2 Elimination → Alkene (NO Ether!)'], ['Best For', 'tert-Butyl methyl ether: t-BuO⁻ + CH₃Br']],
    summary: 'Alkoxide ion displaces halide from a primary alkyl halide via backside SN2 attack. To synthesize unsymmetrical tert-butyl methyl ether, you MUST pair sodium tert-butoxide with methyl bromide—never tert-butyl bromide!',
    equation: '(CH₃)₃C—O⁻Na⁺ + CH₃—Br → (CH₃)₃C—O—CH₃ + NaBr',
    reagents: 'Sodium Alkoxide (RO⁻Na⁺) + 1° Alkyl Halide (R′X)',
    notes: ['High-yield CBSE/JEE trap: (CH₃)₃C–Br + CH₃ONa gives 2-methylpropene (alkene), NOT ether!'],
    tags: ['williamson', 'ether synthesis', 'sn2', 'alkoxide', 'mechanism'],
    related: ['sn2-mechanism', 'c12-oc-e2-mechanism'],
    scene: {
      stages: [
        { label: 'Alkoxide Backside Attack', caption: 'RO⁻ approaches primary CH₃–Br from backside.',
          atoms: [['C', 0.2, 0, 0], ['Br', 1.85, 0, 0], ['O', -2.4, 0, 0, 'RO⁻'], ['C', -3.6, 0.7, 0, 'R'], ['H', -0.2, 1.0, 0], ['H', -0.2, -0.9, 0]],
          bonds: [[0,1,1],[2,3,1],[0,4,1],[0,5,1]] },
        { label: 'SN2 TS‡', caption: 'Concerted C–O bond formation and C–Br cleavage.',
          atoms: [['C', 0, 0, 0], ['Br', 2.1, 0, 0], ['O', -1.8, 0, 0], ['C', -3.0, 0.7, 0, 'R'], ['H', 0, 1.05, 0], ['H', 0, -1.05, 0]],
          bonds: [[0,1,0.5],[0,2,0.5],[2,3,1],[0,4,1],[0,5,1]] },
        { label: 'Ether (R–O–CH₃)', caption: 'Br⁻ departs leaving the unsymmetrical ether.',
          atoms: [['C', 0.2, 0, 0], ['Br', 3.1, 0, 0, 'Br⁻'], ['O', -1.25, 0, 0], ['C', -2.5, 0.7, 0, 'R'], ['H', 0.6, 1.0, 0], ['H', 0.6, -0.9, 0]],
          bonds: [[0,2,1],[2,3,1],[0,4,1],[0,5,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-reimer-tiemann', title: 'Reimer–Tiemann Reaction (Salicylaldehyde)', formula: 'Phenol + CHCl₃ + NaOH → o-Hydroxybenzaldehyde',
    cls: '12', branch: 'OC', chapter: 'Alcohols, Phenols & Ethers', type: 'mechanism',
    stats: [['Electrophile', 'Dichlorocarbene (:CCl₂)'], ['Major Product', 'Salicylaldehyde (Ortho, H-bonded)'], ['With CCl₄ Instead', 'Gives Salicylic Acid!'], ['Intermediate', 'Benzal chloride derivative']],
    summary: 'CHCl₃ + NaOH generates neutral electrophilic dichlorocarbene (:CCl₂), which attacks the activated ortho position of phenoxide; hydrolysis of the –CHCl₂ group yields salicylaldehyde.',
    equation: 'C₆H₅OH + CHCl₃ + 3 NaOH —(340 K, H⁺)→ o-HO–C₆H₄–CHO',
    reagents: '1. CHCl₃ + aq. NaOH (340 K)  2. H⁺',
    notes: ['Ortho isomer is major (unlike most EAS) because of chelation with Na⁺ and intramolecular H-bonding in salicylaldehyde.'],
    tags: ['reimer tiemann', 'salicylaldehyde', 'carbene', 'phenol', 'named reaction', 'mechanism'],
    related: ['c11-oc-carbene', 'c12-oc-kolbe-mech'],
    scene: {
      stages: [
        { label: ':CCl₂ Attack', caption: 'Electrophilic :CCl₂ approaches ortho carbon of phenoxide.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['O', 2.7, 0, 0, 'O⁻'], ['C', 1.4, 2.7, 0.9, ':CCl₂']],
          bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[0,6,1]] },
        { label: 'Ortho Adduct', caption: 'Carbene bonds to ortho C2 forming –CHCl₂ intermediate.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['O', 2.7, 0, 0, 'O⁻'], ['C', 1.35, 2.45, 0, 'CHCl₂']],
          bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[0,6,1],[1,7,1]] },
        { label: 'Salicylaldehyde', caption: 'Alkaline hydrolysis + acidification converts –CHCl₂ into –CHO.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['O', 2.7, 0, 0, 'OH'], ['C', 1.35, 2.45, 0, 'CHO']],
          bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[0,6,1],[1,7,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-kolbe-mech', title: 'Kolbe’s Reaction (Salicylic Acid Synthesis)', formula: 'C₆H₅O⁻Na⁺ + CO₂ —(400 K, H⁺)→ Salicylic Acid',
    cls: '12', branch: 'OC', chapter: 'Alcohols, Phenols & Ethers', type: 'mechanism',
    stats: [['Electrophile', 'CO₂ (Weak electrophile)'], ['Why Phenoxide', 'More reactive than phenol'], ['Product', '2-Hydroxybenzoic acid (Salicylic acid)'], ['Next Step', '+ Ac₂O → Aspirin!']],
    summary: 'Sodium phenoxide is electron-rich enough to attack weak electrophile CO₂ at 400 K and 4–7 atm, giving ortho-carboxylated sodium salicylate which acidifies to salicylic acid.',
    equation: 'C₆H₅ONa + CO₂ —(400 K, 4–7 atm, H⁺)→ o-HO–C₆H₄–COOH',
    reagents: '1. NaOH  2. CO₂ (400 K, 4–7 atm)  3. H⁺',
    notes: ['Acetylation of salicylic acid with acetic anhydride yields Aspirin (acetylsalicylic acid).'],
    tags: ['kolbe', 'salicylic acid', 'phenol', 'aspirin', 'named reaction', 'mechanism'],
    related: ['c12-oc-reimer-tiemann', 'c12-oc-aspirin'],
    scene: {
      stages: [
        { label: 'CO₂ Approach', caption: 'Linear CO₂ approaches ortho carbon of sodium phenoxide.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['O', 2.7, 0, 0, 'O⁻'], ['C', 1.4, 2.7, 0.8, 'CO₂']],
          bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[0,6,1]] },
        { label: 'Salicylic Acid', caption: 'Ortho carboxylation + acidification yields 2-hydroxybenzoic acid.',
          atoms: [['C', 1.4, 0, 0], ['C', 0.7, 1.2, 0], ['C', -0.7, 1.2, 0], ['C', -1.4, 0, 0], ['C', -0.7, -1.2, 0], ['C', 0.7, -1.2, 0], ['O', 2.7, 0, 0, 'OH'], ['C', 1.35, 2.45, 0, 'COOH']],
          bonds: [[0,1,1.5],[1,2,1.5],[2,3,1.5],[3,4,1.5],[4,5,1.5],[5,0,1.5],[0,6,1],[1,7,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-cumene-process', title: 'Cumene Process (Industrial Phenol + Acetone)', formula: 'Cumene + O₂ → Cumene Hydroperoxide —(H⁺)→ Phenol + Acetone',
    cls: '12', branch: 'OC', chapter: 'Alcohols, Phenols & Ethers', type: 'molecule',
    stats: [['Starting Material', 'Isopropylbenzene (Cumene)'], ['Intermediate', 'Cumene Hydroperoxide'], ['Products', 'Phenol + Acetone (Valuable byproduct)'], ['Migration', '1,2-Phenyl shift to O']],
    summary: 'World’s primary industrial synthesis of phenol: air oxidation of cumene produces cumene hydroperoxide, which undergoes acid-catalyzed phenyl migration to yield phenol and acetone simultaneously.',
    notes: ['Both products (phenol and acetone) are high-demand industrial chemicals, making the process economical.'],
    tags: ['cumene process', 'phenol', 'acetone', 'industrial'],
    related: ['c11-oc-phenoxide-resonance'],
    scene: { builder: 'benzene', args: [{ 0: { type: 'CH3' } }] }
  },
  {
    id: 'c12-oc-onitrophenol', title: 'o-Nitrophenol — Intramolecular H-Bonding (Steam Volatile)', formula: 'o-NO₂—C₆H₄—OH',
    cls: '12', branch: 'OC', chapter: 'Alcohols, Phenols & Ethers', type: 'molecule',
    stats: [['H-Bond Type', 'Intramolecular (6-membered chelate)'], ['Steam Volatility', 'HIGH (lower BP)'], ['p-Nitrophenol', 'Intermolecular H-bond (Higher BP)'], ['Separation', 'Steam Distillation']],
    summary: 'Because –OH and –NO₂ are adjacent in o-nitrophenol, they form a closed internal hydrogen bond instead of associating with neighboring molecules, making it far more volatile than p-nitrophenol.',
    notes: ['NCERT classic: o-nitrophenol and p-nitrophenol are separated by STEAM DISTILLATION!'],
    tags: ['o-nitrophenol', 'intramolecular h-bond', 'steam distillation', 'phenol'],
    related: ['c11-pc-hbond-water', 'c11-oc-phenoxide-resonance'],
    scene: { builder: 'benzene', args: [{ 0: { type: 'OH' }, 1: { type: 'NO2' } }] }
  },
  {
    id: 'c12-oc-aspirin', title: 'Aspirin (Acetylsalicylic Acid)', formula: 'o-(CH₃COO)C₆H₄COOH',
    cls: '12', branch: 'OC', chapter: 'Alcohols, Phenols & Ethers', type: 'molecule',
    stats: [['Synthesis', 'Salicylic Acid + Acetic Anhydride / H⁺'], ['Class', 'Analgesic, Antipyretic, Anti-platelet'], ['Test', 'Does NOT give FeCl₃ violet test'], ['Action', 'Inhibits prostaglandin synthesis']],
    summary: 'Esterification of the phenolic –OH of salicylic acid produces aspirin, widely used to relieve pain, reduce fever, and prevent blood clots (heart attacks).',
    notes: ['Should NOT be taken on an empty stomach because it hydrolyzes to salicylic acid, irritating the stomach lining.'],
    tags: ['aspirin', 'acetylsalicylic acid', 'salicylic acid', 'analgesic'],
    related: ['c12-oc-kolbe-mech', 'c12-oc-paracetamol'],
    scene: { builder: 'benzene', args: [{ 0: { type: 'COOH' }, 1: { type: 'OH' } }] }
  },

  // Chapter 8: Aldehydes, Ketones & Carboxylic Acids
  {
    id: 'c12-oc-carbonyl-add-mech', title: 'Nucleophilic Addition to Carbonyl (Bürgi–Dunitz 107°)', formula: 'R₂C=O + HCN —(OH⁻)→ R₂C(OH)CN',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'mechanism',
    stats: [['Approach Angle', '107° (Bürgi–Dunitz trajectory)'], ['Hybridization Change', 'sp² Planar → sp³ Tetrahedral'], ['Reactivity Order', 'HCHO > RCHO > R₂CO > Ar₂CO'], ['Why Aldehydes Faster', 'Less steric hindrance + less +I']],
    summary: 'Nucleophile CN⁻ attacks the electron-deficient sp² carbonyl carbon at the optimal 107° angle to overlap with the π* orbital, converting planar sp² carbon into tetrahedral sp³ alkoxide before protonation.',
    equation: 'R—CHO + HCN —(Base, pH 9–10)→ R—CH(OH)—CN (Cyanohydrin)',
    reagents: 'HCN + trace Base (OH⁻ / CN⁻)',
    steps: ['Base generates strong nucleophile CN⁻ from weak acid HCN.', 'CN⁻ attacks planar C=O at 107° (RDS) forming tetrahedral alkoxide.', 'Protonation by H₂O/HCN yields the cyanohydrin.'],
    notes: ['Pure HCN reacts very slowly; trace base is essential to generate free CN⁻!'],
    tags: ['nucleophilic addition', 'carbonyl', 'cyanohydrin', 'burgi dunitz', 'mechanism'],
    related: ['c12-oc-aldol-mech', 'c12-oc-grignard-mech'],
    scene: {
      stages: [
        { label: '107° Approach', caption: 'CN⁻ approaches planar sp² carbonyl along the 107° Bürgi–Dunitz angle.',
          atoms: [['C', 0, 0, 0], ['O', 0, 1.32, 0], ['H', -1.05, -0.6, 0], ['H', 1.05, -0.6, 0], ['C', 0, -0.9, 2.5, 'CN⁻']],
          bonds: [[0,1,2],[0,2,1],[0,3,1]] },
        { label: 'Tetrahedral Alkoxide', caption: 'Carbon rehybridizes to sp³; π electrons move onto oxygen.',
          atoms: [['C', 0, 0, 0], ['O', 0, 1.38, -0.45, 'O⁻'], ['H', -1.0, -0.5, -0.5], ['H', 1.0, -0.5, -0.5], ['C', 0, -0.4, 1.48, 'CN']],
          bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-aldol-mech', title: 'Aldol Condensation Mechanism (Enolate → β-Hydroxy → Enal)', formula: '2 CH₃CHO —(dil. NaOH)→ CH₃CH(OH)CH₂CHO —(Δ)→ CH₃CH=CHCHO',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'mechanism',
    stats: [['Requirement', 'At least ONE α-Hydrogen!'], ['Intermediate', 'Resonance-stabilized Enolate Ion'], ['Reagent', 'Dilute NaOH / Ba(OH)₂'], ['Dehydration (Δ)', 'Gives α,β-Unsaturated Carbonyl']],
    summary: 'Dilute base abstracts an acidic α-H to form a nucleophilic enolate ion, which attacks a second carbonyl molecule to yield a β-hydroxy aldehyde (Aldol); gentle heating eliminates H₂O to form a conjugated α,β-unsaturated enal.',
    equation: '2 CH₃CHO —(dil. NaOH)→ CH₃CH(OH)CH₂CHO —(−H₂O, Δ)→ CH₃CH=CHCHO (But-2-enal)',
    reagents: 'Dilute NaOH (293 K), then Heat (Δ)',
    steps: ['Enolate Formation: OH⁻ removes acidic α-H from ethanal to generate resonance-stabilized ⁻CH₂–CHO.', 'Nucleophilic Attack: Enolate carbon attacks the carbonyl carbon of a second ethanal molecule (forming a new C–C bond).', 'Protonation & Dehydration: Workup gives 3-hydroxybutanal (Aldol); heating eliminates H₂O to give conjugated but-2-enal.'],
    notes: ['Cross-Aldol between two aldehydes BOTH having α-H gives a mixture of 4 products!', 'Intramolecular Aldol of 1,6- or 1,5-dicarbonyls cleanly builds 5- or 6-membered rings.'],
    tags: ['aldol', 'enolate', 'condensation', 'alpha hydrogen', 'named reaction', 'mechanism'],
    related: ['c12-oc-cannizzaro-mech', 'c11-oc-keto-enol'],
    scene: {
      stages: [
        { label: 'Enolate Attacks Carbonyl', caption: 'Nucleophilic α-carbon of enolate approaches electrophilic C=O of second ethanal.',
          atoms: [['C', -1.8, 0, 0, 'Cα⁻'], ['C', -3.0, 0.7, 0, 'CHO'], ['O', -3.0, 1.95, 0], ['C', 1.2, 0, 0, 'C=O'], ['O', 1.2, 1.3, 0], ['C', 2.4, -0.7, 0, 'CH₃']],
          bonds: [[0,1,1.5],[1,2,1.5],[3,4,2],[3,5,1]] },
        { label: 'Aldol (β-Hydroxy)', caption: 'New C–C σ bond forms creating 3-hydroxybutanal.',
          atoms: [['C', -0.75, 0, 0], ['C', -2.0, 0.7, 0], ['O', -2.0, 1.95, 0], ['C', 0.75, 0, 0], ['O', 1.1, 1.35, 0, 'OH'], ['C', 1.95, -0.8, 0]],
          bonds: [[0,1,1],[1,2,2],[0,3,1],[3,4,1],[3,5,1]] },
        { label: 'α,β-Unsaturated Enal', caption: 'Heating eliminates H₂O to form conjugated C=C–C=O (But-2-enal).',
          atoms: [['C', -0.67, 0, 0], ['C', -1.95, 0.7, 0], ['O', -1.95, 1.95, 0], ['C', 0.67, 0, 0], ['O', 1.4, 2.5, 0, 'H₂O'], ['C', 1.95, -0.7, 0]],
          bonds: [[0,1,1],[1,2,2],[0,3,2],[3,5,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-cannizzaro-mech', title: 'Cannizzaro Reaction (Hydride Transfer Disproportionation)', formula: '2 HCHO + conc. NaOH → CH₃OH + HCOONa',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'mechanism',
    stats: [['Requirement', 'NO α-Hydrogen (HCHO, PhCHO, Me₃CCHO)'], ['Reagent', 'Concentrated (50%) NaOH / KOH'], ['RDS', 'Direct Hydride (H⁻) Transfer!'], ['Reaction Type', 'Self Oxidation-Reduction (Disproportionation)']],
    summary: 'Aldehydes lacking α-hydrogens cannot undergo Aldol; in concentrated alkali, OH⁻ adds to one aldehyde and drives a direct hydride (H⁻) transfer to a second aldehyde, yielding 1 alcohol + 1 carboxylate salt.',
    equation: '2 C₆H₅CHO + conc. NaOH → C₆H₅CH₂OH + C₆H₅COONa',
    reagents: 'Conc. (50%) NaOH or KOH, Heat',
    steps: ['OH⁻ attacks aldehyde carbonyl to form a tetrahedral oxyanion.', 'Rate-Determining Step: Direct H⁻ transfer from the oxyanion to a second aldehyde molecule.', 'Fast Proton Exchange: Gives alcohol (reduced) + carboxylate salt (oxidized).'],
    notes: ['Cross-Cannizzaro with HCHO: Formaldehyde is ALWAYS oxidized to HCOO⁻ while the other aldehyde (e.g., PhCHO) is reduced to alcohol!'],
    tags: ['cannizzaro', 'hydride transfer', 'disproportionation', 'no alpha h', 'named reaction', 'mechanism'],
    related: ['c12-oc-aldol-mech'],
    scene: {
      stages: [
        { label: 'Oxyanion Donor', caption: 'OH⁻ adduct of HCHO aligns to transfer hydride (H⁻) to second HCHO.',
          atoms: [['C', -1.6, 0, 0], ['O', -2.3, 1.1, 0, 'O⁻'], ['O', -2.3, -1.1, 0, 'OH'], ['H', -0.45, 0, 0, 'H⁻'], ['C', 1.8, 0, 0], ['O', 2.4, 1.15, 0]],
          bonds: [[0,1,1],[0,2,1],[0,3,1],[4,5,2]] },
        { label: 'Hydride Transfer TS‡ (RDS)', caption: 'Direct transfer of H⁻ from donor carbon to acceptor carbonyl carbon.',
          atoms: [['C', -1.45, 0, 0], ['O', -2.2, 1.1, 0], ['O', -2.2, -1.1, 0], ['H', 0.15, 0, 0, 'H⁻'], ['C', 1.65, 0, 0], ['O', 2.3, 1.2, 0]],
          bonds: [[0,1,1.5],[0,2,1],[0,3,0.5],[3,4,0.5],[4,5,1.5]] },
        { label: 'Formate + Methanol', caption: 'One molecule is oxidized to HCOO⁻ and the other reduced to CH₃OH.',
          atoms: [['C', -1.7, 0, 0, 'HCOO⁻'], ['O', -2.4, 1.1, 0], ['O', -2.4, -1.1, 0], ['H', 0.65, 0, 0], ['C', 1.75, 0, 0, 'CH₃OH'], ['O', 2.45, 1.2, 0]],
          bonds: [[0,1,2],[0,2,1],[3,4,1],[4,5,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-clemmensen-wk', title: 'Clemmensen vs Wolff–Kishner Reduction (>C=O → >CH₂)', formula: 'R₂C=O → R₂CH₂',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'mechanism',
    stats: [['Clemmensen', 'Zn–Hg / Conc. HCl (Acidic)'], ['Wolff-Kishner', 'NH₂NH₂, KOH / Glycol, Δ (Basic)'], ['Acid-Sensitive Group', 'Use Wolff-Kishner (e.g., –OH, alkene)'], ['Base-Sensitive Group', 'Use Clemmensen (e.g., –Cl, ester)']],
    summary: 'Both reactions completely deoxygenate aldehydes and ketones to methylene (–CH₂–) hydrocarbons. Choose Clemmensen for base-sensitive molecules and Wolff-Kishner for acid-sensitive molecules.',
    equation: 'R₂C=O —(Zn–Hg/HCl OR NH₂NH₂/KOH)→ R₂CH₂ + H₂O',
    reagents: 'Clemmensen: Zn(Hg)/HCl | Wolff-Kishner: NH₂NH₂, KOH/Ethylene Glycol, Δ',
    notes: ['Exam favorite: If a substrate contains a tertiary alcohol (–OH), Clemmensen’s conc. HCl dehydrates/substitutes it—ALWAYS pick Wolff-Kishner!'],
    tags: ['clemmensen', 'wolff kishner', 'reduction', 'carbonyl', 'named reaction', 'mechanism'],
    related: ['c12-oc-carbonyl-add-mech'],
    scene: {
      stages: [
        { label: 'Carbonyl Substrate', caption: 'Ketone/aldehyde C=O double bond.',
          atoms: [['C', 0, 0, 0], ['O', 0, 1.35, 0], ['C', -1.35, -0.7, 0, 'R'], ['C', 1.35, -0.7, 0, 'R′'], ['H', 0, -1.8, 1.8, '2[H]']],
          bonds: [[0,1,2],[0,2,1],[0,3,1]] },
        { label: 'Deoxygenated Alkane', caption: 'C=O completely reduced to –CH₂– methylene group.',
          atoms: [['C', 0, 0, 0], ['O', 0, 2.75, 0, 'H₂O'], ['C', -1.35, -0.7, 0, 'R'], ['C', 1.35, -0.7, 0, 'R′'], ['H', 0, 0.85, 0.85]],
          bonds: [[0,2,1],[0,3,1],[0,4,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-fischer-ester', title: 'Fischer Esterification (Tetrahedral Intermediate)', formula: 'RCOOH + R′OH ⇌(H⁺) RCOOR′ + H₂O',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'mechanism',
    stats: [['Bond Cleaved', 'C–OH of Acid + O–H of Alcohol!'], ['Proof', '¹⁸O-labeled R′¹⁸OH stays in Ester'], ['Mechanism', 'Nucleophilic Acyl Substitution'], ['Shift Forward', 'Remove H₂O or use excess R′OH']],
    summary: 'Acid protonates the carbonyl oxygen of the carboxylic acid so alcohol can attack to form a tetrahedral intermediate, followed by proton transfer and elimination of water.',
    equation: 'CH₃COOH + C₂H₅¹⁸OH ⇌(Conc. H₂SO₄) CH₃CO¹⁸OC₂H₅ + H₂O',
    reagents: 'Carboxylic Acid + Alcohol + catalytic Conc. H₂SO₄ or dry HCl',
    notes: ['Isotopic labeling trap: The water oxygen comes from the CARBOXYLIC ACID (–OH), NOT the alcohol!'],
    tags: ['fischer esterification', 'ester', 'tetrahedral intermediate', 'carboxylic acid', 'mechanism'],
    related: ['c12-oc-acetic-benzoic'],
    scene: {
      stages: [
        { label: 'Alcohol Attack', caption: 'R′OH attacks protonated carbonyl carbon of RCOOH.',
          atoms: [['C', 0, 0, 0], ['O', 0, 1.3, 0, '=OH⁺'], ['O', 1.35, -0.5, 0, 'OH'], ['C', -1.35, -0.5, 0, 'R'], ['O', 0, -0.9, 2.3, 'R′OH']],
          bonds: [[0,1,2],[0,2,1],[0,3,1]] },
        { label: 'Tetrahedral Intermediate', caption: 'sp³ tetrahedral intermediate holds –OH and –OR′ simultaneously.',
          atoms: [['C', 0, 0, 0], ['O', 0, 1.3, -0.5, 'OH'], ['O', 1.25, -0.5, -0.4, 'OH₂⁺'], ['C', -1.3, -0.5, -0.3, 'R'], ['O', 0, -0.4, 1.35, 'OR′']],
          bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1]] },
        { label: 'Ester + H₂O', caption: 'C=O reforms, expelling H₂O to yield the ester.',
          atoms: [['C', 0, 0, 0], ['O', 0, 1.32, 0, '=O'], ['O', 2.8, -1.2, -1.0, 'H₂O'], ['C', -1.35, -0.5, 0, 'R'], ['O', 1.35, -0.5, 0, 'OR′']],
          bonds: [[0,1,2],[0,3,1],[0,4,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-haloform-mech', title: 'Haloform / Iodoform Test (CHI₃ Yellow Precipitate)', formula: 'R–CO–CH₃ + 3 I₂ + 4 NaOH → CHI₃↓ + RCOONa',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'mechanism',
    stats: [['Positive Group', 'CH₃–CO– or CH₃–CH(OH)–'], ['Observation', 'Pale Yellow CHI₃ ppt (antiseptic smell)'], ['Unique Aldehyde', 'ONLY Acetaldehyde (CH₃CHO)'], ['Unique 1° Alcohol', 'ONLY Ethanol (CH₃CH₂OH)']],
    summary: 'Successive base-catalyzed α-iodination replaces all three α-H atoms of a methyl ketone to form R–CO–CI₃, which then undergoes nucleophilic OH⁻ cleavage to precipitate yellow iodoform (CHI₃).',
    equation: 'CH₃COCH₃ + 3 I₂ + 4 NaOH → CHI₃↓ (Yellow) + CH₃COONa + 3 NaI + 3 H₂O',
    reagents: 'I₂ + NaOH (or NaOI)',
    notes: ['Distinguishes pentan-2-one (+ve) from pentan-3-one (−ve), and ethanol (+ve) from methanol (−ve)!'],
    tags: ['iodoform', 'haloform', 'chi3', 'methyl ketone', 'distinguishing test', 'mechanism'],
    related: ['c12-oc-aldol-mech'],
    scene: {
      stages: [
        { label: 'Tri-iodoketone', caption: 'All three α-H atoms of CH₃–CO–R are replaced by I atoms.',
          atoms: [['C', -0.9, 0, 0], ['O', -0.9, 1.35, 0], ['C', -2.2, -0.6, 0, 'R'], ['C', 0.65, 0, 0, 'CI₃'], ['I', 1.5, 1.1, 0.7], ['I', 1.5, -1.1, 0.7], ['O', -0.9, -2.1, 0, 'OH⁻']],
          bonds: [[0,1,2],[0,2,1],[0,3,1],[3,4,1],[3,5,1]] },
        { label: 'C–CI₃ Cleavage', caption: 'OH⁻ attacks C=O and expels resonance/inductively stabilized ⁻CI₃.',
          atoms: [['C', -1.2, 0, 0, 'RCOO⁻'], ['O', -1.2, 1.3, 0], ['C', -2.4, -0.6, 0, 'R'], ['C', 1.65, 0, 0, 'CHI₃↓'], ['I', 2.4, 1.0, 0.6], ['I', 2.4, -1.0, 0.6], ['O', -1.2, -1.25, 0]],
          bonds: [[0,1,2],[0,2,1],[0,6,1],[3,4,1],[3,5,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-hvz-mech', title: 'Hell–Volhard–Zelinsky (HVZ) Reaction', formula: 'R–CH₂–COOH + X₂ —(Red P, H₂O)→ R–CH(X)–COOH',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'mechanism',
    stats: [['Requirement', 'α-Hydrogen in Carboxylic Acid'], ['Reagents', 'X₂ (Cl₂/Br₂) + Red Phosphorus, then H₂O'], ['Key Intermediate', 'Acyl Halide Enol'], ['Product', 'α-Halo Carboxylic Acid']],
    summary: 'Red phosphorus converts a small amount of carboxylic acid into an acyl halide, which enolizes readily to allow selective halogenation exclusively at the α-carbon.',
    equation: 'CH₃CH₂COOH + Br₂ —(Red P, then H₂O)→ CH₃CH(Br)COOH',
    reagents: '1. X₂ / Red P   2. H₂O',
    notes: ['Formic acid (HCOOH) and Benzoic acid (PhCOOH) do NOT give HVZ because they have no α-H!'],
    tags: ['hvz', 'hell volhard zelinsky', 'alpha halogenation', 'carboxylic acid', 'named reaction'],
    related: ['c12-oc-acetic-benzoic'],
    scene: {
      stages: [
        { label: 'α-H Substrate', caption: 'Propanoic acid with α-CH₂ adjacent to –COOH.',
          atoms: [['C', -1.3, 0, 0, 'Cα'], ['C', 0.2, 0, 0, 'COOH'], ['O', 0.8, 1.15, 0], ['O', 0.9, -1.1, 0], ['Br', -1.3, 2.2, 0, 'Br₂']],
          bonds: [[0,1,1],[1,2,2],[1,3,1]] },
        { label: 'α-Bromo Acid', caption: 'Selective α-bromination yields 2-bromopropanoic acid.',
          atoms: [['C', -1.3, 0, 0, 'Cα'], ['C', 0.2, 0, 0, 'COOH'], ['O', 0.8, 1.15, 0], ['O', 0.9, -1.1, 0], ['Br', -1.3, 1.6, 0, 'Br']],
          bonds: [[0,1,1],[1,2,2],[1,3,1],[0,4,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-rosenmund', title: 'Rosenmund Reduction (Acyl Chloride → Aldehyde)', formula: 'R–COCl + H₂ —(Pd / BaSO₄)→ R–CHO + HCl',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'mechanism',
    stats: [['Catalyst', 'Pd on BaSO₄ (Poisoned with S/Quinoline)'], ['Why Poisoned', 'Stops over-reduction to 1° alcohol'], ['Limitation', 'Cannot prepare HCHO (HCOCl unstable)'], ['Best For', 'Benzoyl chloride → Benzaldehyde']],
    summary: 'Lindlar-style poisoned Pd/BaSO₄ selectively hydrogenates acyl chlorides to aldehydes without reducing the aldehyde further to a primary alcohol.',
    equation: 'C₆H₅COCl + H₂ —(Pd–BaSO₄, S)→ C₆H₅CHO + HCl',
    reagents: 'H₂, Pd–BaSO₄ (poisoned with sulfur/quinoline)',
    notes: ['Formaldehyde (HCHO) cannot be made by Rosenmund reduction because formyl chloride (HCOCl) is unstable at room temp.'],
    tags: ['rosenmund', 'pd baso4', 'aldehyde synthesis', 'named reaction'],
    related: ['c12-oc-stephen-etard'],
    scene: {
      stages: [
        { label: 'Acyl Chloride', caption: 'R–COCl adsorbs onto poisoned Pd–BaSO₄ surface.',
          atoms: [['C', 0, 0, 0], ['O', 0, 1.32, 0], ['C', -1.4, -0.5, 0, 'Ar'], ['Cl', 1.55, -0.5, 0], ['H', 1.4, 1.6, 0, 'H₂']],
          bonds: [[0,1,2],[0,2,1],[0,3,1]] },
        { label: 'Aldehyde Product', caption: 'Cl is cleanly replaced by H without reducing C=O.',
          atoms: [['C', 0, 0, 0], ['O', 0, 1.32, 0], ['C', -1.4, -0.5, 0, 'Ar'], ['Cl', 3.0, -1.2, 0, 'HCl'], ['H', 1.1, -0.5, 0]],
          bonds: [[0,1,2],[0,2,1],[0,4,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-stephen-etard', title: 'Stephen & Etard Aldehyde Syntheses', formula: 'R–CN —(SnCl₂/HCl)→ R–CHO  |  PhCH₃ —(CrO₂Cl₂)→ PhCHO',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'molecule',
    stats: [['Stephen', 'R–CN + SnCl₂/HCl → Imine → R–CHO'], ['DIBAL-H', 'Selective nitrile/ester → aldehyde'], ['Etard', 'Toluene + CrO₂Cl₂/CS₂ → Benzaldehyde'], ['Gattermann-Koch', 'Benzene + CO + HCl / AlCl₃ → PhCHO']],
    summary: 'Key selective routes to aldehydes: Stephen reduces nitriles via imine hydrochloride hydrolysis; Etard oxidizes toluene via a brown chromium complex without over-oxidizing to benzoic acid.',
    notes: ['DIBAL-H reduces both nitriles AND esters selectively to aldehydes at −78 °C without touching C=C double bonds!'],
    tags: ['stephen', 'etard', 'dibal-h', 'gattermann koch', 'benzaldehyde', 'named reaction'],
    related: ['c12-oc-rosenmund', 'c11-oc-toluene'],
    scene: { builder: 'benzene', args: [{ 0: { type: 'CHO' } }] }
  },
  {
    id: 'c12-oc-acetic-benzoic', title: 'Carboxylic Acid Resonance (Acetic vs Benzoic Acid)', formula: 'R–COO⁻ (Equivalent C–O Bonds)',
    cls: '12', branch: 'OC', chapter: 'Aldehydes, Ketones & Carboxylic Acids', type: 'molecule',
    stats: [['Carboxylate Ion', '2 Equivalent Resonance Forms (BO = 1.5)'], ['Acidity Order', 'HCOOH > PhCOOH > CH₃COOH'], ['Ortho Effect', 'o-Substituted Benzoic Acids are stronger!'], ['Effervescence Test', 'NaHCO₃ → CO₂↑ (distinguishes from Phenol)']],
    summary: 'Carboxylic acids are far more acidic than phenols (pKa ~4.8 vs 10) because the carboxylate anion spreads negative charge over TWO electronegative oxygen atoms in identical resonance structures.',
    notes: ['Ortho Effect: Almost ANY ortho substituent (even electron-donating –CH₃!) makes o-substituted benzoic acid stronger than benzoic acid due to steric inhibition of resonance (SIR).'],
    tags: ['carboxylic acid', 'benzoic acid', 'ortho effect', 'acidity', 'nahco3'],
    related: ['c11-oc-inductive-chloroacetic', 'c12-pc-vant-hoff-dimer'],
    scene: { builder: 'benzene', args: [{ 0: { type: 'COOH' } }] }
  },

  // Chapter 9: Amines
  {
    id: 'c12-oc-gabriel-phthalimide', title: 'Gabriel Phthalimide Synthesis (Pure 1° Aliphatic Amines)', formula: 'Phthalimide + KOH + R–X → R–NH₂',
    cls: '12', branch: 'OC', chapter: 'Amines', type: 'mechanism',
    stats: [['Mechanism', 'SN2 on 1° R–X'], ['Product', 'Pure 1° Aliphatic Amine (NO 2°/3° mix!)'], ['CANNOT Make', 'Aniline / Aryl Amines!'], ['Reason', 'Aryl halides resist SN2']],
    summary: 'Potassium phthalimide acts as a clean nitrogen nucleophile in SN2 displacement on primary alkyl halides, followed by alkaline hydrolysis to release pure primary aliphatic amine free of polyalkylation.',
    equation: 'K⁺(Phthalimide)⁻ + R–X → N-Alkylphthalimide —(aq. NaOH)→ R–NH₂',
    reagents: '1. KOH  2. R–X (1°)  3. aq. NaOH (or NH₂NH₂)',
    notes: ['Top CBSE/JEE exam question: Why can’t Gabriel synthesis prepare Aniline? Because aryl halides (C₆H₅Cl) do NOT undergo SN2 nucleophilic substitution!'],
    tags: ['gabriel phthalimide', 'primary amine', 'sn2', 'aniline', 'named reaction', 'mechanism'],
    related: ['c12-oc-hoffmann-bromamide', 'sn2-mechanism'],
    scene: {
      stages: [
        { label: 'Phthalimide Anion + R–X', caption: 'Resonance-stabilized N⁻ attacks 1° alkyl halide via SN2.',
          atoms: [['N', -0.9, 0, 0, 'N⁻'], ['C', -1.8, 1.0, 0, 'C=O'], ['C', -1.8, -1.0, 0, 'C=O'], ['C', 1.4, 0, 0, 'R'], ['Br', 2.8, 0, 0]],
          bonds: [[0,1,1],[0,2,1],[3,4,1]] },
        { label: 'N-Alkylphthalimide', caption: 'N–R bond forms cleanly; hydrolysis then frees pure 1° amine R–NH₂.',
          atoms: [['N', -0.7, 0, 0, 'N'], ['C', -1.7, 1.0, 0], ['C', -1.7, -1.0, 0], ['C', 0.85, 0, 0, 'R'], ['Br', 3.1, 0, 0, 'Br⁻']],
          bonds: [[0,1,1],[0,2,1],[0,3,1]] }
      ]
    }
  },
  {
    id: 'c12-oc-hoffmann-bromamide', title: 'Hoffmann Bromamide Degradation (Step-Down Amine)', formula: 'R–CONH₂ + Br₂ + 4 NaOH → R–NH₂ + Na₂CO₃',
    cls: '12', branch: 'OC', chapter: 'Amines', type: 'mechanism',
    stats: [['Carbon Count', '1 Carbon LESS than parent amide!'], ['Key Intermediate', 'Isocyanate (R–N=C=O)'], ['Stereochemistry', '100% RETENTION of chiral R group'], ['Intramolecular', 'Concerted 1,2-alkyl shift']],
    summary: 'Primary amides treated with Br₂/NaOH lose the carbonyl carbon as carbonate via an intramolecular 1,2-migration to nitrogen (forming an isocyanate R–N=C=O) that hydrolyzes to a primary amine with one fewer carbon.',
    equation: 'R—CONH₂ + Br₂ + 4 NaOH → R—NH₂ + Na₂CO₃ + 2 NaBr + 2 H₂O',
    reagents: 'Br₂ + aq./ethanolic NaOH (4 equivalents)',
    steps: ['N-bromination and deprotonation form R–CO–N⁻–Br.', 'Concerted 1,2-migration of R to N expels Br⁻, producing linear isocyanate (R–N=C=O) with 100% retention.', 'Hydrolysis & decarboxylation yield R–NH₂ + CO₃²⁻.'],
    notes: ['If R is chiral, its configuration is 100% RETAINED because the migrating group never detaches as a free ion!'],
    tags: ['hoffmann bromamide', 'degradation', 'isocyanate', 'step down', 'amines', 'mechanism'],
    related: ['c12-oc-gabriel-phthalimide', 'c12-oc-carbylamine'],
    scene: {
      stages: [
        { label: 'N-Bromoamide Anion', caption: 'R group prepares for concerted 1,2-shift from C to N as Br leaves.',
          atoms: [['C', -1.5, -0.4, 0, 'R'], ['C', 0, 0, 0, 'C=O'], ['O', 0, 1.3, 0], ['N', 1.35, -0.3, 0], ['Br', 2.55, 0.5, 0]],
          bonds: [[0,1,1],[1,2,2],[1,3,1],[3,4,1]] },
        { label: 'Isocyanate (R–N=C=O)', caption: '1,2-Shift completes; Br⁻ departs giving linear R–N=C=O.',
          atoms: [['C', -1.6, 0, 0, 'R'], ['N', -0.25, 0, 0], ['C', 1.05, 0, 0], ['O', 2.3, 0, 0], ['Br', 3.0, 2.0, 0, 'Br⁻']],
          bonds: [[0,1,1],[1,2,2],[2,3,2]] },
        { label: 'Primary Amine (R–NH₂)', caption: 'Hydrolysis removes CO₂/CO₃²⁻ leaving R–NH₂ with 1 fewer carbon.',
          atoms: [['C', -1.2, 0, 0, 'R'], ['N', 0.25, 0, 0, 'NH₂'], ['C', 2.4, -1.2, 0, 'CO₃²⁻'], ['O', 3.2, -0.5, 0], ['Br', 3.1, 2.1, 0, 'Br⁻']],
          bonds: [[0,1,1],[2,3,2]] }
      ]
    }
  },
  {
    id: 'c12-oc-carbylamine', title: 'Carbylamine Test (Isocyanide Test for 1° Amines)', formula: 'R–NH₂ + CHCl₃ + 3 KOH —(Δ)→ R–N≡C (Foul Smell)',
    cls: '12', branch: 'OC', chapter: 'Amines', type: 'mechanism',
    stats: [['Positive For', 'ONLY 1° Amines (BOTH aliphatic & aromatic!)'], ['Negative For', '2° and 3° Amines'], ['Electrophile', 'Dichlorocarbene (:CCl₂)'], ['Product', 'Foul-smelling Isocyanide (R–NC)']],
    summary: 'Primary amine lone pair attacks electrophilic :CCl₂ (from CHCl₃ + KOH), followed by double HCl elimination to produce intensely foul-smelling alkyl/aryl isocyanide (R–N⁺≡C⁻).',
    equation: 'R—NH₂ + CHCl₃ + 3 KOH —(Δ)→ R—N≡C + 3 KCl + 3 H₂O',
    reagents: 'CHCl₃ + alc. KOH, Heat',
    notes: ['Works for BOTH aliphatic 1° amines (CH₃NH₂) AND aromatic 1° amines (Aniline)!'],
    tags: ['carbylamine', 'isocyanide', 'primary amine test', 'carbene', 'named reaction'],
    related: ['c11-oc-carbene', 'c12-oc-diazotization'],
    scene: {
      stages: [
        { label: ':CCl₂ Attack', caption: 'Primary amine nitrogen attacks singlet dichlorocarbene.',
          atoms: [['C', -1.8, 0, 0, 'R'], ['N', -0.4, 0, 0, 'NH₂'], ['C', 1.6, 0, 0, ':CCl₂'], ['Cl', 2.3, 1.0, 0], ['Cl', 2.3, -1.0, 0]],
          bonds: [[0,1,1],[2,3,1],[2,4,1]] },
        { label: 'Isocyanide (R–N≡C)', caption: 'Elimination of 2 HCl yields linear foul-smelling isocyanide.',
          atoms: [['C', -1.6, 0, 0, 'R'], ['N', -0.2, 0, 0, 'N⁺'], ['C', 1.1, 0, 0, 'C⁻'], ['Cl', 2.8, 1.9, 0, 'KCl'], ['Cl', 2.8, -1.9, 0, 'KCl']],
          bonds: [[0,1,1],[1,2,3]] }
      ]
    }
  },
  {
    id: 'c12-oc-diazotization', title: 'Diazotization & Sandmeyer Reaction (ArN₂⁺Cl⁻)', formula: 'PhNH₂ + NaNO₂/HCl (0–5 °C) → PhN₂⁺Cl⁻ —(CuCl)→ PhCl',
    cls: '12', branch: 'OC', chapter: 'Amines', type: 'mechanism',
    stats: [['Temperature', '273–278 K (0–5 °C) strictly!'], ['Electrophile', 'NO⁺ (Nitrosonium ion)'], ['Sandmeyer', 'CuCl/HCl → ArCl; CuBr → ArBr; CuCN → ArCN'], ['Balz-Schiemann', 'HBF₄, Δ → Fluorobenzene (ArF)']],
    summary: 'Ice-cold nitrous acid converts aniline into benzene diazonium chloride, whose superb N₂ leaving group enables effortless synthesis of haloarenes, cyanobenzene, phenol (warm H₂O), benzene (H₃PO₂), and azo dyes.',
    equation: 'C₆H₅NH₂ + NaNO₂ + 2 HCl —(273–278 K)→ C₆H₅N₂⁺Cl⁻ + NaCl + 2 H₂O',
    reagents: 'NaNO₂ + HCl (0–5 °C); then CuCl/HCl (Sandmeyer) or KI (Iodobenzene)',
    notes: ['Above 5 °C, PhN₂⁺Cl⁻ decomposes with water to give Phenol + N₂↑.', 'Gattermann uses Cu powder + HCl instead of CuCl.'],
    tags: ['diazotization', 'sandmeyer', 'gattermann', 'diazonium salt', 'amines', 'mechanism'],
    related: ['c12-oc-azo-coupling', 'c12-oc-aniline-basicity'],
    scene: {
      stages: [
        { label: 'Diazonium Cation', caption: 'Resonance-stabilized linear C₆H₅–N⁺≡N at 0–5 °C.',
          atoms: [['C', -1.2, 0, 0, 'Ph'], ['N', 0.25, 0, 0, 'N⁺'], ['N', 1.45, 0, 0, 'N'], ['Cl', 0.25, -2.0, 0, 'CuCl']],
          bonds: [[0,1,1],[1,2,3]] },
        { label: 'N₂ Loss & Substitution', caption: 'Thermodynamically favorable N₂ gas departs as Cl replaces it.',
          atoms: [['C', -1.2, 0, 0, 'Ph'], ['N', 2.0, 1.5, 0, 'N₂↑'], ['N', 3.1, 1.5, 0], ['Cl', 0.45, 0, 0, 'Cl']],
          bonds: [[0,3,1],[1,2,3]] }
      ]
    }
  },
  {
    id: 'c12-oc-azo-coupling', title: 'Azo Dye Coupling (p-Hydroxyazobenzene — Orange)', formula: 'PhN₂⁺Cl⁻ + Phenol —(OH⁻)→ p-HO–C₆H₄–N=N–C₆H₅',
    cls: '12', branch: 'OC', chapter: 'Amines', type: 'molecule',
    stats: [['Phenol Coupling pH', 'Weakly Basic (pH 9–10) → Orange Dye'], ['Aniline Coupling pH', 'Weakly Acidic (pH 4–5) → Yellow Dye'], ['Type', 'Electrophilic Aromatic Substitution'], ['Chromophore', 'Extended Conjugated —N=N—']],
    summary: 'The diazonium ion acts as a mild electrophile attacking the para position of strongly activated phenol or aniline to produce brilliantly colored, extended-conjugation azo dyes.',
    notes: ['Exam pH trap: Phenol couples in mildly BASIC medium (forms reactive phenoxide); Aniline couples in mildly ACIDIC medium (keeps free aniline while avoiding PhNH₃⁺ deactivation).'],
    tags: ['azo dye', 'coupling', 'diazonium', 'orange dye', 'yellow dye'],
    related: ['c12-oc-diazotization'],
    scene: {
      atoms: [
        ['N', -0.62, 0.2, 0], ['N', 0.62, -0.2, 0],
        ['C', -1.9, -0.2, 0, 'Ph'], ['C', 1.9, 0.2, 0, 'C₆H₄'], ['O', 3.3, 0.5, 0, 'OH']
      ],
      bonds: [[0,1,2],[0,2,1],[1,3,1],[3,4,1]]
    }
  },
  {
    id: 'c12-oc-aniline-basicity', title: 'Aniline vs Alkylamines — Basicity Order', formula: 'C₆H₅NH₂ (pKb 9.38) << R₂NH',
    cls: '12', branch: 'OC', chapter: 'Amines', type: 'molecule',
    stats: [['Gas Phase Order', '3° > 2° > 1° > NH₃'], ['Aqueous Methyl', '2° > 1° > 3° > NH₃ (213)'], ['Aqueous Ethyl', '2° > 3° > 1° > NH₃ (231)'], ['Why Aniline Weak', 'Lone pair delocalized into ring']],
    summary: 'In aniline, nitrogen’s lone pair conjugates into the benzene ring across 5 resonance forms, drastically reducing availability for protonation. In aqueous alkylamines, solvation + steric + +I effects produce the famous 213 (methyl) and 231 (ethyl) orders.',
    notes: ['Hinsberg Test (PhSO₂Cl): 1° amine → soluble in KOH; 2° amine → insoluble in KOH; 3° amine → no reaction!'],
    tags: ['aniline', 'basicity', '213', '231', 'hinsberg test', 'amines'],
    related: ['c12-oc-diazotization', 'c11-ioc-nh3-pyramidal'],
    scene: { builder: 'benzene', args: [{ 0: { type: 'NH2' } }] }
  },

  // Chapter 10: Biomolecules, Polymers & Everyday Chemistry
  {
    id: 'c12-oc-glucose-alpha', title: 'α-D-(+)-Glucopyranose — Chair & Anomeric Carbon', formula: 'C₆H₁₂O₆ (C1–OH Axial)',
    cls: '12', branch: 'OC', chapter: 'Biomolecules', type: 'molecule',
    stats: [['Anomer', 'α-Anomer (C1–OH Axial / Down)'], ['Specific Rotation', '+111° (Mutarotates to +52.5°)'], ['Ring Type', '6-membered Pyranose Hemiacetal'], ['Chiral Carbons', '5 in cyclic (4 in open chain)']],
    summary: 'Intramolecular hemiacetal formation between C5–OH and C1–CHO creates a new chiral anomeric center (C1). In α-D-glucose, the C1–OH points axially downward.',
    notes: ['Glucose + HI (Δ) → n-Hexane (proves straight 6-C chain); + Br₂ water → Gluconic acid (proves –CHO); + HNO₃ → Saccharic acid (proves 1° –OH).'],
    tags: ['glucose', 'alpha glucose', 'anomer', 'mutarotation', 'pyranose', 'biomolecules'],
    related: ['c12-oc-glucose-beta', 'c12-oc-sucrose'],
    scene: { builder: 'pyranose', args: [false] }
  },
  {
    id: 'c12-oc-glucose-beta', title: 'β-D-(+)-Glucopyranose — All-Equatorial Chair', formula: 'C₆H₁₂O₆ (C1–OH Equatorial)',
    cls: '12', branch: 'OC', chapter: 'Biomolecules', type: 'molecule',
    stats: [['Anomer', 'β-Anomer (C1–OH Equatorial / Up)'], ['Stability', '64% at equilibrium (More stable than α)'], ['Specific Rotation', '+19.2° → +52.5° (Mutarotation)'], ['Polymer', 'β-1,4 linkage forms Cellulose']],
    summary: 'Every single bulky –OH and –CH₂OH substituent on β-D-glucopyranose sits in a low-energy equatorial position, making it the most stable hexose in nature and the monomer of cellulose.',
    notes: ['Starch (amylose) uses α-1,4 linkages; Cellulose uses β-1,4 linkages (indigestible by humans).'],
    tags: ['beta glucose', 'anomer', 'cellulose', 'equatorial', 'biomolecules'],
    related: ['c12-oc-glucose-alpha', 'c11-oc-cyclohexane-chair'],
    scene: { builder: 'pyranose', args: [true] }
  },
  {
    id: 'c12-oc-sucrose', title: 'Sucrose — Non-Reducing Disaccharide (C1–C2)', formula: 'α-D-Glucose (C1) — O — (C2) β-D-Fructose',
    cls: '12', branch: 'OC', chapter: 'Biomolecules', type: 'molecule',
    stats: [['Linkage', 'α-1, β-2 Glycosidic Bond'], ['Reducing Sugar?', 'NO (Both anomeric carbons locked!)'], ['Invert Sugar', 'Hydrolysis flips +66.5° → −ve (Levo)'], ['Compare', 'Maltose & Lactose ARE reducing sugars']],
    summary: 'Both reducing anomeric carbons (C1 of α-glucose and C2 of β-fructose) are tied up in the glycosidic bridge, so sucrose cannot mutarotate or reduce Tollens’/Fehling’s reagent.',
    notes: ['Hydrolysis of dextrorotatory sucrose (+66.5°) yields D-glucose (+52.5°) + D-fructose (−92.4°), flipping net rotation to levorotatory ("Inversion of Cane Sugar").'],
    tags: ['sucrose', 'non reducing sugar', 'glycosidic bond', 'invert sugar', 'biomolecules'],
    related: ['c12-oc-glucose-alpha', 'c12-oc-glucose-beta'],
    scene: {
      atoms: [['C', -2.2, 0.4, 0, 'Glc'], ['C', -1.2, -0.3, 0.7], ['O', 0, 0, 0, 'C1–O–C2'], ['C', 1.2, -0.3, -0.7], ['C', 2.2, 0.5, 0, 'Fru'], ['O', -1.8, 1.3, -0.6], ['O', 1.8, 1.4, 0.5]],
      bonds: [[0,1,1],[1,2,1],[2,3,1],[3,4,1],[0,5,1],[4,6,1]]
    }
  },
  {
    id: 'c12-oc-peptide-zwitterion', title: 'Zwitterion & Planar Peptide Bond (—CO—NH—)', formula: '⁺H₃N—CHR—COO⁻',
    cls: '12', branch: 'OC', chapter: 'Biomolecules', type: 'molecule',
    stats: [['Zwitterion', 'Dipolar amphoteric amino acid ion'], ['Peptide C–N Bond', 'Partial double bond (Planar, rigid)'], ['Only Achiral AA', 'Glycine (R = H)'], ['Denaturation', 'Breaks 2°/3°/4°; 1° structure intact']],
    summary: 'Amino acids exist as crystalline high-melting dipolar zwitterions. Condensation forms amide peptide linkages with partial C=N double-bond character that locks the peptide group planar.',
    notes: ['Essential amino acids cannot be synthesized by the human body (e.g., Val, Leu, Ile, Lys, Trp, Phe).'],
    tags: ['zwitterion', 'peptide bond', 'amino acid', 'protein', 'biomolecules'],
    related: ['c12-oc-alpha-helix', 'c12-oc-dna-helix'],
    scene: {
      atoms: [['N', -2.1, -0.3, 0, 'NH₃⁺'], ['C', -0.9, 0.3, 0, 'Cα'], ['C', 0.4, -0.3, 0, 'C=O'], ['O', 0.5, -1.55, 0], ['N', 1.6, 0.4, 0, 'NH'], ['C', 2.8, -0.2, 0, 'Cα']],
      bonds: [[0,1,1],[1,2,1],[2,3,2],[2,4,1.5],[4,5,1]]
    }
  },
  {
    id: 'c12-oc-alpha-helix', title: 'Protein Secondary Structure — Right-Handed α-Helix', formula: 'Intramolecular C=O ··· H–N H-Bonds',
    cls: '12', branch: 'OC', chapter: 'Biomolecules', type: 'molecule',
    stats: [['Twist', 'Right-Handed Screw'], ['Stabilized By', 'Intramolecular H-bonds (i to i+4)'], ['Residues / Turn', '3.6 amino acids'], ['β-Pleated Sheet', 'Intermolecular H-bonds between chains']],
    summary: 'Polypeptide chains coil into a right-handed helix stabilized by intramolecular hydrogen bonds between the C=O of residue i and the N–H of residue i + 4.',
    notes: ['Fibrous proteins (keratin, myosin) are water-insoluble; Globular proteins (insulin, albumin) are water-soluble.'],
    tags: ['alpha helix', 'secondary structure', 'protein', 'hydrogen bond', 'biomolecules'],
    related: ['c12-oc-peptide-zwitterion', 'c12-oc-dna-helix'],
    scene: { builder: 'alpha_helix', args: [] }
  },
  {
    id: 'c12-oc-dna-helix', title: 'DNA Double Helix (Watson–Crick Base Pairing)', formula: 'A=T (2 H-bonds) | G≡C (3 H-bonds)',
    cls: '12', branch: 'OC', chapter: 'Biomolecules', type: 'molecule',
    stats: [['Sugar', 'β-D-2-Deoxyribose (RNA has Ribose)'], ['Backbone', '3′→5′ Phosphodiester Linkage'], ['Base Pairing', 'A=T (2 H-bonds), G≡C (3 H-bonds)'], ['RNA Base', 'Uracil (U) replaces Thymine (T)']],
    summary: 'Two antiparallel polynucleotide strands twist into a right-handed double helix held together by complementary hydrogen bonds between purines (A, G) and pyrimidines (T, C).',
    notes: ['Nucleoside = Sugar + Base; Nucleotide = Sugar + Base + Phosphate.'],
    tags: ['dna', 'double helix', 'watson crick', 'nucleic acid', 'biomolecules'],
    related: ['c12-oc-alpha-helix'],
    scene: { builder: 'dna_helix', args: [] }
  },
  {
    id: 'c12-oc-nylon-66', title: 'Nylon-6,6 & Bakelite (Condensation Polymers)', formula: '—[NH(CH₂)₆NH—CO(CH₂)₄CO]n—',
    cls: '12', branch: 'OC', chapter: 'Biomolecules & Polymers', type: 'molecule',
    stats: [['Monomers', 'Hexamethylenediamine + Adipic acid'], ['Linkage', 'Polyamide (Interchain H-bonding)'], ['Bakelite', 'Phenol + HCHO (Thermosetting)'], ['Teflon', 'PTFE (CF₂=CF₂ addition polymer)']],
    summary: 'Step-growth condensation of 6-carbon diamine and 6-carbon diacid eliminates water to form Nylon-6,6 fibers with high tensile strength due to interchain H-bonding.',
    notes: ['Nylon-6 is made from a single monomer: Caprolactam!', 'Natural rubber is cis-1,4-polyisoprene; vulcanization adds S cross-links.'],
    tags: ['nylon 66', 'bakelite', 'polymer', 'polyamide', 'condensation'],
    related: ['c12-oc-peptide-zwitterion'],
    scene: {
      atoms: [['N', -2.6, 0, 0], ['C', -1.4, 0.5, 0], ['C', -0.2, -0.3, 0], ['C', 1.0, 0.4, 0, 'C=O'], ['O', 1.0, 1.6, 0], ['N', 2.2, -0.3, 0]],
      bonds: [[0,1,1],[1,2,1],[2,3,1],[3,4,2],[3,5,1.5]]
    }
  },
  {
    id: 'c12-oc-paracetamol', title: 'Paracetamol (4-Acetamidophenol)', formula: 'p-HO—C₆H₄—NHCOCH₃',
    cls: '12', branch: 'OC', chapter: 'Biomolecules & Polymers', type: 'molecule',
    stats: [['Class', 'Non-narcotic Analgesic & Antipyretic'], ['Functional Groups', 'Phenolic –OH + Amide –NHCOCH₃'], ['Advantage', 'Gentle on stomach vs Aspirin'], ['Other Drugs', 'Penicillin (Bactericidal), Equanil (Tranquilizer)']],
    summary: 'Widely used fever-reducing and pain-relieving drug featuring a para-substituted phenol ring and an acetamide group.',
    notes: ['Bactericidal antibiotics (Penicillin, Ofloxacin) kill bacteria; Bacteriostatic (Tetracycline, Chloramphenicol) inhibit growth.'],
    tags: ['paracetamol', 'analgesic', 'antipyretic', 'chemistry in everyday life'],
    related: ['c12-oc-aspirin'],
    scene: { builder: 'benzene', args: [{ 0: { type: 'OH' }, 3: { type: 'NH2' } }] }
  }
]);
