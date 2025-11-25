//// sync flow

// let newPromise = new Promise((resolve, reject) => {
//   let success = true;
//   if (success) {
//     resolve('Sandy is here..');
//   } else {
//     reject('sandy is not here..');
//   }
// });

// try{
// let newPromise1 = await newPromise
// console.log(newPromise1);
// }
// catch(e){
// console.log(e);

// }
// console.log("End.....");



//async flow 
let newPromise = new Promise((resolve, reject) => {
  let success = true;
  if (success) {
    resolve('Sandy is here..');
  } else {
    reject('sandy is not here..');
  }
});
async function async() {
  try {
    let newPromise1 = await newPromise;
    console.log(newPromise1);
  } catch (e) {
    console.log(e);
  }  
}
async()

console.log('End.....');
