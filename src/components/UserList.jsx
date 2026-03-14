import React, { useState, useEffect } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading API users...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h3>API Users</h3>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name} | {u.email} | {u.phone}</li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;