function func1 (){
  let sandy ="good";
  function func2 (){
    console.log(sandy);
    
  }
  return func2
}

let innerFun = func1()
innerFun()