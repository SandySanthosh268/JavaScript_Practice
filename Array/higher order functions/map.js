const fruits = ['apple', 'orange ', 'banana', 'jerry'];


// its return the element 
let result =fruits.map((ele,index,array)=>{
  return ele
})
console.log(result  );

//----------------------------------- you will give the structure to return array
let result1 = fruits.map((ele, index, array) => {
  return {id:index,fruit:ele,fruits:array};
});
console.log(result1);


console.log("====================================================");

//chaining method
let result2 = fruits.map((ele, index, array) => {
  return ele.toUpperCase()
}).sort()
console.log(result2);


//condition based 

let result4 = fruits.map((ele, index, array) => {
   return ele=="apple";
});
console.log(result4);
