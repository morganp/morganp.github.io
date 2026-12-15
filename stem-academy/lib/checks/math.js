// Quick-check question bank — MATHS. Format: id -> [ [question, [CORRECT, wrong, wrong, wrong], why], ... ]
// The correct answer is always FIRST here; <quick-check> shuffles the options on screen.
window.LSA_CHECKS = Object.assign(window.LSA_CHECKS || {}, {
  "number-line": [
    ["Which number is exactly halfway between 0.2 and 0.3?", ["0.25", "0.5", "0.23", "0.205"], "Zoom in: 0.2 is 0.20 and 0.3 is 0.30, so halfway is 0.25. There is always another number in between."],
    ["Which is the largest?", ["−1", "−8", "−3", "−10"], "On the number line, numbers get bigger to the right. −1 is closest to zero, so it is the largest of these."],
    ["In the number 4 729, what is the value of the 7?", ["700", "7", "70", "7 000"], "The digits are worth 4 thousands, 7 hundreds, 2 tens and 9 ones."],
  ],
  "shapes-angles": [
    ["The three angles in any triangle add up to…", ["180°", "90°", "360°", "270°"], "However you drag the corners, the total stays 180°."],
    ["An angle of 120° is…", ["Obtuse", "Acute", "A right angle", "Reflex"], "Acute is less than 90°, obtuse is between 90° and 180°, reflex is more than 180°."],
    ["How many lines of symmetry does a square have?", ["4", "2", "1", "8"], "Two through the midpoints of opposite sides and two along the diagonals."],
  ],
  "data-graphs": [
    ["In a tally chart, a group of four strokes with a line through it stands for…", ["5", "4", "10", "1"], "The fifth stroke crosses the other four, making bundles of five that are quick to count."],
    ["A bar chart's vertical axis starts at 50 instead of 0. This can…", ["Make small differences look much bigger than they are", "Make the chart more accurate", "Change the data", "Make all the bars equal"], "Always check the scale. A cut-off axis is a common way graphs mislead."],
    ["In a bar chart, the height of each bar shows…", ["How many are in that category", "The order they were counted", "The name of the category", "The total of all the bars"], "Taller bar, bigger count. Read the value from the scale on the axis."],
  ],
  "fractions-percent": [
    ["What is 3/4 as a percentage?", ["75%", "34%", "43%", "0.75%"], "3 ÷ 4 = 0.75, and 0.75 × 100 = 75%."],
    ["What is 20% of 60?", ["12", "20", "3", "120"], "10% of 60 is 6, so 20% is 12."],
    ["A £40 jumper is reduced by 25%. What is the sale price?", ["£30", "£15", "£10", "£35"], "25% of 40 is 10, and 40 − 10 = 30. Or multiply by 0.75."],
  ],
  "algebra-basics": [
    ["Solve 3x + 2 = 14.", ["x = 4", "x = 12", "x = 5⅓", "x = 36"], "Take 2 from both sides (3x = 12), then divide both sides by 3."],
    ["The golden rule for solving an equation is…", ["Do the same thing to both sides", "Move every number to the right", "Always subtract first", "Change every sign"], "An equation is a balance. It only stays level if both sides get the same treatment."],
    ["A function machine does ‘× 2, then + 3’. What comes out when 5 goes in?", ["13", "16", "10", "11"], "5 × 2 = 10, then 10 + 3 = 13. Order matters."],
  ],
  "geometry-measure": [
    ["What is the area of a triangle with base 10 cm and height 6 cm?", ["30 cm²", "60 cm²", "16 cm²", "32 cm²"], "Area = ½ × base × height. A triangle is half a parallelogram."],
    ["Alternate angles between parallel lines are…", ["Equal", "Supplementary (add to 180°)", "Always 90°", "Unrelated"], "They make a Z shape. Co-interior angles (a C shape) are the ones that add to 180°."],
    ["With a fixed length of fence, which rectangle encloses the largest area?", ["A square", "A long thin rectangle", "They are all the same", "The widest one"], "With 24 m of fence a 6 × 6 square gives 36 m², more than any other rectangle."],
  ],
  "coordinates": [
    ["In y = 2x + 3, what is the gradient?", ["2", "3", "5", "x"], "In y = mx + c, m is the gradient and c is the y-intercept."],
    ["Which point lies on the line y = x + 1?", ["(2, 3)", "(3, 2)", "(1, 1)", "(0, 0)"], "Put x = 2 in: y = 2 + 1 = 3."],
    ["A line with a negative gradient…", ["Slopes downwards from left to right", "Slopes upwards from left to right", "Is horizontal", "Is vertical"], "As x increases, y decreases."],
  ],
  "probability": [
    ["What is the probability of rolling a 6 on a fair dice?", ["1/6", "1/2", "6", "1/36"], "One favourable outcome out of six equally likely ones."],
    ["Two dice are rolled. Which total is the most likely?", ["7", "12", "2", "6"], "Six of the 36 outcomes add up to 7, more than for any other total."],
    ["If the probability of rain is 0.3, the probability of no rain is…", ["0.7", "0.3", "1.3", "0"], "The probabilities of an event happening and not happening add up to 1."],
  ],
  "quadratics": [
    ["Factorise x² + 5x + 6.", ["(x + 2)(x + 3)", "(x + 1)(x + 6)", "(x + 5)(x + 1)", "(x − 2)(x − 3)"], "You need two numbers that multiply to 6 and add to 5: 2 and 3."],
    ["The roots of a quadratic are where its graph…", ["Crosses the x-axis", "Crosses the y-axis", "Has its turning point", "Is steepest"], "They are the solutions of y = 0."],
    ["In y = ax² + bx + c, if a is negative the parabola…", ["Opens downwards (∩ shape)", "Opens upwards (∪ shape)", "Is a straight line", "Shifts to the left"], "The sign of a decides which way the curve bends."],
  ],
  "trigonometry": [
    ["A right-angled triangle has shorter sides 3 cm and 4 cm. How long is the hypotenuse?", ["5 cm", "7 cm", "25 cm", "12 cm"], "3² + 4² = 9 + 16 = 25, and √25 = 5."],
    ["sin θ is equal to…", ["Opposite ÷ hypotenuse", "Adjacent ÷ hypotenuse", "Opposite ÷ adjacent", "Hypotenuse ÷ opposite"], "SOH CAH TOA."],
    ["You know the adjacent side and need the opposite side. Which ratio do you use?", ["tan", "sin", "cos", "None of them"], "TOA: tan θ = opposite ÷ adjacent."],
  ],
  "statistics": [
    ["One very large value is added to a data set. Which average changes the most?", ["The mean", "The median", "The mode", "They all change equally"], "The mean uses every value, so an outlier drags it. The median barely moves."],
    ["On a box plot, the length of the box shows the…", ["Interquartile range", "Full range", "Mean", "Mode"], "The box runs from the lower quartile to the upper quartile, the middle 50% of the data."],
    ["Points on a scatter graph slope downwards from left to right. This is…", ["Negative correlation", "Positive correlation", "No correlation", "Proof that one causes the other"], "As one variable increases the other decreases. Correlation alone never proves causation."],
  ],
  "ratio": [
    ["Share £40 in the ratio 3 : 5. How much is the larger share?", ["£25", "£15", "£24", "£8"], "8 parts in total, so one part is £5. Five parts is £25."],
    ["y is inversely proportional to x. When x doubles, y…", ["Halves", "Doubles", "Stays the same", "Squares"], "y = k/x, so the product xy stays constant."],
    ["A car travels 150 km in 2 hours. What is its average speed?", ["75 km/h", "300 km/h", "152 km/h", "37.5 km/h"], "Speed = distance ÷ time."],
  ],
  "seqineq": [
    ["What is the nth term of the sequence 5, 8, 11, 14, …?", ["3n + 2", "n + 3", "5n", "3n + 5"], "The difference is 3, so start from 3n (3, 6, 9, …) and add 2 to match."],
    ["Solve the pair x + y = 10 and x − y = 4.", ["x = 7, y = 3", "x = 6, y = 4", "x = 5, y = 5", "x = 3, y = 7"], "Adding the equations gives 2x = 14. On a graph, the solution is where the two lines cross."],
    ["On a number line, an open (hollow) circle at 3 means…", ["3 is not included", "3 is included", "Only 3 is allowed", "Numbers less than 3 only"], "Open circles are for < and >; filled circles are for ≤ and ≥."],
  ],
  "transform3d": [
    ["A shape is enlarged by scale factor 3. Its area is multiplied by…", ["9", "3", "6", "27"], "Lengths × SF, areas × SF², volumes × SF³."],
    ["Which transformation changes the size of a shape?", ["Enlargement", "Reflection", "Rotation", "Translation"], "Reflection, rotation and translation give a congruent image; enlargement gives a similar one."],
    ["How many faces does a triangular prism have?", ["5", "3", "6", "4"], "Two triangular ends and three rectangular sides, which you can count on its net."],
  ],
  "circletheorems": [
    ["The angle in a semicircle (standing on a diameter) is…", ["90°", "180°", "45°", "60°"], "It is a special case of ‘angle at the centre is twice the angle at the circumference’: 180° ÷ 2."],
    ["The angle at the centre is ___ the angle at the circumference on the same arc.", ["Twice", "Half", "Equal to", "Three times"], "Drag the point round the circumference and the ratio stays 2 : 1."],
    ["Opposite angles in a cyclic quadrilateral add up to…", ["180°", "360°", "90°", "They are equal"], "All four corners must lie on the circle."],
  ],
  "combinedevents": [
    ["To find the probability of A and then B along a tree diagram, you…", ["Multiply along the branches", "Add along the branches", "Subtract the branches", "Take the larger branch"], "Multiply along a path; add the totals of different paths."],
    ["A bag holds 3 red and 2 blue balls. Two are taken without replacement. What is P(both red)?", ["3/10", "9/25", "6/25", "3/5"], "3/5 × 2/4 = 6/20 = 3/10. The second probability changes because one red has gone."],
    ["In a Venn diagram, A ∩ B is…", ["The overlap: in both A and B", "Everything in A or B", "Everything outside A", "Only in A"], "∩ is intersection (and). ∪ is union (or)."],
  ],
  "groupeddata": [
    ["In a histogram with unequal class widths, frequency is shown by the bar's…", ["Area", "Height", "Width", "Colour"], "The height is the frequency density, and area = width × density = frequency."],
    ["Frequency density is…", ["Frequency ÷ class width", "Frequency × class width", "Class width ÷ frequency", "Frequency + class width"], "It keeps wide classes from looking bigger than they are."],
    ["There are 80 values. To estimate the median from a cumulative frequency curve, read across from…", ["40", "80", "20", "60"], "The median is halfway up; the quartiles are at 20 and 60."],
  ],
  "sequences-series": [
    ["What is the 10th term of an arithmetic sequence with first term 3 and common difference 4?", ["39", "43", "40", "30"], "uₙ = a + (n − 1)d = 3 + 9 × 4 = 39."],
    ["A geometric series has a sum to infinity only when…", ["|r| < 1", "r > 1", "r = 1", "The first term is 0"], "The terms must shrink towards zero for the total to settle."],
    ["What is the sum to infinity of 8 + 4 + 2 + 1 + …?", ["16", "15", "Infinity", "32"], "S∞ = a ÷ (1 − r) = 8 ÷ (1 − ½) = 16."],
  ],
  "exp-logs": [
    ["What is log₁₀ 1000?", ["3", "100", "30", "0.001"], "A logarithm asks ‘what power?’ and 10³ = 1000."],
    ["log a + log b is equal to…", ["log(ab)", "log(a + b)", "(log a)(log b)", "log(a/b)"], "Multiplying numbers adds their logs, just as multiplying powers adds the indices."],
    ["Solve 2ˣ = 32.", ["x = 5", "x = 16", "x = 6", "x = 30"], "2 × 2 × 2 × 2 × 2 = 32, so x = log₂ 32 = 5."],
  ],
  "trig-advanced": [
    ["How many radians is 180°?", ["π", "2π", "π/2", "180"], "A full turn is 2π radians, so half a turn is π."],
    ["sin²x + cos²x is equal to…", ["1", "0", "tan x", "2"], "It is Pythagoras on the unit circle."],
    ["What is the exact value of sin(π/6)?", ["1/2", "√3/2", "1/√2", "1"], "π/6 is 30°, and sin 30° = ½."],
  ],
  "functions-calculus": [
    ["Differentiate y = x³.", ["3x²", "x²", "3x", "x⁴/4"], "Bring the power down and reduce the power by one."],
    ["Geometrically, the derivative at a point is the…", ["Gradient of the tangent there", "Area under the curve", "y-intercept", "Height of the curve"], "It is the limit of the gradient of a secant as the two points close together."],
    ["Compared with y = f(x), the graph of y = f(x) + 3 is…", ["Moved up 3", "Moved right 3", "Moved left 3", "Stretched by 3"], "Adding outside the function shifts vertically. f(x + 3) would move it left by 3."],
  ],
  "vectors": [
    ["What is the magnitude of the vector (3, 4)?", ["5", "7", "12", "25"], "√(3² + 4²) = √25 = 5."],
    ["Add the column vectors (2, 1) and (3, −4).", ["(5, −3)", "(6, −4)", "(5, 5)", "(−1, 5)"], "Add the components separately: 2 + 3 and 1 + (−4)."],
    ["To add vectors on a diagram, you place them…", ["Tip to tail", "Tail to tail", "At right angles", "On top of each other"], "The resultant runs from the start of the first to the end of the last."],
  ],
  "distributions": [
    ["For X ~ B(10, 0.5), what is the mean?", ["5", "10", "0.5", "2.5"], "The mean of a binomial distribution is np = 10 × 0.5."],
    ["As the sample size increases, the spread of the sample means…", ["Gets smaller", "Gets larger", "Stays the same", "Becomes random"], "Bigger samples give sample means that cluster more tightly round the population mean."],
    ["Which condition is needed for a binomial model?", ["A fixed number of independent trials with constant probability", "The outcomes are measured on a continuous scale", "The probability changes after each trial", "There are at least three possible outcomes per trial"], "Each trial has two outcomes, the same probability of success, and does not affect the others."],
  ],
  "mechanics-kinematics": [
    ["A car accelerates from rest at 2 m/s² for 5 s. How fast is it going?", ["10 m/s", "7 m/s", "2.5 m/s", "25 m/s"], "v = u + at = 0 + 2 × 5."],
    ["The area under a velocity–time graph gives the…", ["Displacement", "Acceleration", "Speed", "Force"], "The gradient gives the acceleration."],
    ["A ball is dropped from rest. How far does it fall in 2 s? (g = 9.8 m/s²)", ["19.6 m", "9.8 m", "39.2 m", "4.9 m"], "s = ut + ½at² = 0 + ½ × 9.8 × 2²."],
  ],
  "calculus": [
    ["What is ∫ 2x dx?", ["x² + c", "2x² + c", "2 + c", "x + c"], "Raise the power by one and divide by the new power. Do not forget the constant."],
    ["As Riemann rectangles get thinner, their total area…", ["Approaches the exact area under the curve", "Grows without limit", "Shrinks to zero", "Stays the same"], "That limit is the definite integral."],
    ["What is the general solution of dy/dx = ky?", ["y = Aeᵏˣ", "y = kx + c", "y = kx²", "y = A sin kx"], "A rate of change proportional to the amount gives exponential growth or decay."],
  ],
  "numerical-methods": [
    ["Each Newton–Raphson step finds where…", ["The tangent crosses the x-axis", "The curve crosses the y-axis", "The gradient is zero", "The interval is halved"], "xₙ₊₁ = xₙ − f(xₙ) ÷ f′(xₙ)."],
    ["Interval bisection needs…", ["A change of sign of f(x) across the interval", "The derivative of f(x)", "The exact root", "A turning point"], "A sign change for a continuous function traps a root inside the interval."],
    ["Newton–Raphson can fail when…", ["The starting point is near a turning point", "The function is a straight line", "The root is a whole number", "The interval is too small"], "Where f′(x) is close to zero the tangent is nearly flat and shoots off far from the root."],
  ],
  "normal-hypothesis": [
    ["In a normal distribution, about what percentage of values lie within one standard deviation of the mean?", ["68%", "50%", "95%", "99.7%"], "About 68% within 1σ, 95% within 2σ and 99.7% within 3σ."],
    ["In a hypothesis test, the null hypothesis H₀ is…", ["The default claim, assumed true until the evidence says otherwise", "The claim you hope to prove", "Always false", "The sample mean"], "You ask how surprising the sample would be if H₀ were true."],
    ["The p-value is smaller than the significance level. You…", ["Reject H₀", "Accept H₀ as proven", "Change the significance level", "Ignore the result"], "The result would be too unlikely under H₀ to put down to chance."],
  ],
  "complex-proof": [
    ["What is i²?", ["−1", "1", "i", "0"], "i is defined as the square root of −1."],
    ["Multiplying two complex numbers ___ their moduli and ___ their arguments.", ["multiplies … adds", "adds … multiplies", "adds … adds", "multiplies … multiplies"], "On the Argand diagram, multiplication is a rotation and a scaling."],
    ["A proof by induction needs…", ["A base case and an inductive step", "Lots of examples", "A counterexample", "A graph"], "Knock over the first domino, and show every domino knocks over the next."],
  ],
});
