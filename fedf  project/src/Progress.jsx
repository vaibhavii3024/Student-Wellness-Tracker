function Progress() {

  let water =
    Number(localStorage.getItem("water")) || 0;

  let sleep =
    Number(localStorage.getItem("sleep")) || 0;

  let activity =
    Number(localStorage.getItem("activity")) || 0;

  let waterGoal =
    Number(localStorage.getItem("waterGoal")) || 1;

  let sleepGoal =
    Number(localStorage.getItem("sleepGoal")) || 1;

  let activityGoal =
    Number(localStorage.getItem("activityGoal")) || 1;

  let progress = Math.round(
    (
      (water/waterGoal)+
      (sleep/sleepGoal)+
      (activity/activityGoal)
    )/3*100
  );

  if(progress>100) progress=100;

  return (
    <div className="card">

      <h1>📊 Progress</h1>

      <p>Water : {water}</p>
      <p>Sleep : {sleep}</p>
      <p>Activity : {activity}</p>

      <h2>Goal Completion : {progress}%</h2>

    </div>
  );
}

export default Progress;