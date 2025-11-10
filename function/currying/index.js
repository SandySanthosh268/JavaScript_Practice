// uncurrying

function add(a,b,c){
  console.log(a+b+c);
  
}
add(20,20,20)

// currying  

function add1 (a){
  return function(b){
    return function(c){
      console.log(a+b+c);
      
    }
  }
}
add1(20)(20)(20)