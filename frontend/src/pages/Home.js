import { useNavigate } from "react-router-dom";
import { useAuthContext } from '../hooks/useAuthContext';


const Home = () =>{
    const navigate = useNavigate();
    const {user} = useAuthContext();
    console.log("home user",user)

    const redirectToSignup = (e) =>{
        navigate('/signup');
    }

    const redirectToLogin = (e) =>{
        navigate('/login');
    }

    return (<div>
        <h1>This is home</h1>
        <p>Welcome to Gather in Faith<br/></p>
        
        {!user && (<div>
        <p>If you are new here, register</p>
        <button onClick={redirectToSignup}>Register</button>
        <p>If you have been here before, log in</p>
        <button onClick={redirectToLogin}>login</button>
       </div>)}
       
        
    </div>)

}

export default Home;
