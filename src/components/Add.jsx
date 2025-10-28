import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [vehicle, setVehicle] = useState({
    id: "",
    vehicleNumber: "",
    ownerName: "",
    vehicleType: "",
    entryTime: "",
    exitTime: "",
  });
  const [msg, setMsg] = useState("");

  const handleAdd = async () => {
    try {
      const resp = await axios.post("http://localhost:3000/vehicles", vehicle);
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg(e.response?.data?.msg || e.message);
    }
  };

  return (
    <div>
      <h2>Add Vehicle</h2>
      {Object.keys(vehicle).map((key) => (
        <input
          key={key}
          placeholder={key}
          value={vehicle[key]}
          onChange={(e) => setVehicle({ ...vehicle, [key]: e.target.value })}
          style={{ display: "block", margin: "5px auto", padding: "5px" }}
        />
      ))}
      <button onClick={handleAdd}>Add</button>
      <p>{msg}</p>
    </div>
  );
}

export default Add;
