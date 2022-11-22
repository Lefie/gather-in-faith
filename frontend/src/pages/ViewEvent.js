import { useEffect, useState } from 'react';
import EvtDetails from '../component/EvtDetails';

const ViewEvent = () =>{
    const [events, setEvents] = useState([]);
    useEffect(()=>{
        //https://gatherinfaith-backend.herokuapp.com/api/
        // https://gatherinfaith-backend.herokuapp.com/api
        const fetchEvts = async() =>{
            const resp = await fetch("https://gatherinfaith-backend.herokuapp.com/api/");
            const json = await resp.json();
            if(resp.ok){
                setEvents(json);
            }
        }

        fetchEvts();


    },[]);
    

    // https://gatherinfaith-backend.herokuapp.com/api/${event._id}
    const deleteEvent = async(event) => {
        const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/${event._id}`,{
            method:'DELETE',
            headers:{
                'Content-Type' : "application/json"
            }
        });

        setEvents(events.filter((e)=> e._id != event._id));

    }


    return (<div className ="viewEvents">
        <h1 >View Event </h1>
        <div className ="events">
            {events && events.map((event)=>{
            return <div key={event._id}>
                <button onClick={() => deleteEvent(event)}>X</button>
                <EvtDetails evt={event} />
                </div>
            })}
        </div>
    </div>);
}

export default ViewEvent;