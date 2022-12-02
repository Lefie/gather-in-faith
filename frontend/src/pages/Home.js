import { useNavigate } from "react-router-dom";
import { useAuthContext } from '../hooks/useAuthContext';
import { useEffect, useState } from 'react';
import EvtDetails from '../component/EvtDetails';


const Home = () =>{
    const {user} = useAuthContext();
    const navigate = useNavigate();
   
    const [events, setEvents] = useState([]);
    const [userId,setUserId] = useState(()=>{if(user){
            return user.user._id
    }});
    const [favEvents,setFavEvents] = useState([]);
    const [fullname,setFullname] = useState(()=>{if(user){
        return user.user.fullname;
    }});


    console.log("home user",user)

    const redirectToSignup = (e) =>{
        navigate('/signup');
    }

    const redirectToLogin = (e) =>{
        navigate('/login');
    }

    useEffect(()=>{
        //https://gatherinfaith-backend.herokuapp.com/api/
        // https://gatherinfaith-backend.herokuapp.com/api
        const fetchEvts = async() =>{
            const resp = await fetch("http://localhost:4000/api/event",{
                headers:{
                    'Authorization':`Bearer ${user.token}`
                }
            });
            const json = await resp.json();
            if(resp.ok){
                setEvents(json);
            }
        }

        if(user){
            fetchEvts();
        } 

    },[user]);

    const deleteEvent = async(event) => {
        if(!user){
            console.log("must be logged in to delete");
            return
        }
        const response = await fetch(`http://localhost:4000/api/event/${event._id}`,{
            method:'DELETE',
            headers:{
                'Content-Type' : "application/json",
                'Authorization':`Bearer ${user.token}`
            }
        });

        setEvents(events.filter((e)=> e._id != event._id));

    }

    useEffect(()=>{
      
        console.log(favEvents)

    },[favEvents])

    const addFav = async(event)=>{

        if(!user){
            console.log("must be logged in to add favorite events");
            return
        }

        if(favEvents.includes(event._id)){
            console.log("already exists");
            console.log("event_id",event._id)
            
            // const index = favEvents.indexOf(event._id)
            // console.log(index);
            // const result = favEvents.splice(index,1);
            // console.log(result)
            
           const result = favEvents.filter((favEvent)=>{
               
                return favEvent !== event._id
            })

           setFavEvents(result)
       
        }else{
            console.log("does not already exist");
            
            setFavEvents(cur=>[...cur,event._id]);
        }
  }

  const handleClick = async (e) =>{
    e.preventDefault();

    const obj = {
        fullname,
        favEvent:favEvents
    }
    console.log(obj)


   
  
    const response = await fetch(`http://localhost:4000/api/user/addFav`,{
    method:'POST',
    body: JSON.stringify(obj),
    headers:{
        'Content-Type' : "application/json",
        'Authorization':`Bearer ${user.token}`
    }
    });
    const json = await response.json();
    console.log(json.favEvent)


    if(response.ok){
    console.log("added to user succesfully");
    
    }

}

    return (<div>
        <h1>This is home</h1>
        <p>Welcome to Gather in Faith<br/></p>
        
        {!user && (<div>
        <p>If you are new here, register</p>
        <button onClick={redirectToSignup}>Register</button>
        <p>If you have been here before, log in</p>
        <button onClick={redirectToLogin}>login</button>
       </div>)}

       {user && (<div> 

        <h1>All events</h1>
        <div className = "events"> 
            {events && events.map((event)=>{

                return (<div key={event._id}>

                    <button onClick={() => deleteEvent(event)}>X</button>
                    <EvtDetails evt={event} />
                    <button onClick={()=> {
                    addFav(event);
                    }}>+</button>
                <br/>
                </div>)
            })
            }
            <button onClick={handleClick}>Add to my Fav</button>
        
        </div>
       </div>)
       }
       
        
    </div>)

}

export default Home;
