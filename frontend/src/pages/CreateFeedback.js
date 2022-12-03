
import { useState, useEffect } from 'react';
import { useAuthContext } from '../hooks/useAuthContext';

const CreateFeedback = () =>{

    const options = [
        {label:"choose",value:false},
        {label:"no",value:false},
        {label:"yes",value:true},
    ];
    const {user} = useAuthContext();
    const [event,setEvent] = useState("");
    const [eventID,setEventID] = useState('');
    const [rating,setRating] = useState(0);
    const [comment,setComment] = useState('');
    const [isChristian,setChristian] = useState(options[0].value);
    const [christianText,setChristianText] = useState(options[0].label);
    const [isMember,setMember] = useState(options[0].value); // if the user is a member of any club on campus 
    const [memberText,setmemberText] = useState(options[0].label);
    const [allEvents,setAllEvents] = useState([]); //fetching all the events 
    const [error,setError] = useState(null);

       //fetch a list of events
       useEffect(()=>{
        const fetchEvents = async() =>{
            const response = await fetch("https://gatherinfaith-backend.herokuapp.com/api/event",{
                headers:{
                    'Authorization':`Bearer ${user.token}`,
                }
            });
            const json = await response.json();
            setAllEvents(json);
        }
        if(user){
            fetchEvents();
        }
       
       
    },[user])

   

    const handleSubmit = async(e) => {
        e.preventDefault();
        if(!user){
            console.log("must be logged in to submit a feedback");
            return;
        }


        const feedbackObj = {
            event:eventID,
            rating,
            comment,
            isChristian,
            isMember
        };

        console.log(feedbackObj);

        const response = await fetch('https://gatherinfaith-backend.herokuapp.com/api/feedback/createFeedback',{
            method:'POST',
            body: JSON.stringify(feedbackObj),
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
            setEvent('');
            setRating(0);
            setComment('');
            setChristian(options[0].value);
            setChristianText(options[0].label);
            setMember(options[0].value);
            setmemberText(options[0].label);
            setError(null);
            console.log("new feedback added");
        }

    
    }

    // useEffect( () => {
    //     console.log("I'm here",isChristian);
    // }, [isChristian]);
    // useEffect( () => {
    //     console.log(christianText);
    // }, [christianText]);

    // useEffect( () => {
    //     console.log("I'm member",isMember);
    // }, [isMember]);
    // useEffect( () => {
    //     console.log(memberText);
    // }, [memberText]);

 


    return (<div className='prose p-10'>
        <h1>Submit a feedback</h1>
      <form className="feedbackForm" onSubmit={handleSubmit}>
        <label>Select an event</label>
        <select 
        className= "select select-bordered bg-white select-sm w-full max-w-xs"
        value = {event}
        onChange={(e)=>{ 
            const option = e.target.options[e.target.selectedIndex];
            console.log(option.id,option.value)
            setEventID(option.id);
            setEvent(option.value);
         }
        }
        > 
          <option value="choose an event">choose an event</option>
        {allEvents && allEvents.map((event)=>{
          
            return <option key={event._id} id={event._id}> {event.eventName}</option>
        }
        )}
        </select> 
        <br/>
        <label>Just a few questions about you...</label>
        <label>Are you a Christian ? </label>
        <select 
        className= "select select-bordered bg-white select-sm w-full max-w-xs"
        value={christianText}
        onChange={(e)=>{
         
            const option = e.target.options[e.target.selectedIndex];
            console.log(option);
            setChristian(option.id);
            setChristianText(option.label);

            
        }} >
           {options && options.map((option)=>{
            return <option key = {option.label} id={`${option.value}`} value={option.label}>{option.label}</option>

           })}

        </select>
       
        <br/>

        <label>Are you a member of any Christian club on campus ? </label>
        <select 
        className= "select select-bordered bg-white select-sm w-full max-w-xs"
        value={memberText}
        onChange={(e)=>{
            const option = e.target.options[e.target.selectedIndex];
            setMember(option.id);
            setmemberText(option.label);
            
        }} >
           
           {options && options.map((option)=>{
            return <option key = {option.label} id={`${option.value}`} value={option.label}>{option.label}</option>

           })}
           
        </select>
       
        <br/>


        <label>Rate your experience with this event on a scale of 1 to 10 </label>
        <input 
        className="input bg-white input-bordered input-sm w-full max-w-xs"

        type="Number"
        min="0"
        max="10"
        value={rating}
        onChange={(e)=>{
            setRating(e.target.value)}}
        />
        <br/>

        <label>Write your feedback here</label>
        <input 
        className="input bg-white input-bordered input-sm w-full max-w-xs"
        type="text"
        value={comment}
        onChange={(e)=>{setComment(e.target.value)}}
        />
        <br/>

        <button className="btn btn-xs">Submit </button>
       

      </form>
      {error && <div>{error}</div>}

    </div>)



}

export default CreateFeedback;