import { useState } from "react";

function Goals() {

  const [waterGoal,setWaterGoal] = useState(
    localStorage.getItem("waterGoal") || ""
  );

  const [sleepGoal,setSleepGoal] = useState(
    localStorage.getItem("sleepGoal") || ""
  );

  const [activityGoal,setActivityGoal] = useState(
    localStorage.getItem("activityGoal") || ""
  );

  const saveGoals = () => {

    localStorage.setItem(
      "waterGoal",
      waterGoal
    );

    localStorage.setItem(
      "sleepGoal",
      sleepGoal
    );

    localStorage.setItem(
      "activityGoal",
      activityGoal
    );

    alert("Goals Saved");
  };

  return (
    <div className="card">

      <h1>🎯 Goals</h1>

      <input
        placeholder="Water Goal (L)"
        value={waterGoal}
        onChange={(e)=>
          setWaterGoal(e.target.value)
        }
      />

      <input
        placeholder="Sleep Goal (Hours)"
        value={sleepGoal}
        onChange={(e)=>
          setSleepGoal(e.target.value)
        }
      />

      <input
        placeholder="Activity Goal (Minutes)"
        value={activityGoal}
        onChange={(e)=>
          setActivityGoal(e.target.value)
        }
      />

      <button onClick={saveGoals}>
        Save Goals
      </button>

      <br /><br />

      <h3>Current Goals</h3>

      <p>💧 Water: {waterGoal} L</p>
      <p>😴 Sleep: {sleepGoal} Hours</p>
      <p>🏃 Activity: {activityGoal} Minutes</p>

    </div>
  );
}

export default Goals;