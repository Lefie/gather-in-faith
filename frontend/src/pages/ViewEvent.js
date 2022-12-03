import { useEffect, useState } from 'react';
import EvtDetails from '../component/EvtDetails';
import { useAuthContext } from '../hooks/useAuthContext';

const ViewEvent = () =>{
    const [events, setEvents] = useState([]);
    const { user } = useAuthContext();
    const [userId,setUserId] = useState(user.user._id);
    const [favEvents,setFavEvents] = useState([]);
    const [fullname,setFullname] = useState(user.user.fullname);

    useEffect(()=>{
        //https://gatherinfaith-backend.herokuapp.com/api/
        // https://gatherinfaith-backend.herokuapp.com/api
        const fetchEvts = async() =>{
            const resp = await fetch("https://gatherinfaith-backend.herokuapp.com/api/event",{
                headers:{
                    'Authorization':`Bearer ${user.token}`,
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
    

    // https://gatherinfaith-backend.herokuapp.com/api/${event._id}
    const deleteEvent = async(event) => {
        if(!user){
            console.log("must be logged in to delete");
            return
        }
        const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/event/${event._id}`,{
            method:'DELETE',
            headers:{
                'Content-Type' : "application/json",
                'Authorization':`Bearer ${user.token}`,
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
   

       
      
        const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/user/addFav`,{
        method:'POST',
        body: JSON.stringify(obj),
        headers:{
            'Content-Type' : "application/json",
            'Authorization':`Bearer ${user.token}`,
        }
        });
        const json = await response.json();
        console.log(json.favEvent)


        if(response.ok){
        console.log("added to user succesfully");
        
        }

    }
   
    


    return (<div className ="viewEvents">
        <h1 >View Event </h1>
        <div className ="events">
            {events && events.map((event)=>{
            return <div key={event._id}>
                <button onClick={() => deleteEvent(event)}>X</button>
                <EvtDetails evt={event} />
                <button onClick={()=> {
                    addFav(event);
                    }}>+</button>

                
                <br/>
                </div>
            })}
            <button onClick={handleClick}>Add to my Fav</button>
        </div>
        {user && user.user.password &&(
        <div>{user.user.password}</div>
       )
       }
    </div>);
}

export default ViewEvent;