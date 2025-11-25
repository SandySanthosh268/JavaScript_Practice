//async -await

async function func1() {
  try{
      let result= await fetch('https://fakestoreapi.com/products')
      if (!result.ok){
        throw new Error("file not found")
      }
      else{
        let data = await result.json()
        console.log(data);
        
      }
      
  }
  catch(e){
  console.log(e);
  
  }
}

func1()

//promise (.then and .catch)

// let result =fetch('https://fakestoreapi.com/products/1')
// .then((response)=>{
//   return response.json()
// })
// .then((data)=>{
//   console.log(data)
  
// })
