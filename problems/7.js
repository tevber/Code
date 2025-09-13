const test = [
  {
    firstName: "haha",
    lastName: "test",
  },
  {
    firstName: "haha1",
    lastName: "test1",
  },
];

const fn = test.map((names) => {
  return {
    ...test,
    Fullname: names.firstName + names.lastName,
  };
});

console.log(fn);
