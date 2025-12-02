import React, { useState } from 'react'

export default function Form() {
  

    const[text,setText]=useState("priya")
     const [bgcolor,setBgColor ] = useState( "white");
     const [color,setColor ] = useState( "black");
      const [count,setCount ] = useState(0);



const clickUpper=(event)=>{
    var z=text.toUpperCase();
    setText(z);
}
  const changehere=(event)=>{
   setText(event.target.value);
  } 
   const clicklower=(event)=>{
    var z=text.toLowerCase();
    setText(z);
     
  const changehere=(event)=>{
   setText(event.target.value);
  } 

} 
   const changebg=(event)=> {
  
     setBgColor(event.target.value); 
  
  }   
   const changtxt=(event)=> {
  
     setColor(event.target.value);  
   }
  
    const txtCount = () => {
    setCount(text.length);

  
   const changehere=(event)=> {
      setText(event.target.value);  
     
    }
  }
return(

    <div>
 
       <textarea className="form-control" rows="5" id="comment" value={text} onChange={"changehere" } style={{ backgroundColor: bgcolor,color:color}}></textarea><br></br>
      
       <button type="button"  onClick={clickUpper}>Uppercase</button>
         <button type="button"  onClick={clicklower}>Lowercase</button>
          <button value="yellow" onClick={changebg}>bgcolor</button>
          <button value="violet"onClick={changtxt} >textcolor</button>
           <button value="text" onClick={txtCount}>count</button>
            <button type="button" >toggledata</button>
             <button type="button" >copy</button> 
    </div>
  
  )
}