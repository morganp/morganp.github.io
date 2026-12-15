// Quick-check question bank — ENGINEERING. Format: id -> [ [question, [CORRECT, wrong, wrong, wrong], why], ... ]
// The correct answer is always FIRST here; <quick-check> shuffles the options on screen.
window.LSA_CHECKS = Object.assign(window.LSA_CHECKS || {}, {
  "design-process": [
    ["Why do engineers test a prototype?", ["To find problems and improve the design", "To prove it is already perfect", "Because testing is the last step", "To make it look nicer"], "Design is a cycle: test, find a flaw, go back and fix it, test again."],
    ["A design specification is…", ["A list of what the product must do", "The finished product", "A drawing of the factory", "The price tag"], "Every idea and every test is judged against the specification."],
    ["The design process is described as iterative. That means…", ["You repeat stages, improving each time", "You do each stage once, in order", "You skip the testing", "You only draw ideas"], "Version 1 is rarely right. Each loop round the cycle fixes what the last test revealed."],
  ],
  "mechanisms-gears": [
    ["A 10-tooth driver gear turns a 30-tooth driven gear. The driven gear turns…", ["Three times slower, with more turning force", "Three times faster", "At the same speed", "Three times slower, with less turning force"], "Gear ratio = driven ÷ driver = 30 ÷ 10 = 3. Speed goes down, torque goes up."],
    ["Two gears that mesh directly turn…", ["In opposite directions", "In the same direction", "At right angles", "Only one of them turns"], "An idler gear between them makes the first and last turn the same way."],
    ["Which type of motion goes backwards and forwards in a straight line?", ["Reciprocating", "Rotary", "Oscillating", "Linear"], "Linear is one way in a straight line, rotary is round and round, oscillating swings in an arc."],
  ],
  "structures-forces": [
    ["Which shape makes a frame rigid?", ["A triangle", "A square", "A pentagon", "A hexagon"], "A triangle cannot change shape without changing the length of a side, which is why trusses are built from triangles."],
    ["A member that is being stretched is in…", ["Tension", "Compression", "Shear", "Torsion"], "Compression squashes, tension stretches."],
    ["Moment = …", ["Force × perpendicular distance from the pivot", "Force ÷ distance", "Mass × speed", "Force × time"], "It is the turning effect of a force, measured in newton metres."],
  ],
  "electronic-systems": [
    ["In a night-light, which part is the input?", ["The light sensor (LDR)", "The lamp", "The battery", "The wires"], "Systems are input → process → output. The sensor detects, the logic decides, the lamp acts."],
    ["The output of an AND gate is 1 only when…", ["Both inputs are 1", "Either input is 1", "Both inputs are 0", "The inputs are different"], "An OR gate gives 1 when at least one input is 1."],
    ["A NOT gate…", ["Inverts its input", "Adds its two inputs", "Stores a value", "Amplifies the signal"], "A 1 in gives a 0 out, and a 0 in gives a 1 out."],
  ],
  "engineering-materials": [
    ["Why is copper chosen for electrical wires?", ["It is a good conductor and is ductile", "It is the strongest metal", "It is an insulator", "It is the lightest metal"], "Ductile means it can be drawn out into a wire."],
    ["An alloy is…", ["A mixture of a metal with other elements", "A pure metal", "A type of plastic", "A ceramic"], "Steel is iron with a little carbon; brass is copper and zinc. Alloying changes the properties."],
    ["Which process shapes a plastic by forcing molten plastic into a mould?", ["Injection moulding", "Casting in sand", "Turning on a lathe", "Welding"], "It is fast and cheap per part, which suits mass production."],
  ],
  "engineering-drawing": [
    ["Which three views does an orthographic drawing usually show?", ["Front, side and plan", "Top, bottom and inside", "Left, right and back", "One 3D view from three angles"], "Each is a flat, straight-on view, lined up with the others."],
    ["A dashed line on an engineering drawing shows…", ["A hidden edge", "A centre line", "A dimension", "A cut surface"], "Centre lines use a long-dash, short-dash pattern."],
    ["An isometric drawing is…", ["A 3D view drawn with lines at 30° to the horizontal", "A flat front view", "A cross-section", "A freehand sketch with no scale"], "It shows three faces at once without perspective."],
  ],
  "systems-control": [
    ["What does a closed-loop system have that an open-loop system lacks?", ["Feedback", "An input", "An output", "A power supply"], "A sensor measures the output and feeds it back so the system can correct itself."],
    ["A room thermostat switches the heater off when the room reaches the set temperature. This is…", ["Negative feedback", "Positive feedback", "Open-loop control", "No control"], "The response opposes the change, holding the temperature near the set point."],
    ["Which of these is an open-loop system?", ["A toaster on a timer", "A thermostat-controlled heater", "Cruise control in a car", "A fridge"], "The timer runs regardless of how brown the toast is; nothing measures the result."],
  ],
  "statics-dynamics": [
    ["A 6 m simply supported beam carries a 12 kN load at its centre. What is each support reaction?", ["6 kN", "12 kN", "3 kN", "24 kN"], "By symmetry the load is shared equally, and the reactions must add up to 12 kN."],
    ["For a body to be in static equilibrium…", ["The resultant force and the resultant moment are both zero", "Only the resultant force is zero", "It must have no weight", "It must be moving at constant speed"], "No net force means no linear acceleration; no net moment means no rotation."],
    ["For a point load on a simply supported beam, the bending moment is greatest…", ["Under the load", "At the supports", "Halfway between the load and a support", "It is the same everywhere"], "The bending moment is zero at the simple supports and peaks beneath the load."],
  ],
  "materials-science": [
    ["Stress is…", ["Force ÷ cross-sectional area", "Extension ÷ original length", "Force × extension", "Mass ÷ volume"], "Extension ÷ original length is strain."],
    ["Young's modulus measures a material's…", ["Stiffness", "Strength", "Toughness", "Hardness"], "It is stress ÷ strain in the elastic region: the gradient of the straight part of the graph."],
    ["Beyond the yield point, a material…", ["Deforms permanently (plastically)", "Springs back fully", "Breaks at once", "Becomes a liquid"], "Before yield the deformation is elastic and fully recoverable."],
  ],
  "thermo-fluids": [
    ["A heat engine runs between 600 K and 300 K. What is its maximum (Carnot) efficiency?", ["50%", "100%", "25%", "200%"], "η = 1 − Tc ÷ Th = 1 − 300 ÷ 600 = 0.5. Temperatures must be in kelvin."],
    ["Water flows from a wide pipe into a narrow section. Its speed…", ["Increases", "Decreases", "Stays the same", "Drops to zero"], "Continuity: A₁v₁ = A₂v₂, so a smaller area means a higher speed."],
    ["According to Bernoulli, where the fluid moves faster its pressure is…", ["Lower", "Higher", "Unchanged", "Zero"], "Energy is conserved along the flow, so a gain in kinetic energy comes with a fall in pressure."],
  ],
  "microcontrollers": [
    ["What does an ADC do?", ["Converts an analogue voltage into a number", "Converts a number into a voltage", "Amplifies a current", "Stores the program"], "It lets a microcontroller read a sensor. A 10-bit ADC gives values from 0 to 1023."],
    ["With PWM, the average power delivered is controlled by the…", ["Duty cycle", "Supply voltage", "Clock speed", "Number of pins"], "The pin is only ever fully on or fully off; the fraction of time it is on sets the average."],
    ["Why is a transistor used between a microcontroller pin and a motor?", ["The pin cannot supply enough current", "To slow the motor down", "To convert analogue to digital", "To store energy"], "A small pin current switches a much larger current from the supply."],
  ],
  "cad-cam": [
    ["What does CNC stand for?", ["Computer numerical control", "Central numbering code", "Computer network connection", "Controlled natural cutting"], "The machine follows coordinates in a program, often written in G-code."],
    ["Injection moulding is cheaper per part than CNC machining…", ["At high production quantities", "For a single prototype", "Always", "Never"], "The mould is expensive, but that cost is shared across every part made."],
    ["Which scale of production suits a custom racing-car part?", ["One-off", "Batch", "Mass", "Continuous"], "One-off (bespoke) production makes a single item to order."],
  ],
  "mechanical-engineering": [
    ["A gearbox reduces speed by a factor of 4. Ignoring losses, the torque is…", ["Multiplied by 4", "Divided by 4", "Unchanged", "Multiplied by 16"], "Power = torque × angular speed stays the same, so torque rises as speed falls."],
    ["For a DC motor, maximum power output occurs at about…", ["Half the no-load speed", "Zero speed (stall)", "The no-load speed", "A quarter of the stall torque"], "At stall there is torque but no speed; at no load there is speed but no torque. The product peaks in the middle."],
    ["In a compound gear train, the overall ratio is…", ["The product of the stage ratios", "The sum of the stage ratios", "The largest stage ratio", "The difference of the stage ratios"], "Two 3 : 1 stages give 9 : 1."],
  ],
  "electrical-electronic": [
    ["An inverting amplifier has Rf = 100 kΩ and Rin = 10 kΩ. What is its gain?", ["−10", "+10", "−11", "+11"], "Gain = −Rf ÷ Rin. The minus sign means the output is inverted."],
    ["The output of an op-amp cannot go beyond…", ["Its supply rails", "1 volt", "The input voltage", "Zero"], "Ask for more and the output clips (saturates) just inside the supply voltages."],
    ["A comparator's output is…", ["High or low, depending on which input is larger", "The sum of the inputs", "Always zero", "A sine wave"], "With no feedback the huge gain drives the output straight to one rail or the other."],
  ],
  "control-systems": [
    ["In a PID controller, raising the proportional gain too far causes…", ["Overshoot and oscillation", "A slower response", "Steady-state error to grow", "No change"], "The controller pushes so hard that the output shoots past the target."],
    ["The integral term is there to…", ["Remove steady-state error", "Reduce overshoot", "Filter out noise", "Predict the future error"], "It keeps adding up any error that persists until the output reaches the set point."],
    ["The derivative term responds to…", ["The rate of change of the error", "The size of the error", "The accumulated error", "The set point only"], "It acts as a damper, reducing overshoot."],
  ],
  "materials-engineering": [
    ["The rule of mixtures estimates a composite's stiffness from…", ["The stiffness and volume fraction of each component", "The mass of the fibres only", "The colour of the matrix", "The length of the part"], "E = Vf·Ef + Vm·Em along the fibre direction."],
    ["Why use carbon fibre instead of steel in a racing bike frame?", ["It has a higher stiffness for its weight", "It is cheaper", "It is denser", "It is easier to weld"], "Specific stiffness (stiffness ÷ density) is what matters when weight counts."],
    ["A fibre composite is strongest…", ["Along the direction of the fibres", "Across the fibres", "Equally in all directions", "Only in compression"], "The fibres carry the load. Composites are anisotropic, so lay-ups use several directions."],
  ],
  "thermofluids": [
    ["A Reynolds number below about 2 000 in a pipe indicates…", ["Laminar flow", "Turbulent flow", "Supersonic flow", "No flow"], "Above about 4 000 the flow is turbulent, with a transition region in between."],
    ["The Reynolds number increases when…", ["The flow velocity increases", "The viscosity increases", "The pipe diameter decreases", "The density decreases"], "Re = ρvD ÷ μ."],
    ["In laminar pipe flow, the velocity profile is…", ["Parabolic: fastest at the centre", "Flat across the pipe", "Fastest at the walls", "Random"], "The fluid touching the wall is at rest (the no-slip condition)."],
  ],
});
