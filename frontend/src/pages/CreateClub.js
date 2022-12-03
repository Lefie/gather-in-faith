
import { useState, useEffect } from 'react';
import { useAuthContext } from '../hooks/useAuthContext';


const CreateClub = () =>{
    const options = [
        {label:"undergraduate",value:0},
        {label:"graduate",value:1},
        {label:"undergrads and grads",value:2}
    ];
    const { user } = useAuthContext();

    console.log(user);
    
    const [clubName, setClubName] = useState('');
    const [clubDescription,setClubDescription] = useState('');
    const [clubDenomination,setClubDenomination] = useState('');
    const [clubAudience,setClubAudience] =useState(options[0].label); 
    const [userId,setUserId] = useState(user.user._id);
    const [userClub,setUserClub] = useState(()=>{
        if(user && user.user.club){
           return true
        }
        else {
            return false;
        }
        
    });
    const [error,setError] = useState(null);

    

    const handleSubmit = async (e) =>{
        e.preventDefault();
        
    

        if(!user){
            console.log("must be logged in")
            setError("must be logged in");
            return;
        }

        if(user.user.userType!=="chaplain"){
            console.log("Sorry, you cannot register a club");
            setError("Sorry, you cannot register a club");
            return;
        }

        if(userClub){
            console.log("You already have a club. ");
            setError("You already have a club. ");
            return;
        }

        console.log(userId);

      

        const object = {
            clubName,
            clubDescription,
            clubDenomination,
            clubAudience
        };

        console.log(object);

     

        const response = await fetch("http://localhost:4000/api/club/createClub",{
            method:'POST',
            body: JSON.stringify(object),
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

            const clubObj = {
                club:json._id
            }
            console.log(clubObj)
            
        
            const addToProfile = await fetch(`http://localhost:4000/api/user/updateUser/${userId}`,{
    
                method:'PATCH',
                body: JSON.stringify(clubObj),
                headers:{
                    'Content-Type' : "application/json",
                    'Authorization':`Bearer ${user.token}`
                }
    
            })

            const json2 = await addToProfile.json();
            if(!addToProfile.ok){
                console.log(json2.error);
            }
            if(addToProfile.ok){
                setUserClub(true)
                console.log("user profile updated");
            }
            
            setClubName('');
            setClubDescription('');
            setClubDenomination('');
            setClubAudience(options[0].label);
            setError(null);
            console.log("New club added");
        }

   
     

    }

    



    return (<div className='prose p-10'>

        <h1>Register your club!</h1>
        <p> Tell us something about your club </p>
        <form onSubmit={handleSubmit}>
            <label>What is the name of your club ?</label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="text"
            value={clubName}
            onChange = {(e)=>setClubName(e.target.value)}
            />
            <br/>
            <label>Enter a brief description of your club </label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="text"
            value={clubDescription}
            onChange = {(e)=>setClubDescription(e.target.value)}
            />

            <br/>
            <label>What is your club denomination </label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="text"
            value={clubDenomination}
            onChange = {(e)=>setClubDenomination(e.target.value)}
            />
            
            <br/>
            <label> Is your club going to target undergrads, grads students, or both ?</label>
           
             <select className= "select select-bordered bg-white select-sm w-full max-w-xs"
             value = {clubAudience} onChange={(e)=>{
                setClubAudience(e.target.value);
                console.log(options);
             }} >
             {options.map((option)=>{
                return <option key = {option.value} value={option.label}>{option.label}</option>
             })}
                
            </select>
            <br/>
         <button className='btn btn-xs'> submit </button>
        </form>
        {error && <div>{error}</div>}
    </div>)

}

export default CreateClub;

