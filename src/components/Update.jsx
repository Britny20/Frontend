import React, { useState } from "react";
import axios from "axios";

function Update() {
  const [id, setId] = useState("");
  const [updatedData, setUpdatedData] = useState({
    vehicleNumber: "",
    ownerName: "",
    vehicleType: "",
    entryTime: "",
    exitTime: "",
  });
  const [msg, setMsg] = useState("");

  const handleUpdate = async () => {
    try {
      const resp = await axios.put(`http://localhost:3000/vehicles/${id}`, updatedData);
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg(e.response?.data?.msg || e.message);
    }
  };

  return (
    <div>
      <h2>Update Vehicle</h2>
      <input
        placeholder="Enter Vehicle ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
        style={{ display: "block", margin: "5px auto", padding: "5px" }}
      />
      {Object.keys(updatedData).map((key) => (
        <input
          key={key}
          placeholder={key}
          value={updatedData[key]}
          onChange={(e) => setUpdatedData({ ...updatedData, [key]: e.target.value })}
          style={{ display: "block", margin: "5px auto", padding: "5px" }}
        />
      ))}
      <button onClick={handleUpdate}>Update</button>
      <p>{msg}</p>
    </div>
  );
}

export default Update;
