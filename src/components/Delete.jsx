import React, { useState } from "react";
import axios from "axios";

function Delete() {
  const [id, setId] = useState("");
  const [msg, setMsg] = useState("");

  const handleDelete = async () => {
    try {
      const resp = await axios.delete(`http://localhost:3000/vehicles/${id}`);
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg(e.response?.data?.msg || e.message);
    }
  };

  return (
    <div>
      <h2>Delete Vehicle</h2>
      <input
        placeholder="Enter Vehicle ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
        style={{ display: "block", margin: "5px auto", padding: "5px" }}
      />
      <button onClick={handleDelete}>Delete</button>
      <p>{msg}</p>
    </div>
  );
}

export default Delete;
