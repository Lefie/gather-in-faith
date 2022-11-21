
import {BrowserRouter,Routes,Route} from 'react-router-dom';

import Home from "./pages/Home";
import Navbar from "./component/Navbar";
import CreateEvent from './pages/CreateEvent';
import ViewEvent from './pages/ViewEvent';
import CreateClub from './pages/CreateClub';
import ViewClub from './pages/ViewClub';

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
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
