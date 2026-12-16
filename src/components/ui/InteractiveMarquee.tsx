'use client';

import * as React from 'react';

const VERIFIED_STACK = [
  { name: 'Next.js 16', role: 'Web Framework' },
  { name: 'React 19', role: 'User Interface' },
  { name: 'TypeScript', role: 'Type Safety' },
  { name: 'Tailwind CSS 4', role: 'Design System' },
  { name: 'Spring Boot 4', role: 'Backend APIs' },
  { name: 'PostgreSQL', role: 'Relational Database' },
  { name: 'Docker', role: 'Container Deployment' },
];

export function InteractiveMarquee() {
  return (
    <section
      aria-label="Core engineering stack"
      className="w-full bg-[#111111] border-b border-[#292724] py-6 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#918A80] shrink-0">
          Core Engineering Stack
        </span>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          {VERIFIED_STACK.map((item) => (
            <div key={item.name} className="flex items-baseline gap-2">
              <span className="text-sm font-semibold text-[#F8F6F2]">{item.name}</span>
              <span className="text-[11px] text-[#918A80]">{item.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
