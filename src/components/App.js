import React, { useState } from 'react'
import { data } from '../utils/data'


const App = () => {

    const [email , setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [isloading, setIsloading] = useState(false)
    
    const handleSubmit = (e) => {
        e.preventDefault()
        setIsloading(true)
        setMessage('')

        setTimeout(() => {
            
            let isUserFound = false 
            let loggedInUser = null

            data.forEach((user) => {
                if(email === user.email && password === user.password){
                    isUserFound = true
                    loggedInUser = user
                }
            })

            if(isUserFound){
                const userData = {
                    email: loggedInUser.email,
                    name: loggedInUser.name
                }
                console.log("Login Successfull, User Data :", userData)
                setMessage('login successfull check the console')
            } else {
                console.log("Login Failed")
                setMessage('Password Incorrect')
            }

            setIsloading(false)
        }, 3000);
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input 
                id='input-email'
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder='Please enter you Email' /> <br />

                <input 
                id='input-password'
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder='Please enter your Password' /> <br />
                
                <button 
                id='submit-form-btn' 
                type="submit" 
                disabled={isloading}
                >
                    {isloading ? "Loggin in..." : "Login"}
                </button>
            </form>

        </>
    )
}

export default App

