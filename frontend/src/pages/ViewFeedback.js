import { useEffect, useState } from 'react';
import FeedbackDetails from '../component/FeedbackDetails';
import { useAuthContext } from '../hooks/useAuthContext';

const ViewFeedback = () =>{
    const {user} = useAuthContext();
    const [feedbacks,setFeedbacks] = useState([]);
    const [filteredFeedbacks,setFilteredFeedbacks] = useState([]);
    const [feedbacksMapping, setFeedbacksMapping] = useState({});
    const [events, setEvents] = useState([])
    const [eventName,setEventName] = useState([]);
    const [eventId,setEventId] = useState([]);


    useEffect(()=>{
        //https://gatherinfaith-backend.herokuapp.com/api/
        // https://gatherinfaith-backend.herokuapp.com/api
        const fetchEvts = async() =>{
            const resp = await fetch("https://gatherinfaith-backend.herokuapp.com/api/event",{
                headers:{
                    'Authorization':`Bearer ${user.token}`,
                    }            
                });
            const json = await resp.json();
            if(resp.ok){
                setEvents(json);
            }
        }

        if(user){
            fetchEvts();
        } 

    },[user]);


    useEffect(()=>{

        const fetchFeedbacks = async() =>{
            const response = await fetch("https://gatherinfaith-backend.herokuapp.com/api/feedback/getFeedback",{
                headers:{
                    'Authorization':`Bearer ${user.token}`,
                }
            });
            const json = await response.json();

            if(response.ok){
                setFeedbacks(json);
            }
        }
        if(user){
            fetchFeedbacks()
        }

    },[user])

    const deleteFeedback = async(fb) =>{
        if(!user){
            console.log("must be logged in to delete");
            return
        }

        const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/feedback/deleteFeedback/${fb._id}`,{
            method:'DELETE',
            headers:{
                'Content-Type' : "application/json",
                'Authorization':`Bearer ${user.token}`,
            }
        });

        setFeedbacks(feedbacks.filter((e)=> e._id != fb._id));

    }

    return (<div className='prose p-10'>
        
        <h1>View Feedbacks</h1>
    
        <select id="eventList" 
         className= "select select-bordered bg-white select-sm w-full max-w-xs"
            value={eventName}
            onChange = {
                (e)=>{
                    console.log(e.target.options);
                    const option = e.target.options[e.target.selectedIndex];
                    console.log("id",option.id);
                    setEventName(option.value);
                    setEventId(option.id);
                }
                }>

                <option key='0' id='0'>Choose an event</option>
               {events && events.map((event)=>{

                    return <option key={event._id} id={event._id}>{event.eventName}</option>
                })}
            </select>

        <div className="FB">
            {feedbacks && feedbacks.map((fb)=>{
                
                
                if(fb.event && (fb.event._id === eventId)){

                   return (<div key={fb._id} id={fb._id}>
                    
                    <FeedbackDetails feedback={fb} />
                    {user && user.user.userType === "chaplain" && (
                        <button className="btn btn-xs"onClick={() => deleteFeedback(fb)}>delete feedback</button>
                    )}
                           
                    </div>)
                }

            })}
         
        </div>

    </div>)

}

export default ViewFeedback;