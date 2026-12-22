"use client";

import { useState } from "react";
import Link from "next/link";
import { GAMES } from "@/lib/games";
import { seededScores, type ScoreRow } from "@/lib/scores";
import { useUser } from "@/lib/use-user";

function PodiumSlot({ row }: { row: ScoreRow }) {
  return (
    <>
      <div className="name">{row.name}</div>
      <div className="score" style={row.rank === 1 ? { fontSize: 20 } : undefined}>{row.score.toLocaleString("es-ES")}</div>
      <div className="date">{row.date}</div>
    </>
  );
}

export function HallOfFame() {
  const { user } = useUser();
  const [tab, setTab] = useState(GAMES[0].id);

  const rows = seededScores(tab.length * 23 + 7, 12);
  const game = GAMES.find((g) => g.id === tab) ?? GAMES[0];
  const youRank = Math.floor(8 + (tab.length % 4));
  const youScore = rows[5].score - 2400;

  return (
    <div className="av-hall fade-in">
      <div className="hall-head">
        <h1>SALÓN DE LA FAMA</h1>
        <p className="pixel" style={{ fontSize: 10 }}>LOS NOMBRES QUE NUNCA SE BORRAN DE LA PANTALLA</p>
      </div>

      <div className="hall-tabs">
        {GAMES.map((g) => (
          <button key={g.id} className={"chip" + (tab === g.id ? " active" : "")} onClick={() => setTab(g.id)}>{g.title}</button>
        ))}
      </div>

      <div className="podium">
        <div className="podium-slot silver">
          <div className="rank-num">02</div>
          <PodiumSlot row={rows[1]} />
        </div>
        <div className="podium-slot gold">
          <div className="pixel" style={{ fontSize: 9, color: "var(--gold)", letterSpacing: "0.18em" }}>CAMPEÓN</div>
          <div className="rank-num" style={{ fontSize: 36, marginTop: 4 }}>01</div>
          <PodiumSlot row={rows[0]} />
        </div>
        <div className="podium-slot bronze">
          <div className="rank-num">03</div>
          <PodiumSlot row={rows[2]} />
        </div>
      </div>

      <div className="hall-table">
        <div className="th">
          <div>RANGO</div>
          <div>JUGADOR</div>
          <div>PUNTUACIÓN</div>
          <div>FECHA</div>
        </div>
        {rows.map((r, i) => (
          <div
            key={r.name + i}
            className={"tr" + (i < 3 ? ` top${i + 1}` : "")}
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="rk">#{String(r.rank).padStart(2, "0")}</div>
            <div className="pl">{r.name}</div>
            <div className="sc">{r.score.toLocaleString("es-ES")}</div>
            <div className="dt">{r.date}</div>
          </div>
        ))}
        {user && (
          <>
            <div className="tr you-label">▸ TU MEJOR MARCA EN {game.title}</div>
            <div className="tr you" style={{ animationDelay: `${rows.length * 50 + 50}ms` }}>
              <div className="rk" style={{ color: "var(--yellow)" }}>#{String(youRank).padStart(2, "0")}</div>
              <div className="pl" style={{ color: "var(--yellow)" }}>{user.name}</div>
              <div className="sc" style={{ color: "var(--yellow)", textShadow: "0 0 6px rgba(245,255,0,0.5)" }}>{youScore.toLocaleString("es-ES")}</div>
              <div className="dt">11/05/2026</div>
            </div>
          </>
        )}
      </div>

      <div style={{ textAlign: "center", marginTop: 32 }}>
        <Link className="btn lg" href="/">VOLVER A LA BIBLIOTECA</Link>
      </div>
    </div>
  );
}
