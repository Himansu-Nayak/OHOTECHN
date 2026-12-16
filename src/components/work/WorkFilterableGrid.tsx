'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowRight, 
  FolderGit2, 
  Search, 
  CheckCircle2, 
  Sparkles, 
  Filter, 
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { WorkProject } from '@/config/work';

interface WorkFilterableGridProps {
  projects: WorkProject[];
}

export function WorkFilterableGrid({ projects }: WorkFilterableGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo(() => {
    const cats = ['All'];
    projects.forEach((p) => {
      if (!cats.includes(p.industry)) {
        cats.push(p.industry);
      }
    });
    return cats;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.industry.toLowerCase() === selectedCategory.toLowerCase();
      const matchesQuery =
        searchQuery === '' ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesQuery;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <div>
      {/* Search and Category Filter Bar */}
      <div className="mb-12 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer button-tactile glow-focus ${
                  selectedCategory === cat
                    ? 'bg-[#FF9B36] text-[#0B0B0B] shadow-lg shadow-[#FF9B36]/20'
                    : 'bg-[#181818] hover:bg-[#242424] text-[#C5BDB2] hover:text-[#F8F6F2] border border-[#33302C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#918A80] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search architecture..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#181818] border border-[#33302C] focus:border-[#FF9B36] rounded-full py-2 pl-10 pr-4 text-xs font-mono text-[#F8F6F2] placeholder-[#918A80] focus:outline-none transition-colors"
            />
          </div>

        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs font-mono text-[#918A80] pt-2 border-t border-[#292724]">
          <span>SHOWING {filteredProjects.length} OF {projects.length} VERIFIED ARCHITECTURE CASE STUDIES</span>
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="text-[#FF9B36] hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 bg-[#111111] rounded-3xl border border-[#33302C] p-8">
          <FolderGit2 className="w-10 h-10 text-[#68635D] mx-auto mb-4" />
          <h3 className="text-xl font-bold text-[#F8F6F2] mb-2 font-sans">No matching case studies found</h3>
          <p className="text-sm text-[#918A80] max-w-md mx-auto mb-6">
            Try adjusting your search terms or category selection to browse our enterprise case study archive.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-6 py-2.5 rounded-full bg-[#FF9B36] text-[#0B0B0B] font-mono text-xs font-bold uppercase tracking-wider"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 mb-20">
          {filteredProjects.map((project) => (
            <article 
              key={project.slug}
              data-cursor-text="CASE"
              className="group border border-[#33302C] hover:border-[#FF9B36]/45 bg-[#181818] p-6 sm:p-8 transition-colors duration-300 flex flex-col justify-between shadow-2xl relative overflow-hidden"
            >
              <div>
                {/* Visual Thumbnail with Scale (16:9 flat frame) */}
                <Link href={`/work/${project.slug}`} className="block relative w-full aspect-[16/9] overflow-hidden bg-[#0B0B0B] border border-[#292724] mb-6 group/thumb">
                  <Image
                    src={project.heroImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover object-center opacity-90 group-hover/thumb:scale-105 group-hover/thumb:opacity-100 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" />

                  {/* Top Floating Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-2 font-mono text-[10px] text-[#F8F6F2] px-3 py-1 bg-[#0B0B0B]/85 backdrop-blur-sm border border-[#33302C]">
                    <span className="text-[#FF9B36] font-bold">PROJECT • {project.number}</span>
                    <span className="text-[#68635D]">•</span>
                    <span className="text-[#C5BDB2]">{project.industry}</span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-[#C5BDB2] px-3 py-1.5 bg-[#0B0B0B]/85 backdrop-blur-sm border border-[#33302C]">
                    <span className="truncate">{project.clientArchetype}</span>
                    <span className="text-[#28B879] font-bold ml-2 shrink-0">SIMULATION VERIFIED</span>
                  </div>
                </Link>

                {/* Category & Title */}
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#918A80] mb-2">
                  {project.category}
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-[#F8F6F2] tracking-tight leading-tight mb-4 group-hover:text-[#FF9B36] transition-colors font-sans">
                  <Link href={`/work/${project.slug}`}>
                    {project.title}
                  </Link>
                </h2>

                <p className="text-sm text-[#C5BDB2] font-normal leading-relaxed mb-6">
                  {project.summary}
                </p>

                {/* High-Conviction Case Study Structure: Challenge → Architecture → Outcome */}
                <div className="space-y-3 mb-6 font-mono text-xs">
                  {/* 1. Client Challenge */}
                  <div className="p-3 rounded-xl bg-[#EF5B5B]/10 border border-[#EF5B5B]/25 text-[#C5BDB2]">
                    <span className="text-[10px] font-bold text-[#EF5B5B] uppercase tracking-wider block mb-1">
                      1. CLIENT CHALLENGE
                    </span>
                    <p className="text-[11px] text-[#C5BDB2] leading-relaxed line-clamp-2">
                      {project.challenge.description}
                    </p>
                  </div>

                  {/* 2. Architecture Blueprint */}
                  <div className="p-3 rounded-xl bg-[#65A8E8]/10 border border-[#65A8E8]/25 text-[#C5BDB2]">
                    <span className="text-[10px] font-bold text-[#65A8E8] uppercase tracking-wider block mb-1">
                      2. ARCHITECTURE BLUEPRINT
                    </span>
                    <p className="text-[11px] text-[#C5BDB2] leading-relaxed line-clamp-2">
                      {project.solution.systemDesignStrategy}
                    </p>
                  </div>

                  {/* 3. Measurable Outcome Strip */}
                  <div className="p-3 rounded-xl bg-[#28B879]/10 border border-[#28B879]/25 text-[#C5BDB2]">
                    <span className="text-[10px] font-bold text-[#28B879] uppercase tracking-wider block mb-1">
                      3. MEASURABLE OUTCOME
                    </span>
                    <div className="grid grid-cols-3 gap-2 text-center pt-1">
                      {project.metrics.map((m, mIdx) => (
                        <div key={mIdx}>
                          <div className="text-sm font-black text-[#28B879]">{m.value}</div>
                          <div className="text-[9px] text-[#918A80] uppercase tracking-tight truncate">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="pt-6 border-t border-[#292724] flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5 max-w-[60%]">
                  {project.technologies.slice(0, 3).map((t, tIdx) => (
                    <span key={tIdx} className="px-2 py-0.5 bg-[#111111] border border-[#292724] text-[10px] font-mono text-[#C5BDB2]">
                      {t}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF9B36]/15 hover:bg-[#FF9B36] border border-[#FF9B36]/35 text-[#FF9B36] hover:text-[#0B0B0B] font-mono text-xs font-bold uppercase tracking-wider transition-colors duration-200 group/btn"
                >
                  <span>Explore Case</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
