import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { player, choice, season, history } = await req.json();

  try {
    // =========================
    // 🧠 AI EVENT (OPTIONAL)
    // =========================
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [
          { role: "system", content: "Return short football season event." },
          { role: "user", content: `Player: ${JSON.stringify(player)}, Choice: ${choice}` }
        ],
      }),
    });

    const data = await res.json();
    let eventText = data.choices?.[0]?.message?.content || "";
    eventText = eventText.replace(/```/g, "").trim();

    // =========================
    // 📅 AGE SYSTEM
    // =========================
    const lastSeason = history?.[history.length - 1];

    let age = lastSeason?.age ?? 15;
    age += 1;

    if (age > 40) {
      return NextResponse.json({
        season: season + 1,
        age: 40,
        club: lastSeason?.club || "Ajax",
        rating: lastSeason?.rating || 70,
        stats: { matches: 0, goals: 0, assists: 0 },
        careerStats: lastSeason?.careerStats || {
          totalGoals: 0,
          totalAssists: 0,
          totalMatches: 0
        },
        event: "You retired from football 🏁",
        choices: []
      });
    }

    // =========================
    // 📈 RATING SYSTEM
    // =========================
    let rating = lastSeason?.rating || 60;

    if (age < 24) rating += Math.floor(Math.random() * 4) + 2;
    else if (age <= 30) rating += Math.floor(Math.random() * 2);
    else rating -= Math.floor(Math.random() * 3);

    if (choice.toLowerCase().includes("transfer")) rating += 1;
    if (choice.toLowerCase().includes("loan")) rating += 1;

    rating = Math.max(50, Math.min(95, rating));

    // =========================
    // ⚽ PERFORMANCE SYSTEM
    // =========================
    const matches = Math.floor(Math.random() * 30) + 10;

    const performanceFactor = rating / 100;
    const variance = Math.random() * 0.4 + 0.8;

    let goals = 0;
    let assists = 0;

    if (player.position === "GK") {
      assists = Math.floor(Math.random() * 2);
    }

    if (["CB","LB","RB"].includes(player.position)) {
      goals = Math.floor(3 * performanceFactor * variance);
      assists = Math.floor(3 * performanceFactor * variance);
    }

    if (["CM","CDM"].includes(player.position)) {
      goals = Math.floor(8 * performanceFactor * variance);
      assists = Math.floor(10 * performanceFactor * variance);
    }

    if (["CAM","RW","LW"].includes(player.position)) {
      goals = Math.floor(15 * performanceFactor * variance);
      assists = Math.floor(12 * performanceFactor * variance);
    }

    if (player.position === "ST") {
      goals = Math.floor(30 * performanceFactor * variance);
      assists = Math.floor(8 * performanceFactor * variance);
    }

    // FORM BOOST
    const form = Math.random();
    if (form > 0.8) goals += 5;
    if (form < 0.3) goals = Math.max(0, goals - 3);

    // =========================
    // 📊 CAREER TOTALS (NEW 🔥)
    // =========================
    const prevCareer = lastSeason?.careerStats || {
      totalGoals: 0,
      totalAssists: 0,
      totalMatches: 0
    };

    const careerStats = {
      totalGoals: prevCareer.totalGoals + goals,
      totalAssists: prevCareer.totalAssists + assists,
      totalMatches: prevCareer.totalMatches + matches
    };

    // =========================
    // ⚽ CLUB SYSTEM
    // =========================
    const bigClubs = ["Real Madrid","Barcelona","Manchester City","Bayern Munich","PSG","Arsenal","Chelsea","Liverpool"];
    const midClubs = ["Tottenham","Roma","Napoli","Dortmund","Porto","Manchester United","Ajax","Benfica","Atletico Madrid","RB Leipzig"];
    const smallClubs = ["Feyenoord","Everton","Sociedad","wolfsburg","Galatasaray","Fenerbahce","Twente","Wolfsburg","FK Bodø/Glimt","Anderlecht"];
    const loanClubs = ["Sevilla","Leverkusen","Lyon","Monaco","Valencia"];

    let club;

    if (choice.toLowerCase().includes("stay")) {
      club = lastSeason?.club || "Ajax";
    } 
    else if (choice.toLowerCase().includes("transfer")) {
      let pool = midClubs;
      if (rating > 85) pool = bigClubs;
      else if (rating < 70) pool = smallClubs;

      const available = pool.filter(c => c !== lastSeason?.club);
      club = available[Math.floor(Math.random() * available.length)] || pool[0];
    } 
    else if (choice.toLowerCase().includes("loan")) {
      club = loanClubs[Math.floor(Math.random() * loanClubs.length)] || "Sevilla";
    } 
    else {
      club = lastSeason?.club || "Ajax";
    }

    // =========================
    // 🎯 FINAL RESPONSE
    // =========================
    return NextResponse.json({
      season: season + 1,
      age,
      club,
      rating,
      stats: { matches, goals, assists },
      careerStats, // 🔥 NEW
      event: eventText || `Age ${age} season, rating ${rating}.`,
      choices: [
        "Stay at current club",
        "Request transfer",
        "Go on loan"
      ]
    });

  } catch (error) {
    console.error("API ERROR:", error);

    return NextResponse.json({
      season: season + 1,
      age: 20,
      club: "Ajax",
      rating: 65,
      stats: { matches: 20, goals: 5, assists: 3 },
      careerStats: {
        totalGoals: 5,
        totalAssists: 3,
        totalMatches: 20
      },
      event: "Fallback season.",
      choices: [
        "Stay at current club",
        "Request transfer",
        "Go on loan"
      ]
    });
  }
}