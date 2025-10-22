import React from "react";
import Table from "./components/Table/Table";

const App: React.FC = () => {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>User Management</h1>
      <Table />
    </div>
  );
};

export default App;
