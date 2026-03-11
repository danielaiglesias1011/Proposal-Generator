import React from 'react';
import { Triangle, ShieldCheck, Radar, Check, Globe, Mail, CheckCircle2, BarChart3, LineChart, RefreshCcw, Target, Zap, ClipboardList, Send, Clock, MousePointer2, UserSearch, Database, Cpu, MessageSquare } from "lucide-react";
import { proposalText } from "@/lib/proposal-content";

interface PreviewProps {
  data: {
    clientName: string;
    clientContact: string;
    presenterName: string;
    exPrice: string;
    tracePrice: string;
    blendedPrice: string;
    trialLeads: string;
    blendedComp: string;
    optionalLeads: string;
  };
}

const replaceVars = (text: string, clientName: string) => {
  if (!text) return "";
  return text.replace(/\{clientName\}/gi, clientName || "Client");
};

const DecorationGrid = () => (
  <div data-html2canvas-ignore="true" className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.03] print:opacity-[0.01]">
    <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
  </div>
);

const Watermark = ({ n }: { n: string }) => (
  <div className="absolute -right-10 top-20 text-[400px] font-black italic leading-none text-white/[0.02] pointer-events-none select-none print:text-black/[0.02] z-0">
    {n}
  </div>
);

const PageHeader = ({ n, title }: { n: string; title: string }) => (
  <div className="relative z-20 flex justify-between items-end border-b border-white/10 pb-8 mb-8 print:mb-6">
    <div className="flex flex-col gap-2">
      <div className="flex items-center">
        <img src="/logo.png" alt="PeakIntent" className="h-5 object-contain" />
      </div>
      <h3 className="text-[10px] uppercase tracking-[0.4em] text-white/50 font-bold">{title}</h3>
    </div>
    <div className="flex flex-col items-end gap-1">
      <span className="text-[40px] font-black leading-none text-white/5 tracking-tighter tabular-nums">{n}</span>
      <span className="text-[9px] uppercase tracking-[0.3em] text-[#00CFCF] font-bold">Page</span>
    </div>
  </div>
);

const PageFooter = () => (
  <div className="relative z-20 mt-auto pt-8 border-t border-white/10 flex justify-between items-center">
    <div className="flex items-center gap-6">
      <div className="flex flex-col">
        <span className="text-[10px] font-mono text-white/40 tracking-tight italic">PeakIntent Strategic Lead Generation Framework</span>
      </div>
    </div>
    <div className="flex flex-col items-end">
      <span className="text-[10px] font-mono text-white/40 tracking-tight">www.peakintent.com</span>
    </div>
  </div>
);

