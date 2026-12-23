const Student_id_card = () => {
  let empdata = [
    {
      ename: "Sundari",
      role: "sr.React Developer",
      email: "sundari@gmail.com",
    },
    {
      ename: "Sheela",
      role: "Intern",
      email: "sheela@gmail.com",
    },
    {
      ename: "Shakila",
      role: "Manager",
      email: "shakila@gmail.com",
    },
    {
      ename: "Mala",
      role: "HR",
      email: "mala@gmail.com",
    },
    {
      ename: "Leela",
      role: "Jr.React Developer",
      email: "leela@gmail.com", 
    },
  ];

  return (
    <div className="homepage">
      {empdata.map((employee) => {
        return (
          <div className="card" style={employee.role ==="Intern"? {backgroundColor: "yellow"}:employee.role ==="HR"
            ? { backgroundColor: "lightgreen" }: {}}>
            <div className="img-section">
              <div className="image"><img className="good" src="
              " alt="" /></div>
            </div>
            <div className="details-section">
              <h2 className="chat">Name: {employee.ename}</h2>
              <h3 className="chat"> Role: {employee.role}</h3> 
              <p className="chat">Email: {employee.email}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Student_id_card;