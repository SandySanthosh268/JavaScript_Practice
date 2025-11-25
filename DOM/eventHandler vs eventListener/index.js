//listener
//we can handle one or more event function in single element
let button1= document.getElementById('listener')
button1.addEventListener("click",function(){
  console.log("first listener");
  
})
button1.addEventListener('click', function () {
  console.log('second listener');
});
button1.addEventListener('click', function () {
  console.log('third listener');
});

//inline handler
// we can not handle two or more functions
//result will be first function only run...
function firstHandler(){
  console.log("first handler");
  
}
function secondHandler() {
  console.log('second handler');
}


//handler 
// it will override the function for second handler override the first handler
let button2 = document.getElementById('handler')

button2.onclick=function(){
  console.log("first handler");
  
}

button2.onclick = function () {
  console.log('second handler');
};
