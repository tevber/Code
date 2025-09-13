const test = [
  {
    name: "test1",
    age: 20,
  },
  {
    name: "test2",
    age: 16,
  },
  {
    name: "test3",
    age: 15,
  },
  {
    name: "test4",
    age: 21,
  },
];

const a = test
  .filter((elements) => {
    return elements.age > 18;
  })
  .map((elements) => {
    return elements.name;
  });

console.log(a);
