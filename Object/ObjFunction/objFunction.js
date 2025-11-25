let person = {
  pName:"sandy",
  age:23
}

console.log(person);
//obj.create()

let newObj = Object.create(person);
console.log(newObj.__proto__);
console.log(newObj.age);

//obj.assign()

let person2 = {
  id:"2s243sd",
  name2:"sandy",

}

Object.assign(person2,{role:"dev",city:"chennai"})
console.log(person2);

//obj.entries
let newArr2=Object.entries(person2); //each entrie convert array into array
console.log(newArr2);

//obj.fromEntries

let newObj3= Object.fromEntries(newArr2);
console.log(newObj3); // convert entries to object (normal form)

//obj.keys()
let newObj5= Object.keys(person2);
console.log(newObj5);

//obj.values()
let newObj6= Object.values(person2);
console.log(newObj6);

//obj.freeze()
Object.freeze(person2);
// once you freeze the object we can not manipulate the values 