"use client";

export default function FUTCard({ player, current }: any) {
    const getCardClass = () => {
    if (current?.rating >= 90) return "fut-card legend";
    if (current?.rating >= 80) return "fut-card elite";
    return "fut-card gold";
  };
  return (
    <div className={getCardClass()}>
      {/* RATING */}
      <div className="fut-rating">{current?.rating ?? 60}</div>

      {/* POSITION */}
      <div className="fut-position">{player.position}</div>

      {/* NAME */}
      <div className="fut-name">Your Player</div>

      {/* CLUB */}
      <div className="fut-club">{current?.club ?? "Academy"}</div>

      {/* STATS */}
      <div className="fut-stats">
        <div>
          <p>AGE</p>
          <strong>{current?.age ?? 15}</strong>
        </div>

        <div>
          <p>GOALS</p>
          <strong>{current?.stats?.goals ?? 0}</strong>
        </div>

        <div>
          <p>AST</p>
          <strong>{current?.stats?.assists ?? 0}</strong>
        </div>
      </div>
    </div>
  );
}