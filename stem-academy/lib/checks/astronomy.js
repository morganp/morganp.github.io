// Quick-check question bank — ASTRONOMY. Format: id -> [ [question, [CORRECT, wrong, wrong, wrong], why], ... ]
// The correct answer is always FIRST here; <quick-check> shuffles the options on screen.
window.LSA_CHECKS = Object.assign(window.LSA_CHECKS || {}, {
  "solar-system": [
    ["Which is the largest planet in the Solar System?", ["Jupiter", "Saturn", "Earth", "The Sun"], "Jupiter is so big that all the other planets would fit inside it. The Sun is a star, not a planet."],
    ["Which planet is closest to the Sun?", ["Mercury", "Venus", "Earth", "Mars"], "The order is Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune."],
    ["What is the Sun?", ["A star", "A planet", "A moon", "A comet"], "It is our nearest star, a huge ball of hot gas that gives out its own light."],
  ],
  "day-night": [
    ["Why do we have day and night?", ["The Earth spins on its axis", "The Sun goes round the Earth", "The Moon covers the Sun each night", "Clouds block the Sun"], "The side of the Earth facing the Sun has day. One full spin takes 24 hours."],
    ["Why does the Moon seem to change shape through the month?", ["We see different amounts of its sunlit half", "The Earth's shadow covers it", "It really shrinks and grows", "Clouds hide part of it"], "Half the Moon is always lit by the Sun. As it orbits us, we see more or less of that lit half."],
    ["A solar eclipse happens when…", ["The Moon passes between the Sun and the Earth", "The Earth passes between the Sun and the Moon", "The Sun moves behind the Moon's orbit", "Two planets line up"], "The Moon's shadow falls on the Earth. When the Earth is in the middle, it is a lunar eclipse."],
  ],
  "scale-orbits": [
    ["Planets further from the Sun…", ["Orbit more slowly and take longer to go round", "Orbit faster", "All take one year", "Do not orbit at all"], "The Sun's gravity is weaker further out, and the path is much longer. Neptune takes about 165 Earth years."],
    ["One astronomical unit (AU) is the average distance from…", ["The Earth to the Sun", "The Earth to the Moon", "The Sun to Neptune", "The Sun to the nearest star"], "It is about 150 million kilometres."],
    ["What keeps the planets in their orbits?", ["The Sun's gravity", "The solar wind", "Magnetism", "Their own engines"], "Gravity pulls each planet towards the Sun while its sideways speed carries it round."],
  ],
  "stars": [
    ["Which colour of star is the hottest?", ["Blue", "Red", "Yellow", "Orange"], "It is the opposite of taps: red stars are the coolest and blue-white stars the hottest."],
    ["A constellation is…", ["A pattern of stars seen from Earth", "A group of planets", "A type of galaxy", "A star that has exploded"], "The stars in a constellation only look close together; they can be at very different distances."],
    ["When we look at a distant star, we see it…", ["As it was when the light left it", "As it is right now", "As it will be in the future", "Upside down"], "Light takes time to travel. Even sunlight is about 8 minutes old when it reaches us."],
  ],
  "the-universe": [
    ["About how old is the universe?", ["13.8 billion years", "4.6 billion years", "13.8 million years", "6 000 years"], "4.6 billion years is the age of the Earth and the Solar System."],
    ["Light from distant galaxies is redshifted. This tells us…", ["The universe is expanding", "The galaxies are cooling down", "The galaxies are made of red stars", "The universe is shrinking"], "The galaxies are moving away from us, stretching the light to longer wavelengths."],
    ["The Milky Way is a…", ["Spiral galaxy", "Elliptical galaxy", "Irregular galaxy", "Solar system"], "The Sun sits in one of its spiral arms, roughly halfway out from the centre."],
  ],
});
