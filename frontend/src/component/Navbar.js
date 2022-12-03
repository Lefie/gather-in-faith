
import {Link } from 'react-router-dom';
import { useLogout } from '../hooks/useLogout';
import { useAuthContext } from '../hooks/useAuthContext';

const Navbar = () =>{
    const {logout} = useLogout();
    let {user} = useAuthContext();


    const handleClick = () =>{
        logout();
        
    }

    return (
    <header>
        <div className = "navbar bg-base-100">
        <div className="flex-1">
            <Link to = "/">
            <h3 className = "btn btn-outline btn-ghost normal-case text-xl">GatherInFaith</h3>
            </Link>
        </div>

        <div className='flex-none'>
        <ul className="menu menu-horizontal p-0">


        <li><a> 
            <Link to="/dashboard">
            <h4 > My Dashboard</h4>
            </Link>
        </a></li>

      <li><a> 
        <Link to="/setting">
        <h4 className="page"> My Setting</h4>
        </Link>
        </a></li>

      

      <li tabIndex={0}>
        <a>
          Menu
          <svg className="fill-current" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"/></svg>
        </a>
        <ul className="p-2 bg-base-100">
            {user && user.user.userType !== "student" && (
                <div>
                 <li><a> 
                    <Link to = "/createevent">
                    <h4 >create event</h4>
                    </Link></a></li>

                 <li><a>
                <Link to="/viewFeedback">
                 <h4> View feedbacks!</h4>
                </Link></a></li>
                 </div>
            )}

        {user && user.user.userType === "chaplain" && (
            <div>
            <li><a> 
             <Link to ="/registerClub">
             <h4 > register your club</h4>
            </Link>
            </a></li>
            </div>
        )
        }
          <li><a> <Link to ="/createFeedback">
            <h4 > Submit a feedback form !</h4>
            </Link></a></li>

          <li><a><Link to ="/viewClubs">
            <h4 > View clubs</h4>
            </Link></a></li>

            <li><a><Link to ="/">
            <h4 > View Events</h4>
            </Link></a></li>
        </ul>
      </li>

      <li><a> <span> Hello {user.user.fullname} :D</span></a></li>
        <li><a> 
        <button onClick={handleClick} className="btn btn-outline">Log out</button>
        </a></li>
 
    </ul>
        </div>
       
    
       
        
           
        </div>
    </header>
    )

}

export default Navbar;

//uncleb@gmail.com
//123456