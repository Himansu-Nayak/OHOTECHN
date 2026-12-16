'use client';

import * as React from 'react';
import { Industry } from '@/config/industries';
import { cn } from '@/lib/utils';
import { Layers, ChevronDown } from 'lucide-react';

interface IndustrySelectorProps {
  industries: Industry[];
  selectedIndustry: Industry;
  onSelectIndustry: (industry: Industry) => void;
}

export function IndustrySelector({
  industries,
  selectedIndustry,
  onSelectIndustry,
}: IndustrySelectorProps) {
  const [showAllDropdown, setShowAllDropdown] = React.useState(false);

  // Featured top industries for primary horizontal pill bar
  const mainPills = industries.slice(0, 9);
  const dropdownPills = industries.slice(9);

  return (
    <div className="w-full relative mb-12">
      {/* Horizontal Pill Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none snap-x focus:outline-none">
        {mainPills.map((ind) => {
          const isActive = selectedIndustry.slug === ind.slug;
          return (
            <button
              key={ind.slug}
              onClick={() => onSelectIndustry(ind)}
              className={cn(
                "px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 whitespace-nowrap snap-start shrink-0 flex items-center gap-2 border",
                isActive
                  ? "bg-[#FF9B36] text-[#0B0B0B] border-[#FF9B36] shadow-md"
                  : "bg-[#181818] text-[#C5BDB2] border-[#33302C] hover:border-[#FF9B36]/40 hover:text-[#F8F6F2] hover:bg-[#242424]"
              )}
            >
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B0B0B] animate-pulse" />
              )}
              <span>{ind.name}</span>
            </button>
          );
        })}

        {/* View All / Remaining Industries Dropdown Pill */}
        {dropdownPills.length > 0 && (
          <div className="relative shrink-0">
            <button
              onClick={() => setShowAllDropdown(!showAllDropdown)}
              className={cn(
                "px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 whitespace-nowrap flex items-center gap-2 border",
                dropdownPills.some((i) => i.slug === selectedIndustry.slug)
                  ? "bg-[#FF9B36] text-[#0B0B0B] border-[#FF9B36] shadow-md"
                  : "bg-[#181818] text-[#C5BDB2] border-[#33302C] hover:border-[#FF9B36]/40 hover:text-[#F8F6F2] hover:bg-[#242424]"
              )}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>
                {dropdownPills.some((i) => i.slug === selectedIndustry.slug)
                  ? selectedIndustry.name
                  : "More Industries"}
              </span>
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 transition-transform duration-200",
                  showAllDropdown ? "rotate-180" : ""
                )}
              />
            </button>

            {/* Dropdown Menu */}
            {showAllDropdown && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-[#111111] border border-[#33302C] rounded-2xl shadow-xl z-30 p-2 space-y-1 animate-in fade-in slide-in-from-top-2">
                {dropdownPills.map((ind) => (
                  <button
                    key={ind.slug}
                    onClick={() => {
                      onSelectIndustry(ind);
                      setShowAllDropdown(false);
                    }}
                    className={cn(
                      "w-full text-left px-4 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between",
                      selectedIndustry.slug === ind.slug
                        ? "bg-[#FF9B36] text-[#0B0B0B] font-bold"
                        : "text-[#C5BDB2] hover:bg-[#181818] hover:text-[#F8F6F2]"
                    )}
                  >
                    <span>{ind.name}</span>
                    <span className={cn("text-[10px] font-mono", selectedIndustry.slug === ind.slug ? "text-[#0B0B0B]/80" : "text-[#918A80]")}>
                      {ind.products.length} prods
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
