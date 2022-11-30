import { useEffect, useState } from 'react';
import ClubDetails from '../component/ClubDetails';

const ViewClub = () => {

    const [clubs,setClubs] = useState([]);
    useEffect(()=>{
        const fetchClubs = async() =>{
            const resp = await fetch("http://localhost:4000/api/club/getClubs");
            const json = await resp.json();
            if(resp.ok){
                setClubs(json);
            }
        }
        fetchClubs();
    },[])

    const deleteClub = async(event) => {
        const response = await fetch(`http://localhost:4000/api/club/deleteClub/${event._id}`,{
            method:'DELETE',
            headers:{
                'Content-Type' : "application/json"
            }
        });

        setClubs(clubs.filter((e)=> e._id != event._id));

    }



    return (<div>
        <h1>Look at the clubs!</h1>
        <div className = "clubs">
            {clubs && clubs.map((club)=>{
                return <div key={club._id}>

                    <button onClick={()=>deleteClub(club)}> X  </button>
    
                   <ClubDetails evt={club} />
                   
                    </div>
            })}
        </div>
    </div>)

}

export default ViewClub;

