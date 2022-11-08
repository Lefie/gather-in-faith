import { useEffect, useState } from "react";

const EvtDetails = ({evt}) =>{
    const [isEditing,setEditing] = useState(false);
    const [eventName, setEventName] = useState('');
    const [eventDate,setEventDate] = useState('');
    const [eventStart,setStart] = useState('');
    const [eventEnd,setEnd] = useState('');
    const [contactName,setConName] = useState('');
    const [contactEmail,setConEmail] = useState('');
    const [clubName,setClubName] = useState('');
    const [error,setError] = useState(null);

    useEffect(() => {
        const getUTCDate = (date) => date.toISOString();

        const startDate = getUTCDate(new Date(evt.startTime));
        const endDate = getUTCDate(new Date(evt.endTime));

        const dateString = startDate.substring(0, 10);
        const startTimeString = startDate.substring(11, 19)
        const endTimeString = endDate.substring(11, 19)

        setEventName(evt.eventName);
        setConName(evt.contactName);
        setClubName(evt.club);
        setConEmail(evt.contactEmail);
        setEventDate(dateString);
        setStart(startTimeString);
        setEnd(endTimeString);
    }, [])

    const updateEvent = async(e) => {
        e.preventDefault();

        const startTime = `${eventDate.toString()}T${eventStart.toString()}Z`;
        const endTime = `${eventDate.toString()}T${eventEnd.toString()}Z`;
        const event = {
            eventName: eventName,
            startTime: startTime,
            endTime: endTime,
            contactName: contactName,
            contactEmail: contactEmail,
            club: clubName
        };

        const response = await fetch(`http://localhost:4000/api/${evt._id}`,{
            method:'PATCH',
            body: JSON.stringify(event),
            headers:{
                'Content-Type' : "application/json"
            }
        });

        setEditing(false);
        
        evt.eventName = eventName;
        evt.startTime = `${eventDate.toString()}T${eventStart.toString()}Z`;
        evt.endTime = `${eventDate.toString()}T${eventEnd.toString()}Z`;
        evt.contactName = contactName;
        evt.contactEmail = contactEmail;
        evt.club = clubName;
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
            <input 
            type="text"
            value={clubName}
            onChange = {(e)=>setClubName(e.target.value)}
            />
            <br/>
            <button onClick={updateEvent}> update </button>
            <br/><br/>
            </div>
            }   
            {!isEditing &&
                <div>
                    <h4 style={{display: "inline-block"}}>{evt.eventName}</h4>
                    <button onClick={() => setEditing(true)}>Edit</button>
                    <p>start time: {evt.startTime}</p>
                    <p>end time: {evt.endTime}</p>
                    <p>Contact Name: {evt.contactName}</p>
                    <p>Contact Email : {evt.contactEmail}</p>
                    <p>Club Name : {evt.club}</p>
                </div>
            }

        </div>
    )

}

export default EvtDetails;