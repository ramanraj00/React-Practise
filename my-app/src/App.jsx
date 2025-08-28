
                                        // Counter app

// import { useState } from "react";

// function App(){
//   return <div>
//     <Counter></Counter>
//   </div>
// }

// function Counter() {

//   const [count,setcount] = useState(0);

//   function increaseCount(){
//     setcount(count + 1);
//   }

//   function removeCount(){
//     setcount(count - 1);
//   }

//   function resetcount(){
//     setcount(count-count);
//   }
//   return <div>
//     <h1>{count}</h1>
//     <button onClick={increaseCount}>Increase count </button>
//      <button onClick={removeCount}>Delete count</button>
//      <button onClick={resetcount}>Resetcount</button>
//     </div>
//   }

//   export default App


                                        // Clock App


 import { useState , useEffect } from "react";


function App (){


  useEffect(function(){
     let counterVisible = false

  return <div>
    { counterVisible&& <ClockCounter></ClockCounter>}
  </div>
  })
 
}



function ClockCounter() {

const [count , setCount] = useState(0);

useEffect (function(){

setInterval(function(){
  setCount (count => count + 1); 
},1000)

},[])

return <div>
  <h1 id="text">
    {count}
  </h1>
</div>
}

export default App