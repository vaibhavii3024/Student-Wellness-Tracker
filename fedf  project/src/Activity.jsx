import { useState } from "react";

function Activity() {

  const [activity,setActivity] = useState("");

  const save = () => {
    localStorage.setItem("activity",activity);
    alert("Saved");
  };

  return (
    <div className="card">
      <h1>🏃 Activity</h1>

      <input
        type="number"
        placeholder="Minutes"
        onChange={(e)=>setActivity(e.target.value)}
      />

      <button onClick={save}>
        Save Activity
      </button>
    </div>
  );
}

export default Activity;