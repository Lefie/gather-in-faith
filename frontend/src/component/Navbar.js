
import {Link } from 'react-router-dom';
const Navbar = () =>{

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
        <h4 className = "page">view events</h4>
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
        
        
           
        </div>
    </header>
    )

}

export default Navbar;