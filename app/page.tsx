"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="container text-center mt-5">
      <h1 className="title">⚽ CareerKick AI</h1>
        <p style={{ color: "#94a3b8" }}>Build your football legacy from 15 to legend.</p>

      <button
        className="btn btn-premium btn-lg mt-4"
        onClick={() => router.push("/create")}
      >
        Start My Career
      </button>
    </div>
  );
}