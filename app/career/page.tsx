"use client";

import { useEffect, useState } from "react";
import SeasonCard from "@/components/SeasonCard";
import DecisionButtons from "@/components/DecisionButtons";
import FUTCard from "@/components/FUTCard";

export default function Career() {
  const [career, setCareer] = useState<any[]>([]);
  const [player, setPlayer] = useState<any>(null);

  // =========================
  // 📦 LOAD DATA
  // =========================
  useEffect(() => {
    const savedCareer = localStorage.getItem("career");
    const savedPlayer = localStorage.getItem("player");

    if (savedCareer) setCareer(JSON.parse(savedCareer));
    if (savedPlayer) setPlayer(JSON.parse(savedPlayer));
  }, []);

  // =========================
  // 🎮 HANDLE DECISION
  // =========================
  const handleDecision = async (choice: string) => {
    if (!player) return;

    const current = career[career.length - 1];

    const res = await fetch("/api/progress", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        player,
        choice,
        season: current?.season || 0,
        history: career,
      }),
    });

    const data = await res.json();

    const updatedCareer = [...career, data];
    setCareer(updatedCareer);

    localStorage.setItem("career", JSON.stringify(updatedCareer));
  };

  // =========================
  // 📊 CURRENT SEASON
  // =========================
  const current = career[career.length - 1];

  // =========================
  // 🎯 UI
  // =========================
  return (
    <div className="container mt-5">
      {/* 🔥 HEADER */}
      <h1 className="title">⚽ CareerKick AI</h1>
      <p style={{ color: "#94a3b8", marginBottom: "20px" }}>
        Build your football journey from 15 to legend.
      </p>

      {/* 👤 PLAYER PROFILE */}
      {player && (
      <div style={{ marginBottom: "30px" }}>
        <FUTCard player={player} current={current} />
      </div>
    )}

      {/* 📭 EMPTY STATE */}
      {career.length === 0 && (
        <div className="card">
          <p>No career yet. Start your journey!</p>
        </div>
      )}

      {/* 📊 CAREER TIMELINE */}
      {career.map((season, index) => (
        <SeasonCard key={index} data={season} />
      ))}

      {/* 🎮 DECISION BUTTONS */}
      {current?.choices && current.choices.length > 0 && (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "30px"
        }}
      >
        <DecisionButtons
          choices={current.choices}
          onSelect={handleDecision}
        />
      </div>
    )}
    </div>
  );
}