import { useEffect, useState } from "react";

const EvtDetails = ({evt}) =>{
    console.log("view",evt.club);
   
    

    const [isEditing,setEditing] = useState(false);
    const [eventName, setEventName] = useState(evt.eventName);
    const [eventDescription,setEventDescription] = useState(evt.eventDescription);
    const [eventDate,setEventDate] = useState((new Date(evt.startTime)).toISOString().substring(0, 10));
    const [eventStart,setStart] = useState((new Date(evt.startTime)).toISOString().substring(11, 19));
    const [eventEnd,setEnd] = useState((new Date(evt.endTime)).toISOString().substring(11, 19));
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

  

    useEffect(() => {
        const fetchClubs = async() =>{
            const response = await fetch('http://localhost:4000/api/club/getClubs');
            const json = await response.json();
            console.log("here",json)
            setClubs(json);
            // setClubs(body.map(item => item.clubName));
            // console.log(body.map(item => item.clubName))
        }
        fetchClubs();
        
    }, []);


    

 

    const updateEvent = async(e) => {
        e.preventDefault();

        const startTime = `${eventDate.toString()}T${eventStart.toString()}Z`;
        const endTime = `${eventDate.toString()}T${eventEnd.toString()}Z`;
        const event = {
            eventName: eventName,
            eventDescription:eventDescription,
            startTime: startTime,
            endTime: endTime,
            contactName: contactName,
            contactEmail: contactEmail,
            club: clubId
        };

        console.log(eventName);
        console.log(startTime);
        console.log(endTime);
        console.log(contactName);
        console.log(contactEmail);
        console.log(clubId);

        //https://gatherinfaith-backend.herokuapp.com/api/${evt._id}

        const response = await fetch(`http://localhost:4000/api/event/${evt._id}`,{
            method:'PATCH',
            body: JSON.stringify(event),
            headers:{
                'Content-Type' : "application/json"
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
                <label>Event Name</label>
            <input 
            type="text"
            value={eventName}
            onChange = {(e)=>setEventName(e.target.value)}
            />
            <br/>
            <label>Event Description</label>
            <input 
            type="text"
            value={eventDescription}
            onChange = {(e)=>setEventDescription(e.target.value)}
            />
            <br/>
           <label>Event date</label>
            <input
            type="date" 
            value={eventDate}
            onChange = {(e)=>setEventDate(e.target.value)}
            />
        <br/>
        <label>Event start time</label>
            <input
            type="time"
            value={eventStart}
            onChange = {(e)=>setStart(e.target.value)} />
        <br/>
        <label>Event end time</label>
            <input
            type="time"
            value={eventEnd}
            onChange = {(e)=>setEnd(e.target.value)}
             />
        <br/>
          <label>Contact Name</label>
            <input 
            type="text"
            value={contactName}
            onChange = {(e)=>setConName(e.target.value)}
            />
            <br/>
              <label>Contact Email</label>
            <input 
            type="text"
            value={contactEmail}
            onChange = {(e)=>setConEmail(e.target.value)}
            />
            <br/>
              <label>Club Name</label>
            {/* <input 
            type="text"
            value={clubName}
            onChange = {(e)=>setClubName(e.target.value)}
            /> */}
            <select id="clubList" 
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
            <button onClick={updateEvent}> update </button>
            <br/><br/>
            </div>
            }   

            {/* viewing events from the database (not editing) */}
            {!isEditing && evt.club && (
                <div>
                    <h4 style={{display: "inline-block"}}>{eventName}</h4>
                    <button onClick={() => setEditing(true)}>Edit</button>
                    <p>event Description: {eventDescription}</p>
                    <p>start time: {eventStart}</p>
                    <p>end time: {eventEnd}</p>
                    <p>Contact Name: {contactName}</p>
                    <p>Contact Email : {contactEmail}</p>
                    <p>Club Name : {clubName}</p>
                   
                </div>
            )
            }

        </div>
    )

}

export default EvtDetails;