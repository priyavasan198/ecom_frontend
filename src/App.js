import React, { useState } from "react";
import Admin from "./Admin";
import User from "./User";
import "./App.css";

function App() {
  const [page, setPage] = useState("admin");

  return (
    <div className="container">
      <button onClick={() => setPage("admin")}>Admin</button>
      <button onClick={() => setPage("user")}>User</button>
      <hr />
      {page === "admin" ? <Admin /> : <User />}
    </div>
  );
}

export default App;
