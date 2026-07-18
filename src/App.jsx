import { Routes, Route } from "react-router-dom";

import Splash from "./pages/splash";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Scanner from "./pages/scanner";
import Profile from "./pages/profile";
import Statistics from "./pages/statistics";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Splash />} />

      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<Dashboard />} />

       <Route path="/scanner" element={<Scanner />} />

       <Route path="/profile" element={<Profile />} />

       <Route path="/statistics" element={<Statistics />} />

    </Routes>
  );
}

export default App;
