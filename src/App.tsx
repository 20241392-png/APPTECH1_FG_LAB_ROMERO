import MemberCard from "./MemberCard";

const App = () => {
  const members = [
    {
      name: "Jyra Balong",
      course: "IT",
      status: "Active",
      email: "jyra@gmail.com",
      phone: "(123) 456-7890",
      activities: ["Orientation", "Workshop", "Club Meeting"],
    },
    {
      name: "Jane Rose T. Romero",
      course: "IT",
      status: "Inactive",
      email: "jane@gmail.com",
      phone: "987-654-3210",
      activities: ["Fundraiser", "Seminar", "Volunteer Event"],
    },
    {
      name: "Ryza Francisco",
      course: "IT",
      status: "Active",
      email: "ryza@gmail.com",
      phone: "987-654-3210",
      activities: ["Project Planning", "Social Event", "Leader Training"],
    },
  ];

  return (
    <>
      <h1>University Club Member Dashboard</h1>
      <hr></hr>
      <section>
        <h2>Member List</h2>
        {members.map((member, index) => (
          <MemberCard
            key={index}
            name={member.name}
            course={member.course}
            status={member.status}
            email={member.email}
            phone={member.phone}
            activities={member.activities}
          />
        ))}
      </section>
    </>
  );
};

export default App;

