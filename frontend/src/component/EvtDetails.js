import { useEffect, useState } from "react";
import { useAuthContext } from "../hooks/useAuthContext";

const EvtDetails = ({evt}) =>{
    //console.log("view",evt); //2022-12-13T15:15:00.000Z
    //2022-12-13T15:15Z
    // const test = '2022-12-13T15:15Z'
    // console.log("Test",test)
    // const res =  (new Date(test)).toISOString().substring(0, 10) + " " + 
    // (new Date(test)).toISOString().substring(11, 19)
    // console.log(res) 
    //2022-12-13 15:15:00

   
    
    const { user } = useAuthContext();
    const [isEditing,setEditing] = useState(false);
    const [eventName, setEventName] = useState(evt.eventName);
    const [eventDescription,setEventDescription] = useState(evt.eventDescription);
    const [eventDate,setEventDate] = useState((new Date(evt.startTime)).toISOString().substring(0, 10));
    const [eventStart,setStart] = useState(
        (new Date(evt.startTime)).toISOString().substring(11, 19)
    );
    const [eventEnd,setEnd] = useState(
        (new Date(evt.endTime)).toISOString().substring(11, 19)
        );
    const [contactName,setConName] = useState(evt.contactName);
    const [contactEmail,setConEmail] = useState(evt.contactEmail);
    const [clubName,setClubName] = useState(()=>{
        if(evt.club){
            return evt.club.clubName;
    }}); //evt.club.clubName

    const [clubId,setClubId] = useState(()=>{
        if(evt.club){
            return evt.club._id;
    }});
    const [clubs,setClubs] = useState(null);

  
    //https://gatherinfaith-backend.herokuapp.com/api/

    useEffect(() => {
        const fetchClubs = async() =>{
            const response = await fetch('https://gatherinfaith-backend.herokuapp.com/api/club/getClubs',{
                headers:{
                    'Authorization':`Bearer ${user.token}`,
                }
            });
            const json = await response.json();
            console.log("here",json)
            setClubs(json);
            // setClubs(body.map(item => item.clubName));
            // console.log(body.map(item => item.clubName))
        }
        if(user){
            fetchClubs();
        }
        
    }, [user]);


    

    const updateEvent = async(e) => {
        e.preventDefault();
        // console.log(eventDate);
        // console.log(eventStart);
        // console.log(eventEnd);

        
        if(!user){
            console.log("must be logged in first");
            return;
        }

        const userClub = user.user.club;

        

       
        const startTime = `${eventDate.toString()}T${eventStart.toString()}Z`;
        const endTime = `${eventDate.toString()}T${eventEnd.toString()}Z`;

    //     console.log(startTime)
    //     console.log(endTime)
      
    //    console.log(eventName);
    //    console.log(eventDate)
    //    console.log(eventStart)
    //    console.log(eventEnd)
      
    //    console.log(contactName);
    //    console.log(contactEmail);
    //    console.log(clubId);

        const event = {
            eventName: eventName,
            eventDescription:eventDescription,
            startTime: startTime,
            endTime: endTime,
            contactName: contactName,
            contactEmail: contactEmail,
            club: clubId
        };

      


        //https://gatherinfaith-backend.herokuapp.com/api/${evt._id}

        const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/event/${evt._id}`,{
            method:'PATCH',
            body: JSON.stringify(event),
            headers:{
                'Content-Type' : "application/json",
                'Authorization':`Bearer ${user.token}`,
            }
        });

        // const json = await response.json();
        // console.log(json);

        setEditing(false);
      
    }

    return (
        <div className = "event-details">
            {isEditing && 
                <div>
                <label><b>Event Name</b></label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            placeholder="event name"
            type="text"
            value={eventName}
            onChange = {(e)=>setEventName(e.target.value)}
            />
            <br/>
            <label><b>Event Description</b></label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="text"
            value={eventDescription}
            onChange = {(e)=>setEventDescription(e.target.value)}
            />
            <br/>
           <label><b>Event date</b></label>
            <input
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="date" 
            value={eventDate}
            onChange = {(e)=>{
                setEventDate(e.target.value) 
                console.log(e.target.value)}}
            />
        <br/>
        <label><b>Event start time</b></label>
            <input
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="time"
            value={eventStart}
            onChange = {(e)=>{setStart(e.target.value)
            console.log(e.target.value)}} />
        <br/>
        <label><b>Event end time</b></label>
            <input
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="time"
            value={eventEnd}
            onChange = {(e)=>setEnd(e.target.value)}
             />
        <br/>
          <label><b>Contact Name</b></label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="text"
            value={contactName}
            onChange = {(e)=>setConName(e.target.value)}
            />
            <br/>
              <label><b>Contact Email</b></label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="text"
            value={contactEmail}
            onChange = {(e)=>setConEmail(e.target.value)}
            />
            <br/>
              <label><b>Club Name</b></label>
            {/* <input 
            type="text"
            value={clubName}
            onChange = {(e)=>setClubName(e.target.value)}
            /> */}
            <select id="clubList" 
            className= "select select-bordered bg-white select-sm w-full max-w-xs"
            value={clubName}
            onChange = {
                (e)=>{
                    // const option = document.querySelector(`#${e.target.id}`);
                    const option = e.target.options[e.target.selectedIndex];
                    console.log(option);
                    
                    setClubId(option.id)
                    console.log("id",option.id);
                    setClubName(option.value);
                    console.log(option.value)
                }
                }>
               {clubs && clubs.map((club)=>(

                   <option key={club._id} id={club._id}>{club.clubName}</option>
               ))}
            </select>

            <br/>
            <button className="btn btn-xs" onClick={updateEvent}> update </button>
            <br/><br/>
            </div>
            }   

            {/* viewing events from the database (not editing) */}
            {!isEditing && evt.club && (
                <div className="card w-96 bg-base-300  text-primary-content">
                     <div className="card-body"> 
                     <div className="card-title items-center text-center">{eventName}</div>
                     <p><b>event Description: </b> {eventDescription}</p>
                    <p><b>start time: </b> {eventDate} {eventStart}</p>
                    <p><b>end time: </b>{eventDate} {eventEnd}</p>
                    <p><b>Contact Name: </b>{contactName}</p>
                    <p><b>Contact Email :</b> {contactEmail}</p>
                    <p><b> Club Name :</b> {clubName}</p>
                    <div className="card-actions justify-center">
                    { user && user.user.userType !== "student" && (user.user.club ===clubId) && (
                        <button className="btn btn-sm "  onClick={() => {
                            if(user.user.club ===clubId){
                                 setEditing(true)
                            }
                        }}>Edit</button>
                    )
                    }
                    </div>
                     </div>
                   
                
                   
                </div>
            )
            }

        </div>
    )

}

export default EvtDetails;