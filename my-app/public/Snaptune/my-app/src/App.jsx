import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import MuseFlow from "./components/Museflow";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />         
        <Route path="/museflow" element={<MuseFlow />} /> 
      </Routes>
    </Router>
  );
}

export default App;
