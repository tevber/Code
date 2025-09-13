const users = [
  { name: "Alice", age: 22, hobbies: ["reading", "coding", "hiking"] },
  { name: "Bob", age: 16, hobbies: ["gaming", "coding"] },
  { name: "Charlie", age: 19, hobbies: ["drawing", "cooking"] },
  { name: "Diana", age: 25, hobbies: ["coding", "chess", "music"] },
];
let score = 0;
const a = users
  .filter((person) => {
    return person.age > 18 && person.hobbies.includes("coding");
  })
  .map((person) => {
    const hc = person.hobbies.length;

    return {
      name: person.name,
      hobbyCount: hc,
    };
  });

const result = [
  { name: "Alice", hobbyCount: 3 },
  { name: "Diana", hobbyCount: 3 },
];

console.log(a);
// failed to complete
