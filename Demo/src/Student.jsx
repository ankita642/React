import React from 'react'
import {useState} from 'react'


const Student = () => {

    const[name ,setName] = useState("")
    const[Student,setStudent] = useState([])

    function handleSubmit(e)
    {
        e.preventDefault()

        if(name === "")
        {
            return
        }

        setStudent([...Student,name])
        setName("")
        console.log(...Student)

    }

  return (
    <div>
            <form onSubmit={handleSubmit}>
             <input 
            type="text" 
            value={name} 
            onChange={(e)=> setName(e.target.value)} 
            placeholder='Enter your name'
            />
            <button>Submit</button>
            </form>

            {Student.map((s,i) =>
            <li key={i}>{s}</li> )}


    </div>
  )
}

export default Student