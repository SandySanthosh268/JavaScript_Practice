console.log("hii its sandy..");

console.log( "sandy"+10); // sandy10
let str1 = typeof "sandy"+ 12+3;
console.log( str1); //string123
let str2= 12+"sandy"; 
console.log("sandy"+NaN); // sandyNaN
console.log("sandy"+undefined); //sandyundefined
console.log("sandy"-12); // NaN
console.log("sandy"-undefined); // NaN
console.log(23-"sandy"); //NaN
console.log(str2); //12sandy
console.log(12+true)//13
console.log(12+false);//12
console.log(true+12);//13
console.log(12+undefined); //NaN
console.log(undefined+undefined);  // NaN
console.log(undefined+NaN); //NaN
console.log(undefined+true); //NaN
console.log(NaN+12); // NaN
console.log(12+NaN);// NaN


var a;
console.log(a); // undefined
var a=12;
console.log(a);
var a=23;
console.log(a);
// let a=26; // it will throw error
// console.log(a);

console.log("-------------------------------------------------------------");
let b;
b=34;
console.log(b);
// let b=12; it will be throw error

b=45;


console.log(b);
console.log("--------------------------------------------------------------");

const c=23;
console.log(23);
// c=45; it will throw error

console.log(12+[1,2,3]); // convert string array

console.log(12+{sandy:"good"});
console.log(10+null); //10 type num

console.log("============================================");

console.log(10=='10'); //true

console.log(10-'2'); // 8

console.log(10-'abc');  // NaN


console.log('abc'-12);  //NaN

console.log(101 -true); // 100
console.log(true -10);   //-9
console.log(10-''); // 10
console.log(' '-12);// -12
console.log(' '+12); // 12 
console.log(10+ Number('10')); //20



 
































