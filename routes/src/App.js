import logo from './logo.svg';
import "./App.css"
import Navbar from './component/Navbar';
import Home from "./component/Home"
import Contact from "./component/Contact"
import { BrowserRouter as Router , Routes, Route }from "react-router-dom";

function App() {
  return (
  <>
  <Router>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path='/contact' element={<Contact/>}/>
    </Routes>
  </Router>

  </>
  );
}

export default App;
