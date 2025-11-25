// reduce is manipulate the array values and return single value, for example  add overall expences and return single total

let arr1= [2000,4000,500,5777,1000]
let tatal= arr1.reduce((preValue,curValue,index,array)=>{
  return preValue+curValue;
},0)
console.log(tatal);



let employees = [
  {name : "sandy",salary:20000},
  {name : "chan",salary:30000},
  {name : "dhush",salary:50000},
  {name : "ayisha",salary:60000},
]

let total = employees.reduce((preEle,cEle,index)=>{
   return preEle+cEle.salary;
},0)

console.log(total);
