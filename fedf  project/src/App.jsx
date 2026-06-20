import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import Activity from "./Activity";
import Sleep from "./Sleep";
import Hydration from "./Hydration";
import Goals from "./Goals";
import Progress from "./Progress";

function App() {
  return (
    <div className="container">

      <div className="sidebar">
        <h2>💜 Wellness</h2>

        <Link to="/">Dashboard</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/activity">Activity</Link>
        <Link to="/sleep">Sleep</Link>
        <Link to="/hydration">Hydration</Link>
        <Link to="/goals">Goals</Link>
        <Link to="/progress">Progress</Link>
      </div>

      <div className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/activity" element={<Activity />} />
          <Route path="/sleep" element={<Sleep />} />
          <Route path="/hydration" element={<Hydration />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/progress" element={<Progress />} />
        </Routes>
      </div>

    </div>
  );
}

export default App;
