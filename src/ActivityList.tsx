type ActivityProps = {
    label: string;
    onClick: () => void;
  };
  
  function Activity({ label, onClick }: ActivityProps) {
    return <button onClick={onClick}>{label}</button>;
  }
  
  function ActivityList() {
    return (
      <div>
        <h1>Member Activities</h1>
        <Activity label="Activity 1" onClick={() => alert("Activity 1")} />
        <Activity label="Activity 2" onClick={() => alert("Activity 2")} />
        <Activity label="Activity 3" onClick={() => alert("Activity 3")} />
      </div>
    );
  }
  
  export default ActivityList;
  