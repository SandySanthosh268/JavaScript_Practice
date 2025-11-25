/*

Array,String,object,fuction-itration
*/

let str = "sandy is a good boy"
let arr =[1,2,3,4,5,6,7]

// normal for loop

for (let i=0;i<=str.length-1;i++){
  console.log(str[i]);
  
}

console.log("--------------------------------------------------------------------");


for (let i = 0; i <= arr.length - 1; i++) {
  console.log(arr[i]);
}

console.log('--------------------------------------------------------------------');

//for-of   ->
for(let ele of str){
  console.log(ele);
  
}

for (let ele of arr) {
  console.log(ele);
}

function* fun1() {
  yield 'first val';
  yield 'second val';
  return 'final value';
}
let result = fun1();
for(let ele of result){
  console.log(ele);
  
}
//we can not iterate object via for of loop iterator ***
console.log("---------------------------------------------------------");

//for-in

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
for (let ele in str) {
  console.log(str[ele]);
}

for (let ele in arr) {
  console.log(arr[ele]);
}

for (let ele in obj2){
   console.log(obj2[ele]);
  
}


console.log("--------------------------------------------------------------------");
