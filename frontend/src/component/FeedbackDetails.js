import { useEffect, useState } from "react";
import { useHref } from "react-router-dom";
import { useAuthContext } from "../hooks/useAuthContext";

const FeedbackDetails = ({feedback}) =>{
    const options = [
        {label:"choose",value:false},
        {label:"no",value:false},
        {label:"yes",value:true},
    ];

    console.log("view feedback event",feedback.event);
    const { user } = useAuthContext();

    const [isEditing,setEditing] = useState(false);
    const [eventName,setEventName] = useState(
        ()=>{
            if(feedback.event){
                return feedback.event.eventName;
            }
            });

    const [eventID,setEventID] = useState( ()=>{ 
        if(feedback.event){
        return feedback.event._id;
    }});

    const [rating,setRating]= useState(feedback.rating);
    const [comment,setComment] = useState(feedback.comment);
    const [isChristian,setChristian] = useState(feedback.isChristian);
    const [isMember,setMember] = useState(feedback.isMember);
    const [allEvents,setAllEvents] = useState([]);
    const [christianText,setChristianText] = useState(options[0].label);
    const [memberText,setmemberText] = useState(options[0].label);

    useEffect(()=>{
        //console.log(christianText);
        console.log(isChristian);

    },[])
    
   
    

    useEffect(() => {
        const fetchEvts = async() =>{
            const response = await fetch('https://gatherinfaith-backend.herokuapp.com/api/event',{
                headers:{
                    'Authorization':`Bearer ${user.token}`,
                }

            });

            const json = await response.json();
            setAllEvents(json);
           
        }
        if(user){
            fetchEvts();       
        }

    }, [user]);

    const updateFeedback = async(e) =>{
        e.preventDefault();
        if(!user){
            console.log("must be logged in to update feedback");
            return
        }
        const feedbackObj = {
            event:eventID,
            rating,
            comment,
            isChristian,
            isMember
        }

        console.log(feedbackObj);


        const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/feedback/updateFeedback/${feedback._id}`,{
            method:'PATCH',
            body: JSON.stringify(feedbackObj),
            headers:{
                'Content-Type' : "application/json",
                'Authorization':`Bearer ${user.token}`,
                   
            }
        });

        const json = await response.json();
        console.log("json",json)

        

        setEditing(false);

    
    }


    return(
        <div>{isEditing &&
            <div>
                <label>Select an event</label>
        <select 
        className= "select select-bordered bg-white select-sm w-full max-w-xs"
        value = {eventName}
        onChange={(e)=>{ 
            const option = e.target.options[e.target.selectedIndex];
            console.log(option.id,option.value)
            setEventID(option.id);
            setEventName(option.value);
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

        <button className='btn btn-xs btn-outline' onClick={updateFeedback}>Update Feedback </button>

            </div>
            }



             {!isEditing && feedback.event && (
                <div className="card w-96 bg-base-300  text-primary-content">
                     <div className="card-body">
                     <h4 className="card-title items-center text-center">{eventName}</h4>
                    
                    <p>event rating : {rating}</p>
                    <p>event feedback : {comment}</p>
                    <p>User is a christian : {`${isChristian}`}</p>
                    <p>User is a member of a Christian club on campus:  {`${isMember}`}</p>
                    <div className="card-actions justify-center">
                    <button className='btn btn-xs'onClick={() => setEditing(true)}>Edit</button>
                    </div>
                    </div>
                    
                </div>
             )
            }

        </div>
    );



}

export default FeedbackDetails;


