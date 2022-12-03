
import { useState, useEffect } from 'react';
import { useAuthContext } from '../hooks/useAuthContext';

const SignUp = () =>{

    const [clubs,setClubs] = useState([]);
    const [clubId,setClubId] = useState(null);
    const [clubName,setClubName] = useState('');
    const [userType,setUserType]=useState('');
    const [fullname,setFullname]=useState('');
    const [email,setEmail] =useState('');
    const [password,setPassword]=useState('');
    const [error,setError] = useState(null);
    const [isLoading,setIsLoading]=useState(null)
    const { dispatch } = useAuthContext();
    

    const options = [
        {label:"choose a role",value:-1},
        {label:"chaplain",value:0},
        {label:"student",value:1},
        {label:"student leader",value:2}
    ];

    useEffect(() => {
        const fetchClubs = async() =>{
            const response = await fetch('https://gatherinfaith-backend.herokuapp.com/api/club/getClubs');
            const json = await response.json();
            console.log("here",json)
            setClubs(json);
           
        }
        fetchClubs();
        
    }, []);

    useEffect(()=>{
        console.log(userType);
    },[userType])

    useEffect(()=>{
        console.log(clubName);
    },[clubName])

    useEffect(()=>{
        if(clubName==="choose"){
            setClubId(null)
        }
        console.log(clubId);
    },[clubId])

    const handleSubmit = async(e) =>{
        e.preventDefault();
        setIsLoading(true)
        const newUser = {
            userType,
            fullname,
            email,
            password,
            club:clubId
        }
        console.log(newUser.password.length)

        const response = await fetch('https://gatherinfaith-backend.herokuapp.com/api/user/signup',{
            method:'POST',
            body: JSON.stringify(newUser),
            headers:{
                'Content-Type' : "application/json",
            }
        });

        const json = await response.json();
        if(!response.ok){
            setIsLoading(false)
            setError(json.error);
        }
        if(response.ok){
            localStorage.setItem('user',JSON.stringify(json));
            dispatch({type: 'LOGIN', payload:json});
            setIsLoading(false)
            setUserType('')
            setFullname('')
            setPassword('')
            setEmail('')
            setClubName('');
            setClubId(null);
            setError(null);

            console.log("New user added");

        }


    }


    return (<div className='prose p-10'>
        <h1>Sign up here!</h1>
        <form className="signup">
            <label>You are a ...?</label>
            <select
             className= "select select-bordered bg-white select-sm w-full max-w-xs"
            value={userType}
            onChange={(e)=>{
                const option = e.target.options[e.target.selectedIndex];
                setUserType(option.value);
            }}>
            {options.map((option)=>{
                    return <option key={option.value} value={option.label}>{option.label}</option>
                })}

            </select>
            <br/>

            <label> Full Name </label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="text"
            value={fullname}
            onChange={(e)=>{setFullname(e.target.value)}}
            
            /> 
            <br/>

            <label>Email</label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="email" 
            value={email}
            onChange={(e)=>{setEmail(e.target.value)}} /> 
            <br/>

            <label>Password</label>
            <input 
            className="input bg-white input-bordered input-sm w-full max-w-xs"
            type="password" value={password} onChange={(e)=>{setPassword(e.target.value)}} />
            <br/>

            <label>Select a club you are a member of (You can skip)</label>
            <select 
             className= "select select-bordered bg-white select-sm w-full max-w-xs"
            onChange={(e)=>{
                const option = e.target.options[e.target.selectedIndex];
                console.log("value",option.value);
                setClubName(option.value)
                setClubId(option.id)
               
            }}>
             <option value="choose">Choose your club or skip</option>
            {clubs && clubs.map((club)=>{
                return <option key={club._id} id={club._id}>{club.clubName}</option>
                })}


            </select>
            <br/>

            <button 
            className="btn btn-outline"
            disabled={isLoading} onClick={handleSubmit}>Sign up</button>
            {error && <div>{error}</div>}

        </form>

    </div>)

}

export default SignUp;