import { useState } from "react";

function Hydration() {

  const [water,setWater] = useState("");

  const save = () => {
    localStorage.setItem("water",water);
    alert("Saved");
  };

  return (
    <div className="card">
      <h1>💧 Hydration</h1>

      <input
        type="number"
        placeholder="Water Intake"
        onChange={(e)=>setWater(e.target.value)}
      />

      <button onClick={save}>
        Save Water
      </button>
    </div>
  );
}

export default Hydration;