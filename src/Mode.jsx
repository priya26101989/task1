
import React, { useState } from 'react';

export default function Mode() {

 const[dark,setDark]=useState("false")
     const togg=()=>{
             setDark(!dark);
     }
  return (
    <div>
      <button type="button" onClick={togg}>

      </button>
    </div>
  )
}

