import { useState } from "react";

function Sleep() {

  const [sleep,setSleep] = useState("");

  const save = () => {
    localStorage.setItem("sleep",sleep);
    alert("Saved");
  };

  return (
    <div className="card">
      <h1>😴 Sleep</h1>

      <input
        type="number"
        placeholder="Sleep Hours"
        onChange={(e)=>setSleep(e.target.value)}
      />

      <button onClick={save}>
        Save Sleep
      </button>
    </div>
  );
}

export default Sleep;