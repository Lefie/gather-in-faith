import { useEffect, useState } from "react";
import { useAuthContext } from "../hooks/useAuthContext";

const ClubDetails = ({evt}) =>{
    console.log(evt);
    const { user } = useAuthContext();
    console.log("club details user",user)
    const [isEditing, setEditing] = useState(false);
    const [clubName,setClubName] = useState(evt.clubName);
    const [clubDescription,setClubDescription] = useState(evt.clubDescription);
    const [clubDenomination,setClubDenomination] = useState(evt.clubDenomination);
    const [clubAudience,setClubAudience] = useState(evt.clubAudience);
    const [clubId,setClubId] = useState(evt._id)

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
       
        //http://localhost:4000/api/club/updateClub/${evt._id}

        const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/club/updateClub/${evt._id}`,{
            method:'PATCH',
            body: JSON.stringify(clubObj),
            headers:{
                'Content-Type' : "application/json",
                'Authorization':`Bearer ${user.token}`,

            }
        });
      

        const json = await response.json();
        console.log("JSON",json);

        setEditing(false);
      
    }


    return (
        <div className = "prose p-10">
            {isEditing &&
            <div>
                <label><b>Club Name: </b></label>
                <input 
                className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="text"
            value={clubName}
            onChange = {(e)=>setClubName(e.target.value)}
            />
            <br/>
            <label><b>Club Description: </b></label>
                <input 
                className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="text"
            value={clubDescription}
            onChange = {(e)=>setClubDescription(e.target.value)}
            />
            <br/>
            <label><b>Club Denomination: </b></label>
                <input 
                className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="text"
            value={clubDenomination}
            onChange = {(e)=>setClubDenomination(e.target.value)}
            />
            <br/>
            <label><b>Club Audience: </b></label>
            <select 
            className= "select select-bordered bg-white select-sm w-full max-w-xs"
            value = {clubAudience} onChange={(e)=>{
                setClubAudience(e.target.value);
                console.log(options);
             }} >
             {options.map((option)=>{
                return <option key = {option.value} value={option.label}>{option.label}</option>
             })}
                
            </select>
               
            <br/>

            <br/>
            <button className="btn btn-xs" onClick={updateEvent} > update </button>
            
            </div>

            }


             {!isEditing &&
            <div className="card w-96 bg-base-300  text-primary-content p-5">
            <div className="card-body"> 
                 <h4 className="card-title">{clubName}</h4>
                 <p><b>club description:</b> {clubDescription}</p>
                <p><b>club denomination:</b> {clubDenomination}</p>
                <p><b>club audience:</b> {clubAudience}</p>
                <div>
             {user && user.user.userType!=="student" && (user.user.club === clubId)&& (
                <button className="btn btn-sm "  onClick={() => {
                    if(user){
                        setEditing(true)
                    }else{
                        console.log("must be logged in");
                    }
                    }}>Edit</button>
                 )}
            </div>
            </div>
        
            </div>
            }
    </div>
    )

}

export default ClubDetails;