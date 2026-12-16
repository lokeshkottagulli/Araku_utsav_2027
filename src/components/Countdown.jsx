import { useEffect, useState } from "react";
import { startTime, endTime } from "../data/event";

export default function Countdown({ te }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const seconds = Math.max(0, Math.ceil((startTime - now) / 1000));
  const values = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
  const labels = te ? ["రోజులు", "గంటలు", "నిమి", "సెక"] : ["Days", "Hours", "Mins", "Secs"];
  return (
    <div className="countdown">
      {!seconds ? (
        <strong>
          {now < endTime
            ? te
              ? "ఉత్సవం జరుగుతోంది"
              : "Festival in progress"
            : te
              ? "ఉత్సవం ముగిసింది"
              : "Festival concluded"}
        </strong>
      ) : (
        <>
          <p className="section-kicker">{te ? "మొదటి రేసుకు మిగిలిన సమయం" : "Race starts in"}</p>
          <div role="timer" aria-label={te ? "రేసు కౌంట్‌డౌన్" : "Race countdown"}>
            {values.map((v, i) => (
              <div key={i}>
                <strong>{String(v).padStart(i === 0 ? 3 : 2, "0")}</strong>
                <span>{labels[i]}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
