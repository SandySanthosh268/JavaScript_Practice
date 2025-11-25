/*

Array functions 
-------------------

to add and remove elements
----------------------------
  -> push()
  ->pop()
  ->shift()
  ->unShift()
  ->splice()
 */

let arr1 = ['apple ', 'orange ', 'graps', 'mango'];

//push
arr1.push('banana');
console.log(arr1);
//pop
console.log(arr1.pop());
console.log(arr1);
//unshift
arr1.unshift('Sandy');
console.log(arr1);
//shift
console.log(arr1.shift());

//splice
arr1.splice(2, 0, 'Lemon', 'Kiwi');
console.log(arr1);
/*The first parameter (2) defines the position where new elements should be added (spliced in).

The second parameter (0) defines how many elements should be removed.

The rest of the parameters ("Lemon" , "Kiwi") define the new elements to be added. */

//concat()

let arr2=["sandy","change"]
let arr4=arr1.concat(arr2);
console.log(arr4);

//length

console.log(arr4.length);

//toString

console.log(arr4.toString());
//at()
console.log(arr4.at(2));
//join()

console.log(arr4.join("*"));

// isArray
console.log(Array.isArray(arr4));

//slice

let mewArray=arr4.slice(2)
console.log(mewArray);

//search methods


//includes
console.log(arr4.includes("Lemon"));
//lastIndexOf

console.log(arr4.lastIndexOf("sandy"));

//indexOf

console.log(arr4.indexOf("sandy"));

//find()
// console.log(arr4.find("sandy"));

//Arrays Sort

//sort
console.log(arr4.sort()); //it create new array

//reverse
console.log();

//toSorted

console.log(arr4.toSorted()); // it not created new array 


















