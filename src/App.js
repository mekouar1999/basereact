import Navbar from './components/navbar/Navbar';
import Inscription from './components/inscription/Inscription';
import Login from './components/login/Login';
import { Routes, Route } from 'react-router-dom';
import Home from './components/home/Home';
function App() {
  return (
   <>
    <Navbar />
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/inscription" element={<Inscription />} />
    <Route path="/login" element={<Login />} />
   </Routes>
   </>
  );
}

export default App;
