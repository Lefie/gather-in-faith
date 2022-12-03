import { useAuthContext } from "../hooks/useAuthContext";
import { useEffect,useState } from "react";
import EvtDetails from '../component/EvtDetails';
import ClubDetails from "../component/ClubDetails";

const UserDashboard = () =>{
    const {user} = useAuthContext();
    console.log(user);
 
    const [clubs,setClubs] = useState(null);
    const [club,setClub] = useState(null);
    const [events,setEvents] = useState([]);
    const [displayFav,setDisplay] = useState([]);
    const [userId,setUserId] = useState(user.user._id);
    const [curUser,setUser] = useState(null);
    const [favEvents,setFavEvents] = useState([]);
    const [error,setError] = useState(null);


    useEffect(()=>{
        const fetchUser = async() =>{
            const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/user/getUser/${userId}`,{
                headers:{
                    'Authorization':`Bearer ${user.token}`
                }
            });
            const json = await response.json();
            setUser(json)

        }
        if(user){
            fetchUser()
        }
        

    },[user])
   

    useEffect(()=>{
        const fetchEvents = async() =>{
            const response = await fetch("https://gatherinfaith-backend.herokuapp.com/api/event",{
                headers:{
                    'Authorization':`Bearer ${user.token}`
                }
            });
            const json = await response.json();
            setEvents(json);
        }
        if(user){
            fetchEvents();
        }
       
       
    },[user])




    useEffect(() => {
        const fetchClubs = async() =>{
            const response = await fetch('https://gatherinfaith-backend.herokuapp.com/api/club/getClubs',{
                headers:{
                    'Authorization':`Bearer ${user.token}`
                }
            });
            const json = await response.json();
            console.log("here",json)
            setClubs(json);
           
        }
        if(user){
            fetchClubs();
        }
        
        
    }, [user]);



   useEffect(()=>{
    if(curUser){
        console.log(curUser.favEvent)
        setFavEvents(curUser.favEvent);
    }
    console.log("ABSOLUTE FAVORITE",favEvents)
   
   },[curUser,favEvents])

   useEffect(()=>{
    if(curUser)
    console.log("current user",curUser)

   },[curUser])

   const deleteClub = async(event) => {
    if(!user){
      setError("must be logged in");
      console.log('must be logged in')
      return;
    }

    const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/club/deleteClub/${event._id}`,{
        method:'DELETE',
        headers:{
            'Content-Type' : "application/json",
            'Authorization':`Bearer ${user.token}`,
        }
    });

    setClubs(clubs.filter((e)=> e._id != event._id));

}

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

            setEvents(events.filter((e)=> e._id !== event._id));

        }


   

    return(<div className="p-10">
        {user && (
        <div>

            <article className="prose">
            <h2>Welcome {user.user.fullname} !</h2>
            <h2>You Info</h2>

            {!user.user.club && 
                <div> 
                    <h3>You don't belong to any club yet... Go browse a club and update your setting! </h3>
                </div>
            }

            {clubs &&
                clubs.map((club)=>{
                    const userType = user.user.userType
                    //console.log(club);

                    if(club._id === user.user.club){
                      return( 
                      <div >
                        <p key="cool">You are a {userType} at {club.clubName} </p>
                        <h2>Here is your club</h2>
                        <ClubDetails evt={club} />
                        {user && user.user.userType === "chaplain" &&(
                            <button className="btn btn-xs bg-error" onClick={()=>deleteClub(club)}> Delete your club  </button>
                        )}
                       
                        </div>
                      )
                    }
                   

                    
                })
            }

            {user.user.club &&(
                <div>
                <h2>All events from your club</h2>
                {events &&
                events.map((event)=>{
                    console.log("event",event);
                    console.log("user club id",user.user.club)
                    if(event.club._id == user.user.club){
                        return(
                        <div>
                            <EvtDetails evt={event} />
                            {user && user.user.userType === "chaplain" && (
                                 <button className="btn btn-xs bg-error" onClick={()=>deleteEvent(event)}> Delete your event</button>
                            )}
                           
                        </div>)
                    }
                })
            }  
                </div>
            )}


            <h2>My Fav Events</h2>
            {user.user.favEvent.length===0 && (
                <div> <h3> Go browse some events!  </h3> </div>
            )
            }

            {favEvents &&
                favEvents.map((fav)=>{
                    console.log("favo",fav);

                    return (<div className="prose p-5">
                       
                        <EvtDetails evt={fav} />
                       
                    </div>)

                })

            }


            </article>
         
           
    
        </div>
     
        )}

    </div>)

}

export default UserDashboard;

