import { useState } from "react";

export function Pages(){
    const [pages, setCount] =useState();
    console.log(count);
    return <div>
        <h1>{pages}</h1>
        <button onClick={()=> setCount(pages === Pages)}> {pages}</button>
    </div>
}