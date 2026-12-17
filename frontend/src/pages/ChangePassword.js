import { API_URL } from "../config";
import { useEffect, useState } from "react";
import { useAuthContext } from "../hooks/useAuthContext";
import { useNavigate } from "react-router-dom";



const ChangePassword = () =>{
    const {user} = useAuthContext();
    const navigate = useNavigate();
    console.log(user.token)
    console.log("old password",user.user.password)

    //const [curPw,setCurPw] = user.user.password;
    const [newPw,setNewPw] = useState('');
    const [error,setError] = useState(null)
    const [msg,setMsg] = useState(null)
    


  const handleSubmit = async(e) =>{
    e.preventDefault();
    if(!user){
        console.log("must be logged in");
        setError("must be logged in");
        return
    }
    if(newPw.length < 6){
        setError("password must be more than 6 characters");
        return
    }
    const updateInfo = {
       password:newPw
    }

    console.log(updateInfo)
    const response = await fetch(`${API_URL}/api/user/updateUser/${user.user._id}`,{
            method:'PATCH',
            body: JSON.stringify(updateInfo),
            headers:{
                'Content-Type' : "application/json",
                'Authorization':`Bearer ${user.token}`,
                   
            }
    });
    const json = await response.json();

    console.log("new password",json)
    if(response.ok){
        let newAuthContext = JSON.parse(localStorage.getItem("user"));
        newAuthContext.user = json;
        localStorage.setItem('user', JSON.stringify(newAuthContext));
        setNewPw('');
        setMsg("password has changed successfully");
        setError(null);
        setTimeout("location.reload(true);",1500);
        navigate("/dashboard")

    }


  }




    return (<div className="prose p-10">
        <h1>Change Password</h1>

        <label><b>Password: </b></label>
            <input type="password"  
            placeholder="Enter New Password"
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            value={newPw} onChange={(e)=>{setNewPw(e.target.value)}} />
            <br/>
        <button className="btn btn-xs"  onClick={handleSubmit}>Update</button>
        {error && <div>{error}</div>}
        {msg && <div>{msg}</div>}

    </div>)
}

export default ChangePassword