"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const positions = [
  "GK","CB","LB","RB","CDM","CM","CAM",
  "RM","LM","RW","LW","ST"
];

export default function Create() {
  const router = useRouter();

  const [player, setPlayer] = useState({
    name: "",
    position: "ST",
    style: "",
    country: ""
  });

  const handleStart = async () => {
    const res = await fetch("/api/start", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(player),
    });

    const data = await res.json();
    localStorage.setItem("career", JSON.stringify([data]));
    localStorage.setItem("player", JSON.stringify(player));

    router.push("/career");
  };

  return (
    <div className="container mt-5">
      <div className="card-premium">
        <h2>Create Your Player</h2>

        <input
          className="form-control mt-3"
          placeholder="Name"
          onChange={(e) => setPlayer({ ...player, name: e.target.value })}
        />

        <select
          className="form-control mt-3"
          onChange={(e) => setPlayer({ ...player, position: e.target.value })}
        >
          {positions.map(p => <option key={p}>{p}</option>)}
        </select>

        <input
          className="form-control mt-3"
          placeholder="Play Style"
          onChange={(e) => setPlayer({ ...player, style: e.target.value })}
        />

        <input
          className="form-control mt-3"
          placeholder="Country"
          onChange={(e) => setPlayer({ ...player, country: e.target.value })}
        />

        <button className="btn btn-premium mt-4" onClick={handleStart}>
          Start Career
        </button>
      </div>
    </div>
  );
}