import React, { useState, useEffect } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users",
        );
        setListOfUser(response.data);
      } catch (error) {
        console.error("Erreur:", error);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="App">
      <h1>
        <i className="fas fa-users" style={{ marginRight: "10px" }}></i>
        Annuaire des utilisateurs
      </h1>
      <div className="user-grid">
        {listOfUser.map((user) => (
          <div key={user.id} className="user-card">
            <h2 className="user-name">
              <i className="fas fa-user-circle"></i> {user.name}
            </h2>
            <div className="user-info">
              <i className="fas fa-envelope"></i>
              <p className="user-email">{user.email}</p>
            </div>
            <div className="user-info">
              <i className="fas fa-phone-alt"></i>
              <p className="user-phone">{user.phone}</p>
            </div>
            <div className="user-info">
              <i className="fas fa-globe"></i>
              <p>{user.website}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
