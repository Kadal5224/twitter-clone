import { useState } from "react";
import Component from "./component";

export default function Signup() {
    // let username=""
    const [username, setUsername] = useState("")
    const [password, setUserpassword] = useState("")
    const [id, setId]= useState()

    function userInput (e) {
        // username=e.target.value
        setUsername(e.target.value)
        console.log(username)
    }
    function userPassword(e) {
        setUserpassword(e.target.value)
        console.log(password)
    }
    async function createUser(e) {

        const response = await fetch('api/signup', {
            method : 'POST',
            headers :{
                'Content-Type' : 'application/json',
            },
            body: JSON.stringify(
                {
                    username,
                    password
                }
            )
        })

        const result = await response.json()
        console.log(result)
        setId(result.user.id)

    }

    return (
        <div> 
            <input type="text" placeholder="username" onChange={userInput} />
            <input type="password" placeholder="password" onChange={userPassword}/>
            <button onClick={createUser}>Sign Up</button>
            {/* <p>{username}</p>
            <p>{password}</p> */}
            <p>{id}</p>
        </div>

    );
}