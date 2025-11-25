//pending 
//resolve
//reject

let newPromise = new Promise((resolve,reject)=>{
   let success = false;
   if(success){
    resolve("Sandy is here..")
   }else{
    reject("sandy is not here..")
   }
})

newPromise
.then((resolve)=>{
  console.log(resolve);
  
})
.catch((e)=>{
  console.log(e);
  
})
//promise chaining

///--------------------------------------------------------------------

function fun1(name,age,callback){
  console.log(name,age);
  setTimeout(()=>{
    fun2(name,age)
  },2000)
  t7
}

function fun2(name,age){
    console.log(`your name is ${name} and age is ${age}`);
    
}
fun1("sandy",23,fun2)