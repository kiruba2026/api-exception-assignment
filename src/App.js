import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setErrorMessage("");

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // invalid response handling
        if (!response.ok) {
          throw new Error("Failed to fetch data from API");
        }

        const data = await response.json();

        // empty data handling
        if (!data || data.length === 0) {
          setErrorMessage("No user data found");
          setUsers([]);
          return;
        }

        setUsers(data);
      } catch (error) {
        // network / unexpected error handling
        setErrorMessage("Something went wrong while fetching user data");
        console.log("API Error:", error);
      } finally {
        // always runs
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="container">
      <h1>Task 12 - API Integration with Exception Handling</h1>

      {loading && <p className="loading">Loading user data...</p>}

      {!loading && errorMessage && (
        <p className="error-message">{errorMessage}</p>
      )}

      {!loading && !errorMessage && (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Website</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.website}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;