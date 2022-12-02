
import {Link } from 'react-router-dom';
import { useLogout } from '../hooks/useLogout';
import { useAuthContext } from '../hooks/useAuthContext';

const Navbar = () =>{
    const {logout} = useLogout();
    const {user} = useAuthContext();


    const handleClick = () =>{
        logout();
        
    }

    return (
    <header>
        <div className = "nav-container">

        <Link to = "/">
        <h3 className = "logo">GatherInFaith</h3>
        </Link>
        
        <Link to = "/createevent">
        <h4 className = "page">create event</h4>
        </Link>
        <Link to = "/viewevent">
        <h4 className = "page">View ALL Events</h4>
        </Link>
        <Link to ="/registerClub">
            <h4 className = "page"> register your club</h4>
        </Link>
        <Link to ="/viewClubs">
            <h4 className = "page"> View clubs</h4>
        </Link>
        <Link to ="/createFeedback">
            <h4 className = "page"> Submit a feedback form !</h4>
        </Link>
       
        <Link to="/viewFeedback">
            <h4 className="page"> View feedbacks!</h4>
        </Link>

        <Link to="/dashboard">
            <h4 className="page"> My Dashboard</h4>
        
        </Link>
        {user && user.user.userType==="chaplain"&&(<div>
            <div style={{ color: 'blue', lineHeight : 10, padding: 20 }} className="secretMeesage" >Here is your secret message</div>
        </div>)}
        {user && (
             <div>
                <span>welcome {user.user.fullname}!</span>
             <button onClick={handleClick}>Log out</button>
            </div>
        )}
       
        
        
           
        </div>
    </header>
    )

}

export default Navbar;

//uncleb@gmail.com
//123456