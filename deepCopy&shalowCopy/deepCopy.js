// //call by value and call by reffrance topic you must know this concepts

// let person={
//   name:"sandy",
//   age:23
// }

// let person2=person;

// person2.name="Santhosh";
// console.log(person2,person);

// //deep copy -> it will not affected to real values
// //primitive values
// let a=10;
// let b=a;
// a=20;
// console.log(a,b);

// // refrence values
// let person4 = {
//   name: 'sandy',
//   age: 23,
// };
// let person3={...person4}; //using spread operator
// console.log(person3);
// person3.name="Sandy@";
// console.log(person3,person4);
let person4 = {
  name: 'sandy',
  age: 23,
  hobbies: {
    music: 'ar',
    sports: 'cricket',
  },
};
// let person = { ...person4,hobbies:{...person4.hobbies} };
// person.hobbies.music = 'sandy';
// console.log(person4, person);

//shalow copy

// let person4 = {
//   name: 'sandy',
//   age: 23,
//   hobbies:{
//     music:"ar",
//     sports:"cricket"
//   }
// };
// let person={...person4};
// person.hobbies.music="sandy";
// console.log(person4,person);


////another way to deep copy the values 

let person = JSON.stringify(person4);
console.log(person);
let newObj = JSON.parse(person)
console.log(newObj);

/*
these ways same for array  and functions
 */