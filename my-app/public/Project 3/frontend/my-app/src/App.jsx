
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homefeed from "components/Homefeed";
import Postdetail from "components/Postdetail";
import Createpost from "components/Createpost";
import Admindashboard from "components/Admindashboard";
import Login from "components/Login";
import Signup from "components/Signup";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homefeed />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/post/:id" element={<Postdetail />} />
        <Route path="/create" element={<Createpost />} />
        <Route path="/admin" element={<Admindashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
