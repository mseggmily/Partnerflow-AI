"use client";

import { Calendar, Check } from "lucide-react";

const habits = [
  { label: "Review pipeline follow-ups", done: true },
  { label: "Score new creator leads", done: true },
  { label: "Check deliverable status", done: true },
  { label: "Log campaign spend", done: true },
  { label: "Send AI-drafted outreach", done: false },
  { label: "Update ROI dashboard", done: false },
];

const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);
const activeDays = [3, 7, 12, 14, 18, 21, 25, 28];
const today = new Date().getDate();

export function RightRail() {
  const doneCount = habits.filter((h) => h.done).length;

  return (
    <aside className="dl-rail">
      <div className="dl-quote-card">
        <div
          className="dl-quote-image"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=500&h=700&fit=crop&q=80)",
          }}
        />
        <blockquote className="dl-quote">
          <p className="font-serif">
            &ldquo;The best partnerships aren&apos;t transactions — they&apos;re
            collaborations that compound.&rdquo;
          </p>
          <footer>— Growth Ops Principle</footer>
        </blockquote>
      </div>

      <div className="dl-widget">
        <h3 className="dl-widget-title font-serif">Partnership Habits</h3>
        <ul className="dl-checklist">
          {habits.map((habit) => (
            <li key={habit.label} className={habit.done ? "dl-check-done" : ""}>
              <span className="dl-check-box">
                {habit.done && <Check className="h-3 w-3" />}
              </span>
              {habit.label}
            </li>
          ))}
        </ul>
        <div className="dl-progress">
          <div
            className="dl-progress-fill"
            style={{ width: `${(doneCount / habits.length) * 100}%` }}
          />
        </div>
        <p className="dl-progress-label">
          {doneCount} of {habits.length} complete this week
        </p>
      </div>

      <div className="dl-widget">
        <div className="dl-widget-head">
          <h3 className="dl-widget-title font-serif">
            {new Date().toLocaleString("en-US", { month: "long", year: "numeric" })}
          </h3>
          <Calendar className="h-4 w-4 text-primary/70" />
        </div>
        <div className="dl-calendar">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <span key={`${d}-${i}`} className="dl-cal-head">
              {d}
            </span>
          ))}
          {Array.from({ length: new Date(new Date().getFullYear(), new Date().getMonth(), 1).getDay() }).map((_, i) => (
            <span key={`pad-${i}`} />
          ))}
          {calendarDays.map((day) => (
            <span
              key={day}
              className={`dl-cal-day ${
                activeDays.includes(day) ? "dl-cal-active" : ""
              } ${day === today ? "dl-cal-today" : ""}`}
            >
              {day}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
