import { useAuthContext } from "../hooks/useAuthContext";
import { useEffect,useState } from "react";
import EvtDetails from '../component/EvtDetails';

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


    useEffect(()=>{
        const fetchUser = async() =>{
            const response = await fetch(`http://localhost:4000/api/user/getUser/${userId}`,{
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
            const response = await fetch("http://localhost:4000/api/event",{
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
            const response = await fetch('http://localhost:4000/api/club/getClubs',{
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


   

    return(<div>
        {user && (
        <div>
            <p>Welcome {user.user.fullname}</p>
            <p>Show events from my fellowship</p>
            <p>Show my favorite events </p>
           
            {clubs &&
                clubs.map((club)=>{
                    const userType = user.user.userType
                    console.log(club);

                    if(club._id === user.user.club){
                      return( 
                      <div >
                        <p key="cool">You are a {userType} at {club.clubName} </p>
                        </div>
                      )
                    }

                    
                })
            }
            <h2>All events from your club</h2>
            {events &&
                events.map((event)=>{
                    console.log("event",event);
                    console.log("user club id",user.user.club)
                    if(event.club._id == user.user.club){
                        return(
                        <div>
                            <EvtDetails evt={event} />
                        </div>)
                    }

                })

            }


            <h2>My Fav Events</h2>

           

            {favEvents &&
                favEvents.map((fav)=>{
                    console.log("favo",fav);

                    return (<div>
                        <EvtDetails evt={fav} />
                    </div>)

                })

            }

           

            
        </div>
     
        )}

    </div>)

}

export default UserDashboard;

// {displayFav &&
//     displayFav.map((fav)=>{
//         return(<div>

//             <EvtDetails evt={fav} />
//         </div>)
//     })


// }