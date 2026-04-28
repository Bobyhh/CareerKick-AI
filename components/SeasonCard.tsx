export default function SeasonCard({ data }: any) {
  const stats = data.stats || {};
  const career = data.careerStats || {};

  return (
    <div className="card">
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>
          Season {data.season}
        </h2>
        <h3 style={{ color: "#38bdf8" }}>{data.club}</h3>
      </div>

      <p style={{ color: "#94a3b8" }}>
        Age {data.age} • ⭐ {data.rating}
      </p>

      {/* STATS */}
      <div className="stats">
        <div className="stat-box">
          <h4>Season</h4>
          <p>🏟 {stats.matches}</p>
          <p>⚽ {stats.goals}</p>
          <p>🎯 {stats.assists}</p>
        </div>

        <div className="stat-box">
          <h4>Career</h4>
          <p>🏟 {career.totalMatches}</p>
          <p>⚽ {career.totalGoals}</p>
          <p>🎯 {career.totalAssists}</p>
        </div>
      </div>

      {/* EVENT */}
      <p style={{ marginTop: "10px", color: "#94a3b8" }}>
        {data.event}
      </p>
    </div>
  );
}