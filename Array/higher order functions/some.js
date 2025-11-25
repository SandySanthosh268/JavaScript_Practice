// Some is  check true or false each value but its consider if atleast one value true the return value is true
//like OR logical operator

let arr1 = [1,2,3,4,5,6]
let value = arr1.some((ele,index,array)=>{
   return ele %2==0;
})
console.log(value);
