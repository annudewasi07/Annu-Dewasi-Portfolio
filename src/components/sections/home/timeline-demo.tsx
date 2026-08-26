"use client";

import React from "react";
import { Timeline } from "@/components/ui/timeline";

function EduCard({
  status,
  title,
  subtitle,
  description,
  badge,
}: {
  status: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_8px_32px_rgba(225,29,42,0.18)]">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-primary">
          {status}
        </span>
        <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-white/60">
          {badge}
        </span>
      </div>
      <h4 className="text-lg font-bold text-white md:text-xl">{title}</h4>
      <p className="mt-1 text-sm font-medium text-primary/90">{subtitle}</p>
      <p className="mt-3 text-sm leading-relaxed text-white/55">{description}</p>
    </div>
  );
}

export function TimelineDemo() {
  const data = [
    {
      title: "2023",
      content: (
        <EduCard
          status="Completed"
          title="Intermediate (MPC)"
          subtitle="Sri Chaitanya Junior College"
          description="Built a strong foundation in Mathematics, Physics, and Chemistry, developing analytical thinking and problem-solving skills."
          badge="2023"
        />
      ),
    },
    {
      title: "2024",
      content: (
        <EduCard
          status="Started"
          title="B.Tech in Computer Science"
          subtitle="Anurag University"
          description="Began my Computer Science journey, learning C programming, software fundamentals, and data structures."
          badge="1st Year"
        />
      ),
    },
    {
      title: "2025",
      content: (
        <EduCard
          status="First Year Completed"
          title="CGPA 9.9 Achievement"
          subtitle="Academic Excellence"
          description="Completed first year with a CGPA of 9.9 while building projects like ScribeMind and strengthening DSA & Java skills."
          badge="CGPA 9.9"
        />
      ),
    },
    {
      title: "2026",
      content: (
        <EduCard
          status="Current"
          title="2nd Year • 1st Semester"
          subtitle="AI • Java • Full Stack"
          description="Currently focused on Artificial Intelligence, Java development, full stack web technologies, and solving real-world software problems through impactful projects."
          badge="NOW"
        />
      ),
    },
  ];

  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={data} />
    </div>
  );
}
