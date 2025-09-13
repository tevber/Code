const students = [
  { name: "Anu", scores: [80, 90, 100] },
  { name: "Temka", scores: [50, 60, 70] },
  { name: "Saraa", scores: [95, 100, 90] },
  { name: "Baatar", scores: [40, 50, 60] },
];

let score = 0;

const a = students.map((person) => {
  for (let i = 60; i < 80; i++) {
    person.scores.forEach((element) => {
      score = score + element;
    });
    score = score / 3.2;
    return {
      score,
      ...person,
      status: score === i ? "Passed" : score >= 80 ? "excellent" : "Failed",
    };
  }
});

console.log(a);
