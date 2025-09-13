const nums = [3, 5, 7, 9, 10];

const a = nums.filter((num) => {
  return num >= 5;
});

const b = a.map((num, index) => {
  return num * num;
});

console.log(b);
