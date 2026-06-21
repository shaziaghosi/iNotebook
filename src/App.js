import './App.css';
import {
  BrowserRouter as Router,
  Routes,
  Route,

} from "react-router-dom";
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import NoteState from './context/notes/NoteState';
import '@fortawesome/fontawesome-free/css/all.min.css';
 import Alert from './components/Alert';
 import Login from './components/Login';
 import SignUp from './components/SignUp';
 import {useState} from 'react';

function App() {
  const [mode, setMode] = useState("light");

const toggleMode = () => {
  if (mode === "light") {
    setMode("dark");
    document.body.style.backgroundColor = "#001529";
    document.body.style.color = "white";
  } else {
    setMode("light");
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
  }
};
  const [alert,setAlert] = useState(null);
  const showAlert = (message,type)=>{
    setAlert({
      msg:message,
      type:type
    })
    setTimeout(()=>{
      setAlert(null);
    },1500);
  }
  return (
    <NoteState>
      <Router>
        <Navbar mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />

        <div className="container">
          <Routes>
           <Route path="/" element={<Home showAlert={showAlert} mode={mode} />} />
            <Route path="/about" element={<About mode={mode} />} />
            <Route path="/login" element={<Login  showAlert={showAlert} />} />
            <Route path="/SignUp" element={<SignUp showAlert={showAlert} />} />
          </Routes>
        </div>

      </Router>
    </NoteState>
  );
}

export default App;
