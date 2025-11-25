let obj1 = {
  name:'sandy'
}
console.log(obj1);
console.log(obj1.name);


let obj2 = {
  name:'sandy',
  age :23,
  city:'chennai',
  skills:{
    frontEnd:'js',
    backEnd:'java',
    arr4:["sandy","flow","chan"]
  }
}
console.log(obj2.skills.arr4);
console.log(obj2.skills.frontEnd);
console.log("---------------------------------------------------------------------------------");

let vehicle={
  "vehicleType": "four-wheeler",
  "price":200000,
  fuelType:"petrol",
  "seater type":["two","two","three","four"]
}
console.log(vehicle["price"]);
console.log(vehicle["seater type"][0]);
console.log(vehicle["fuelType"]);
console.log(vehicle.fuelType);


//shortHand assigned properties
//or
//dynamic property

let uname= "sandy";
let age = 30;

let dynamicProp = "employeeId"
let person1={
  uname,
  age,
  dynamicProp:"123456"
}
console.log(person1);
console.log(typeof person1.dynamicProp);














