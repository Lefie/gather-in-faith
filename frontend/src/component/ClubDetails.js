import { useEffect, useState } from "react";
import { useAuthContext } from "../hooks/useAuthContext";

const ClubDetails = ({evt}) =>{
    console.log(evt);
    const { user } = useAuthContext();
    const [isEditing, setEditing] = useState(false);
    const [clubName,setClubName] = useState(evt.clubName);
    const [clubDescription,setClubDescription] = useState(evt.clubDescription);
    const [clubDenomination,setClubDenomination] = useState(evt.clubDenomination);
    const [clubAudience,setClubAudience] = useState(evt.clubAudience);

    const options = [
        {label:"undergraduate",value:0},
        {label:"graduate",value:1},
        {label:"undergrads and grads",value:2}
    ];

    const updateEvent = async(e) => {
        e.preventDefault();
        if(!user){
            console.log("must be logged in");
            return;
        }

       
        const clubObj = {
            clubName,
            clubDescription,
            clubDenomination,
            clubAudience
        };

       

        //https://gatherinfaith-backend.herokuapp.com/api/${evt._id}
        //http://localhost:4000/api/

        const response = await fetch(`http://localhost:4000/api/club/updateClub/${evt._id}`,{
            method:'PATCH',
            body: JSON.stringify(clubObj),
            headers:{
                'Content-Type' : "application/json",
                'Authorization':`Bearer ${user.token}`
            }
        });
      

        const json = await response.json();
        console.log(json);

        setEditing(false);
      
    }


    return (
        <div className = "club-details">
            {isEditing &&
            <div>
                <label>Club Name</label>
                <input 
            type="text"
            value={clubName}
            onChange = {(e)=>setClubName(e.target.value)}
            />
            <br/>
            <label>Club Description</label>
                <input 
            type="text"
            value={clubDescription}
            onChange = {(e)=>setClubDescription(e.target.value)}
            />
            <br/>
            <label>Club Denomination</label>
                <input 
            type="text"
            value={clubDenomination}
            onChange = {(e)=>setClubDenomination(e.target.value)}
            />
            <br/>
            <label>Club Audience</label>
            <select value = {clubAudience} onChange={(e)=>{
                setClubAudience(e.target.value);
                console.log(options);
             }} >
             {options.map((option)=>{
                return <option key = {option.value} value={option.label}>{option.label}</option>
             })}
                
            </select>
               
            <br/>

            <br/>
            <button onClick={updateEvent} > update </button>
            
            </div>

            }


             {!isEditing &&
            <div>
            <h4 style={{display: "inline-block"}}>{clubName}</h4>
            <button  onClick={() => {
                if(user){
                    setEditing(true)
                }else{
                    console.log("must be logged in");
                }
                }}>Edit</button>
            <p>club description: {clubDescription}</p>
            <p>club denomination: {clubDenomination}</p>
            <p>club audience: {clubAudience}</p>
            </div>
            }
    </div>
    )

}

export default ClubDetails;