// variable hoisting 

// var a;
// let b;
// const c;

console.log('----------------------------------------------');

console.log(a);// undefined

var a= 10;

console.log(a); // 10
console.log('-----------------------------------------');

console.log(b); // error
let b=10;
console.log(b); // 10

console.log('==============================');
console.log(c); //error

const c= 10;
console.log(c); // 10


console.log('---------------------------------------------');

//function hoisting
// fun1{}... when read the line 


fun1()
function fun1 (){
  console.log('i am in');
  
}

console.log('---------------------------------------');
fun2()// error
let fun2 = function(){
  console.log('i am not here');
  
}
 


