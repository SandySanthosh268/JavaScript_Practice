// call(),bind(),apply()

// let employee = {
//   ename:"sandy",
//   esalary:30000,
//   intro:function(a,b){
//     console.log(a+b);
//     console.log(this.ename);
    
    
//   }
// }

// employee.intro(23,34)


/// call() method

let names ={
  Fname:"Sandy",
  Lname:"Ayyanar"
}
let employee = {
  // Fname: 'sandy',
  // Lname:"santhosh",
  esalary: 30000,
  intro: function (a,b) {
    console.log(this.Fname + this.Lname);
    // console.log(this.ename);
    console.log(a,b);
    return a+b;
    
  },
};
employee.intro.call(names,20,40)// it call another object 
employee.intro.apply(names,[200,400])// give para into array
let func1=employee.intro.bind(names,200,400)// it will bind return value
console.log(func1());
