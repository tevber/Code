const nums = [10, 11, 12, 13, 14];

const a = nums.filter((num) => {
  return num % 2 !== 0;
});

const b = a.map((num, index) => {
  return num + 1;
});

console.log(b);
