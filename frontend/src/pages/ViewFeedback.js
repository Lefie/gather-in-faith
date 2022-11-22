import { useEffect, useState } from 'react';
import FeedbackDetails from '../component/FeedbackDetails';

const ViewFeedback = () =>{
    const [feedbacks,setFeedbacks] = useState([]);
    const [filteredFeedbacks,setFilteredFeedbacks] = useState([]);
    const [feedbacksMapping, setFeedbacksMapping] = useState({});

    useEffect(()=>{
        const fetchFeedbacks = async() =>{
            const response = await fetch("https://gatherinfaith-backend.herokuapp.com/api/getFeedback");
            const json = await response.json();
            if(response.ok){
                setFeedbacks(json);
            }
        }
        
        fetchFeedbacks()

        // .then(() => {
        //     const mapping = {};
        //     feedbacks.map(feedback => {
        //         if (!mapping[feedback.event._id]) {
        //             mapping[feedback.event._id] = [];
        //         }
        //         mapping[feedback.event._id].push(feedback);
        //     })
        //     setFeedbacksMapping(mapping);
        //     console.log(feedbacksMapping)
        // });

        

    },[])

    const deleteFeedback = async(fb) =>{
        const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/deleteFeedback/${fb._id}`,{
            method:'DELETE',
            headers:{
                'Content-Type' : "application/json"
            }
        });

        setFeedbacks(feedbacks.filter((e)=> e._id != fb._id));

    }

    return (<div>
        <h1>View Feedbacks</h1>
        <div className="FB">
            {feedbacks && feedbacks.map((fb)=>{
            return <div key={fb._id}>
                <button onClick={() => deleteFeedback(fb)}>X</button>
                <FeedbackDetails feedback={fb} />
                   
                </div>
            })}
         
        </div>

    </div>)

}

export default ViewFeedback;