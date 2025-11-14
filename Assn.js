// ====================================================
// 1) Array Operations: sum, largest, reverse, average
// ====================================================
function arrayOperations(arr) {
  // Step 1: Make sure input is an array
  if (!Array.isArray(arr)) throw new TypeError('Input must be an array');

  // Step 2: Initialize variables
  let sum = 0;            // will hold the sum of all numbers
  let max = -Infinity;    // start with very small number to find largest
  const reversed = [];    // will store reversed version of array

  // Step 3: Loop through the array (forward)
  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];   // current element
    sum += val;           // add to sum
    if (val > max) max = val; // update largest if needed
  }

  // Step 4: Build reversed array (loop backward)
  for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]); // push elements in reverse order
  }

  // Step 5: Calculate average (avoid division by zero)
  const average = arr.length ? sum / arr.length : 0;

  // Step 6: If no elements, set max to null
  if (arr.length === 0) max = null;

  // Step 7: Return results in an object
  return { sum, max, reversedArray: reversed, average };
}

// ====================================================
// 2) Student Scores Analysis
// ====================================================
function analyzeScores(scores) {
  if (!Array.isArray(scores)) throw new TypeError('Input must be an array');

  let sum = 0;
  let highest = -Infinity;
  let lowest = Infinity;
  // Grade buckets
  const distribution = { A: 0, B: 0, C: 0, D: 0, F: 0 };

  for (let i = 0; i < scores.length; i++) {
    const s = scores[i];
    sum += s;
    if (s > highest) highest = s;
    if (s < lowest) lowest = s;

    // Check grade category
    if (s >= 90 && s <= 100) distribution.A++;
    else if (s >= 80) distribution.B++;
    else if (s >= 70) distribution.C++;
    else if (s >= 60) distribution.D++;
    else distribution.F++;
  }

  const average = scores.length ? sum / scores.length : 0;
  if (scores.length === 0) { highest = null; lowest = null; }

  return { highest, lowest, average, gradeDistribution: distribution };
}

// ====================================================
// 3) String Analysis
// ====================================================
function analyzeString(input) {
  const str = String(input); // ensure input is string

  // Palindrome check (ignore punctuation, spaces, case)
  const forPalindrome = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversedForPalindrome = forPalindrome.split('').reverse().join('');
  const isPalindrome = forPalindrome === reversedForPalindrome;

  // Count vowels (a, e, i, o, u)
  const vowelMatches = str.match(/[aeiouAEIOU]/g);
  const vowelCount = vowelMatches ? vowelMatches.length : 0;

  // Reverse the original string
  const reversedString = str.split('').reverse().join('');

  // Clean string: only letters + spaces
  const cleanedString = str
    .replace(/[^A-Za-z ]+/g, '')   // remove everything except letters & spaces
    .replace(/\s+/g, ' ')          // collapse multiple spaces into one
    .trim();                       // remove leading/trailing spaces

  return { isPalindrome, vowelCount, reversedString, cleanedString };
}

// ====================================================
// 4) Number Array Operations
// ====================================================
function numberArrayOps(arr) {
  if (!Array.isArray(arr)) throw new TypeError('Input must be an array');

  let sumEven = 0;               // sum of even numbers
  let productOdd = 1;            // product of odd numbers
  let foundOdd = false;          // flag to check if any odd numbers exist
  const divisibleBy3And5 = [];   // numbers divisible by both 3 and 5
  let countGreaterThan10 = 0;    // count numbers > 10

  for (let i = 0; i < arr.length; i++) {
    const n = arr[i];

    // Even check
    if (n % 2 === 0) sumEven += n;
    else { productOdd *= n; foundOdd = true; }

    // Divisible by 3 and 5
    if (n % 3 === 0 && n % 5 === 0) divisibleBy3And5.push(n);

    // Greater than 10
    if (n > 10) countGreaterThan10++;
  }

  // If no odd numbers were found, product should be 0 (not 1)
  if (!foundOdd) productOdd = 0;

  return { sumEven, productOdd, divisibleBy3And5, countGreaterThan10 };
}

// ====================================================
// 5) Student Objects Processing
// ====================================================
function processStudents(students) {
  if (!Array.isArray(students)) throw new TypeError('Input must be an array');

  const averages = [];               // array of {name, average}
  const namesAbove75 = [];           // students with avg > 75
  let highestMark = -Infinity;       
  let lowestMark = Infinity;         
  let countAbove75OlderThan18 = 0;   // students avg > 75 & age > 18

  for (let i = 0; i < students.length; i++) {
    const s = students[i];
    const marks = Array.isArray(s.marks) ? s.marks : [];
    let sum = 0;

    for (let j = 0; j < marks.length; j++) {
      const m = marks[j];
      sum += m;
      if (m > highestMark) highestMark = m;
      if (m < lowestMark) lowestMark = m;
    }

    const avg = marks.length ? sum / marks.length : 0;
    averages.push({ name: s.name, average: avg });

    if (avg > 75) namesAbove75.push(s.name);
    if (avg > 75 && s.age > 18) countAbove75OlderThan18++;
  }

  // If no marks exist at all
  if (highestMark === -Infinity) highestMark = null;
  if (lowestMark === Infinity) lowestMark = null;

  // Sort students by age descending (clone so original not changed)
  const sortedByAgeDesc = students.slice().sort((a, b) => b.age - a.age);

  return {
    averages,
    highestMark,
    lowestMark,
    namesAbove75,
    sortedByAgeDesc,
    countAbove75OlderThan18
  };
}

// ====================================================
// Example usage
// ====================================================
console.log("1) Array Operations:", arrayOperations([3, 7, 2, 9]));
console.log("2) Scores Analysis:", analyzeScores([95, 82, 67, 74, 58, 100]));
console.log("3) String Analysis:", analyzeString("A man, a plan, a canal: Panama"));
console.log("4) Number Ops:", numberArrayOps([3, 5, 15, 2, 11, 7, 30]));

const students = [
  { name: 'Alice', age: 20, marks: [80, 90, 70] },
  { name: 'Bob', age: 17, marks: [60, 65, 58] },
  { name: 'Cara', age: 22, marks: [88, 92, 95] },
  { name: 'Dan', age: 19, marks: [50, 40, 30] }
];
console.log("5) Student Processing:", processStudents(students));
