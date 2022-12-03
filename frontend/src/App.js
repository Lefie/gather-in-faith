
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import { useAuthContext } from './hooks/useAuthContext';

import Home from "./pages/Home";
import Navbar from "./component/Navbar";
import CreateEvent from './pages/CreateEvent';
import ViewEvent from './pages/ViewEvent';
import CreateClub from './pages/CreateClub';
import ViewClub from './pages/ViewClub';
import CreateFeedback from './pages/CreateFeedback';
import ViewFeedback from './pages/ViewFeedback';
import SignUp from './pages/SignUp';
import LogIn from './pages/LogIn';
import UserDashboard from './pages/UserDashboard';
import Setting from './pages/Setting'
import ChangePassword from './pages/ChangePassword';

function App() {
  const { user } = useAuthContext();
  if(user){
    const username = user
    console.log(user);
  }
  

  return (
    <div className="App h-screen w-screen overflow-y-scroll" data-theme="valentine">
      <BrowserRouter>
      {user && 
        < Navbar />
      }
        
     
      
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path='createevent' element = {user ? <CreateEvent /> : <Navigate to ="/" /> } />
      <Route path='viewevent' element = { user ? <ViewEvent /> : <Navigate to="/" />} />
      <Route path='registerClub'element = { user? < CreateClub/> : <Navigate to="/"/> } />
      <Route path='viewClubs'element = { user? < ViewClub/> : <Navigate to = "/"/> } />
      <Route path='createFeedback'element = {user ? < CreateFeedback/> : <Navigate to="/"/>} />
      <Route path="viewFeedback" element = { user ? <ViewFeedback /> : <Navigate to="/"/>} />
      <Route path="signup" element = {!user ? <SignUp /> : <Navigate to="/dashboard" />}/>
      <Route path="login" element = {!user ? <LogIn /> : <Navigate to="/dashboard"  />}/>
      <Route path="dashboard"element ={user ? <UserDashboard /> : <Navigate to="/" />} />
      <Route path="setting" element={user?<Setting /> : <Navigate to="/" />} />
      <Route path="changepassword" element = {user?<ChangePassword />:<Navigate to="/" />} />
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
