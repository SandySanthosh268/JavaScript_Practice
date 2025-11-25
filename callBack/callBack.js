function mainFunction(callBack,callBack2,s){
    console.log("main function is running");
    callBack();
    setTimeout(()=>{

      callBack2();
    },5000);
    s();
    
}

mainFunction(callBack,callBack2,()=>{
  console.log("sandy....");
  
})

function callBack(){
  console.log("Good Morning");
  
}
function callBack2(){
  console.log("Good Night");
  
}