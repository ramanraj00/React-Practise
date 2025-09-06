import { useEffect, useState } from "react";

    function App(){


    const [count, setCount] = useState(0);


    function increaseCount(){
       
        setCount(currentValue=> currentValue + 1);
   
    }

    useEffect(()=>{
        const interval = setInterval(increaseCount,1000)

        return()=> clearInterval(interval);

    },[]);

    useEffect(()=>{

        console.log(`The count. has been updated to ${count}`)

    },[count]);



    return <div>
        {count}
    </div>
     
    }

export default App


