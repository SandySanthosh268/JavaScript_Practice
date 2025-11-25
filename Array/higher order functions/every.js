// Some is  check true or false each value but its consider must every  value true the return value is true
//like AND logical operator

let arr1 = [1, 2, 3, 4, 5, 6];
let value = arr1.every((ele, index, array) => {
  return ele % 2 == 0;
});
console.log(value);
