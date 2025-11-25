function fun1(){
  console.log("hii sandy");
}

function fun2 (){
  console.log("hii chan");
  
}

fun2(fun1())

function fun3(callback,a,b){
  console.log(a+b);
  return callback; 
}

function fun4 (a,b){
  console.log(a*b);
}

fun3(fun4(10,10),10,20)


console.log("------------------------------------------------------------------");

//simple interrest 

function simpleInter (p,n,r){
  return (p*n*r )/100
}
console.log(simpleInter(20000, 2, 10));
