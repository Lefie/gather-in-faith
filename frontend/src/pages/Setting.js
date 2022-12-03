import { useAuthContext } from "../hooks/useAuthContext";
import { useEffect,useState } from "react";
import EvtDetails from '../component/EvtDetails';
import {useNavigate} from 'react-router-dom';
import UserDetails from "../component/UserDetails";
import { useLogout } from '../hooks/useLogout';



const Setting = () =>{

    const { user } = useAuthContext();
    const [userId,setUserId] = useState(user.user._id);
    const [curUser,setCurUser] = useState(null);
    const [error,setError] = useState(null)
    const navigate = useNavigate();
    const {logout} = useLogout();


    useEffect(()=>{
        const fetchCurUser = async() =>{
            const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/user/getUser/${userId}`,{
                headers:{
                    'Authorization':`Bearer ${user.token}`,
                }
            });
            const json = await response.json();
            setCurUser(json);
        }

        if(user){
            fetchCurUser();
           
        }

    },[user])


    //test this
    const deleteUser = async(u) => {
        if(!user){
          setError("must be logged in");
          console.log('must be logged in')
          return;
        }

        const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/user/deleteUser/${userId}`,{
            method:'DELETE',
            headers:{
                'Content-Type' : "application/json",
                'Authorization':`Bearer ${user.token}`,
            }
        });

       setCurUser(null);
       logout();
       navigate("/")

    }

    useEffect(()=>{
        console.log("CURRENT USER")
        console.log(curUser)

    },[])



    return (<div className="prose p-5">
       
        <h2 >Setting</h2>
        <br/>
        <div className ="viewUser">
            {user && curUser && (
                <div>
                 <UserDetails u={curUser} />
                 <button className="btn btn-xs bg-error" onClick={()=>deleteUser()}> Delete your account  </button>
              </div>
            
            )}
           
        </div>
       
        
    </div>)
}

export default Setting;