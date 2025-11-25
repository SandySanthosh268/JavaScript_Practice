const fruits = ["apple","orange ","banana","jerry"]
// fruits.forEach -> it not return any values 
let result=fruits.forEach((ele,index,array)=>{
   return ele
   
})
console.log(result);


 fruits.forEach((ele, index, array) => {
   console.log(ele.toUpperCase());
});



console.log("====================================================");

//chaining method
  // -> chaining method not possible in forEach(),because its not return any value

//condition based 

let result5 = fruits.forEach((ele, index, array) => {
  console.log(ele=="apple");
});

