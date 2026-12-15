// Quick-check question bank — CHEMISTRY. Format: id -> [ [question, [CORRECT, wrong, wrong, wrong], why], ... ]
// The correct answer is always FIRST here; <quick-check> shuffles the options on screen.
window.LSA_CHECKS = Object.assign(window.LSA_CHECKS || {}, {
  "states-of-matter": [
    ["In which state are the particles close together but able to slide past each other?", ["Liquid", "Solid", "Gas", "Plasma"], "Liquid particles touch but are not locked in place, so a liquid flows and takes the shape of its container."],
    ["What happens to the particles of a solid when it is heated but has not yet melted?", ["They vibrate faster about fixed positions", "They get bigger", "They start to flow past each other", "They break into smaller particles"], "Heating gives particles more kinetic energy. In a solid they stay in place and vibrate more; the particles themselves never change size."],
    ["Which change of state is condensation?", ["Gas to liquid", "Liquid to gas", "Solid to liquid", "Liquid to solid"], "Condensing is a gas cooling into a liquid, like water droplets forming on a cold window."],
  ],
  "matter-classify": [
    ["Water (H₂O) is best described as…", ["A compound", "An element", "A mixture", "An atom"], "Water is two elements, hydrogen and oxygen, chemically joined in a fixed ratio. That makes it a compound."],
    ["Which of these is a mixture?", ["Air", "Pure gold", "Carbon dioxide", "Table salt (sodium chloride)"], "Air is several gases mingled together but not chemically joined, so they can be separated by physical methods."],
    ["Which method separates sand from salty water?", ["Filtration", "Evaporation alone", "Chromatography", "Using a magnet"], "Sand is insoluble, so filter paper traps it while the salt solution passes through. Evaporating then recovers the salt."],
  ],
  "acids-bases": [
    ["What is the pH of a neutral solution such as pure water?", ["7", "0", "1", "14"], "The pH scale runs 0 to 14. Below 7 is acidic, above 7 is alkaline and 7 is neutral."],
    ["An acid reacts with an alkali to make…", ["A salt and water", "Only hydrogen gas", "A stronger acid", "Carbon dioxide and water"], "Neutralisation: acid + alkali → salt + water. Hydrochloric acid and sodium hydroxide give sodium chloride and water."],
    ["Universal indicator turns red in a solution. The solution is…", ["Strongly acidic", "Neutral", "Weakly alkaline", "Strongly alkaline"], "Red is the low-pH end of universal indicator; green is neutral and purple is strongly alkaline."],
  ],
  "word-equations": [
    ["In the word equation magnesium + oxygen → magnesium oxide, what is magnesium oxide?", ["The product", "A reactant", "A catalyst", "A mixture"], "Reactants go on the left of the arrow, products on the right."],
    ["10 g of reactants react completely in a sealed container. What is the total mass of the products?", ["10 g", "Less than 10 g", "More than 10 g", "It cannot be predicted"], "Conservation of mass: atoms are rearranged, never created or destroyed, so the total mass stays the same."],
    ["Which of these is a sign that a chemical reaction has happened?", ["A new gas bubbles off", "Ice melts into water", "Sugar dissolves in tea", "A glass breaks"], "Gas given off, a colour change or a temperature change points to a new substance. Melting, dissolving and breaking are physical changes."],
  ],
  "reactivity-series": [
    ["Which of these metals is the most reactive?", ["Potassium", "Copper", "Iron", "Gold"], "Potassium is near the top of the reactivity series and reacts violently with water. Gold is at the bottom."],
    ["Zinc is added to copper sulfate solution. What happens?", ["Zinc displaces the copper", "Nothing happens", "Copper displaces the zinc", "Both metals dissolve"], "A more reactive metal pushes a less reactive metal out of its compound: zinc + copper sulfate → zinc sulfate + copper."],
    ["Why is gold found in the ground as the metal itself?", ["It is very unreactive", "It is very reactive", "It is magnetic", "It is a compound"], "Unreactive metals do not combine with oxygen or water, so they occur native. Reactive metals are found as ores."],
  ],
  "materials-resources": [
    ["Which of these is a finite (non-renewable) resource?", ["Crude oil", "Wood from managed forests", "Sunlight", "Wind"], "Crude oil took millions of years to form, so it is used far faster than it is replaced."],
    ["Why is copper used for electrical wiring?", ["It is a good conductor and can be drawn into wires", "It is the cheapest metal", "It is magnetic", "It is an insulator"], "A material is chosen for its properties: copper conducts electricity well and is ductile."],
    ["Recycling aluminium cans mainly helps because it…", ["Saves energy and raw ore", "Makes the aluminium stronger", "Creates new aluminium atoms", "Removes the need for electricity"], "Recycling uses far less energy than extracting aluminium from its ore, and it conserves a finite resource."],
  ],
  "periodic-table": [
    ["Elements in the same group (column) have…", ["Similar chemical properties", "The same number of protons", "The same mass", "The same number of shells"], "A group shares the same number of outer-shell electrons, which is what controls how an element reacts."],
    ["Where are the metals found on the periodic table?", ["On the left and in the centre", "Only on the far right", "Only in the top row", "Only in group 0"], "Most elements are metals. Non-metals sit towards the upper right."],
    ["The modern periodic table is arranged in order of…", ["Atomic (proton) number", "Date of discovery", "Alphabetical order", "Melting point"], "Each element has one more proton than the one before it. Mendeleev's earlier table used atomic weight."],
  ],
  "electron-shells": [
    ["What is the electron arrangement of sodium (11 electrons)?", ["2, 8, 1", "8, 3", "2, 9", "1, 8, 2"], "Shells fill from the inside out: up to 2 in the first, then up to 8 in the second, leaving 1 for the third."],
    ["An excited electron drops back to a lower energy level. What does the atom give out?", ["Light of a specific colour", "A proton", "Sound", "An extra electron"], "The energy difference leaves as a photon. Each element has its own set of energy gaps, so its own colours."],
    ["Which electrons decide how an element reacts?", ["The outer-shell electrons", "The innermost electrons", "The electrons in the nucleus", "All electrons equally"], "Bonding involves gaining, losing or sharing outer (valence) electrons. There are no electrons in the nucleus."],
  ],
  "atomic-structure": [
    ["An atom has atomic number 17 and mass number 35. How many neutrons does it have?", ["18", "17", "35", "52"], "Neutrons = mass number − atomic number = 35 − 17 = 18."],
    ["Isotopes of an element have…", ["The same number of protons but different numbers of neutrons", "The same number of neutrons but different numbers of protons", "Different numbers of electrons only", "Different chemical properties"], "Same element, so same protons and same chemistry. Only the mass and the stability of the nucleus differ."],
    ["A magnesium atom (12 protons) loses two electrons. What is the ion's charge?", ["2+", "2−", "12+", "0"], "It now has 12 protons but only 10 electrons, so two more positive charges than negative."],
    ["Chlorine is about 75% chlorine-35 and 25% chlorine-37. Its relative atomic mass is…", ["35.5", "36", "35", "37"], "(75 × 35 + 25 × 37) ÷ 100 = 35.5. It is a weighted average, closer to the more common isotope."],
  ],
  "balancing-equations": [
    ["Which numbers may you change when balancing an equation?", ["Only the big numbers in front of the formulae", "Only the small subscript numbers", "Both kinds of number", "Neither"], "Changing a subscript changes the substance itself. H₂O is water; H₂O₂ is hydrogen peroxide."],
    ["Balance: __ H₂ + O₂ → __ H₂O. The two missing numbers are…", ["2 and 2", "1 and 2", "2 and 1", "4 and 2"], "2H₂ + O₂ → 2H₂O gives 4 hydrogen atoms and 2 oxygen atoms on each side."],
    ["In N₂ + 3H₂ → 2NH₃, how many hydrogen atoms are on each side?", ["6", "3", "2", "5"], "Left: 3 × 2 = 6. Right: 2 × 3 = 6."],
    ["What does the state symbol (aq) mean?", ["Dissolved in water", "A liquid", "A gas", "A solid"], "Aqueous means dissolved in water. A pure liquid is (l)."],
  ],
  "bonding": [
    ["Sodium chloride is held together by…", ["Attraction between oppositely charged ions", "Shared pairs of electrons", "A sea of delocalised electrons", "Weak forces between molecules"], "Sodium transfers an electron to chlorine, making Na⁺ and Cl⁻ ions that attract strongly in a giant lattice."],
    ["Why do metals conduct electricity?", ["Delocalised electrons are free to move", "Their ions move through the solid", "They contain no electrons", "Their atoms are far apart"], "In metallic bonding the outer electrons form a mobile sea that carries charge through the structure."],
    ["Why does water have a low boiling point compared with salt?", ["Only weak forces between molecules need to be overcome", "Its covalent bonds are weak", "It contains ions", "It has delocalised electrons"], "Boiling a simple molecular substance separates the molecules; the strong covalent bonds inside each molecule do not break."],
  ],
  "periodic-trends": [
    ["Going down group 1 (the alkali metals), reactivity…", ["Increases", "Decreases", "Stays the same", "Rises then falls"], "The outer electron is further from the nucleus and more shielded, so it is lost more easily."],
    ["Going down group 7 (the halogens), reactivity…", ["Decreases", "Increases", "Stays the same", "Doubles each time"], "Halogens react by gaining an electron. A larger atom attracts an incoming electron less strongly."],
    ["Across a period from left to right, atomic radius generally…", ["Decreases", "Increases", "Stays the same", "Doubles"], "Each step adds a proton but no new shell, so the stronger nuclear charge pulls the same shell inwards."],
  ],
  "quantitative-chem": [
    ["What is the relative formula mass of CO₂? (C = 12, O = 16)", ["44", "28", "32", "56"], "12 + (2 × 16) = 44."],
    ["How many moles are in 36 g of water? (Mr of H₂O = 18)", ["2 mol", "0.5 mol", "18 mol", "648 mol"], "moles = mass ÷ Mr = 36 ÷ 18 = 2."],
    ["One mole of any substance contains…", ["6.02 × 10²³ particles", "1 gram of particles", "100 particles", "A different number for each substance"], "The Avogadro constant is the same for everything; what changes is the mass of a mole."],
  ],
  "rates-of-reaction": [
    ["Why does raising the temperature speed up a reaction?", ["Particles collide more often and with more energy", "Particles get bigger", "The activation energy increases", "More reactant is created"], "More collisions per second, and a larger share of them have at least the activation energy."],
    ["Powdered marble reacts faster than marble chips because the powder has…", ["A larger surface area", "A higher mass", "A higher temperature", "A different chemical formula"], "More exposed surface means more collisions between acid particles and the solid each second."],
    ["A catalyst speeds up a reaction by…", ["Providing a route with lower activation energy", "Being used up in the reaction", "Heating the mixture", "Increasing the concentration"], "A catalyst is not used up. It offers an alternative pathway that needs less energy."],
  ],
  "energetics": [
    ["An exothermic reaction…", ["Transfers energy to the surroundings", "Takes in energy from the surroundings", "Has no energy change", "Only happens at low temperature"], "The surroundings get warmer. Combustion and neutralisation are common examples."],
    ["On a reaction profile, the activation energy is the height from…", ["The reactants up to the peak", "The products up to the peak", "The reactants down to the products", "Zero up to the reactants"], "It is the minimum energy colliding particles need for the reaction to start."],
    ["In an endothermic reaction the products are at…", ["A higher energy level than the reactants", "A lower energy level than the reactants", "The same energy level as the reactants", "Zero energy"], "Energy has been taken in, so the products store more energy than the reactants did."],
  ],
  "electrolysis": [
    ["Why must an ionic compound be molten or dissolved for electrolysis?", ["So the ions are free to move", "So the electrons leave the compound", "To make it lighter", "To remove the oxygen"], "In a solid the ions are locked in the lattice. Current in the liquid is carried by moving ions."],
    ["In the electrolysis of molten lead bromide, what forms at the cathode (negative electrode)?", ["Lead", "Bromine", "Hydrogen", "Oxygen"], "Positive lead ions are attracted to the negative electrode, where they gain electrons and become lead metal."],
    ["At the anode, negative ions…", ["Lose electrons (oxidation)", "Gain electrons (reduction)", "Gain protons", "Do not react"], "OIL RIG: oxidation is loss of electrons, and it happens at the anode."],
  ],
  "organic-intro": [
    ["What is the general formula of the alkanes?", ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙHₙ", "CₙH₂ₙ₋₂"], "Methane CH₄, ethane C₂H₆, propane C₃H₈ all fit CₙH₂ₙ₊₂. Alkenes are CₙH₂ₙ."],
    ["What makes an alkene different from an alkane?", ["It has a carbon–carbon double bond", "It contains oxygen", "It has no hydrogen", "It is always a solid"], "The C=C double bond makes alkenes unsaturated and more reactive."],
    ["Bromine water is shaken with an alkene. What do you see?", ["It turns from orange to colourless", "It stays orange", "It turns blue", "A white solid forms"], "The bromine adds across the double bond, so its colour disappears. Alkanes leave it orange."],
  ],
  "crude-oil": [
    ["Fractional distillation separates crude oil because the fractions have different…", ["Boiling points", "Colours", "Densities only", "Magnetic properties"], "The vapour rises up the column and each fraction condenses at the height where it is cool enough."],
    ["What is cracking used for?", ["Breaking long hydrocarbons into shorter, more useful ones", "Joining small molecules into polymers", "Removing sulfur from fuel", "Separating crude oil into fractions"], "Cracking turns surplus long-chain fractions into shorter alkanes for fuel plus alkenes for making polymers."],
    ["Poly(ethene) is made by…", ["Joining many ethene molecules together", "Cracking ethane", "Burning ethene", "Dissolving ethene in water"], "In addition polymerisation the double bonds open and thousands of monomers link into one long chain."],
  ],
  "chemical-analysis": [
    ["Which gas relights a glowing splint?", ["Oxygen", "Hydrogen", "Carbon dioxide", "Chlorine"], "Oxygen supports combustion. Hydrogen gives a squeaky pop with a lit splint."],
    ["A flame test gives a lilac flame. Which metal ion is present?", ["Potassium", "Sodium", "Copper", "Calcium"], "Potassium is lilac, sodium yellow, calcium orange-red and copper green."],
    ["In paper chromatography, a pure substance gives…", ["One spot", "Several spots", "No spots", "A continuous smear"], "A mixture separates into several spots because each component travels a different distance."],
  ],
  "atmosphere-climate": [
    ["Which gas makes up most of today's atmosphere?", ["Nitrogen (about 78%)", "Oxygen (about 78%)", "Carbon dioxide (about 21%)", "Argon (about 50%)"], "Dry air is roughly 78% nitrogen, 21% oxygen, 0.9% argon and about 0.04% carbon dioxide."],
    ["Greenhouse gases warm the Earth by…", ["Absorbing infrared radiation given off by the surface", "Blocking sunlight from reaching the ground", "Making the ozone hole bigger", "Reflecting visible light back into space"], "Short-wave sunlight passes through, but the longer-wave infrared re-emitted by the ground is absorbed and re-radiated."],
    ["How did oxygen first build up in the atmosphere?", ["Photosynthesis by algae and plants", "Volcanic eruptions", "Burning fossil fuels", "Evaporation of the oceans"], "Photosynthesis uses carbon dioxide and releases oxygen. Volcanoes supplied the early carbon dioxide and water vapour."],
  ],
  "salts": [
    ["Which salt is made from sulfuric acid and copper oxide?", ["Copper sulfate", "Copper chloride", "Copper nitrate", "Sulfur oxide"], "The acid names the second part of the salt: sulfuric → sulfate, hydrochloric → chloride, nitric → nitrate."],
    ["An acid reacts with a metal carbonate to give a salt, water and…", ["Carbon dioxide", "Hydrogen", "Oxygen", "Chlorine"], "acid + carbonate → salt + water + carbon dioxide, which is why the mixture fizzes."],
    ["What does the end point of a titration tell you?", ["The acid has been exactly neutralised by the alkali", "The solution has boiled", "All the water has evaporated", "The indicator has been used up"], "The indicator changes colour at the exact volume needed for neutralisation, so the concentration can be calculated."],
  ],
  "stoichiometry": [
    ["2H₂ + O₂ → 2H₂O. How many moles of water form from 4 mol of hydrogen with excess oxygen?", ["4 mol", "2 mol", "8 mol", "1 mol"], "The ratio H₂ : H₂O is 2 : 2, which is 1 : 1, so 4 mol of hydrogen gives 4 mol of water."],
    ["What is the concentration when 0.5 mol is dissolved in 250 cm³ of solution?", ["2.0 mol/dm³", "0.5 mol/dm³", "0.125 mol/dm³", "125 mol/dm³"], "250 cm³ is 0.25 dm³. Concentration = moles ÷ volume = 0.5 ÷ 0.25 = 2.0 mol/dm³."],
    ["The limiting reactant is the one that…", ["Is completely used up first", "Is in excess", "Has the largest mass", "Has the largest Mr"], "When it runs out the reaction stops, so it sets the maximum amount of product."],
  ],
  "equilibria": [
    ["At dynamic equilibrium…", ["Forward and reverse reactions happen at the same rate", "Both reactions have stopped", "All the reactants are used up", "The amounts of reactant and product are always equal"], "Both reactions carry on, at equal rates, so concentrations stay constant. They need not be equal to each other."],
    ["N₂ + 3H₂ ⇌ 2NH₃. What does raising the pressure do?", ["Shifts equilibrium towards ammonia", "Shifts equilibrium towards nitrogen and hydrogen", "Has no effect", "Stops the reaction"], "The right-hand side has fewer gas molecules (2 against 4), so higher pressure favours it."],
    ["The forward Haber reaction is exothermic. Raising the temperature…", ["Lowers the equilibrium yield of ammonia", "Raises the equilibrium yield of ammonia", "Does not change the yield", "Removes the need for a catalyst"], "The system opposes the change by favouring the endothermic (reverse) direction. Industry accepts a compromise temperature for speed."],
  ],
  "redox": [
    ["Oxidation is…", ["Loss of electrons", "Gain of electrons", "Loss of protons", "Gain of neutrons"], "OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons)."],
    ["What is the oxidation number of Mn in MnO₄⁻?", ["+7", "+4", "+2", "−1"], "Oxygen is −2, so four oxygens give −8. The overall charge is −1, so Mn must be +7."],
    ["In Zn + Cu²⁺ → Zn²⁺ + Cu, which species is reduced?", ["Cu²⁺", "Zn", "Zn²⁺", "Cu"], "Cu²⁺ gains two electrons to become Cu. Zinc loses electrons, so zinc is oxidised."],
  ],
  "enthalpy": [
    ["Breaking chemical bonds is…", ["Endothermic", "Exothermic", "Energy neutral", "Only possible with a catalyst"], "Energy must be supplied to pull bonded atoms apart. Making bonds releases energy."],
    ["Hess's law says the enthalpy change of a reaction…", ["Is the same whichever route is taken", "Depends on the catalyst used", "Is always negative", "Is bigger for the faster route"], "Enthalpy change depends only on the start and end states, which lets you calculate changes you cannot measure directly."],
    ["Bonds broken total 2000 kJ and bonds made total 2500 kJ. What is ΔH?", ["−500 kJ/mol (exothermic)", "+500 kJ/mol (endothermic)", "−4500 kJ/mol", "+4500 kJ/mol"], "ΔH = energy in to break bonds − energy out making bonds = 2000 − 2500 = −500."],
  ],
  "further-organic": [
    ["Which functional group do alcohols contain?", ["–OH", "–COOH", "C=C", "–COO–"], "Alcohols have a hydroxyl group. –COOH is a carboxylic acid and –COO– is the ester link."],
    ["An alcohol reacts with a carboxylic acid to make…", ["An ester and water", "An alkane and oxygen", "A salt and hydrogen", "An alkene and carbon dioxide"], "Esterification is a condensation reaction, usually with a concentrated sulfuric acid catalyst."],
    ["Ethanol and ethanoic acid react to form which ester?", ["Ethyl ethanoate", "Methyl ethanoate", "Ethyl methanoate", "Propyl ethanoate"], "The alcohol gives the first part of the name (ethyl) and the acid gives the second (ethanoate)."],
  ],
  "nuclear": [
    ["A sample has a half-life of 10 years. What fraction remains undecayed after 30 years?", ["1/8", "1/3", "1/6", "1/2"], "Three half-lives: 1 → 1/2 → 1/4 → 1/8."],
    ["When a nucleus emits an alpha particle, its mass number…", ["Falls by 4", "Falls by 2", "Stays the same", "Rises by 1"], "An alpha particle is a helium nucleus (2 protons, 2 neutrons): mass number −4, atomic number −2."],
    ["Nuclear fusion is…", ["Light nuclei joining to make a heavier one", "A heavy nucleus splitting in two", "An electron leaving the nucleus", "A chemical reaction between atoms"], "Fusion powers the Sun. Splitting a heavy nucleus is fission, used in power stations."],
  ],
  "thermodynamics": [
    ["Which change has a positive entropy change (ΔS > 0)?", ["A solid dissolving to give ions in solution", "A gas condensing to a liquid", "A liquid freezing", "Two gases combining into one solid"], "Entropy rises when particles become more spread out and disordered."],
    ["A reaction is feasible when…", ["ΔG is negative or zero", "ΔH is positive", "ΔS is negative", "ΔG is positive"], "ΔG = ΔH − TΔS. A negative ΔG means the reaction can go, though it says nothing about how fast."],
    ["A reaction has ΔH > 0 and ΔS > 0. It becomes feasible…", ["At high temperature", "At low temperature", "At every temperature", "At no temperature"], "The TΔS term grows with temperature until it outweighs the positive ΔH."],
  ],
  "kinetics": [
    ["Rate = k[A]². If [A] is doubled, the rate…", ["Quadruples", "Doubles", "Stays the same", "Halves"], "Second order: the rate depends on concentration squared, and 2² = 4."],
    ["A reaction is zero order in B. Doubling [B]…", ["Has no effect on the rate", "Doubles the rate", "Quadruples the rate", "Halves the rate"], "Zero order means [B] does not appear in the rate equation."],
    ["The rate-determining step of a mechanism is…", ["The slowest step", "The fastest step", "Always the first step", "Always the last step"], "The overall rate cannot be faster than its slowest step, so that step controls the rate equation."],
  ],
  "equilibrium-constant": [
    ["For H₂ + I₂ ⇌ 2HI, the expression for Kc is…", ["[HI]² / ([H₂][I₂])", "[H₂][I₂] / [HI]²", "2[HI] / ([H₂][I₂])", "[HI] / ([H₂] + [I₂])"], "Products over reactants, each concentration raised to the power of its balancing number."],
    ["A very large value of Kc means that at equilibrium…", ["The mixture is mostly products", "The mixture is mostly reactants", "The reaction is fast", "The reaction has stopped"], "Kc tells you the position of equilibrium, not the rate."],
    ["Which change alters the value of Kc?", ["Temperature", "Concentration", "Pressure", "Adding a catalyst"], "Concentration and pressure shift the position but Kc stays the same. Only temperature changes the constant itself."],
  ],
  "electrochemistry": [
    ["In an electrochemical cell, electrons flow through the wire from…", ["The more negative electrode to the more positive one", "The more positive electrode to the more negative one", "The salt bridge to both electrodes", "The solution into the voltmeter"], "The half-cell with the more negative E° is oxidised and releases electrons."],
    ["E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V. What is the cell EMF?", ["1.10 V", "0.42 V", "−1.10 V", "0.76 V"], "E°cell = E°(positive electrode) − E°(negative electrode) = 0.34 − (−0.76) = 1.10 V."],
    ["What is the job of the salt bridge?", ["It lets ions move to balance the charge", "It carries the electrons", "It supplies the reactants", "It measures the voltage"], "Without ion flow, charge would build up in each half-cell and the current would stop."],
  ],
  "transition-metals": [
    ["Why are transition metal compounds often coloured?", ["A partly filled d sub-shell absorbs some visible light", "They are radioactive", "They contain delocalised s electrons", "They always contain water"], "Ligands split the d orbitals. Electrons absorb visible light to jump the gap, and we see the colours that are left."],
    ["A ligand is…", ["A molecule or ion that donates a lone pair to the metal ion", "A positive metal ion", "A free electron", "A catalyst poison"], "Ligands form coordinate (dative covalent) bonds to the central metal ion."],
    ["Why do transition metals make good catalysts?", ["They can change oxidation state easily", "They have full d sub-shells", "They are unreactive", "They are gases at room temperature"], "Variable oxidation states let them accept and give back electrons. Many also adsorb reactants on their surface."],
  ],
  "acid-base-equilibria": [
    ["What is the pH of 0.01 mol/dm³ HCl (a strong acid)?", ["2", "1", "0.01", "12"], "A strong acid ionises fully, so [H⁺] = 0.01 = 10⁻² mol/dm³ and pH = −log₁₀[H⁺] = 2."],
    ["A weak acid is one that…", ["Only partly ionises in water", "Is very dilute", "Has a pH above 7", "Cannot react with alkalis"], "Weak and strong describe the degree of ionisation. Dilute and concentrated describe how much is dissolved."],
    ["A buffer solution…", ["Resists changes in pH when small amounts of acid or alkali are added", "Always has pH 7", "Is a strong acid mixed with a strong alkali", "Changes colour at the end point"], "A weak acid and its salt can mop up added H⁺ or OH⁻, keeping the pH nearly constant."],
  ],
  "mechanisms": [
    ["In a mechanism, a curly arrow shows the movement of…", ["A pair of electrons", "A proton", "A whole atom", "A single neutron"], "A full-headed curly arrow starts at a bond or lone pair and shows where that electron pair goes."],
    ["A nucleophile is…", ["An electron-pair donor", "An electron-pair acceptor", "A species with an unpaired electron", "A positive ion"], "Nucleophiles are attracted to electron-poor (δ+) atoms. Electrophiles accept electron pairs."],
    ["Homolytic fission of a covalent bond produces…", ["Two free radicals", "A positive and a negative ion", "Two cations", "A single molecule"], "Each atom takes one electron of the shared pair. Heterolytic fission gives ions."],
  ],
  "spectroscopy": [
    ["In a mass spectrum, the molecular ion peak tells you…", ["The relative molecular mass", "The functional groups present", "The number of hydrogen environments", "The boiling point"], "The M⁺ peak is the whole molecule with one electron removed, so its m/z equals the Mr."],
    ["Infrared spectroscopy is mainly used to identify…", ["Bonds and functional groups", "The molecular mass", "Isotope abundance", "Melting point"], "Each type of bond absorbs infrared at a characteristic wavenumber, such as C=O near 1700 cm⁻¹."],
    ["In proton NMR, the number of peaks shows the number of…", ["Different hydrogen environments", "Carbon atoms", "Oxygen atoms", "Double bonds"], "Hydrogens in equivalent positions give one peak. The area under each peak shows how many hydrogens are in that environment."],
  ],
  "aromatic": [
    ["In benzene, all six carbon–carbon bonds are…", ["The same length, between single and double", "Alternately long and short", "All single bonds", "All double bonds"], "The six p electrons are delocalised in a ring, so every C–C bond is identical."],
    ["Benzene usually reacts by…", ["Electrophilic substitution", "Electrophilic addition", "Nucleophilic addition", "Free radical substitution"], "Substitution keeps the stable delocalised ring intact. Addition would destroy it."],
    ["What is the electrophile in the nitration of benzene?", ["NO₂⁺", "NO₃⁻", "H₂O", "HSO₄⁻"], "Concentrated nitric and sulfuric acids generate the nitronium ion, NO₂⁺, which attacks the ring."],
  ],
});