export default function ProposalPreview({ data, innerRef }: PreviewProps & { innerRef?: React.RefObject<HTMLDivElement | null> }) {
  const p = proposalText;

  return (
    <div ref={innerRef} id="proposal-render-root" className="bg-[#050D16] p-8 min-h-screen flex flex-col items-center gap-20 font-sans selection:bg-cyan-500/30 print:p-0 print:bg-[#050D16] print:gap-0 print:block print:absolute print:top-0 print:left-0">
      
      {/* PAGE 1: COVER */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden flex flex-col p-16 print:p-12 break-after-page print:bg-[#050D16] print:text-white">
        <DecorationGrid />
        
        {/* Large geometric abstract shape background */}
        <div data-html2canvas-ignore="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00CFCF]/15 via-[#050D16]/5 to-[#050D16] opacity-60 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] border-[1px] border-[#00CFCF]/10 rounded-full -translate-y-1/3 translate-x-1/3 pointer-events-none" />
        <div className="absolute top-10 right-10 w-[600px] h-[600px] border-[1px] border-[#00CFCF]/20 rounded-full -translate-y-1/3 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] border-[1px] border-[#00CFCF]/10 rounded-full translate-y-1/3 -translate-x-1/3 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex justify-between items-start">
            <div className="flex items-center">
               <img src="/logo.png" alt="PeakIntent" className="h-12 object-contain" />
            </div>
            <div className="text-right mt-2">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <div className="w-2 h-2 rounded-full bg-[#00CFCF] animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#00CFCF] font-black">
                  Lead Generation Proposal
                </span>
              </span>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center items-center text-center">
             <h1 className="text-[110px] font-black tracking-[-0.05em] leading-[0.85] uppercase italic text-white drop-shadow-2xl max-w-[800px] mx-auto break-words">
               {data.clientName || "ENTERPRISE"}
             </h1>
          </div>

          <div className="grid grid-cols-2 pt-12 border-t border-white/10 gap-16 print:border-white/10">
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-black">Presented To</p>
              <p className="text-3xl font-black tracking-tight leading-none text-white">{data.clientContact || "Thomas Cox"}</p>
              <p className="text-base font-bold text-[#00CFCF]">{data.clientName || "Lawrence Leavy and Associates"}</p>
            </div>
            <div className="space-y-3 text-right">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-black">Presented By</p>
              <p className="text-3xl font-black tracking-tight text-white leading-none">{data.presenterName || "Andre Couderec"}</p>
              <p className="text-base font-bold text-[#00CFCF]">PeakIntent</p>
            </div>
          </div>
        </div>
      </section>

      {/* PAGE 1.5: THE QUOTE */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden flex flex-col p-16 print:p-16 break-after-page">
        <DecorationGrid />
        
        {/* Subtle background texture */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #00CFCF 0, #00CFCF 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#00CFCF]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex-1 flex flex-col justify-center items-center text-center relative z-10 space-y-12">
          <h2 className="text-[100px] font-black tracking-tighter uppercase italic leading-[0.8] print:text-white max-w-4xl">
            Leads that mean <span className="text-[#00CFCF]">business</span>,<br/>not just clicks.
          </h2>
          <div className="w-32 h-1.5 bg-[#00CFCF]" />
          <p className="text-2xl font-bold tracking-widest uppercase text-white/50">
             Exclusive. Verified. Delivered in real time.
          </p>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 2: TABLE OF CONTENTS */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden flex flex-col p-16 print:p-16 break-after-page">
        <DecorationGrid />
        <Watermark n="02" />
        <PageHeader n="02" title="Table of Contents" />
        <div className="flex-1 flex flex-col justify-center relative z-10">
          <div className="grid grid-cols-12 gap-16 items-start">
            <div className="col-span-5 space-y-8 pr-4">
              <h2 className="text-6xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
                Table of <br />
                <span className="text-[#00CFCF]">Contents</span>
              </h2>
              <div className="w-16 h-1 bg-[#00CFCF]/50" />
              <p className="text-white/50 text-lg leading-relaxed print:text-white/50">
                A modular breakdown of our lead generation framework and strategic delivery.
              </p>
            </div>
            <div className="col-span-7 space-y-3 border-l border-white/5 pl-12 print:border-white/10">
              {[
                { n: '04', t: 'Executive Summary', d: 'High-level strategic alignment' },
                { n: '05', t: 'Lead Gen Plan', d: 'Lead Fields & Structure' },
                { n: '06', t: 'Delivery Process', d: 'How Leads Are Delivered' },
                { n: '07', t: 'Optimization', d: 'Optimization & Benefits' },
                { n: '08', t: 'Execution Roadmap', d: 'Conclusion & Next Steps' },
                { n: '09', t: 'Engagement Terms', d: 'Pricing & Terms' },
                { n: '10', t: 'Finalization', d: 'Finalization' }
              ].map((item, i) => (
                <div key={i} className="group flex items-center gap-8 py-5 px-6 rounded-2xl bg-white/[0.02] border border-white/5 print:border-white/10">
                  <span className="text-2xl font-black text-[#00CFCF] tabular-nums">P{item.n}</span>
                  <div className="flex-1">
                    <p className="text-xl font-bold tracking-tight leading-none mb-2 print:text-white">{item.t}</p>
                    <p className="text-[11px] uppercase tracking-widest text-white/50 font-bold leading-none print:text-white/50">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 4: EXECUTIVE SUMMARY */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden flex flex-col p-16 print:p-16 break-after-page print:bg-[#050D16] print:text-white">
        <DecorationGrid />
        <Watermark n="04" />
        <PageHeader n="04" title="Executive Summary" />
        <div className="space-y-6 flex-1 flex flex-col justify-center relative z-10">
          <div className="max-w-4xl space-y-4">
            <h2 className="text-6xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
              Executive <br />
              <span className="text-[#00CFCF]">Summary</span>
            </h2>
            <div className="flex gap-5 items-stretch">
               <div className="w-1.5 bg-[#00CFCF] rounded-full flex-shrink-0" />
               <p className="text-lg text-white/80 leading-snug font-light italic print:text-white/80">
                "{replaceVars(p.page4.body, data.clientName)}"
               </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-5 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-2 print:bg-white/[0.05] print:border-white/10">
              <ShieldCheck className="w-8 h-8 text-[#00CFCF]" />
              <h3 className="text-lg font-black italic uppercase tracking-tight leading-none print:text-white">{p.page4.exclusiveTitle}</h3>
              <p className="text-white/60 text-xs font-light leading-relaxed print:text-white/50">{p.page4.exclusiveBody}</p>
            </div>
            <div className="p-5 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-2 print:bg-white/[0.05] print:border-white/10">
              <Radar className="w-8 h-8 text-[#00CFCF]" />
              <h3 className="text-lg font-black italic uppercase tracking-tight leading-none print:text-white">{p.page4.traceTitle}</h3>
              <p className="text-white/60 text-xs font-light leading-relaxed print:text-white/50">{p.page4.traceBody}</p>
            </div>
          </div>

          <div className="p-5 rounded-[24px] bg-white/[0.02] border border-white/5">
             <h3 className="text-xs font-black tracking-widest uppercase text-[#00CFCF] mb-4 flex items-center gap-4">
                Why PeakIntent
                <div className="h-px flex-1 bg-white/10" />
             </h3>
             <div className="grid grid-cols-2 gap-y-3 gap-x-8">
                {p.page4.why.map((item, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#00CFCF] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white text-xs block mb-0.5">{item.bold}</span>
                      <span className="text-white/50 text-[10px] leading-relaxed">{item.text}</span>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 5: LEAD GENERATION PLAN */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden flex flex-col p-16 print:p-16 break-after-page print:bg-[#050D16] print:text-white">
        <DecorationGrid />
        <Watermark n="05" />
        <PageHeader n="05" title="Lead Generation Plan" />
        <div className="flex-1 flex flex-col space-y-10 relative z-10 justify-center">
          <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
            Lead Generation <br />
            <span className="text-[#00CFCF]">Plan</span>
          </h2>
          
          <div className="p-8 rounded-[24px] bg-white/[0.03] border border-[#00CFCF]/30 flex items-center justify-between">
             <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-[#00CFCF] font-black">Campaign Focus</p>
                <p className="text-2xl font-black italic text-white uppercase tracking-tight">Exclusive to {data.clientName || "Client"}</p>
             </div>
             <Target className="w-12 h-12 text-[#00CFCF]" />
          </div>

          <div className="grid grid-cols-2 gap-8 items-stretch flex-1">
            <div className="space-y-6 flex flex-col h-full">
              <div className="space-y-4 flex-1">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50 font-black">Mandatory Fields</p>
                <div className="p-8 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-5 h-[calc(100%-2rem)]">
                  {p.page5.mandatory.map((f, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <Check className="w-5 h-5 text-[#00CFCF]" />
                      <span className="text-sm font-bold tracking-wide text-white">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
              {p.page5.optionalDefault && (
                <div className="space-y-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#00CFCF] font-black">Optional Fields (Customizable)</p>
                  <div className="p-6 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-3">
                    {p.page5.optionalDefault.map((f, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00CFCF]" />
                        <span className="text-xs font-bold text-white/70">{f}</span>
                      </div>
                    ))}
                    {data.optionalLeads && (
                      <div className="mt-4 pt-4 border-t border-white/10 text-xs font-mono text-[#00CFCF] leading-relaxed">
                        Custom: {data.optionalLeads}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            <div className="space-y-6 flex flex-col h-full">
              <div className="space-y-4 flex-1">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50 font-black">TraceAI Enrichment Fields</p>
                <div className="p-8 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-5 h-[calc(100%-2rem)]">
                  {p.page5.trace.map((f, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <Zap className="w-5 h-5 text-[#00CFCF]" />
                      <span className="text-sm font-bold tracking-wide text-white/80">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 6: DELIVERY PROCESS */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden flex flex-col p-16 print:p-16 break-after-page">
        <DecorationGrid />
        <Watermark n="06" />
        <PageHeader n="06" title="Delivery Process" />
        <div className="flex-1 flex flex-col justify-center space-y-14 relative z-10">
          <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
            Delivery <br />
            <span className="text-[#00CFCF]">Process</span>
          </h2>
          
          <div className="space-y-6">
            <h3 className="text-lg font-black tracking-widest uppercase text-[#00CFCF] flex items-center gap-4">
              Exclusive Lead Lifecycle
              <div className="h-px flex-1 bg-white/10" />
            </h3>
            <div className="grid grid-cols-4 gap-4">
              {[
                { text: p.page6.exSteps[0], Icon: ClipboardList },
                { text: p.page6.exSteps[1], Icon: ShieldCheck },
                { text: p.page6.exSteps[2], Icon: Send },
                { text: p.page6.exSteps[3], Icon: Clock }
              ].map((step, i) => (
                <div key={i} className="p-6 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-6 flex flex-col min-h-[140px]">
                  <div className="w-12 h-12 rounded-full border border-[#00CFCF]/30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00CFCF]/20 to-transparent text-[#00CFCF] flex items-center justify-center shadow-[0_0_15px_rgba(0,207,207,0.15)] relative">
                    <div className="absolute inset-0 rounded-full border border-[#00CFCF]/50 scale-110 opacity-30" />
                    <step.Icon className="w-5 h-5" strokeWidth={2.5} />
                  </div>
                  <p className="text-xs font-black uppercase tracking-widest leading-tight text-white mt-auto">{step.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-black tracking-widest uppercase text-[#00CFCF] flex items-center gap-4">
              TraceAI Pipeline
              <div className="h-px flex-1 bg-white/10" />
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { text: p.page6.traceRow1[0], Icon: MousePointer2 },
                { text: p.page6.traceRow1[1], Icon: UserSearch },
                { text: p.page6.traceRow1[2], Icon: Database },
                { text: p.page6.traceRow1[3] || "Process Data", Icon: Cpu },
                { text: p.page6.traceRow1[4] || "AI Verification", Icon: ShieldCheck },
                { text: p.page6.traceRow1[5] || "Contact Prospects", Icon: MessageSquare }
              ].slice(0, p.page6.traceRow1.length).map((item, i) => (
                <div key={i} className="p-6 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-6 flex flex-col min-h-[140px]">
                  <div className="w-12 h-12 rounded-full border border-[#00CFCF]/30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00CFCF]/20 to-transparent text-[#00CFCF] flex items-center justify-center shadow-[0_0_15px_rgba(0,207,207,0.15)] relative">
                    <div className="absolute inset-0 rounded-full border border-[#00CFCF]/50 scale-110 opacity-30" />
                    <item.Icon className="w-5 h-5" strokeWidth={2.5} />
                  </div>
                  <p className="text-xs font-black uppercase tracking-widest leading-tight text-white mt-auto">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 7: OPTIMIZATION PROTOCOL */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden flex flex-col p-16 print:p-16 break-after-page">
        <DecorationGrid />
        <Watermark n="07" />
        <PageHeader n="07" title="Optimization & Benefits" />
        <div className="flex-1 flex flex-col justify-center space-y-12 relative z-10">
          <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
            Optimization & <br />
            <span className="text-[#00CFCF]">Benefits</span>
          </h2>
          
          <div className="grid grid-cols-3 gap-6">
            <div className="p-8 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-5">
              <div className="w-12 h-12 rounded-xl bg-[#00CFCF]/10 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-[#00CFCF]" />
              </div>
              <p className="text-sm font-bold leading-tight text-white uppercase tracking-widest">{p.page6.collab[0]}</p>
            </div>
            <div className="p-8 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-5">
              <div className="w-12 h-12 rounded-xl bg-[#00CFCF]/10 flex items-center justify-center">
                <LineChart className="w-6 h-6 text-[#00CFCF]" />
              </div>
              <p className="text-sm font-bold leading-tight text-white uppercase tracking-widest">{p.page6.collab[1]}</p>
            </div>
            <div className="p-8 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-5">
              <div className="w-12 h-12 rounded-xl bg-[#00CFCF]/10 flex items-center justify-center">
                <RefreshCcw className="w-6 h-6 text-[#00CFCF]" />
              </div>
              <p className="text-sm font-bold leading-tight text-white uppercase tracking-widest">{p.page6.collab[2]}</p>
            </div>
          </div>

          <div className="p-8 rounded-[24px] bg-[#00CFCF] text-[#050D16]">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-6">Core Value Proposition</p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              {p.page6.benefits.map((benefit, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-[#050D16]/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-[#050D16]" />
                  </div>
                  <p className="text-sm font-bold leading-snug text-[#050D16]">{replaceVars(benefit, data.clientName)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 8: NEXT STEPS */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden flex flex-col p-16 print:p-16 break-after-page">
        <DecorationGrid />
        <Watermark n="08" />
        <PageHeader n="08" title="Execution Roadmap" />
        <div className="flex-1 flex flex-col justify-center space-y-12 relative z-10">
          <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
            Execution <br />
            <span className="text-[#00CFCF]">Roadmap</span>
          </h2>
          <div className="grid grid-cols-2 gap-10 items-stretch">
            <div className="space-y-6 flex flex-col">
              <h3 className="text-lg font-black tracking-widest uppercase text-[#00CFCF] flex items-center gap-4">
                Summary
                <div className="h-px flex-1 bg-white/10" />
              </h3>
              <div className="p-8 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-5 flex-1">
                {p.page7.conclusion.map((item, i) => (
                  <div key={i} className="space-y-1 border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <p className="text-sm font-black text-white uppercase tracking-widest">{item.title}</p>
                    <p className="text-[13px] text-white/60 leading-relaxed font-light">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-6 flex flex-col">
              <h3 className="text-lg font-black tracking-widest uppercase text-[#00CFCF] flex items-center gap-4">
                Roadmap
                <div className="h-px flex-1 bg-white/10" />
              </h3>
              <div className="space-y-3 flex-1 flex flex-col justify-between">
                {p.page7.next.map((item, i) => (
                  <div key={i} className="flex gap-4 items-center p-4 rounded-[24px] bg-white/[0.03] border border-white/10">
                    <div className="w-10 h-10 rounded-xl bg-[#00CFCF] text-[#050D16] flex items-center justify-center text-lg font-black flex-shrink-0">
                      {i+1}
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold leading-none text-white">{item.title}</p>
                      <p className="text-xs text-white/60 leading-tight">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 9: ENGAGEMENT & PRICING */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden flex flex-col p-16 print:p-16 break-after-page">
        <DecorationGrid />
        <Watermark n="09" />
        <PageHeader n="09" title="Engagement & Pricing" />
        <div className="space-y-10 flex-1 flex flex-col justify-center relative z-10">
           <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
             Engagement & <br /><span className="text-[#00CFCF]">Pricing</span>
           </h2>
          <div className="grid grid-cols-12 gap-8 items-stretch">
            <div className="col-span-7 flex flex-col space-y-6">
               <p className="text-white/50 text-xl font-light leading-relaxed print:text-white/50">
                 Transparent per-lead unit economics designed for aggressive scaling.
               </p>
               <div className="space-y-4 flex-1 flex flex-col justify-center">
                 {[
                   { l: p.page8.exclusivePriceLabel, v: data.exPrice },
                   { l: p.page8.tracePriceLabel, v: data.tracePrice },
                   { l: 'Blended Target Rate', v: data.blendedPrice }
                 ].map((item, i) => (
                   <div key={i} className="flex justify-between items-center p-8 rounded-[24px] bg-white/[0.03] border border-white/10">
                     <span className="text-sm font-black uppercase tracking-widest text-white">{item.l}</span>
                     <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black text-[#00CFCF] tabular-nums">${item.v}</span>
                        <span className="text-xs font-black uppercase text-white/40">/ea</span>
                     </div>
                   </div>
                 ))}
               </div>
            </div>

            <div className="col-span-5 space-y-6 flex flex-col pt-[3.5rem]">
               <div className="p-8 rounded-[24px] bg-[#00CFCF] text-[#050D16] space-y-4 flex-1 flex flex-col justify-center">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Target Volume</p>
                    <p className="text-3xl font-black italic">{data.trialLeads || "10"} Exc. + {data.trialLeads || "10"} TraceAI</p>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-80">Leads / Week</p>
                  </div>
                  <div className="space-y-2 pt-4 border-t border-[#050D16]/10">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Composition</p>
                    <p className="text-xs font-bold leading-relaxed">{data.blendedComp || "Standard Configuration"}</p>
                  </div>
               </div>

               <div className="p-8 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-4">
                  <p className="text-xs font-black uppercase tracking-widest text-[#00CFCF]">Continuity</p>
                  <div className="space-y-3">
                    {p.page8.payment.map((item, i) => (
                      <div key={i} className="flex items-start gap-3 text-xs font-bold text-white/80 uppercase tracking-wide">
                        <CheckCircle2 className="w-4 h-4 text-[#00CFCF] flex-shrink-0" />
                        <span className="mt-0.5 leading-tight">{item}</span>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 10: THE FINAL WORD */}
      <section className="w-[8.5in] h-[11in] bg-[#00CFCF] text-[#050D16] relative overflow-hidden flex flex-col p-24 print:p-24 print:bg-[#00CFCF] print:text-[#050D16]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.03]">
           <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#050D16 2px, transparent 2px)', backgroundSize: '40px 40px' }} />
        </div>
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex justify-between items-start">
             <div className="flex items-center">
                <img src="/logo.png" alt="PeakIntent" className="h-12 object-contain filter invert" style={{ filter: 'brightness(0) saturate(100%)' }} />
             </div>
             <div className="text-right">
                <p className="text-xs font-black uppercase tracking-widest opacity-60">PeakIntent</p>
             </div>
          </div>

          <div className="flex-1 flex flex-col justify-center relative">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-64 bg-white/10 blur-[100px] rounded-full pointer-events-none" />
             
             <div className="space-y-16 relative z-10">
                <h2 className="text-[120px] font-black tracking-[-0.05em] leading-[0.8] uppercase italic">
                   Let's <br />
                   Generate <br />
                   <span className="text-white">Growth.</span>
                </h2>
                
                <div className="h-1 w-24 bg-[#050D16]/20" />
                
                <div className="grid grid-cols-2 gap-12 pt-8">
                   <div className="space-y-2">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50 flex items-center gap-2"><Globe className="w-3 h-3"/> Website</p>
                      <p className="text-2xl font-black">peakintent.com</p>
                   </div>
                   <div className="space-y-2">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50 flex items-center gap-2"><Mail className="w-3 h-3"/> Email</p>
                      <p className="text-2xl font-black">info@peakintent.com</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="pt-8 border-t border-[#050D16]/10 text-center">
             <p className="text-sm font-bold leading-relaxed max-w-lg mx-auto opacity-80">
                Strategic alignment is at the core of everything we do. When you grow, PeakIntent grows.
             </p>
          </div>
        </div>
      </section>

    </div>
  );
}
