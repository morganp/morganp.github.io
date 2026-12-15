// Quick-check question bank — EARTH SCIENCE. Format: id -> [ [question, [CORRECT, wrong, wrong, wrong], why], ... ]
// The correct answer is always FIRST here; <quick-check> shuffles the options on screen.
window.LSA_CHECKS = Object.assign(window.LSA_CHECKS || {}, {
  "rocks-soil": [
    ["Which family of rock forms when melted rock cools and hardens?", ["Igneous", "Sedimentary", "Metamorphic", "Fossil"], "Granite and basalt are igneous. The name comes from the Latin for fire."],
    ["In which type of rock are you most likely to find fossils?", ["Sedimentary", "Igneous", "Metamorphic", "All equally"], "Sedimentary rock builds up in layers that can bury and preserve remains. Heat would destroy them in the other two."],
    ["Soil is made of…", ["Tiny bits of rock mixed with dead plants and animals, air and water", "Only crushed rock", "Only dead leaves", "Melted rock"], "The dark, rich top layer has the most rotted-down material (humus)."],
  ],
  "weather": [
    ["Why do we have seasons?", ["The Earth's axis is tilted", "The Earth moves closer to the Sun in summer", "The Sun gets hotter in summer", "The Moon blocks the Sun in winter"], "When your half of the Earth is tilted towards the Sun, sunlight is more direct and days are longer."],
    ["When it is summer in the UK, in Australia it is…", ["Winter", "Summer", "Spring", "Autumn"], "The two hemispheres are tilted opposite ways, so their seasons are opposite."],
    ["Why does direct, overhead sunlight warm the ground more than slanted sunlight?", ["The same energy is concentrated on a smaller area", "It travels faster", "It is a different colour", "It comes from a nearer Sun"], "Slanted light is spread over more ground, so each patch gets less energy."],
  ],
  "rock-cycle": [
    ["Sedimentary rock is changed into metamorphic rock by…", ["Heat and pressure", "Melting and cooling", "Weathering and erosion", "Freezing"], "The rock is altered without melting. If it melts, it becomes magma and will form igneous rock."],
    ["Weathering is…", ["The breaking down of rock into smaller pieces", "The movement of rock pieces by rivers", "Rock melting underground", "Layers being squashed together"], "Carrying the pieces away is erosion and transport; dropping them is deposition."],
    ["Magma that cools slowly deep underground forms rock with…", ["Large crystals", "Small crystals", "No crystals", "Layers of fossils"], "Slow cooling gives crystals time to grow, as in granite. Fast cooling at the surface gives small crystals, as in basalt."],
  ],
  "weather-climate": [
    ["What is the difference between weather and climate?", ["Weather is day to day; climate is the average over many years", "Weather is hot; climate is cold", "They mean the same thing", "Climate changes hourly; weather takes decades"], "Climate is usually described from at least 30 years of weather records."],
    ["In the water cycle, water vapour cooling to form cloud droplets is called…", ["Condensation", "Evaporation", "Precipitation", "Transpiration"], "Evaporation lifts water into the air; precipitation returns it as rain, snow or hail."],
    ["Why is it hotter at the equator than at the poles?", ["Sunlight hits the equator more directly", "The equator is closer to the Sun", "The poles have more clouds", "There is more land at the equator"], "At the poles the same sunlight is spread over a much larger area."],
  ],
  "earths-structure": [
    ["Which layer of the Earth is liquid?", ["The outer core", "The inner core", "The crust", "The whole mantle"], "The outer core is molten iron and nickel. The inner core is even hotter but solid because of the enormous pressure."],
    ["Which is the thinnest layer of the Earth?", ["The crust", "The mantle", "The outer core", "The inner core"], "Compared with the whole planet it is thinner than the skin on an apple."],
    ["What is the Earth's core mostly made of?", ["Iron and nickel", "Granite", "Water", "Carbon"], "The moving liquid iron in the outer core generates the Earth's magnetic field."],
  ],
  "plate-tectonics": [
    ["At which type of plate boundary do plates slide past each other?", ["Conservative (transform)", "Constructive (divergent)", "Destructive (convergent)", "Collision"], "Crust is neither made nor destroyed, but the plates stick and then jolt, causing earthquakes."],
    ["Why are most volcanoes and earthquakes found in narrow belts?", ["They happen along plate boundaries", "They follow the equator", "They only occur on islands", "They follow major rivers"], "The Pacific ‘Ring of Fire’ traces the edge of the Pacific plate."],
    ["At a constructive plate boundary…", ["Plates move apart and new crust forms", "One plate sinks under another", "Plates slide sideways", "Mountains are folded up"], "Magma rises into the gap, as at the Mid-Atlantic Ridge."],
  ],
  "rock-cycle-detail": [
    ["The principle of superposition says that in undisturbed layers of rock…", ["The oldest layer is at the bottom", "The oldest layer is at the top", "All layers are the same age", "The thickest layer is the oldest"], "Each new layer is laid down on top of the ones already there."],
    ["An igneous intrusion cuts across several sedimentary layers. The intrusion is…", ["Younger than the layers it cuts", "Older than the layers it cuts", "The same age as them", "Impossible to date"], "Cross-cutting relationships: a feature must be younger than whatever it cuts through."],
    ["After two half-lives, what fraction of a radioactive parent isotope remains?", ["1/4", "1/2", "1/8", "None"], "One half-life leaves a half; the next halves that again."],
  ],
  "geological-time": [
    ["If Earth's 4.6-billion-year history were squeezed into one calendar year, modern humans would appear…", ["In the last minutes of 31 December", "In January", "In June", "In early December"], "Homo sapiens has existed for roughly 300 000 years, a tiny sliver of deep time."],
    ["Radiometric dating works because radioactive decay…", ["Happens at a constant, known rate", "Speeds up with temperature", "Stops when rock forms", "Depends on the size of the rock"], "The ratio of parent to daughter isotope therefore acts as a clock."],
    ["Why is carbon-14 no use for dating dinosaur fossils?", ["Its half-life is far too short", "Dinosaurs contained no carbon", "It only works on rock", "Its half-life is too long"], "With a half-life of about 5 700 years, almost none is left after 50 000 years. Uranium or potassium isotopes are used instead."],
  ],
  "weather-systems": [
    ["Air moves from…", ["High pressure to low pressure", "Low pressure to high pressure", "Cold places to hot places only", "Wet places to dry places"], "Wind is this movement, deflected by the Earth's rotation (the Coriolis effect)."],
    ["Why are many deserts found near 30° north and south?", ["Dry air sinks there in the Hadley cell", "They are furthest from the sea", "The Sun is always overhead there", "The winds are strongest there"], "Sinking air warms and dries, so clouds rarely form."],
    ["A low-pressure system (depression) usually brings…", ["Cloud, wind and rain", "Clear skies and calm weather", "Heatwaves only", "No wind"], "Air rises in a low, cools, and its water vapour condenses. High pressure brings settled weather."],
  ],
  "plate-tectonics-detail": [
    ["S-waves do not travel through the outer core. This is evidence that the outer core is…", ["Liquid", "Solid", "Hollow", "Made of granite"], "S-waves are shear waves and cannot pass through a liquid, which creates the S-wave shadow zone."],
    ["How many seismic stations are needed to locate an epicentre by triangulation?", ["At least three", "One", "Two", "Ten"], "Each station gives a distance, which is a circle on the map. Three circles meet at one point."],
    ["The time gap between P-wave and S-wave arrivals tells you…", ["How far away the earthquake was", "The earthquake's magnitude", "How deep the ocean is", "The type of plate boundary"], "P-waves travel faster, so the further the waves travel, the bigger the gap."],
  ],
  "climate-science": [
    ["If the Earth's albedo increases, the planet…", ["Reflects more sunlight and cools", "Absorbs more sunlight and warms", "Stays the same temperature", "Loses its atmosphere"], "Albedo is the fraction of sunlight reflected. Ice and cloud have a high albedo."],
    ["The ice–albedo feedback is a positive feedback because…", ["Melting ice exposes darker surfaces, which absorb more heat and melt more ice", "Melting ice cools the ocean", "Ice always reflects all sunlight", "It returns the climate to where it started"], "A positive feedback amplifies the original change. It does not mean ‘good’."],
    ["The annual zig-zag in the Mauna Loa CO₂ record is caused by…", ["Seasonal plant growth in the northern hemisphere", "Volcanic eruptions each year", "Errors in the instrument", "The tides"], "Plants take up carbon dioxide in spring and summer and release it as they decay in autumn and winter. The long-term rise is from human emissions."],
  ],
});
