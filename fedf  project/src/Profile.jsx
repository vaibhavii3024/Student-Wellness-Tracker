import { useState } from "react";

function Profile() {

  const [name,setName] = useState(
    localStorage.getItem("name") || ""
  );

  const [age,setAge] = useState(
    localStorage.getItem("age") || ""
  );

  const [height,setHeight] = useState(
    localStorage.getItem("height") || ""
  );

  const [weight,setWeight] = useState(
    localStorage.getItem("weight") || ""
  );

  const saveProfile = () => {

    localStorage.setItem("name",name);
    localStorage.setItem("age",age);
    localStorage.setItem("height",height);
    localStorage.setItem("weight",weight);

    alert("Profile Saved");
  };

  return (
    <div className="card">

      <h1>👤 Profile</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        placeholder="Age"
        value={age}
        onChange={(e)=>setAge(e.target.value)}
      />

      <input
        placeholder="Height (cm)"
        value={height}
        onChange={(e)=>setHeight(e.target.value)}
      />

      <input
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e)=>setWeight(e.target.value)}
      />

      <button onClick={saveProfile}>
        Save Profile
      </button>

    </div>
  );
}

export default Profile;