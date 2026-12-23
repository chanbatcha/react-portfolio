
import React, { useState } from "react";
import "./usestate.css";
import Card from "./Card";

const UseStateTask = () => {
  const [users, setUser] = useState([
    { id: 1, name: "Chan", email: "chan@gmail.com", phone: "12345" },
    { id: 2, name: "Sundari", email: "sundari@gmail.com", phone: "23456" },
    { id: 3, name: "Sheela", email: "sheela@gmail.com", phone: "34567" },
    { id: 4, name: "Rahul", email: "rahul@gmail.com", phone: "45678" },
    { id: 5, name: "Priya", email: "priya@gmail.com", phone: "56789" },
    { id: 6, name: "Arun", email: "arun@gmail.com", phone: "67890" },
    { id: 7, name: "Kumar", email: "kumar@gmail.com", phone: "78901" },
    { id: 8, name: "Divya", email: "divya@gmail.com", phone: "89012" },
    { id: 9, name: "Ajay", email: "ajay@gmail.com", phone: "90123" },
    { id: 10, name: "Meena", email: "meena@gmail.com", phone: "01234" },
  ]);

  const updateName = (id) => {
    const newName = prompt("Enter your new name:");

    if (newName === null || newName.trim() === "") return;

    let allusers = [...users];
    let index = users.findIndex((ele) => ele.id === id);

    allusers[index] = { ...allusers[index], name: newName };
    setUser(allusers);
  };

  const updateEmail = (id) => {
    const newEmail = prompt("Enter your new email:");

    if (newEmail === null || newEmail.trim() === "") return;

    let allusers = [...users];
    let index = users.findIndex((ele) => ele.id === id);

    allusers[index] = { ...allusers[index], email: newEmail };
    setUser(allusers);
  };

  const updatePhoneNumber = (id) => {
    const newPhone = prompt("Enter your new phone number:");

    if (newPhone === null || newPhone.trim() === "") return;

    let allusers = [...users];
    let index = users.findIndex((ele) => ele.id === id);

    allusers[index] = { ...allusers[index], phone: newPhone };
    setUser(allusers);
  };

  return (
    <div className="home">
      <div className="cards">
        {users.map((user) => {
          return (
            <Card
              key={user.id}
              user={user}
              updateName={updateName}
              updateEmail={updateEmail}
              updatePhoneNumber={updatePhoneNumber}
            />
          );
        })}
      </div>
    </div>
  );
};

export default UseStateTask;
