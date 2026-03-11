import React from 'react';
import { Triangle, Shield, Monitor, Check, ArrowRight, Zap, Target, Mail, Globe, Lock, Cpu, BarChart3, Layers, Fingerprint } from "lucide-react";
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
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <Triangle className="w-4 h-4 text-[#00CFCF] fill-[#00CFCF]" />
        <span className="font-black text-xs tracking-[0.2em] text-white uppercase">PeakIntent<span className="text-[#00CFCF]/60">.System</span></span>
      </div>
      <h3 className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold ml-6">{title}</h3>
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
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden flex flex-col p-16 print:p-12 print:shadow-none break-after-page border border-white/5 print:bg-[#050D16] print:text-white">
        <DecorationGrid />
        <div data-html2canvas-ignore="true" className="absolute top-0 right-0 w-[80%] h-[80%] bg-gradient-to-bl from-cyan-500/10 via-transparent to-transparent blur-[120px] rounded-full -translate-y-1/4 translate-x-1/4" />
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex justify-between items-start">
            <Triangle className="w-10 h-10 text-[#00CFCF] fill-[#00CFCF]" />
            <div className="text-right">
              <p className="text-[9px] uppercase tracking-[0.4em] text-white/40 font-black mb-1">Established</p>
              <p className="text-xs font-mono text-white/60 tracking-widest uppercase">PeakIntent</p>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-end pb-24">
            <div className="space-y-10">
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] uppercase tracking-[0.4em] text-[#00CFCF] font-black">
                  Lead Generation Proposal For
                </span>
                <h1 className="text-[90px] font-black tracking-[-0.05em] leading-[0.8] uppercase italic break-words print:text-white">
                  {data.clientName || "ENTERPRISE"}
                </h1>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 pt-12 border-t border-white/10 gap-12 print:border-white/10">
            <div className="space-y-2">
              <p className="text-[8px] uppercase tracking-[0.2em] text-white/30 font-black">Presented To:</p>
              <p className="text-3xl font-black tracking-tight leading-none print:text-white">{data.clientContact || "Thomas Cox"}</p>
              <p className="text-sm font-bold text-white/50">{data.clientName || "Lawrence Leavy and Associates"}</p>
            </div>
            <div className="space-y-2 text-right">
              <p className="text-[8px] uppercase tracking-[0.2em] text-white/30 font-black">Presented By:</p>
              <p className="text-3xl font-black tracking-tight text-[#00CFCF] leading-none">{data.presenterName || "Andre Couderec"}</p>
              <p className="text-sm font-bold text-white/50">PeakIntent</p>
            </div>
          </div>
        </div>
      </section>

      {/* PAGE 1.5: THE QUOTE */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-16 print:p-16 print:shadow-none break-after-page border border-white/5">
        <DecorationGrid />
        <div className="flex-1 flex flex-col justify-center items-center text-center">
          <h2 className="text-[80px] font-black tracking-tighter uppercase italic leading-[0.8] print:text-white max-w-3xl">
            Leads that mean <span className="text-[#00CFCF]">business</span>,<br/>not just clicks.
          </h2>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 2: TABLE OF CONTENTS */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-16 print:p-16 print:shadow-none break-after-page border border-white/5">
        <DecorationGrid />
        <Watermark n="02" />
        <PageHeader n="02" title="Table of Contents" />
        <div className="flex-1 flex flex-col justify-center relative z-10">
          <div className="grid grid-cols-12 gap-12 items-center">
            <div className="col-span-5 space-y-6">
              <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
                Table of <br />
                <span className="text-[#00CFCF]">Contents</span>
              </h2>
              <p className="text-white/40 text-lg leading-relaxed print:text-white/40">
                A modular breakdown of our lead generation framework and strategic delivery.
              </p>
            </div>
            <div className="col-span-7 space-y-2 border-l border-white/5 pl-10 print:border-white/10">
              {[
                { n: '04', t: 'Executive Summary', d: 'High-level strategic alignment' },
                { n: '05', t: 'Lead Gen Plan', d: 'Custom data field architecture' },
                { n: '06', t: 'Delivery Process', d: 'Real-time transmission protocol' },
                { n: '07', t: 'Optimization', d: 'A/B Feedback & performance loops' },
                { n: '08', t: 'Execution Roadmap', d: 'Core organizational value' },
                { n: '09', t: 'Engagement Terms', d: 'Pricing and velocity scale' },
                { n: '10', t: 'Finalization', d: 'Authorization & next steps' }
              ].map((item, i) => (
                <div key={i} className="group flex items-center gap-6 py-5 border-b border-white/5 hover:bg-white/[0.02] transition-colors px-4 rounded-2xl print:border-white/10">
                  <span className="text-2xl font-black text-[#00CFCF] tabular-nums">{item.n}</span>
                  <div className="flex-1">
                    <p className="text-xl font-bold tracking-tight leading-none mb-2 group-hover:text-[#00CFCF] transition-colors print:text-white">{item.t}</p>
                    <p className="text-[10px] uppercase tracking-widest text-white/30 font-black leading-none print:text-white/40">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 4: EXECUTIVE SUMMARY */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-16 print:p-16 print:shadow-none break-after-page border border-white/5 print:bg-[#050D16] print:text-white">
        <DecorationGrid />
        <Watermark n="04" />
        <PageHeader n="04" title="Strategic Intelligence" />
        <div className="space-y-16 flex-1 flex flex-col justify-center relative z-10">
          <div className="max-w-4xl space-y-10">
            <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
              Executive <br />
              <span className="text-[#00CFCF]">Summary</span>
            </h2>
            <div className="flex gap-10 items-stretch">
               <div className="w-1 bg-gradient-to-b from-[#00CFCF] to-transparent rounded-full flex-shrink-0" />
               <p className="text-2xl text-white/70 leading-relaxed font-light italic print:text-white/60">
                "{p.page4.body}"
               </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="p-12 rounded-[40px] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 space-y-6 relative group overflow-hidden print:bg-white/[0.05] print:border-white/10">
              <Shield className="w-12 h-12 text-[#00CFCF]" />
              <h3 className="text-3xl font-black italic uppercase tracking-tighter leading-none print:text-white">{p.page4.exclusiveTitle}</h3>
              <p className="text-white/50 text-lg font-light leading-relaxed print:text-white/40">{p.page4.exclusiveBody}</p>
            </div>
            <div className="p-12 rounded-[40px] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 space-y-6 relative group overflow-hidden print:bg-white/[0.05] print:border-white/10">
              <Fingerprint className="w-12 h-12 text-[#00CFCF]" />
              <h3 className="text-3xl font-black italic uppercase tracking-tighter leading-none print:text-white">{p.page4.traceTitle}</h3>
              <p className="text-white/50 text-lg font-light leading-relaxed print:text-white/40">{p.page4.traceBody}</p>
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 5: LEAD GENERATION PLAN */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-16 print:p-16 print:shadow-none break-after-page border border-white/5 print:bg-[#050D16] print:text-white">
        <DecorationGrid />
        <Watermark n="05" />
        <PageHeader n="05" title="Lead Generation Plan" />
        <div className="flex-1 flex flex-col justify-center space-y-16 relative z-10">
          <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
            Lead Generation <br />
            <span className="text-[#00CFCF]">Plan</span>
          </h2>
          <div className="grid grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.3em] text-[#00CFCF] font-black">Exclusivity</p>
                <div className="p-8 rounded-[32px] bg-white text-[#050D16] text-xl font-black italic print:bg-white print:text-[#050D16]">
                  Exclusive to {data.clientName || "Recipient"}
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40 font-black">Lead Fields</p>
                <div className="grid grid-cols-1 gap-3">
                  {p.page5.mandatory.map((f, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white/5 p-5 rounded-2xl border border-white/10 print:bg-white/[0.05] print:border-white/10">
                      <Check className="w-5 h-5 text-[#00CFCF]" />
                      <span className="text-sm font-bold uppercase tracking-widest print:text-white">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40 font-black">TraceAI Fields</p>
                <div className="p-8 rounded-[32px] bg-white/5 border border-white/10 space-y-5 print:bg-white/[0.05] print:border-white/10">
                  {p.page5.trace.map((f, i) => (
                    <div key={i} className="flex items-center gap-4 text-sm font-bold tracking-wide text-white/70 print:text-white/70">
                      <div className="w-2 h-2 bg-[#00CFCF] rounded-full" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
              {data.optionalLeads && (
                <div className="space-y-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#00CFCF] font-black">Custom Directives</p>
                  <div className="p-6 rounded-3xl bg-[#00CFCF]/5 border border-[#00CFCF]/20 text-sm font-mono text-[#00CFCF] leading-relaxed print:bg-[#00CFCF]/10 print:border-[#00CFCF]/20">
                    {data.optionalLeads}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 6: DELIVERY PROCESS */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-16 print:p-16 print:shadow-none break-after-page border border-white/5">
        <DecorationGrid />
        <Watermark n="06" />
        <PageHeader n="06" title="Delivery Process" />
        <div className="flex-1 flex flex-col justify-center space-y-16 relative z-10">
          <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
            Delivery <br />
            <span className="text-[#00CFCF]">Process</span>
          </h2>
          
          <div className="space-y-8">
            <h3 className="text-xl font-black tracking-widest uppercase text-white/50 flex items-center gap-6">
              Exclusive Lead Lifecycle
              <div className="h-px flex-1 bg-white/10" />
            </h3>
            <div className="grid grid-cols-4 gap-6">
              {p.page6.exSteps.map((step, i) => (
                <div key={i} className="p-8 rounded-[32px] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 space-y-8 relative group transition-all min-h-[200px] flex flex-col print:bg-white/[0.03] print:border-white/10">
                  <div className="w-14 h-14 rounded-2xl bg-[#00CFCF] text-[#050D16] flex items-center justify-center text-2xl font-black shadow-[0_0_30px_rgba(0,207,207,0.3)] print:shadow-none">
                    {i+1}
                  </div>
                  <p className="text-sm font-black uppercase tracking-widest leading-tight mt-auto print:text-white">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-xl font-black tracking-widest uppercase text-white/50 flex items-center gap-6">
              TraceAI Pipeline
              <div className="h-px flex-1 bg-white/10" />
            </h3>
            <div className="grid grid-cols-3 gap-6">
              {p.page6.traceRow1.map((item, i) => (
                <div key={i} className="p-6 rounded-[24px] bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 relative group transition-all flex items-center gap-6 print:bg-white/[0.03] print:border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/10 flex flex-col items-center justify-center flex-shrink-0 print:bg-white/[0.08] print:border-white/20">
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#00CFCF]">Ph</p>
                    <p className="text-sm font-black text-white/40 leading-none print:text-white/50">0{i+1}</p>
                  </div>
                  <p className="text-xs font-black uppercase tracking-widest leading-tight print:text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 7: OPTIMIZATION PROTOCOL */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-16 print:p-16 print:shadow-none break-after-page border border-white/5">
        <DecorationGrid />
        <Watermark n="07" />
        <PageHeader n="07" title="Optimization Protocol" />
        <div className="flex-1 flex flex-col justify-center space-y-16 relative z-10">
          <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
            Optimization & <br />
            <span className="text-[#00CFCF]">Benefits</span>
          </h2>
          <div className="grid grid-cols-3 gap-6">
            {p.page6.collab.map((item, i) => (
              <div key={i} className="p-8 rounded-[32px] bg-white/[0.02] border border-white/10 space-y-6 print:bg-white/[0.05] print:border-white/10">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                  <Target className="w-6 h-6 text-[#00CFCF]" />
                </div>
                <p className="text-lg font-bold leading-tight print:text-white">{item}</p>
              </div>
            ))}
          </div>
          <div className="p-12 rounded-[48px] bg-[#00CFCF] text-[#050D16] print:shadow-none mt-8">
            <p className="text-xs font-black uppercase tracking-[0.2em] opacity-50 mb-8">Core Value Proposition</p>
            <div className="grid grid-cols-2 gap-8">
              {p.page6.benefits.map((benefit, i) => (
                <div key={i} className="flex gap-5 items-start">
                  <div className="mt-1 w-6 h-6 rounded-full bg-[#050D16]/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-[#050D16]" />
                  </div>
                  <p className="text-base font-black tracking-tight leading-snug uppercase">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 8: NEXT STEPS */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-16 print:p-16 print:shadow-none break-after-page border border-white/5">
        <DecorationGrid />
        <Watermark n="08" />
        <PageHeader n="08" title="Execution Roadmap" />
        <div className="flex-1 flex flex-col justify-center space-y-16 relative z-10">
          <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white">
            Execution <br />
            <span className="text-[#00CFCF]">Roadmap</span>
          </h2>
          <div className="grid grid-cols-2 gap-16">
            <div className="space-y-10">
              <h3 className="text-2xl font-black tracking-widest uppercase text-white/50 flex items-center gap-6">
                Summary
                <div className="h-px flex-1 bg-white/10" />
              </h3>
              <div className="space-y-8">
                {p.page7.conclusion.map((item, i) => (
                  <div key={i} className="space-y-2">
                    <p className="text-lg font-black text-[#00CFCF] uppercase tracking-widest">{item.title}</p>
                    <p className="text-sm text-white/60 leading-relaxed font-light print:text-white/50">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-10">
              <h3 className="text-2xl font-black tracking-widest uppercase text-white/50 flex items-center gap-6">
                Roadmap
                <div className="h-px flex-1 bg-white/10" />
              </h3>
              <div className="space-y-6">
                {p.page7.next.map((item, i) => (
                  <div key={i} className="flex gap-6 items-start group p-6 rounded-[32px] bg-white/[0.02] border border-white/5 hover:border-[#00CFCF]/30 transition-all">
                    <span className="text-3xl font-black text-white/10 group-hover:text-[#00CFCF] print:text-white/20 tabular-nums">0{i+1}</span>
                    <div className="space-y-2 mt-1">
                      <p className="text-lg font-bold leading-none print:text-white">{item.title}</p>
                      <p className="text-xs text-white/50 leading-relaxed font-light print:text-white/50">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 9: ENGAGEMENT & VELOCITY */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-16 print:p-16 print:shadow-none break-after-page border border-white/5">
        <DecorationGrid />
        <Watermark n="09" />
        <PageHeader n="09" title="Engagement & Velocity" />
        <div className="space-y-16 flex-1 flex flex-col justify-center relative z-10">
           <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9] print:text-white mb-8">
             Engagement & <br /><span className="text-[#00CFCF]">Pricing</span>
           </h2>
          <div className="grid grid-cols-12 gap-12">
            <div className="col-span-7 space-y-8">
               <p className="text-white/50 text-xl font-light leading-relaxed max-w-md print:text-white/50">
                 Transparent per-lead unit economics designed for aggressive scaling.
               </p>
               <div className="space-y-4">
                 {[
                   { l: p.page8.exclusivePriceLabel, v: data.exPrice },
                   { l: p.page8.tracePriceLabel, v: data.tracePrice },
                   { l: 'Blended Target Rate', v: data.blendedPrice }
                 ].map((item, i) => (
                   <div key={i} className="flex justify-between items-center p-8 rounded-[32px] bg-gradient-to-r from-white/[0.05] to-transparent border border-white/10 print:bg-white/[0.05] print:border-white/10">
                     <span className="text-sm font-black uppercase tracking-widest print:text-white">{item.l}</span>
                     <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black text-[#00CFCF] tabular-nums">${item.v}</span>
                        <span className="text-xs font-black uppercase text-white/30 print:text-white/40">/ea</span>
                     </div>
                   </div>
                 ))}
               </div>
            </div>

            <div className="col-span-5 space-y-8">
               <div className="p-12 rounded-[40px] bg-white text-[#050D16] space-y-8 shadow-2xl print:shadow-none">
                  <div className="space-y-2">
                    <p className="text-xs font-black uppercase tracking-widest opacity-50">Target Volume</p>
                    <p className="text-6xl font-black italic">{data.trialLeads || "10"}</p>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-80">Leads / Week</p>
                  </div>
                  <div className="space-y-3 pt-8 border-t border-black/10">
                    <p className="text-xs font-black uppercase tracking-widest opacity-50">Composition</p>
                    <p className="text-sm font-bold leading-relaxed">{data.blendedComp || "Standard Configuration"}</p>
                  </div>
               </div>

               <div className="p-10 rounded-[40px] border border-white/10 space-y-6 bg-gradient-to-br from-white/[0.05] to-transparent print:bg-white/[0.05] print:border-white/10">
                  <p className="text-xs font-black uppercase tracking-widest text-[#00CFCF]">Continuity</p>
                  <div className="space-y-4">
                    {p.page8.payment.map((item, i) => (
                      <div key={i} className="flex items-center gap-4 text-xs font-bold text-white/60 uppercase tracking-wide print:text-white/70">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00CFCF]" />
                        {item}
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
      <section className="w-[8.5in] h-[11in] bg-[#00CFCF] text-[#050D16] relative overflow-hidden shadow-2xl flex flex-col p-24 print:p-24 print:shadow-none border border-white/5 print:bg-[#00CFCF] print:text-[#050D16]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
          <Triangle className="absolute -right-20 -bottom-20 w-[600px] h-[600px] text-white fill-white rotate-12" />
        </div>
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex justify-between items-start">
             <Triangle className="w-16 h-16 text-[#050D16] fill-[#050D16]" />
             <div className="text-right space-y-1">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Phase 01 Completion</p>
                <p className="text-sm font-mono font-bold tracking-tight">READY_FOR_DEPLOYMENT</p>
             </div>
          </div>

          <div className="flex-1 flex flex-col justify-center">
             <div className="space-y-12">
                <h2 className="text-[120px] font-black tracking-[-0.06em] leading-[0.75] uppercase italic print:text-[#050D16]">
                   Let's <br />
                   Generate <br />
                   <span className="text-white print:text-white">Growth.</span>
                </h2>
                <div className="flex gap-12 pt-12 border-t border-black/10 print:border-black/10">
                   <div className="space-y-2">
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Digital HQ</p>
                      <p className="text-2xl font-black">peakintent.com</p>
                   </div>
                   <div className="space-y-2">
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Direct Comms</p>
                      <p className="text-2xl font-black">info@peakintent.com</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="flex justify-between items-end border-t border-black/10 pt-8 print:border-black/10">
             <p className="text-xs font-bold leading-relaxed max-w-sm">
                Strategic alignment is at the core of everything we do. When you grow, PeakIntent grows.
             </p>
             <div className="flex flex-col items-end">
                <div className="px-6 py-2 bg-[#050D16] text-[#00CFCF] text-[10px] font-black uppercase tracking-[0.4em] rounded-full print:bg-[#050D16] print:text-[#00CFCF]">
                   Execute Strategy
                </div>
             </div>
          </div>
        </div>
      </section>

    </div>
  );
}
