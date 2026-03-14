import React, { useState } from "react";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";

function Dashboard() {
  const [active, setActive] = useState("");

  const renderComponent = () => {
    if (active === "local") return <LocalUserList />;
    if (active === "api") return <UserList />;
    if (active === "fake") return <FakePostList />;
    return <p>Select a component to view</p>;
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <button onClick={() => setActive("local")}>Local Users</button>
      <button onClick={() => setActive("api")}>Users API</button>
      <button onClick={() => setActive("fake")}>Fake API Posts</button>
      <div>{renderComponent()}</div>
    </div>
  );
}

export default Dashboard;