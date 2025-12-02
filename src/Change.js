import React, { useState } from 'react'

export default function Change() {

  const[dark,setDark]=useState();
   const togg=()=>{
    
             setDark(!dark);
     }
  return (
    <div className={dark ? 'dark' : 'light'}>
       <button type="button" onClick={togg}>

      </button>
    </div>
  )
}
