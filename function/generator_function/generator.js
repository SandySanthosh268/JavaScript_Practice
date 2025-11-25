/* 
start--> yeild1
           |
           yeild2
           |
           yeild3
           |
           ets
           |
           finish
syntax;

function* function name(){
   yeild "first val"
   yeild "second val"
}
function ()
keyword:
next()
*/

function* fun1() {
  yield 'first val'
  yield 'second val'
  return "final value"
}
let result= fun1()
// console.log(fun1);

console.log(result.next().value);
console.log(result.next());
console.log(result.next());
