import { useEffect, useState } from "react";
import { Button } from "./ui/button";

function Counter(){
    let [count,setcount]=useState(0);

    function increase(){
        setcount(count+1);
    }
    function decrease(){
        setcount(count-1);
    }
    useEffect(()=>{
        console.log("count updated")
    },[count])
    return(
     <>
     <h2>Counter App </h2>
     <p>{count}</p>
     <Button onClick={increase}>Increase</Button>
     <Button onClick={decrease}>Decrease</Button>
     </>
    )
}
export default Counter