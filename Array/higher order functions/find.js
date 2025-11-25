let emp = [
  {empName:"sandy",salary:15000},
  {empName:"chan",salary:20000},
  {empName:"swathi",salary:10000},
]

let result = emp.find((ele)=>{
    return ele.salary>14000;
})
console.log(result); // it will return single object for which object satisfy the condition