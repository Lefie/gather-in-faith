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
            const response = await fetch('https://gatherinfaith-backend.herokuapp.com/api/club/getClubs',{
                headers:{
                    'Authorization':`Bearer ${user.token}`,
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
            setError("must be logged in to create a new event")
            console.log("must be logged in to create a new event")
            return;
        }else if(user.user.userType=== "student"){
            setError("must be a chaplain/student leader to create a new event")
            console.log("must be a chaplain / student leader to create a new event");
            return;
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
            setError("Choose your own club please")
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
        const response = await fetch('https://gatherinfaith-backend.herokuapp.com/api/event',{
            method:'POST',
            body: JSON.stringify(event),
            headers:{
                'Content-Type' : "application/json",
                'Authorization':`Bearer ${user.token}`,
                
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



    return (<div className='prose p-10'>
        
        <h1>Event form </h1>
        <h3>Fill out the details of this form </h3>
       
       
        <form className = "p-10" onSubmit = {submitForm}>
            <label><b>Event Name</b></label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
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
            onChange = {(e)=>setEventDate(e.target.value)}
            />

        <br/>
    
        <label><b>Event start time</b></label>
            <input
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="time"
            value={eventStart}
            onChange = {(e)=>setStart(e.target.value)} />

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
            <select id="clubList" 
            value={clubName}
            className= "select select-bordered bg-white select-sm w-full max-w-xs"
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

         <button className='btn btn-xs'> create </button>
           
         {error && <div>{error}</div>}
        </form>
       

    </div>);

}

export default CreateEvent;
