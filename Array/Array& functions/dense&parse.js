let arr1 = ['yamaha', 'tvs', 'hero', 'honda'];
console.log(arr1);
console.log(arr1.length - 1);

let arr3 = new Array();
arr3[0] = 'sandy';
arr3[1] = 'chan';
arr3[2] = 'chan';

console.log(arr3);
console.log(arr3.includes('cha'));

//dense and sparse array

//dense array
//well structure array
//formula = baseAddress + (index*size)
//continues memory
let denseArray = [1, 2,, 3, 4, 5,, 6];
console.log(denseArray);


//sparseArray
//hashTable or hash map
let sparseArray = [1,2,3,,4,5,,6];
console.log(sparseArray);




