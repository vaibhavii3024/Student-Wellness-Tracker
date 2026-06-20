function Dashboard() {

  const name =
    localStorage.getItem("name") || "Student";

  const age =
    localStorage.getItem("age") || "-";

  const water =
    localStorage.getItem("water") || 0;

  const sleep =
    localStorage.getItem("sleep") || 0;

  const activity =
    localStorage.getItem("activity") || 0;

  const height =
    localStorage.getItem("height");

  const weight =
    localStorage.getItem("weight");

  let bmi = "-";

  if(height && weight){
    bmi = (
      weight /
      ((height/100)*(height/100))
    ).toFixed(1);
  }

  return (
    <div>

      <div className="card">
        <h1>👋 Welcome {name}</h1>
        <p>Age: {age}</p>
      </div>

      <br />

      <div className="card">
        <h2>💧 Water Intake</h2>
        <p>{water} L</p>
      </div>

      <br />

      <div className="card">
        <h2>😴 Sleep Hours</h2>
        <p>{sleep} Hours</p>
      </div>

      <br />

      <div className="card">
        <h2>🏃 Activity</h2>
        <p>{activity} Minutes</p>
      </div>

      <br />

      <div className="card">
        <h2>⚖ BMI</h2>
        <p>{bmi}</p>
      </div>

    </div>
  );
}

export default Dashboard;