import { useState } from "react";
import './app.css';

function App(){

    const[count, setCount]=useState(0);

    return(
        <>
        <div className="about-text">
        <p>This Is About Us</p>
        <p>Welcome To About US </p>
        </div>
    
    <div className="increment-button">
    
    <p>{count}</p>
    <button onClick={()=> setCount(count+5)}>Increment</button>

    </div>
        </>
    );
}
export default App;




