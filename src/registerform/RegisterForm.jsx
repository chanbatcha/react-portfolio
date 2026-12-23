import React from 'react'

const RegisterForm = () => {
  return (
       <div className='card'>
         <div>Register
          <h4>Create your account. It's free and only take a minute</h4>
            <input type="text" placeholder='First Name'/>
              <input type="text" placeholder='Last Name' /><br />
                <input type="email" placeholder='Email' /><br />
                  <input type="password" placeholder='Password' /><br />
                    <input type="password" placeholder='Confirm Password' /><br />
                     <input type="checkbox"/>
                       <h4>I accept the Terms of Use & Privacy Policy</h4>
                        <button type='submit' className='register'>Register Now</button>
                 </div>
          </div>
    )
}

export default RegisterForm