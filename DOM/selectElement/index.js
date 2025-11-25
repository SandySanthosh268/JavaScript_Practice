console.log(document);
console.log(document.body);
console.log(document.head);

const data=document.getElementsByTagName('h1')
console.log(data);
const data1 = document.getElementsByClassName('head1');
console.log(data1);
const data3 = document.getElementById('head2');
console.log(data3);

const data4 = document.getElementsByName('name');
console.log(data4);

const data5 = document.querySelector('h1');
console.log(data5);

const data6 = document.querySelectorAll('h1');
console.log(data6);

const data7 = document.querySelectorAll('.head1');
console.log(data7);
const ele=document.createElement('h1')
console.log(ele);

ele.innerHTML="SANDY"
document.body.append(ele);



