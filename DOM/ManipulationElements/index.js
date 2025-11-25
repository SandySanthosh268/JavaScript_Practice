function manipulateElements(){
   let newElemnt = document.createElement('li')
   // console.log(newElemnt);

   // newElemnt.innerText="Item-4";
   // newElemnt.innerHTML="Item-4"; //we can add also with tag element like .. <h1>sandy</h1>
   // newElemnt.textContent="Item-4"
   let input = document.querySelector('input')
   // console.log(input.value);
   newElemnt.innerText=input.value;
   
   console.log(newElemnt);
   let orderList = document.querySelector('ol')
   orderList.append(newElemnt) // // we can add element and text
   // orderList.appendChild(newElemnt); // we can not add text ,only element
   

   // orderList.insertBefore(newElemnt, orderList.children[0])
   // orderList.removeChild(orderList.children[0]) 
   // orderList.remove()
   // orderList.prepend(newElemnt) 
   
   
}