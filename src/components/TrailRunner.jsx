import { useState } from "react";
import "./TrailRunner.css";

function Leg({ far }) {
  return (
    <g transform={far ? "translate(47 52)" : "translate(51 53)"} color={far ? "#663321" : "#bd6b41"}>
      <g className={far ? "stride far" : "stride"}>
        <path fill="currentColor" d="M-6 0H6L4 23Q0 29-4 23Z" />
        <path fill={far ? "#112e2a" : "#204b40"} d="M-7-4H7L6 14H-6Z" />
        <g transform="translate(0 22)">
          <g className="calf">
            <path fill="currentColor" d="M-4 0Q0-6 4 0L2 21H-2Q-6 9-4 0" />
            <path fill="white" d="M-3 14H3V21H-3Z" />
            <g transform="translate(0 20)">
              <g className="shoe">
                <path fill={far ? "#b93511" : "#ed4b14"} d="M-4-2Q0 0 3-2L8 1Q14 1 13 5L-4 6Z" />
                <path stroke="#fff" strokeWidth="1.8" d="M-4 4Q6 5 13 3M2 2L6 0" />
                <path stroke="#142f29" strokeWidth="1.6" d="M-4 6Q7 7 13 5" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

function Arm({ far }) {
  return (
    <g transform="translate(55 29)">
      <g className={far ? "swing far" : "swing"}>
        <path d="M0 0L-2 15 12 10" stroke={far ? "#854531" : "#bd6b41"}
          strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="13" cy="9" r="3.6" fill={far ? "#854531" : "#bd6b41"} />
        {!far && <path d="M6 9L8 15" stroke="#142f29" strokeWidth="3" />}
      </g>
    </g>
  );
}

function Runner({ color }) {
  return (
      <svg viewBox="0 0 110 110">
        <ellipse cx="51" cy="102" rx="26" ry="2" fill="#173929" opacity=".2" />
        <g className="runner-body">
          <Arm far />
          <Leg far />
          <Leg />
          <path fill="#b86438" d="M53 26L57 14 64 18 60 28Z" />
          <path fill={color} d="M43 48L48 28Q52 20 60 25L64 31 55 50Z" />
          <path fill="#ffc147" d="M44 44L59 38 57 43 43 48Z" />
          <path fill="#17372e" d="M43 47L56 49 56 57 42 55Z" />
          <path fill="#b86438" d="M55 13Q58 4 68 10L68 15 70 18 68 18 66 23 58 21Z" />
          <path fill="#132f28" d="M56 19Q48 6 61 5Q71 4 69 12L61 12 60 16 58 14Z" />
          <path fill="#20342d" d="M61 19L68 20 66 24 61 22Z" />
          <path stroke={color} strokeWidth="2" d="M54 11L73 10" />
          <circle cx="66" cy="15" r="1" />
          <Arm />
        </g>
      </svg>
  );
}

const jerseys = ["#3256aa", "#973985", "#ed6316"];

function randomOffset() {
  return (Math.random() < 0.5 ? -1 : 1) * (0.2 + Math.random() * 0.45);
}

export default function TrailRunner({ te }) {
  const [offset, setOffset] = useState(randomOffset);
  return (
    <div className="trail-runner" aria-hidden="true">
      <div className="race-pack" style={{ "--runner-offset": offset }}
        onAnimationIteration={event => {
          if (event.animationName === "cross-trail") setOffset(randomOffset());
        }}>
        {jerseys.map(color => <Runner key={color} color={color} />)}
      </div>
      <div className="race-finish" data-label={te ? "గమ్యం" : "FINISH"} />
    </div>
  );
}
