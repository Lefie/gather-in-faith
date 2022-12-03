import { useEffect, useState } from "react";
import { useAuthContext } from "../hooks/useAuthContext";
import { useNavigate } from "react-router-dom";

const UserDetails = ({u}) =>{
    const navigate = useNavigate();
    const { user } = useAuthContext();
    const [userId,setUserId] = useState(user.user._id);
    const [isEditing,setEditing] = useState(false);
    //usertype, fullname,email,password,club
    const [userType,setUserType] = useState(()=>{
        if(u){
            return u.userType
        }});
    const [fullname,setFullname] = useState(()=>{
        if(u){
            return u.fullname
        }});

    const [email,setEmail] = useState( ()=>{if(u){
        return u.email
    }});

   
 
    /*
    ()=>{if(u){
        return u.password
    }}
    */
    const [clubName,setClubName] = useState(()=>{
        if(u && u.club){
            return u.club.clubName
        }
    })
    const [clubId,setClubId] = useState(()=>{
        if(u &&u.club){
            return u.club._id
        }
    })

    const [clubs,setClubs] = useState(null);

    const [error,setError] = useState(null);
    const [isLoading,setIsLoading]=useState(null)

    const options = [
        {label:"choose a role",value:-1},
        {label:"chaplain",value:0},
        {label:"student",value:1},
        {label:"student leader",value:2}
    ];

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

     const handleSubmit = async(e) =>{
        e.preventDefault();
        setIsLoading(true)

        if(!user){
            console.log("must be logged in to update feedback");
            return
        }
        const updateInfo = {
            userType,
            fullname,
            email,
            club:clubId
        }
        console.log(updateInfo)
        console.log(userId)

        const response = await fetch(`https://gatherinfaith-backend.herokuapp.com/api/user/updateUser/${userId}`,{
            method:'PATCH',
            body: JSON.stringify(updateInfo),
            headers:{
                'Content-Type' : "application/json",
                'Authorization':`Bearer ${user.token}`,
                   
            }
        });

        const json = await response.json();
        // console.log("UPDATED USER IS HERE",json.userType);
        // console.log(json.fullname)
      
        if(!response.ok){
            setError(json.error)
            setIsLoading(false)
        }
        if(response.ok){
            let newAuthContext = JSON.parse(localStorage.getItem("user"));
            newAuthContext.user = json; 
            console.log("ASJLfghaiuohgajlsd")
            console.log(newAuthContext)
            console.log(json)
            localStorage.setItem('user', JSON.stringify(newAuthContext));

            setIsLoading(false)
            setError(null);
            setEditing(false)
            setTimeout("location.reload(true);",1500);
            // console.log(userType)
            // console.log(fullname);
            // console.log(password)
            
        }

    }

 

  


    return (<div>

        {isEditing && u &&
        (
            <div>
            <h2>You are editing </h2>
            
            <form className="update">
                <label><b>You are a ...?</b></label>
                          <select
                          className="select select-bordered bg-white select-sm w-full max-w-xs"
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
            
                          <label><b> Full Name: </b> </label>
                          <input type="text" placeholder="your name" className="input bg-white input-bordered input-sm w-full max-w-xs"
                           value={fullname}
                            onChange={(e)=>{setFullname(e.target.value)}}
                            />

                         
                        
                          <br/>
             
                          <label><b>Email: </b></label>
                          <input type="email" placeholder="email"
                          className="input bg-white input-bordered input-sm w-full max-w-xs"
                          value={email}
                         onChange={(e)=>{setEmail(e.target.value)}} /> 
                          <br/>
             
                         
                        
                          <label><b>Change your club membership: </b></label>
                          <select 
                          className= "select select-bordered bg-white select-sm w-full max-w-xs"
                          onChange={(e)=>{
                              const option = e.target.options[e.target.selectedIndex];
                              console.log("value",option.value);
                              setClubName(option.value)
                              setClubId(option.id)
                          }}>
                           <option 
                           value="choose">Choose your club or skip</option>
                          {clubs && clubs.map((club)=>{
                              return <option key={club._id} id={club._id}>{club.clubName}</option>
                              })}
             
             
                          </select>
                          <br/>
             
                          <button className="btn btn-xs" disabled={isLoading} onClick={handleSubmit}>Update</button>
                          {error && <div>{error}</div>}
             
            </form>
            </div>
        )}
     

        {!isEditing && u && (
            <div className="card w-96 bg-base-300  text-primary-content">
                <div className="card-body">
                    <div className="card-title"> About You! </div>
                <p><b>Role: </b> {userType}</p>
                <p><b>Name: </b> {fullname}</p>
                <p><b>email: </b>{email}</p>
                <p><b>club: </b> {clubName? clubName:"You are not part of a club yet :("}</p>
                <div className="card-actions justify-center">
                    <button className="btn btn-xs " onClick={() => {
                            if(user){
                        setEditing(true)
                    }else{
                        console.log("must be logged in");
                    }}}>Edit</button>

                <button className="btn btn-xs btn-outline" onClick={() => {
                            if(user){
                        navigate("/changepassword");
                    }else{
                        console.log("must be logged in");
                    }}}>Change Password</button>
                </div>
                </div>
               
               
            </div>
        )}

    </div>)



}
export default UserDetails;