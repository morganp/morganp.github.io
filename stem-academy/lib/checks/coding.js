// Quick-check question bank — CODING. Format: id -> [ [question, [CORRECT, wrong, wrong, wrong], why], ... ]
// The correct answer is always FIRST here; <quick-check> shuffles the options on screen.
window.LSA_CHECKS = Object.assign(window.LSA_CHECKS || {}, {
  "programming": [
    ["What are the three building blocks of every program?", ["Sequence, selection and iteration", "Input, output and storage", "Variables, numbers and text", "Start, middle and end"], "Steps in order (sequence), decisions (selection: if/else) and repetition (iteration: loops)."],
    ["x ← 5, then x ← x + 2. What does x hold now?", ["7", "5", "2", "52"], "The right-hand side is worked out first using the old value, then stored back in x."],
    ["Which data type would you use to store a person's name?", ["String", "Integer", "Boolean", "Real (float)"], "A string is a sequence of characters. Boolean is true/false; integer and real are numbers."],
  ],
  "algorithms": [
    ["Binary search only works if the list is…", ["Sorted", "Short", "Made of numbers", "Stored in a file"], "It relies on throwing away the half that cannot contain the target, which needs the items in order."],
    ["In the worst case, how many items does a linear search check in a list of 100?", ["100", "7", "50", "1"], "It checks one at a time from the start. Binary search would need at most 7."],
    ["In a bubble sort, each pass…", ["Compares neighbours and swaps them if they are in the wrong order", "Splits the list in half", "Finds the smallest item and moves it to the front", "Inserts each item into a new list"], "The largest unsorted value ‘bubbles’ to the end on every pass."],
  ],
  "computer-systems": [
    ["What is the binary number 1010 in denary?", ["10", "5", "12", "1010"], "The place values are 8, 4, 2, 1. So 8 + 0 + 2 + 0 = 10."],
    ["What is the correct order of the CPU's cycle?", ["Fetch, decode, execute", "Decode, fetch, execute", "Execute, fetch, decode", "Fetch, execute, decode"], "The instruction is fetched from memory, worked out, then carried out, billions of times a second."],
    ["How many different values can 8 bits represent?", ["256", "8", "16", "255"], "2⁸ = 256 values, from 0 to 255."],
  ],
  "networks": [
    ["In packet switching, a message is…", ["Split into packets that can take different routes", "Sent along one fixed, reserved line", "Sent as one large block", "Stored until the network is empty"], "The packets are numbered so they can be put back in order at the other end."],
    ["What does a router do?", ["Forwards packets towards their destination", "Stores web pages", "Converts sound into data", "Encrypts passwords"], "Each router reads the destination address and chooses the next hop."],
    ["Which protocol makes sure packets arrive complete and in the right order?", ["TCP", "IP", "HTTP", "DNS"], "IP handles addressing and routing. TCP checks, reorders and asks for missing packets again."],
  ],
  "logic-gates": [
    ["An AND gate has inputs 1 and 0. What is the output?", ["0", "1", "2", "It is undefined"], "AND needs both inputs to be 1."],
    ["Which gate outputs 1 when its two inputs are different?", ["XOR", "AND", "OR", "NAND"], "Exclusive OR: one or the other, but not both."],
    ["A NAND gate is…", ["An AND gate followed by a NOT", "An OR gate followed by a NOT", "Two NOT gates", "The same as an AND gate"], "It outputs 0 only when both inputs are 1."],
  ],
  "cyber-security": [
    ["Phishing is…", ["Tricking someone into giving away information with a fake message", "Guessing passwords by trying every combination", "Flooding a server with traffic", "A program that copies itself"], "Look for odd sender addresses, urgency, generic greetings and suspicious links."],
    ["Which password is the strongest?", ["A long one mixing letters, numbers and symbols", "Your pet's name", "password123", "A short one you can type quickly"], "Every extra character multiplies the number of guesses a brute-force attack needs."],
    ["Which UK law makes it illegal to access a computer without permission?", ["The Computer Misuse Act", "The Data Protection Act", "The Copyright, Designs and Patents Act", "The Freedom of Information Act"], "The Data Protection Act covers how personal data is stored and used."],
  ],
  "architecture-assembly": [
    ["What does the program counter (PC) hold?", ["The address of the next instruction", "The result of the last calculation", "The instruction being decoded", "The data just read from memory"], "It is incremented during each fetch, or overwritten by a branch instruction."],
    ["In the Von Neumann architecture…", ["Programs and data share the same memory", "There is no memory", "Programs and data are in separate memories", "Instructions run in parallel"], "The stored-program concept is why a computer can load and run different software."],
    ["Which register holds the results of arithmetic?", ["The accumulator", "The program counter", "The memory address register", "The current instruction register"], "The ALU's results are placed in the accumulator."],
  ],
  "oop": [
    ["In OOP, a class is…", ["A blueprint for creating objects", "A single object", "A variable", "A loop"], "Each object is an instance of a class, with its own values for the attributes."],
    ["A Dog class inherits from an Animal class. This means Dog…", ["Gets Animal's attributes and methods", "Cannot have its own methods", "Is identical to Animal", "Replaces Animal"], "The subclass can add new members and override inherited ones."],
    ["Encapsulation means…", ["Keeping data private and accessing it only through methods", "Writing the whole program in one function", "Making every variable global", "Copying code between classes"], "It protects an object's state from being changed in ways the class did not intend."],
  ],
  "data-structures": [
    ["In a binary search tree, the values in a node's left subtree are…", ["Smaller than the node", "Larger than the node", "Equal to the node", "In random order"], "That ordering is what lets a search discard half the tree at each step."],
    ["A collision in a hash table is when…", ["Two keys hash to the same bucket", "The table is empty", "A key is not found", "The table is sorted"], "Chaining handles it by storing a short list in each bucket."],
    ["Which structure is first in, first out (FIFO)?", ["A queue", "A stack", "A binary tree", "A hash table"], "A stack is last in, first out."],
  ],
  "recursion-bigo": [
    ["Every recursive function needs…", ["A base case", "A loop", "A global variable", "Two parameters"], "Without a case that stops the recursion, it calls itself until the stack overflows."],
    ["What is the time complexity of binary search?", ["O(log n)", "O(n)", "O(n²)", "O(1)"], "Each comparison halves the remaining items."],
    ["An algorithm is O(n²). If the input size doubles, the work roughly…", ["Quadruples", "Doubles", "Stays the same", "Increases by 2"], "(2n)² = 4n²."],
  ],
  "databases-sql": [
    ["Which SQL statement retrieves data from a table?", ["SELECT", "INSERT", "UPDATE", "DELETE"], "SELECT columns FROM table WHERE condition."],
    ["A primary key…", ["Uniquely identifies each record", "Is always the name field", "Can be repeated in the same table", "Links to another database"], "No two records can share the same primary key value."],
    ["A foreign key is…", ["A field that links to the primary key of another table", "A key from another country", "An encrypted password", "A duplicate of the primary key in the same table"], "It creates the relationship between two tables and avoids storing the same data twice."],
  ],
  "algorithms-complexity": [
    ["Breadth-first search finds the shortest path when…", ["Every edge has the same cost", "Edges have different costs", "The graph has no edges", "The graph is a tree only"], "It explores in order of the number of steps, which only equals cost when all steps cost the same."],
    ["Dijkstra's algorithm always expands next the node with…", ["The lowest total cost so far", "The most neighbours", "The highest cost", "The most recent visit"], "That guarantees the first time a node is finalised, its cost is the minimum."],
    ["What does A* add to Dijkstra's algorithm?", ["A heuristic estimate of the distance to the goal", "Random jumps", "A second starting point", "Negative edge costs"], "The heuristic steers the search towards the goal, so fewer nodes are explored."],
  ],
  "functional-programming": [
    ["What does map(double, [1, 2, 3]) return?", ["[2, 4, 6]", "[1, 2, 3, 1, 2, 3]", "6", "[2, 3, 4]"], "map applies the function to every item and returns a new list of the same length."],
    ["What does filter(isEven, [1, 2, 3, 4]) return?", ["[2, 4]", "[1, 3]", "[true, false]", "2"], "filter keeps only the items for which the function returns true."],
    ["A pure function…", ["Always gives the same output for the same input and has no side effects", "Changes a global variable", "Prints to the screen", "Returns a random number"], "Pure functions are easier to test and safe to run in parallel."],
  ],
  "ai-machine-learning": [
    ["How does k-nearest neighbours classify a new point?", ["By a majority vote of its k closest training examples", "By the average of all the data", "At random", "By the first rule it was given"], "‘Closest’ is measured as distance in the feature space."],
    ["Learning from examples that come with the correct answers is called…", ["Supervised learning", "Unsupervised learning", "Reinforcement learning", "Hard-coding"], "Unsupervised learning finds patterns in data that has no labels."],
    ["A model scores perfectly on its training data but badly on new data. It has…", ["Overfitted", "Underfitted", "Converged", "Generalised well"], "It has memorised the training examples, noise included, instead of learning the general pattern."],
  ],
  "theory-of-computation": [
    ["A finite state machine accepts an input string if it…", ["Ends in an accepting state", "Visits every state", "Never changes state", "Reads the string twice"], "Each symbol moves the machine along one transition; where it finishes decides the answer."],
    ["Which model of computation is more powerful than a finite state machine?", ["A Turing machine", "A logic gate", "A lookup table", "A truth table"], "A Turing machine has an unlimited tape to use as memory, so it can compute anything that is computable."],
    ["Regular expressions describe exactly the languages recognised by…", ["Finite state machines", "Turing machines only", "No machine", "Quantum computers only"], "Any regular expression can be turned into an FSM and back."],
  ],
  "networks-security": [
    ["In public-key encryption, a message encrypted with someone's public key can be decrypted only with…", ["Their private key", "Their public key", "Any key", "The sender's public key"], "The public key can be shared with everyone; the private key never leaves its owner."],
    ["RSA is secure because…", ["Factorising the product of two large primes is extremely hard", "The keys are kept secret from everyone", "It uses very long passwords", "It is too slow to attack"], "Multiplying the primes is easy; reversing it is not feasible for numbers hundreds of digits long."],
    ["HTTPS uses asymmetric encryption to…", ["Exchange a symmetric key securely", "Encrypt every byte of the page", "Compress images", "Find the server's IP address"], "Symmetric encryption is much faster, so it is used for the data once the key has been shared."],
  ],
});
