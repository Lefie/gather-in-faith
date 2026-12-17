import { API_URL } from "../config";

import { useState, useEffect } from 'react';
import { useAuthContext } from '../hooks/useAuthContext';

const Login = () =>{

    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [error,setError] = useState(null);
    const [isLoading,setIsLoading]=useState(null)
    const { dispatch } = useAuthContext();

    const handleSubmit = async(e) =>{
        e.preventDefault();
        setIsLoading(true)
        const loginInfo = {
            email,
            password
        }
        console.log(loginInfo)

        const response = await fetch(`${API_URL}/api/user/login`,{
            method:'POST',
            body: JSON.stringify(loginInfo),
            headers:{
                'Content-Type' : "application/json",
            },
        });

        const json = await response.json();
        if(!response.ok){
            setIsLoading(false)
            setError(json.error);
        }
        if(response.ok){
            localStorage.setItem('user',JSON.stringify(json));
            dispatch({type: 'LOGIN', payload:json});
            setIsLoading(false)
            setPassword('')
            setEmail('')
           
            setError(null);
            console.log("Logging in now");

        }


    }



    return (<div className='prose p-10'>
        <h1>Log in here!</h1>
        <form className="login">
        <label>Email: </label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="email" 
            value={email}
            onChange={(e)=>{setEmail(e.target.value)}} /> 
            <br/>

            <label>Password: </label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="password" value={password} onChange={(e)=>{setPassword(e.target.value)}} />
            <br/>

        <button className="btn btn-outline" disabled={isLoading} onClick={handleSubmit}>Log in</button>
        {error && <div>{error}</div>}
        </form>

    </div>)

}

export default Login;