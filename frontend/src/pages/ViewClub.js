import { useEffect, useState } from 'react';
import ClubDetails from '../component/ClubDetails';
import { useAuthContext } from '../hooks/useAuthContext';

const ViewClub = () => {
    const { user } = useAuthContext();
    const [clubs,setClubs] = useState([]);
    const [error,setError] = useState(null)

    useEffect(()=>{
        const fetchClubs = async() =>{
            const resp = await fetch("https://gatherinfaith-backend.herokuapp.com/api/club/getClubs",{
                headers:{
                    'Authorization':`Bearer ${user.token}`,
                }
            });
            const json = await resp.json();
            if(resp.ok){
                setClubs(json);
            }
        }
        if(user){
            fetchClubs();
        }
       
    },[user])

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



    return (<div>
        <h1>Look at the clubs!</h1>

        {user && user.user.userType  &&(
             <div className = "clubs">
             {clubs && clubs.map((club)=>{
                 return <div key={club._id}>
 
     
                    <ClubDetails evt={club} />
                    
                     </div>
             })}
         </div>

        )
        }
     
       
    </div>)

}

export default ViewClub;



