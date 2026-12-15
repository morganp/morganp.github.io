// Quick-check question bank — PHYSICS. Format: id -> [ [question, [CORRECT, wrong, wrong, wrong], why], ... ]
// The correct answer is always FIRST here; <quick-check> shuffles the options on screen.
window.LSA_CHECKS = Object.assign(window.LSA_CHECKS || {}, {
  "forces-motion": [
    ["The forces on a moving object are balanced. What does the object do?", ["Keeps moving at a steady speed in a straight line", "Slows down and stops", "Speeds up", "Changes direction"], "Newton's first law: with no resultant force, velocity does not change. It takes an unbalanced force to speed up, slow down or turn."],
    ["A resultant force of 10 N acts on a 2 kg crate. What is its acceleration?", ["5 m/s²", "20 m/s²", "0.2 m/s²", "12 m/s²"], "F = ma, so a = F ÷ m = 10 ÷ 2 = 5 m/s²."],
    ["On a velocity–time graph, what does the gradient show?", ["Acceleration", "Distance travelled", "Speed", "Force"], "Gradient = change in velocity ÷ time = acceleration. The area under the line gives the distance travelled."],
  ],
  "simple-machines": [
    ["A lever lets you lift a heavy load with a small effort. What is the trade-off?", ["The effort has to move further", "You do less work overall", "The load gets lighter", "There is no trade-off"], "Machines trade force for distance. The work done (force × distance) is never less than doing it directly."],
    ["Which of these is an inclined plane?", ["A ramp", "A see-saw", "A wheelbarrow", "Scissors"], "A ramp lets you raise a load with a smaller force over a longer distance."],
    ["To lift a load more easily with a lever, you should push…", ["Further from the pivot", "Closer to the pivot", "Directly on the pivot", "Upwards on the load side"], "A longer distance from the pivot gives your push a bigger turning effect."],
  ],
  "energy": [
    ["A kettle is supplied with 100 J and transfers 90 J usefully. What is its efficiency?", ["90%", "10%", "190%", "9%"], "Efficiency = useful output ÷ total input = 90 ÷ 100 = 90%."],
    ["A ball is held high above the ground. Which energy store is full?", ["Gravitational potential", "Kinetic", "Chemical", "Elastic"], "Lifting an object against gravity stores energy gravitationally. It shifts to the kinetic store as the ball falls."],
    ["The law of conservation of energy says energy…", ["Cannot be created or destroyed, only transferred", "Is used up when machines run", "Is created by power stations", "Disappears as heat"], "‘Wasted’ energy has not vanished. It has spread out into stores that are not useful, usually heating the surroundings."],
  ],
  "electricity": [
    ["A 12 V battery is connected across a 4 Ω resistor. What current flows?", ["3 A", "48 A", "0.33 A", "8 A"], "I = V ÷ R = 12 ÷ 4 = 3 A."],
    ["Two lamps are connected in series. If one lamp breaks…", ["Both go out", "The other gets brighter", "The other stays the same", "The battery runs flat"], "A series circuit is a single loop, so a break anywhere stops the current everywhere."],
    ["Which of these is an electrical conductor?", ["Copper", "Plastic", "Rubber", "Glass"], "Metals have free electrons that carry current. Plastic, rubber and glass are insulators."],
  ],
  "magnetism": [
    ["Two north poles are brought close together. They…", ["Repel", "Attract", "Do nothing", "Become south poles"], "Like poles repel; unlike poles attract."],
    ["Which change makes an electromagnet stronger?", ["More turns on the coil", "Fewer turns on the coil", "A smaller current", "Removing the iron core"], "More turns, a bigger current or adding an iron core all strengthen the field."],
    ["An electric motor spins because…", ["A current-carrying wire in a magnetic field feels a force", "Magnets create electricity out of nothing", "The battery pushes the coil directly", "Like charges repel"], "This is the motor effect. A generator runs it in reverse: moving a wire in a field induces a voltage."],
  ],
  "sound": [
    ["A higher-pitched sound has a…", ["Higher frequency", "Larger amplitude", "Slower speed", "Longer wavelength"], "Pitch depends on frequency (vibrations per second). Amplitude controls loudness."],
    ["Why can sound not travel through space?", ["There are no particles to vibrate", "Space is too cold", "Sound is too slow", "Gravity is too weak"], "Sound is a vibration passed from particle to particle, so it needs a medium."],
    ["Sound is a longitudinal wave. That means the particles vibrate…", ["Parallel to the direction the wave travels", "At right angles to the direction the wave travels", "In circles", "Not at all"], "The air is squashed and stretched along the direction of travel, making compressions and rarefactions."],
  ],
  "light-waves": [
    ["A ray hits a plane mirror at 30° to the normal. The angle of reflection is…", ["30°", "60°", "90°", "0°"], "Law of reflection: angle of incidence = angle of reflection, both measured from the normal."],
    ["Light passes from air into glass. It…", ["Slows down and bends towards the normal", "Speeds up and bends away from the normal", "Carries on unchanged", "Stops"], "Refraction is caused by the change of speed at the boundary. Glass is denser, so light slows."],
    ["Which electromagnetic wave has the highest frequency?", ["Gamma rays", "Radio waves", "Visible light", "Microwaves"], "The spectrum runs radio, microwave, infrared, visible, ultraviolet, X-rays, gamma, with frequency rising all the way."],
  ],
  "space": [
    ["What causes day and night?", ["The Earth spinning on its axis", "The Earth orbiting the Sun", "The Moon blocking the Sun", "The Sun moving around the Earth"], "The Earth turns once every 24 hours, so each place faces towards and then away from the Sun."],
    ["What causes the seasons?", ["The tilt of the Earth's axis", "The Earth's distance from the Sun", "The Moon's orbit", "Sunspots"], "The hemisphere tilted towards the Sun gets more direct sunlight and longer days. Distance changes very little."],
    ["What keeps a planet in orbit around the Sun?", ["Gravity", "Magnetism", "Friction", "Air pressure"], "Gravity pulls the planet towards the Sun, continually bending its path into an orbit."],
  ],
  "momentum": [
    ["What is the momentum of a 2 kg trolley moving at 3 m/s?", ["6 kg m/s", "1.5 kg m/s", "5 kg m/s", "9 kg m/s"], "p = mv = 2 × 3 = 6 kg m/s."],
    ["In a collision with no external forces, total momentum…", ["Stays the same", "Is always lost", "Always doubles", "Turns into energy"], "Momentum is conserved in every collision, whether elastic or inelastic."],
    ["In a perfectly inelastic collision the objects…", ["Stick together", "Bounce apart with no loss of kinetic energy", "Stop dead", "Swap masses"], "They move off together. Momentum is conserved but some kinetic energy is transferred to other stores."],
  ],
  "radioactivity": [
    ["Which type of radiation is stopped by a sheet of paper?", ["Alpha", "Beta", "Gamma", "X-rays"], "Alpha is the most ionising and the least penetrating. Beta needs a few millimetres of aluminium; gamma needs thick lead."],
    ["Half-life is the time taken for…", ["Half of the unstable nuclei to decay", "All of the nuclei to decay", "The sample to become safe", "One nucleus to decay"], "After one half-life the activity has halved; after two it has quartered."],
    ["A beta particle is…", ["A fast electron from the nucleus", "A helium nucleus", "An electromagnetic wave", "A neutron"], "In beta decay a neutron turns into a proton and emits an electron."],
  ],
  "pressure": [
    ["A gas in a sealed, rigid container is heated. The pressure…", ["Increases", "Decreases", "Stays the same", "Drops to zero"], "Faster particles hit the walls harder and more often."],
    ["A block has mass 600 g and volume 200 cm³. What is its density?", ["3 g/cm³", "0.33 g/cm³", "120 000 g/cm³", "800 g/cm³"], "Density = mass ÷ volume = 600 ÷ 200 = 3 g/cm³."],
    ["Gas pressure is caused by…", ["Particles colliding with the container walls", "Particles sticking together", "Gravity pulling the gas down", "Particles expanding"], "Each collision gives a tiny push; billions of them every second add up to a steady pressure."],
  ],
  "elasticity": [
    ["A spring has spring constant 50 N/m. What force stretches it by 0.2 m?", ["10 N", "250 N", "0.004 N", "50.2 N"], "Hooke's law: F = ke = 50 × 0.2 = 10 N."],
    ["Beyond the limit of proportionality, a spring's extension is…", ["No longer proportional to the force", "Zero", "Exactly doubled", "Negative"], "The force–extension graph stops being a straight line, and past the elastic limit the spring stays stretched."],
    ["Elastic deformation means the object…", ["Returns to its original shape when the force is removed", "Stays permanently stretched", "Snaps", "Melts"], "A permanent change of shape is called plastic (inelastic) deformation."],
  ],
  "moments": [
    ["A 20 N force acts 0.5 m from a pivot. What is its moment?", ["10 N m", "40 N m", "20.5 N m", "0.025 N m"], "Moment = force × perpendicular distance from the pivot = 20 × 0.5."],
    ["A seesaw is balanced when…", ["Total clockwise moment = total anticlockwise moment", "The weights on each side are equal", "The distances on each side are equal", "There is no force on it"], "The principle of moments. A lighter person can balance a heavier one by sitting further out."],
    ["Why does a long spanner undo a tight nut more easily?", ["The same force gives a bigger moment", "It is heavier", "It reduces friction on the nut", "It makes the nut smaller"], "Moment = force × distance, so a longer handle multiplies the turning effect."],
  ],
  "thermal-energy": [
    ["How much energy heats 2 kg of water by 10 °C? (c = 4200 J/kg °C)", ["84 000 J", "8400 J", "420 J", "840 000 J"], "E = mcΔθ = 2 × 4200 × 10 = 84 000 J."],
    ["While ice is melting at 0 °C and still being heated, its temperature…", ["Stays constant", "Rises steadily", "Falls", "Jumps to 100 °C"], "The energy goes into breaking the bonds between particles (latent heat), not into raising temperature."],
    ["Specific heat capacity is the energy needed to…", ["Raise the temperature of 1 kg by 1 °C", "Melt 1 kg of a substance", "Boil 1 kg of a substance", "Heat any object to 100 °C"], "Water's is high, which is why it warms slowly and stores a lot of energy."],
  ],
  "dynamics": [
    ["A block rests on a slope at angle θ. The component of its weight acting down the slope is…", ["mg sin θ", "mg cos θ", "mg tan θ", "mg"], "Resolving weight: mg sin θ along the slope and mg cos θ into the slope."],
    ["An object moves in a circle at constant speed. Its acceleration points…", ["Towards the centre of the circle", "Along the direction of motion", "Away from the centre", "Nowhere — it is zero"], "The velocity keeps changing direction, which needs a centripetal force towards the centre."],
    ["Newton's third law pairs of forces…", ["Act on different objects", "Act on the same object", "Always cancel out", "Are different types of force"], "If A pushes B, B pushes A with an equal and opposite force of the same type. They cannot cancel because they act on different bodies."],
  ],
  "impulse": [
    ["Impulse is equal to…", ["The change in momentum", "The change in kinetic energy", "Force ÷ time", "Mass × acceleration"], "Impulse = FΔt = Δ(mv)."],
    ["Why do crumple zones reduce injury in a crash?", ["They increase the collision time, so the force is smaller", "They reduce the change in momentum", "They make the car lighter", "They speed the car up"], "The momentum change is fixed, so spreading it over a longer time means a smaller force."],
    ["A 0.5 kg ball's velocity changes by 8 m/s. What impulse acted on it?", ["4 N s", "16 N s", "8.5 N s", "0.0625 N s"], "Impulse = mΔv = 0.5 × 8 = 4 N s."],
  ],
  "work-power": [
    ["How much work is done pushing with 50 N over 4 m?", ["200 J", "12.5 J", "54 J", "46 J"], "W = Fd = 50 × 4 = 200 J."],
    ["A motor does 600 J of work in 20 s. What is its power?", ["30 W", "12 000 W", "620 W", "0.033 W"], "P = W ÷ t = 600 ÷ 20 = 30 W."],
    ["How much gravitational potential energy does a 50 kg crate gain when lifted 1.5 m? (g = 9.8 N/kg)", ["735 J", "75 J", "327 J", "7350 J"], "ΔEp = mgh = 50 × 9.8 × 1.5 = 735 J."],
  ],
  "circuit-analysis": [
    ["A cell has EMF 6.0 V and internal resistance 1 Ω. It drives 2 A. What is the terminal p.d.?", ["4.0 V", "6.0 V", "8.0 V", "3.0 V"], "V = ε − Ir = 6.0 − (2 × 1) = 4.0 V. The ‘lost volts’ are dropped inside the cell."],
    ["Kirchhoff's first law says that at a junction…", ["Total current in = total current out", "Voltages add up to zero", "Resistance is constant", "Power is conserved"], "It is conservation of charge."],
    ["A potential divider has two equal resistors across 12 V. What is the voltage across one of them?", ["6 V", "12 V", "3 V", "24 V"], "The supply voltage is shared in the ratio of the resistances; equal resistors take half each."],
  ],
  "waves-radiation": [
    ["Bright fringes in Young's double-slit experiment appear where the path difference is…", ["A whole number of wavelengths", "Half a wavelength", "A quarter of a wavelength", "Zero only"], "Waves arrive in phase and interfere constructively. Odd half-wavelengths give dark fringes."],
    ["In the photoelectric effect, no electrons are emitted below the threshold frequency because…", ["Each photon has too little energy", "The light is not bright enough", "The metal is too cold", "The electrons are too heavy"], "One photon gives its energy (E = hf) to one electron. If hf is less than the work function, no electron escapes, however bright the light."],
    ["Which observation is evidence that light behaves as a wave?", ["Interference and diffraction", "The photoelectric effect", "Line emission spectra", "Radioactive decay"], "Only waves superpose to give interference patterns. The photoelectric effect is evidence for particle (photon) behaviour."],
  ],
  "dynamic-universe": [
    ["To a stationary observer, a clock moving at close to the speed of light…", ["Runs slow", "Runs fast", "Runs normally", "Stops"], "Time dilation: the moving clock's ticks are stretched by the Lorentz factor γ."],
    ["Light from distant galaxies is redshifted. This shows they are…", ["Moving away from us", "Moving towards us", "Hotter than nearby galaxies", "Smaller than nearby galaxies"], "The wavelength is stretched as the source recedes, evidence that the universe is expanding."],
    ["Hubble's law says a galaxy's recession speed is…", ["Proportional to its distance", "The same for every galaxy", "Proportional to its mass", "Inversely proportional to its distance"], "v = H₀d. The further away a galaxy is, the faster it is receding."],
  ],
  "shm": [
    ["In simple harmonic motion the acceleration is…", ["Proportional to displacement and directed towards equilibrium", "Constant", "Proportional to velocity", "Always zero"], "a = −ω²x. The minus sign means the acceleration always points back to the centre."],
    ["Where in an oscillation is the speed greatest?", ["At the equilibrium position", "At maximum displacement", "Halfway out", "It is the same everywhere"], "All the energy is kinetic as the mass passes through the centre. At the extremes it is momentarily at rest."],
    ["The mass on a mass–spring oscillator is made four times bigger. The period…", ["Doubles", "Quadruples", "Halves", "Stays the same"], "T = 2π√(m/k), so the period scales with the square root of the mass."],
  ],
  "capacitors": [
    ["A 100 µF capacitor is charged to 10 V. How much charge does it store?", ["1.0 mC", "10 C", "0.1 µC", "1000 C"], "Q = CV = 100 × 10⁻⁶ × 10 = 1.0 × 10⁻³ C."],
    ["After one time constant (RC), a discharging capacitor's voltage has fallen to about…", ["37% of its starting value", "50% of its starting value", "63% of its starting value", "Zero"], "V = V₀e^(−t/RC). At t = RC that is V₀/e, about 0.37 V₀."],
    ["The energy stored in a capacitor is…", ["½CV²", "CV", "½CV", "C/V"], "E = ½QV = ½CV². It is the area under the charge–voltage graph."],
  ],
  "fields": [
    ["How does gravitational field strength change with distance r from the centre of a planet?", ["It is proportional to 1/r²", "It is proportional to 1/r", "It is constant", "It is proportional to r²"], "g = GM/r². Doubling the distance quarters the field strength."],
    ["One key difference between gravitational and electric fields is that…", ["Gravity only attracts; electric forces can attract or repel", "Gravity does not obey an inverse-square law", "Electric fields do not act at a distance", "Gravity acts only on charged objects"], "There is only one kind of mass but two kinds of charge."],
    ["A charged particle moves at right angles to a uniform magnetic field. Its path is…", ["A circle", "A straight line", "A parabola", "A zig-zag"], "The magnetic force is always perpendicular to the velocity, so it acts as a centripetal force."],
  ],
  "thermal-physics": [
    ["At constant temperature, the volume of a fixed mass of gas is halved. Its pressure…", ["Doubles", "Halves", "Stays the same", "Quadruples"], "Boyle's law: pV is constant at constant temperature."],
    ["In kinetic theory, the absolute temperature of a gas is proportional to…", ["The average kinetic energy of its molecules", "The number of molecules", "The volume of each molecule", "The pressure only"], "Mean kinetic energy = (3/2)kT."],
    ["What is absolute zero on the Celsius scale?", ["−273 °C", "0 °C", "−100 °C", "273 °C"], "0 K = −273.15 °C, where an ideal gas would exert zero pressure."],
  ],
  "nuclear-particle": [
    ["Which quarks make up a proton?", ["Two up and one down", "One up and two down", "Three up", "An up and an anti-down"], "uud gives a charge of +2/3 + 2/3 − 1/3 = +1. The neutron is udd."],
    ["Which nucleus has the highest binding energy per nucleon?", ["Iron-56", "Hydrogen-2", "Uranium-235", "Helium-4"], "Nuclei near iron are the most stable. Fusion of lighter nuclei and fission of heavier ones both move towards that peak and release energy."],
    ["An electron is an example of a…", ["Lepton", "Baryon", "Meson", "Quark"], "Leptons are fundamental and do not feel the strong force. Baryons and mesons are made of quarks."],
  ],
  "quantum": [
    ["An electron falls from a higher to a lower energy level in an atom. The atom…", ["Emits a photon with energy equal to the gap", "Absorbs a photon", "Emits an electron", "Loses a proton"], "hf = E₂ − E₁, which is why line spectra have sharp, fixed wavelengths."],
    ["Electron diffraction through graphite is evidence that…", ["Particles can behave as waves", "Light is made of particles", "Electrons have no mass", "Graphite is magnetic"], "Diffraction is a wave property. The de Broglie wavelength is λ = h/p."],
    ["If an electron's momentum is doubled, its de Broglie wavelength…", ["Halves", "Doubles", "Stays the same", "Quadruples"], "λ = h/p, so wavelength is inversely proportional to momentum."],
  ],
  "astrophysics": [
    ["Wien's law: a hotter star has its peak emission at…", ["A shorter wavelength", "A longer wavelength", "The same wavelength", "No particular wavelength"], "λmax × T is constant, so hot stars look blue-white and cool stars look red."],
    ["On the Hertzsprung–Russell diagram, most stars lie on the…", ["Main sequence", "White dwarf region", "Red giant branch", "Supergiant branch"], "Stars spend most of their lives fusing hydrogen in the core, which places them on the main sequence."],
    ["What will a star like the Sun eventually become?", ["A white dwarf", "A black hole", "A neutron star", "A supernova remnant"], "Only stars several times more massive than the Sun end in a supernova that leaves a neutron star or black hole."],
  ],
  "rotation": [
    ["A solid cylinder and a hoop of the same mass and radius roll down a slope. Which arrives first?", ["The solid cylinder", "The hoop", "They tie", "It depends on the mass"], "The hoop's mass is all at the rim, so its moment of inertia is larger and more of its energy goes into rotation."],
    ["A spinning skater pulls her arms in. Her angular velocity increases because…", ["Angular momentum is conserved and her moment of inertia falls", "A torque from the ice speeds her up", "Her mass decreases", "Her kinetic energy is conserved"], "L = Iω stays constant with no external torque, so a smaller I means a larger ω."],
    ["What is the rotational equivalent of F = ma?", ["τ = Iα", "L = Iω", "E = ½Iω²", "ω = v/r"], "Torque = moment of inertia × angular acceleration."],
  ],
});
