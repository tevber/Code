const values = [1, null, 5, undefined, 10];

const a = values
  .filter((num) => {
    return num;
  })
  .map((num) => {
    return num * 10;
  });

console.log(a);
