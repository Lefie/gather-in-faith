import { useState, useEffect } from 'react';
import { useAuthContext } from '../hooks/useAuthContext';

const CreateEvent = () =>{
    const { user } = useAuthContext();
    const [eventName, setEventName] = useState('');
    const [eventDescription,setEventDescription] = useState('');
    const [eventDate,setEventDate] = useState('');
    const [eventStart,setStart] = useState('');
    const [eventEnd,setEnd] = useState('');
    const [contactName,setConName] = useState('');
    const [contactEmail,setConEmail] = useState('');
    const [clubName,setClubName] = useState('');
    const [error,setError] = useState(null);
    const [clubs,setClubs] = useState(null);
    const [clubId,setClubId] = useState('');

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

  

    const submitForm = async(e) =>{
        e.preventDefault();
        console.log(user);
        const userClub = user.user.club;

      

        if(!user){
            console.log("must be logged in to create a new event")
            return
        }else if(user.user.userType=== "student"){
            console.log("must be a chaplain / student leader to create a new event");
            return
        }

        /*
        const event_date = eventDate;
        const event_start = eventStart;
        const event_end = eventEnd

        console.log(event_date);
        console.log(event_start);
        console.log(event_end);
        console.log(eventDate.toString());
        */
        
        const startTime = `${eventDate.toString()}T${eventStart.toString()}Z`;
        const endTime = `${eventDate.toString()}T${eventEnd.toString()}Z`;

        console.log(startTime) //2022-12-13T15:15Z
        console.log(endTime)

      
       
        const event = {
            eventName: eventName,
            eventDescription:eventDescription,
            startTime: startTime,
            endTime: endTime,
            contactName: contactName,
            contactEmail: contactEmail,
            club: clubId 
        };
        if(userClub!==event.club){
            console.log("Choose your own club please");
            return;
        }

        console.log(event)


        /*
        console.log(event.eventName);
        console.log("event start time",event.startTime);
        console.log(event.endTime);
        console.log(event.contactName);
        console.log(event.contactEmail);
        console.log(event.club);
        */
       
        

        //https://gatherinfaith-backend.herokuapp.com/api/users/
        //https://gatherinfaith-backend.herokuapp.com/api
        const response = await fetch('http://localhost:4000/api/event',{
            method:'POST',
            body: JSON.stringify(event),
            headers:{
                'Content-Type' : "application/json",
                'Authorization':`Bearer ${user.token}`
                
            }
        });

        const json = await response.json();
      
        if(!response.ok){
            
            setError(json.error);
        }
        if(response.ok){
            setEventName('');
            setEventDescription('');
            setEventDate('');
            setStart('');
            setEnd('');
            setConName('');
            setConEmail('');
            setClubName('');
            setClubId('');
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
            <select id="clubList" 
            value={clubName}
            onChange = {
                (e)=>{
                    console.log(e.target.options);
                    const option = e.target.options[e.target.selectedIndex];
                    console.log("id",option.value);
                    setClubId(option.id)
                    setClubName(option.value);
                }
                }>

                <option key='0' id='0'>Choose a club</option>

               {clubs && clubs.map((club)=>{

                    return <option key={club._id} id={club._id}>{club.clubName}</option>
                })}
            </select>
            <br/>

        <button> create </button>
           
            
        </form>

    </div>);

}

export default CreateEvent;
