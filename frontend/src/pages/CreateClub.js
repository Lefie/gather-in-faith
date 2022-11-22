
import { useState, useEffect } from 'react';
const CreateClub = () =>{
    const options = [
        {label:"undergraduate",value:0},
        {label:"graduate",value:1},
        {label:"undergrads and grads",value:2}
    ];

    const [clubName, setClubName] = useState('');
    const [clubDescription,setClubDescription] = useState('');
    const [clubDenomination,setClubDenomination] = useState('');
    const [clubAudience,setClubAudience] =useState(options[0].label); 
    const [error,setError] = useState(null);

    

    const handleSubmit = async (e) =>{
        e.preventDefault();
        const object = {
            clubName,
            clubDescription,
            clubDenomination,
            clubAudience
        };

        console.log(object);

     

        const response = await fetch("https://gatherinfaith-backend.herokuapp.com/api/createClub",{
            method:'POST',
            body: JSON.stringify(object),
            headers:{
                'Content-Type' : "application/json"
            }
        });

        const json = await response.json();
        if(!response.ok){
            
            setError(json.error);
        }
        if(response.ok){
            setClubName('');
            setClubDescription('');
            setClubDenomination('');
            setClubAudience(options[0].label);
            setError(null);
            console.log("New club added");
        }
     

    }



    return (<div>

        <h1>Register your club!</h1>
        <p> Tell us something about your club </p>
        <form onSubmit={handleSubmit}>
            <label>What is the name of your club ?</label>
            <input 
            type="text"
            value={clubName}
            onChange = {(e)=>setClubName(e.target.value)}
            />
            <br/>
            <label>Enter a brief description of your club </label>
            <input 
            type="text"
            value={clubDescription}
            onChange = {(e)=>setClubDescription(e.target.value)}
            />

            <br/>
            <label>What is your club denomination </label>
            <input 
            type="text"
            value={clubDenomination}
            onChange = {(e)=>setClubDenomination(e.target.value)}
            />
            
            <br/>
            <label> Is your club going to target undergrads, grads students, or both ?</label>
           
             <select value = {clubAudience} onChange={(e)=>{
                setClubAudience(e.target.value);
                console.log(options);
             }} >
             {options.map((option)=>{
                return <option key = {option.value} value={option.label}>{option.label}</option>
             })}
                
            </select>
         <button> submit </button>
        </form>
    </div>)

}

export default CreateClub;

