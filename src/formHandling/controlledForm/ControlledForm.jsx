import React, { useState } from 'react'

const ControlledForm = () => {
    const [userName,setUserName]=useState("")

    const handleForm=(e)=>{
        e.preventDefault()
        console.log(userName)
        setUserName("")
    }
    const handleInput=(e)=>{
        const{value}= e.target
        setUserName(value)
    }

  return (
     <div className='w-screen h-screen bg-amber-400 flex items-center justify-center'>
        <form onSubmit={handleForm} className='w-[300px] h-[300px] border-2 p-2 bg-white'>
            <h1 className='text-black text-center p-2.5 text-2xl border-b'>Register</h1>
            <input
             type="text"
             className='w-full p-5 border-2 rounded-sm bg-amber-300'
             placeholder='Your Name'
             onChange={handleInput}
             value={userName}
            />
            <button className='text-white w-full p-2.5 border mt-5 bg-blue-700 cursor-pointer'>Submit</button>
        </form>
     </div>
        
  )
}

export default ControlledForm