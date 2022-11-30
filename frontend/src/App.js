
import {BrowserRouter,Routes,Route} from 'react-router-dom';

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

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
      <h3>------------</h3>
      
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path='createevent' element = {<CreateEvent />} />
      <Route path='viewevent' element = {<ViewEvent />} />
      <Route path='registerClub'element = {< CreateClub/> } />
      <Route path='viewClubs'element = {< ViewClub/> } />
      <Route path='createFeedback'element = {< CreateFeedback/> } />
      <Route path="viewFeedback" element = { <ViewFeedback />} />
      <Route path="signup" element = {<SignUp />}/>
      <Route path="login" element = {<LogIn />}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
