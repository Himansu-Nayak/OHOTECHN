'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, 
  CheckCircle2, 
  Database, 
  Layers, 
  Server, 
  ShieldCheck, 
  Zap 
} from 'lucide-react';
import { WorkProject } from '@/config/work';

interface WorkPipelineVisualizerProps {
  project: WorkProject;
}

export function WorkPipelineVisualizer({ project }: WorkPipelineVisualizerProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 'step-1',
      title: '01 • TELEMETRY & INGESTION',
      label: 'Intake & Auth',
      metric: '< 12ms',
      description: project.introduction.scope[0] || 'High-throughput edge ingestion with token validation and rate-limiting.',
      icon: Zap
    },
    {
      id: 'step-2',
      title: '02 • TRANSACTION ISOLATION',
      label: 'Tenant Core',
      metric: '99.999% SLA',
      description: project.introduction.scope[1] || 'Tenant boundary enforcement with encrypted multi-region database replication.',
      icon: ShieldCheck
    },
    {
      id: 'step-3',
      title: '03 • STATE ENGINE & SYNC',
      label: 'Real-Time Sync',
      metric: 'Sub-Second',
      description: project.introduction.scope[2] || 'Bidirectional WebSockets queue distributing real-time state changes to all connected consoles.',
      icon: Activity
    },
    {
      id: 'step-4',
      title: '04 • EVENT DISPATCH',
      label: 'Audit & Ledgers',
      metric: 'Zero Data Loss',
      description: project.introduction.scope[3] || 'Immutable audit logging, automated reconciliation, and webhook dispatch.',
      icon: Database
    },
  ];

  return (
    <section className="py-14 sm:py-20 border-b border-[#292724]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <div className="font-mono text-xs font-bold text-[#FF9B36] uppercase tracking-widest mb-2">
            METHODOLOGY • WORKFLOW PIPELINE
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#F8F6F2] tracking-tight uppercase">
            How The Architecture Operates
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#918A80] font-mono max-w-sm">
          Interactive execution path from request entry to verified ledger persistence.
        </p>
      </div>

      {/* Step Buttons (Flat Hairline Tab Strip) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {steps.map((step, idx) => {
          const isActive = activeStep === idx;
          const Icon = step.icon;
          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(idx)}
              className={`p-4 sm:p-5 text-left border transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[110px] ${
                isActive
                  ? 'bg-[#FF9B36]/15 border-[#FF9B36] text-[#F8F6F2] shadow-lg'
                  : 'bg-[#181818] border-[#33302C] text-[#918A80] hover:text-[#F8F6F2] hover:border-[#FF9B36]/40'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-3">
                <span className="font-mono text-[10px] uppercase tracking-wider font-bold">
                  {step.label}
                </span>
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#FF9B36]' : 'text-[#918A80]'}`} />
              </div>
              <div className="font-mono text-xs font-black tracking-tight text-[#F8F6F2]">
                {step.metric}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Step Showcase Frame */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="bg-[#181818] border border-[#33302C] p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="font-mono text-xs font-bold text-[#FF9B36] uppercase tracking-widest mb-2">
                {steps[activeStep].title}
              </div>
              <h4 className="text-xl sm:text-2xl font-bold text-[#F8F6F2] mb-4">
                {steps[activeStep].description}
              </h4>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-[#918A80] pt-4 border-t border-[#292724]">
                <div>
                  <span className="text-[#918A80]">RUNTIME: </span>
                  <span className="text-[#F8F6F2]">{project.architecture.frontend.split(' ')[0]}</span>
                </div>
                <div>
                  <span className="text-[#918A80]">BACKEND: </span>
                  <span className="text-[#F8F6F2]">{project.architecture.services.split(' ')[0]}</span>
                </div>
                <div>
                  <span className="text-[#918A80]">CORE DB: </span>
                  <span className="text-[#FF9B36]">{project.architecture.database.split(' ')[0]}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#111111] p-5 border border-[#292724] font-mono text-xs space-y-2.5">
              <div className="text-[10px] text-[#918A80] uppercase tracking-widest font-bold">
                TELEMETRY ENFORCEMENT
              </div>
              <div className="flex items-center justify-between text-[#C5BDB2]">
                <span>Verification:</span>
                <span className="text-[#28B879] font-bold">STRICT_ACID</span>
              </div>
              <div className="flex items-center justify-between text-[#C5BDB2]">
                <span>Encryption:</span>
                <span className="text-[#F8F6F2] font-bold">AES-256-GCM</span>
              </div>
              <div className="flex items-center justify-between text-[#C5BDB2]">
                <span>Throughput:</span>
                <span className="text-[#FF9B36] font-bold">{project.quickSpecs.targetThroughput}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
export default WorkPipelineVisualizer;
