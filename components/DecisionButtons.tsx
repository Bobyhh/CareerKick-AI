"use client";

export default function DecisionButtons({ choices = [], onSelect }: any) {
  return (
    <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
      {choices.map((c: string, i: number) => (
        <button
          key={i}
          className={`btn ${
            c.includes("transfer") ? "btn-danger" : "btn-primary"
          }`}
          onClick={() => onSelect?.(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}