import { useState } from 'react';

const CreateEvent = () =>{
    const [eventName, setEventName] = useState('');
    const [eventDate,setEventDate] = useState('');
    const [eventStart,setStart] = useState('');
    const [eventEnd,setEnd] = useState('');
    const [contactName,setConName] = useState('');
    const [contactEmail,setConEmail] = useState('');
    const [clubName,setClubName] = useState('');
    const [error,setError] = useState(null);

    const submitForm = async(e) =>{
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

        const response = await fetch('https://gatherinfaith-backend.herokuapp.com/api',{
            method:'POST',
            body: JSON.stringify(event),
            headers:{
                'Content-Type' : "application/json"
            }
        });

        const json = await response.json();
        if(!response.ok){
            
            setError(json.error);
        }
        if(response.ok){
            setEventName('');
            setEventDate('');
            setStart('');
            setEnd('');
            setConName('');
            setConEmail('');
            setClubName('');
            setError(null);
            console.log("New event added");
        }


    }

    

    return (<div>
        
        <h1>Event form </h1>
        <p>Fill out the details of this form </p>
        <form className = "eventForm" onSubmit = {submitForm}>
            <label>Event Name</label>
            <input 
            type="text"
            value={eventName}
            onChange = {(e)=>setEventName(e.target.value)}
            />
           <label>Event date</label>
            <input
            type="date" 
            value={eventDate}
            onChange = {(e)=>setEventDate(e.target.value)}
            />
        
        <label>Event start time</label>
            <input
            type="time"
            value={eventStart}
            onChange = {(e)=>setStart(e.target.value)} />
        
        <label>Event end time</label>
            <input
            type="time"
            value={eventEnd}
            onChange = {(e)=>setEnd(e.target.value)}
             />


          <label>Contact Name</label>
            <input 
            type="text"
            value={contactName}
            onChange = {(e)=>setConName(e.target.value)}
            />
              <label>Contact Email</label>
            <input 
            type="text"
            value={contactEmail}
            onChange = {(e)=>setConEmail(e.target.value)}
            />
              <label>Club Name</label>
            <input 
            type="text"
            value={clubName}
            onChange = {(e)=>setClubName(e.target.value)}
            />

        <button> create </button>
           
            
        </form>

    </div>);

}

export default CreateEvent;
