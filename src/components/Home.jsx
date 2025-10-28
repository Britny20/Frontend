import React, { useState, useEffect } from "react";
import axios from "axios";

function Home() {
  const [vehicles, setVehicles] = useState([]);

  const loadVehicles = async () => {
    try {
      const resp = await axios.get("http://localhost:3000/vehicles");
      setVehicles(resp.data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  return (
    <div>
      <h2>Parked Vehicles List</h2>
      {vehicles.length === 0 ? (
        <p>No vehicles found</p>
      ) : (
        vehicles.map((v) => (
          <div key={v.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
            <p><b>ID:</b> {v.id}</p>
            <p><b>Vehicle No:</b> {v.vehicleNumber}</p>
            <p><b>Owner:</b> {v.ownerName}</p>
            <p><b>Type:</b> {v.vehicleType}</p>
            <p><b>Entry:</b> {v.entryTime} | <b>Exit:</b> {v.exitTime}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;
