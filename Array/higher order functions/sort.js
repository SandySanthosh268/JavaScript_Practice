// ascenting
// a-b=> positive => swapping
// a-b=> negative => no swapping
let arr1 = [23,45,65,3,56,778,1234]
arr1.sort((a,b)=>{
  return a-b;
});
console.log(arr1);

//descenting

let arr2 = [23, 45, 65, 3, 56, 778, 1234];
arr2.sort((a, b) => {
  return b - a;
});
console.log(arr2);


