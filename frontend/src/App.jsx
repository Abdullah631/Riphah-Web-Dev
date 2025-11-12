import { Route, Routes } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Home from "./pages/Home";
import Create from "./pages/Create";
import Update from "./pages/Update";
import Delete from "./pages/Delete";
import Welcome from "./pages/Welcome";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dash" element={<Dashboard />} />
      <Route path="/home" element={<Home />} />
      <Route path="/create" element={<Create />} />
      <Route path="/update" element={<Update />} />
      <Route path="/delete" element={<Delete />} />
    </Routes>
  );
}

export default App;
