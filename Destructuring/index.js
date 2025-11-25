//destructuring

//array
let arr2 = [12, 34, 54, 32, 12];


const [a,b,c,...d]=arr2;
console.log(a);
console.log(b);
console.log(c);
console.log(d);

const [m,,,...n]=arr2;
console.log(m,n);
console.log("-------------------------------------");

//nested destructuring
const arr4 = [12,34,22,12,[45,67,32,23,67,[1,2]],67]
const[first,second,third,four,[s,j,g,v,u,[z,k]],t]=arr4;
console.log(k);



for (var i=0;i<3;i++){          
  setTimeout(()=>{
    //setTimeOut called 3times //its waiting to call queue
    console.log(i);
  },100)
  //0
  //1
  //2
  //3
}
//3
//3
//3