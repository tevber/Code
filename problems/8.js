const people = [
  { name: "Anu", age: 18 },
  { name: "Temka", age: 22 },
  { name: "Nomin", age: 20 },
  { name: "Baatar", age: 17 },
];

const a = people.map((person) => {
  return {
    ...person,
    status: person.age >= 20 ? "adult" : "underage",
  };
});

console.log(a);
