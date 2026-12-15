// Quick-check question bank — BIOLOGY. Format: id -> [ [question, [CORRECT, wrong, wrong, wrong], why], ... ]
// The correct answer is always FIRST here; <quick-check> shuffles the options on screen.
window.LSA_CHECKS = Object.assign(window.LSA_CHECKS || {}, {
  "classification": [
    ["Which of these is one of the seven life processes that all living things carry out?", ["Respiration", "Reading", "Rusting", "Melting"], "MRS GREN: movement, respiration, sensitivity, growth, reproduction, excretion, nutrition."],
    ["A branching (dichotomous) key identifies a living thing by…", ["A series of yes/no questions", "Measuring its mass", "Guessing its name", "Testing its DNA"], "Each question splits the group in two until only one organism is left."],
    ["Which kingdom do mushrooms belong to?", ["Fungi", "Plants", "Animals", "Bacteria"], "Fungi do not photosynthesise. They feed by absorbing nutrients from dead or living material."],
  ],
  "life-cycles": [
    ["What are the four stages of a butterfly's life cycle, in order?", ["Egg, caterpillar, pupa, adult", "Egg, pupa, caterpillar, adult", "Caterpillar, egg, adult, pupa", "Egg, tadpole, froglet, adult"], "The caterpillar is the larva. The big change inside the pupa is called metamorphosis."],
    ["What does a tadpole grow into?", ["A frog", "A fish", "A newt egg", "A dragonfly"], "Frogs are amphibians: egg (spawn), tadpole, froglet, adult frog."],
    ["What is germination?", ["A seed starting to grow", "A flower making pollen", "A plant dropping its leaves", "A bee visiting a flower"], "With water, warmth and oxygen the seed sprouts a root and then a shoot."],
  ],
  "habitats": [
    ["Why does a polar bear have thick fur and a layer of fat?", ["To keep warm in the Arctic", "To help it float in the air", "To stay cool", "To hide from fish in the desert"], "These are adaptations: features that help a living thing survive in its habitat."],
    ["A cactus stores water in its thick stem. This helps it survive in…", ["A desert", "A pond", "A rainforest", "The deep sea"], "Deserts get very little rain, so storing water and having spines instead of leaves reduces water loss."],
    ["What is a habitat?", ["The place where a living thing lives", "The food an animal eats", "A type of animal", "The way an animal moves"], "A habitat provides food, water, shelter and the right conditions."],
  ],
  "human-body": [
    ["Which organ pumps blood around your body?", ["The heart", "The lungs", "The stomach", "The brain"], "The heart is a muscle that beats about 100 000 times a day."],
    ["What are two jobs of the skeleton?", ["Support and protection", "Digesting food and breathing", "Thinking and seeing", "Pumping blood and smelling"], "Bones hold you up, protect organs such as the brain and heart, and let muscles move you."],
    ["Which sense organ detects light?", ["The eye", "The ear", "The tongue", "The skin"], "Eyes detect light, ears sound, the nose smell, the tongue taste and the skin touch."],
  ],
  "plants": [
    ["What do the roots of a plant do?", ["Take in water and hold the plant in the soil", "Make seeds", "Catch sunlight", "Attract bees"], "Roots absorb water and minerals and anchor the plant."],
    ["Which three things does a plant need to make its own food?", ["Light, water and carbon dioxide", "Soil, sugar and oxygen", "Darkness, water and salt", "Wind, oxygen and soil"], "In photosynthesis the leaves use light energy to turn carbon dioxide and water into glucose and oxygen."],
    ["Where does most of the dry mass of a tree come from?", ["Carbon dioxide from the air", "The soil", "Water alone", "Sunlight turning into wood"], "The carbon in wood comes from carbon dioxide taken in through the leaves. Only a small share is minerals from the soil."],
  ],
  "cells": [
    ["Which part of a cell contains the genetic material?", ["The nucleus", "The cell membrane", "The cytoplasm", "The cell wall"], "The nucleus holds the DNA and controls the cell's activities."],
    ["Which of these is found in plant cells but not in animal cells?", ["Chloroplasts", "A nucleus", "A cell membrane", "Mitochondria"], "Plant cells also have a cell wall and a large permanent vacuole. Chloroplasts are where photosynthesis happens."],
    ["Where does aerobic respiration happen in a cell?", ["The mitochondria", "The nucleus", "The ribosomes", "The vacuole"], "Mitochondria release energy from glucose. Ribosomes make proteins."],
  ],
  "digestion": [
    ["Which enzyme breaks starch down into sugars?", ["Amylase", "Protease", "Lipase", "Bile"], "Amylase (a carbohydrase) is made in the salivary glands and the pancreas."],
    ["Where is most digested food absorbed into the blood?", ["The small intestine", "The stomach", "The large intestine", "The mouth"], "Its lining is covered in villi, which give a huge surface area for absorption."],
    ["Which nutrient is needed for growth and repair?", ["Protein", "Fibre", "Fat", "Vitamin C"], "Proteins are digested into amino acids, which the body rebuilds into new tissue."],
  ],
  "reproduction": [
    ["Pollination is the transfer of pollen from…", ["An anther to a stigma", "A stigma to an anther", "A root to a leaf", "A seed to the soil"], "Pollen is made in the anther (male part) and lands on the stigma (female part)."],
    ["What is fertilisation?", ["A male and a female sex cell joining", "A seed being scattered", "A flower opening", "A plant growing taller"], "The nuclei of the two gametes fuse to make the first cell of a new individual."],
    ["Asexual reproduction produces offspring that are…", ["Genetically identical to the one parent", "A mix of two parents", "Always male", "A different species"], "With only one parent and no mixing of genes, the offspring are clones."],
  ],
  "body-systems": [
    ["Which system carries oxygen and nutrients around the body?", ["The circulatory system", "The digestive system", "The skeletal system", "The nervous system"], "The heart pumps blood through arteries, capillaries and veins."],
    ["Which is the correct order, from smallest to largest?", ["Cell, tissue, organ, organ system", "Organ, tissue, cell, organ system", "Tissue, cell, organ system, organ", "Cell, organ, tissue, organ system"], "Similar cells form a tissue, tissues form an organ, and organs work together as a system."],
    ["Where does gas exchange happen in the lungs?", ["The alveoli", "The windpipe", "The diaphragm", "The ribs"], "These tiny air sacs have thin walls and a rich blood supply, so oxygen diffuses in and carbon dioxide out."],
  ],
  "food-webs": [
    ["In a food chain, the arrows show…", ["The direction energy flows (towards the eater)", "Which animal is bigger", "Who runs faster", "The direction animals migrate"], "grass → rabbit → fox means the energy in the grass passes to the rabbit, then to the fox."],
    ["What do we call an organism that makes its own food by photosynthesis?", ["A producer", "A primary consumer", "A predator", "A decomposer"], "Every food chain starts with a producer, usually a green plant or alga."],
    ["Why are there usually fewer top predators than herbivores?", ["Energy is lost at each step of the food chain", "Predators are slower", "Herbivores live longer", "Predators eat less"], "Only around a tenth of the energy passes to the next level; the rest goes on movement, heat and waste."],
  ],
  "evolution-intro": [
    ["After factory soot darkened tree bark, dark peppered moths became more common because…", ["They were better hidden from birds", "The soot dyed their wings", "They chose to change colour", "Light moths flew away"], "Predators ate more of the easily seen light moths, so dark moths survived and passed on their genes."],
    ["Natural selection needs individuals in a population to show…", ["Variation", "Identical features", "Great strength", "The same age"], "If every individual were identical there would be nothing for selection to act on."],
    ["Fossils are evidence for evolution because they show…", ["How living things have changed over time", "That nothing has ever changed", "What animals ate yesterday", "How rocks are made"], "Older rock layers hold older fossils, giving a record of gradual change."],
  ],
  "organisation": [
    ["Enzymes are…", ["Biological catalysts made of protein", "Living cells", "Types of carbohydrate", "Hormones that are used up"], "They speed up reactions without being used up."],
    ["What happens to an enzyme if it gets too hot?", ["It denatures: the active site changes shape", "It works faster for ever", "It dies", "It turns into a different enzyme that still works"], "The substrate no longer fits the active site. Enzymes are not alive, so ‘dies’ is the wrong word."],
    ["Which enzyme digests proteins?", ["Protease", "Amylase", "Lipase", "Bile"], "Proteases break proteins into amino acids. Bile is not an enzyme; it emulsifies fats."],
  ],
  "cell-transport": [
    ["Diffusion is the net movement of particles from…", ["High concentration to low concentration", "Low concentration to high concentration", "Hot places to cold places only", "Inside cells to outside cells only"], "Particles spread out down a concentration gradient. No energy from the cell is needed."],
    ["Osmosis is the movement of…", ["Water across a partially permeable membrane", "Sugar across a cell wall", "Salt into root hairs", "Oxygen into the blood"], "Water moves from a dilute solution to a more concentrated one."],
    ["Active transport is different from diffusion because it…", ["Needs energy and moves substances against the gradient", "Only moves water", "Is slower and needs no energy", "Only happens in plants"], "Energy from respiration lets cells take up substances from low to high concentration, such as mineral ions into root hair cells."],
  ],
  "bioenergetics": [
    ["What is the word equation for photosynthesis?", ["carbon dioxide + water → glucose + oxygen", "glucose + oxygen → carbon dioxide + water", "glucose → lactic acid", "oxygen + water → glucose + carbon dioxide"], "Light energy is absorbed by chlorophyll. It is the reverse of aerobic respiration."],
    ["Which of these is a limiting factor for photosynthesis?", ["Light intensity", "Oxygen concentration", "Soil colour", "Amount of noise"], "Light intensity, carbon dioxide concentration and temperature can each limit the rate."],
    ["Anaerobic respiration in human muscle produces…", ["Lactic acid", "Ethanol and carbon dioxide", "Oxygen", "Glucose"], "It releases less energy than aerobic respiration and causes an oxygen debt. Yeast makes ethanol and carbon dioxide."],
  ],
  "homeostasis": [
    ["Which hormone lowers blood glucose?", ["Insulin", "Glucagon", "Adrenaline", "Oestrogen"], "Insulin from the pancreas makes cells take up glucose and the liver store it as glycogen."],
    ["What is the correct order in a reflex arc?", ["Receptor, sensory neurone, relay neurone, motor neurone, effector", "Effector, motor neurone, relay neurone, sensory neurone, receptor", "Receptor, motor neurone, relay neurone, sensory neurone, effector", "Sensory neurone, receptor, effector, motor neurone, relay neurone"], "The stimulus is detected first and the effector (a muscle or gland) responds last."],
    ["When you get too hot, your body…", ["Sweats and widens blood vessels near the skin", "Shivers", "Narrows blood vessels near the skin", "Stops sweating"], "Evaporating sweat and vasodilation both transfer more energy to the surroundings."],
  ],
  "infection": [
    ["Antibiotics kill…", ["Bacteria", "Viruses", "All pathogens", "White blood cells"], "They do not work on viruses, which reproduce inside your own cells."],
    ["A vaccine works by…", ["Triggering memory cells with a harmless form of the pathogen", "Killing the pathogen directly", "Providing antibiotics", "Raising body temperature"], "If the real pathogen arrives later, antibodies are made quickly enough to stop the illness."],
    ["Which of these is a pathogen?", ["A virus", "A white blood cell", "An antibody", "A vaccine"], "Pathogens are disease-causing microorganisms: viruses, bacteria, fungi and protists."],
  ],
  "genetics": [
    ["Two heterozygous parents (Tt × Tt) are crossed. What fraction of offspring are expected to show the recessive feature?", ["1/4", "1/2", "3/4", "None"], "The cross gives TT, Tt, Tt, tt. Only tt shows the recessive feature, a 3 : 1 ratio."],
    ["An allele is…", ["A version of a gene", "A whole chromosome", "A type of cell", "A protein"], "For example, the gene for pea height has a tall allele and a short allele."],
    ["An organism's genotype is…", ["The alleles it has", "How it looks", "Its age", "Its number of chromosomes"], "The phenotype is the feature you observe; the genotype is the combination of alleles that causes it."],
  ],
  "natural-selection": [
    ["How do bacteria become resistant to an antibiotic?", ["Random mutations give some resistance; those survive and reproduce", "Each bacterium learns to resist it", "The antibiotic turns them into viruses", "They choose to mutate when treated"], "The antibiotic is the selection pressure. It does not cause the mutation."],
    ["A new species has formed when two populations can no longer…", ["Interbreed to produce fertile offspring", "Live in the same country", "Eat the same food", "Be told apart by eye"], "That is the usual definition of separate species."],
    ["Which of these is evidence for evolution?", ["The fossil record", "The phases of the Moon", "The water cycle", "The reactivity series"], "Fossils, DNA comparisons and watching resistance evolve in bacteria all support the theory."],
  ],
  "ecology": [
    ["In a predator–prey cycle, a rise in prey numbers is usually followed by…", ["A rise in predator numbers", "A fall in predator numbers", "No change in predators", "The extinction of the predators"], "More food lets more predators survive and breed, a little later than the prey peak."],
    ["A quadrat is used to…", ["Sample the organisms in a known area", "Measure temperature", "Catch flying insects", "Weigh soil"], "Counting in several random quadrats lets you estimate the population of the whole area."],
    ["Which process removes carbon dioxide from the atmosphere?", ["Photosynthesis", "Respiration", "Combustion", "Decay"], "Respiration, combustion and decay all return carbon dioxide to the air."],
  ],
  "cell-biology-detail": [
    ["In the fluid mosaic model, the cell membrane is mainly a…", ["Phospholipid bilayer with proteins embedded in it", "Solid wall of cellulose", "Single layer of protein", "Layer of DNA"], "The phospholipids can move sideways (fluid) and the scattered proteins make the mosaic."],
    ["In which stage of mitosis do the chromosomes line up along the middle of the cell?", ["Metaphase", "Prophase", "Anaphase", "Telophase"], "PMAT: prophase (condense), metaphase (middle), anaphase (apart), telophase (two nuclei)."],
    ["Facilitated diffusion…", ["Uses channel or carrier proteins but no ATP", "Needs ATP", "Moves substances against the gradient", "Only moves water"], "It is still passive, moving down the concentration gradient through a protein."],
  ],
  "dna-genetics": [
    ["Transcription makes…", ["mRNA from a DNA template", "Protein from mRNA", "DNA from protein", "Amino acids from tRNA"], "Transcription happens in the nucleus; translation of the mRNA happens at the ribosome."],
    ["How many DNA bases code for one amino acid?", ["3", "1", "2", "4"], "A triplet of bases (a codon on mRNA) codes for one amino acid."],
    ["Meiosis produces…", ["Four genetically different haploid cells", "Two identical diploid cells", "Four identical diploid cells", "Two haploid cells that are identical"], "Crossing over and independent assortment make every gamete different."],
  ],
  "metabolism": [
    ["Where does glycolysis take place?", ["In the cytoplasm", "In the mitochondrial matrix", "On the inner mitochondrial membrane", "In the nucleus"], "Glycolysis splits glucose into pyruvate and needs no oxygen."],
    ["The light-dependent reactions of photosynthesis produce…", ["ATP, reduced NADP and oxygen", "Glucose directly", "Carbon dioxide", "RuBP"], "ATP and reduced NADP then drive the Calvin cycle in the stroma."],
    ["In the Calvin cycle, carbon dioxide is first fixed by joining to…", ["RuBP", "Glucose", "ATP", "Oxygen"], "The enzyme rubisco joins carbon dioxide to RuBP, giving two molecules of GP."],
  ],
  "animal-physiology": [
    ["In the Bohr effect, a higher carbon dioxide level shifts the oxygen dissociation curve…", ["To the right, so haemoglobin releases oxygen more easily", "To the left, so haemoglobin holds oxygen more tightly", "Upwards", "Not at all"], "Respiring tissues make carbon dioxide, so haemoglobin unloads more oxygen exactly where it is needed."],
    ["Which chamber of the heart has the thickest muscular wall?", ["The left ventricle", "The right ventricle", "The left atrium", "The right atrium"], "It has to pump blood at high pressure all the way round the body."],
    ["The atrioventricular valves close when…", ["Pressure in the ventricles rises above that in the atria", "The atria contract", "Blood enters the veins", "The heart is fully relaxed"], "This stops blood flowing back into the atria when the ventricles contract."],
  ],
  "plant-physiology": [
    ["Xylem vessels transport…", ["Water and mineral ions up from the roots", "Sugars to every part of the plant", "Oxygen to the leaves", "Hormones only"], "Phloem carries dissolved sugars (translocation) in both directions."],
    ["Which condition increases the rate of transpiration?", ["Wind", "High humidity", "Darkness", "Cold, still air"], "Wind sweeps water vapour away from the leaf, keeping the diffusion gradient steep."],
    ["Stomata are opened and closed by…", ["Guard cells", "Root hair cells", "Xylem vessels", "Palisade cells"], "Guard cells swell to open the pore and go flaccid to close it."],
  ],
  "control-communication": [
    ["Depolarisation during an action potential is caused by…", ["Sodium ions rushing into the axon", "Potassium ions rushing in", "Sodium ions being pumped out", "Chloride ions leaving"], "Voltage-gated sodium channels open and Na⁺ diffuses in. Potassium leaving then repolarises the membrane."],
    ["Myelin speeds up nerve impulses because…", ["The impulse jumps from node to node", "It makes the axon thinner", "It releases more neurotransmitter", "It removes the resting potential"], "This is saltatory conduction between the nodes of Ranvier."],
    ["At a synapse, the signal crosses the gap as…", ["A chemical neurotransmitter", "An electrical spark", "A hormone in the blood", "A flow of sodium ions"], "The neurotransmitter diffuses across and binds to receptors on the next neurone."],
  ],
  "biochemistry": [
    ["Km (the Michaelis constant) is the substrate concentration at which the rate is…", ["Half of Vmax", "Equal to Vmax", "Zero", "Twice Vmax"], "A low Km means the enzyme has a high affinity for its substrate."],
    ["A competitive inhibitor…", ["Binds to the active site and can be overcome by adding more substrate", "Binds away from the active site and lowers Vmax", "Destroys the enzyme permanently", "Speeds the reaction up"], "Vmax is unchanged but Km appears larger."],
    ["A non-competitive inhibitor lowers Vmax because it…", ["Changes the enzyme's shape by binding at another site", "Blocks the active site temporarily", "Uses up the substrate", "Increases Km only"], "Adding more substrate cannot help, because the altered enzymes cannot work at all."],
  ],
  "genomics": [
    ["Two unlinked genes are crossed, AaBb × AaBb. What phenotype ratio is expected?", ["9 : 3 : 3 : 1", "3 : 1", "1 : 1 : 1 : 1", "1 : 2 : 1"], "Independent assortment gives the classic dihybrid ratio."],
    ["Too few recombinant offspring appear compared with the expected ratio. This suggests the genes are…", ["Linked on the same chromosome", "On different chromosomes", "Both recessive", "Mutated"], "Linked genes tend to be inherited together unless crossing over separates them."],
    ["Your calculated χ² value is larger than the critical value at p = 0.05. You…", ["Reject the null hypothesis", "Accept the null hypothesis", "Repeat until it is smaller", "Conclude the genes are unlinked"], "The difference between observed and expected is unlikely to be due to chance alone."],
  ],
  "cell-division-cancer": [
    ["A tumour suppressor gene such as p53 normally…", ["Stops the cell cycle or triggers cell death when DNA is damaged", "Speeds up cell division", "Copies the DNA", "Makes the spindle"], "It acts as a brake. Losing it lets damaged cells keep dividing."],
    ["A proto-oncogene that mutates into an oncogene causes…", ["Uncontrolled stimulation of cell division", "Cell death", "Slower growth", "DNA repair"], "It is like an accelerator stuck on."],
    ["At which checkpoint does the cell check that every chromosome is attached to the spindle?", ["The metaphase (M) checkpoint", "The G1 checkpoint", "The G2 checkpoint", "The S checkpoint"], "Only then is anaphase allowed to begin, so each daughter cell gets a full set."],
  ],
  "respiration-photosynthesis": [
    ["ATP synthase is driven by…", ["Protons flowing down their gradient through the enzyme", "Electrons passing straight through it", "Oxygen binding to it", "Light hitting it"], "This is chemiosmosis: the proton gradient stores energy that the enzyme uses to make ATP."],
    ["What is the role of oxygen in the electron transport chain?", ["It is the final electron acceptor, forming water", "It pumps the protons", "It makes carbon dioxide", "It splits glucose"], "Without it the chain backs up and oxidative phosphorylation stops."],
    ["An uncoupler such as DNP lets protons leak back across the membrane. The result is…", ["Less ATP is made and energy is released as heat", "More ATP is made", "Electron transport stops", "Oxygen use falls to zero"], "The gradient is spent without passing through ATP synthase."],
  ],
  "homeostasis-detail": [
    ["ADH makes the walls of the collecting duct…", ["More permeable to water", "Less permeable to water", "Permeable to proteins", "Pump out glucose"], "Aquaporins are inserted, more water is reabsorbed, and the urine becomes more concentrated."],
    ["Where in the nephron is glucose reabsorbed?", ["The proximal convoluted tubule", "The loop of Henle", "The collecting duct", "The glomerulus"], "It is reabsorbed by co-transport with sodium ions. If blood glucose is above the renal threshold, some ends up in the urine."],
    ["Ultrafiltration in the glomerulus is driven by…", ["High blood pressure", "Active transport", "Osmosis alone", "ADH"], "The afferent arteriole is wider than the efferent one, which keeps the pressure high."],
  ],
  "immunology": [
    ["In clonal selection…", ["The B cell whose receptor matches the antigen divides many times", "Every B cell divides", "Antibodies change shape to fit the antigen", "The pathogen picks a cell to infect"], "Only the complementary B cell is activated, and it forms a clone of plasma cells and memory cells."],
    ["The secondary immune response is faster and larger than the primary because of…", ["Memory cells", "Antibiotics", "Phagocytes", "Red blood cells"], "Memory cells from the first infection recognise the antigen at once."],
    ["Monoclonal antibodies are…", ["Identical antibodies from one clone of plasma cells", "A mixture of many different antibodies", "A type of vaccine", "Antibiotics made by bacteria"], "Because they all bind the same antigen, they are useful in tests and targeted treatments."],
  ],
  "populations": [
    ["You mark 50 fish. Later you catch 40, of which 10 are marked. What is the population estimate?", ["200", "400", "100", "2000"], "Lincoln index: (50 × 40) ÷ 10 = 200."],
    ["Which assumption does mark–release–recapture rely on?", ["Marked animals mix fully back into the population", "Marked animals are easier to catch", "The population grows quickly", "The marks wash off"], "It also assumes no significant births, deaths or migration between the two samples."],
    ["In the Lotka–Volterra model, the predator peak comes…", ["Just after the prey peak", "Just before the prey peak", "At exactly the same time", "At random"], "Predator numbers respond to the food supply with a delay."],
  ],
  "speciation": [
    ["Allopatric speciation begins with…", ["Geographical isolation", "A change of diet in the same place", "A larger population", "Faster mutation"], "A barrier stops gene flow, so the two populations can diverge."],
    ["Genetic drift has its strongest effect in…", ["Small populations", "Large populations", "Populations with no variation", "Populations under strong selection"], "Chance changes in allele frequency matter most when there are few individuals."],
    ["Gene flow between two populations tends to…", ["Keep them genetically similar", "Speed up speciation", "Remove all variation", "Cause mutations"], "Migrants carry alleles between populations, working against divergence."],
  ],
  "gene-technology": [
    ["In PCR, heating to about 95 °C…", ["Separates the two DNA strands", "Lets primers bind", "Lets the polymerase extend the strand", "Destroys the DNA"], "Each cycle is: denature (~95 °C), anneal primers (~55 °C), extend (~72 °C)."],
    ["Why is Taq polymerase used in PCR?", ["It is not denatured at high temperature", "It works without primers", "It cuts DNA into fragments", "It is the cheapest enzyme"], "It comes from a bacterium that lives in hot springs."],
    ["In gel electrophoresis, the smallest DNA fragments…", ["Travel furthest", "Stay nearest the wells", "Do not move", "Move towards the negative electrode"], "DNA is negatively charged and moves towards the positive electrode; small fragments get through the gel more easily."],
  ],
});
