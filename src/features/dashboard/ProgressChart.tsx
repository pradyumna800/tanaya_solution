"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { chartData } from "./overview-data";

export function ProgressChart() {
  const [period, setPeriod] = useState<keyof typeof chartData>("month");
  const { labels, values } = chartData[period];
  const points = values.map((value, index) => ({
    x: 12 + index * (576 / (values.length - 1)),
    y: 174 - value * 3.7,
  }));
  let line = `M ${points[0].x} ${points[0].y}`;
  for (let index = 1; index < points.length; index++) {
    const previous = points[index - 1];
    const current = points[index];
    const middle = (previous.x + current.x) / 2;
    line += ` C ${middle} ${previous.y}, ${middle} ${current.y}, ${current.x} ${current.y}`;
  }
  return (
    <section className="panel chart-panel" aria-labelledby="chart-title">
      <div className="panel-heading">
        <div>
          <h2 id="chart-title">Delivery trend</h2>
          <p>Completed tasks over time</p>
        </div>
        <label className="select-wrap">
          <span className="sr-only">Trend period</span>
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value as keyof typeof chartData)}
          >
            <option value="month">This month</option>
            <option value="quarter">Last 6 months</option>
          </select>
          <ChevronDown size={15} aria-hidden="true" />
        </label>
      </div>
      <div className="chart">
        <div className="chart-axis" aria-hidden="true">
          {[40, 30, 20, 10, 0].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <div className="chart-body">
          <svg
            viewBox="0 0 600 185"
            preserveAspectRatio="none"
            role="img"
            aria-label={`Completed tasks: ${labels.map((label, i) => label + " " + values[i]).join(", ")}`}
          >
            <defs>
              <linearGradient id="trend-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#8065ef" stopOpacity=".26" />
                <stop offset="100%" stopColor="#8065ef" stopOpacity=".015" />
              </linearGradient>
            </defs>
            {[26, 63, 100, 137, 174].map((y) => (
              <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#e8e9f1" strokeDasharray="4 4" />
            ))}
            <path d={`${line} L 588 174 L 12 174 Z`} fill="url(#trend-fill)" />
            <path
              d={line}
              fill="none"
              stroke="#7053e5"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
            {points.map((point, i) => (
              <circle
                key={i}
                cx={point.x}
                cy={point.y}
                r="4"
                fill="#7053e5"
                stroke="white"
                strokeWidth="2"
              />
            ))}
          </svg>
          <div className="chart-labels">
            {labels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
