/*

Spread operator & Rest operator
---------------------------------

spread operator
-----------------
arr[...]  obj{...}

rest operator
----------------
function -(...)
*/
//spread operator
let hobbies1 = ["cricket ","listen music","drawing"]
let hobbies2 =["reader","writer"]

let arr=[...hobbies1,...hobbies2] // it will not change root element ,it copy the array then , its create new array seperatly


let arr2 =[...arr,"Sandy","swathi"]
console.log(arr);
console.log(arr2);

console.log("---------------------------------------------------------");
let obj2 = {
  name: 'sandy',
  age: 23,
  city: 'chennai',
  skills: {
    frontEnd: 'js',
    backEnd: 'java',
    arr4: ['sandy', 'flow', 'chan'],
  },
};

let objm={...obj2,name:"chan",uname:"sandy kumar"}
console.log(objm);

console.log("---------------------------------------------------------------");

//Rest Parameter or Rest Operator


function restParam(a,...arr){ //should declared rest param in last parameter// its will involed destructuring
    console.log(a,arr);
    
}
restParam(1,2,3,4,344)


