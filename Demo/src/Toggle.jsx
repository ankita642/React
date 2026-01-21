import React from 'react'
import { useState } from 'react'

const Toggle = () => {

    const[show,setShow] = useState(false);

    function toggleText()
    {
        setShow(!show)
    }
  return (
    <div>Toggle

        <h1> Show / Hide Text</h1>


        <button onClick={toggleText}> {show ? "Hide Text" : "Show Text"}</button>

        {
            show && <p>Hello This text is now visible</p>
        }


    </div>
  )
}

export default Toggle