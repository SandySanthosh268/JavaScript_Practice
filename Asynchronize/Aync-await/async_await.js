//Juice Shop

async function makeJuice() {                                      //2
  try {                                                           //3
    console.log("Function Started");                              //4
        let Juice =   new Promise((resolve, reject) => {     //5         //8
      let machineworks = true;                                    //6
      if (machineworks) {                                           //7
        resolve("Juice Ready");
      } else {
        reject("Machine not working");
      }
    });

    console.log(Juice);                                           //9
  }
  catch (error) {                                                   //if needed
    console.log("Error is" + error);
  }
}

makeJuice();                                          //1

                                                      //10
// Juice.then((result) => {
//   console.log(result);
// });

// Juice.catch((error) => {
//   console.log(error);
// });


