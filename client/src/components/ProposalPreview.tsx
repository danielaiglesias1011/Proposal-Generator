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
  <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.03] print:opacity-[0.01]">
    <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
  </div>
);

const PageHeader = ({ n, title }: { n: string; title: string }) => (
  <div className="relative z-20 flex justify-between items-end border-b border-white/10 pb-8 mb-12 print:mb-8">
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <Triangle className="w-4 h-4 text-[#00CFCF] fill-[#00CFCF]" />
        <span className="font-black text-xs tracking-[0.2em] text-white uppercase">PeakIntent<span className="text-[#00CFCF]/60">.System</span></span>
      </div>
      <h3 className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold ml-6">{title}</h3>
    </div>
    <div className="flex flex-col items-end gap-1">
      <span className="text-[40px] font-black leading-none text-white/5 tracking-tighter tabular-nums">{n}</span>
      <span className="text-[9px] uppercase tracking-[0.3em] text-[#00CFCF] font-bold">Terminal Index</span>
    </div>
  </div>
);

const PageFooter = () => (
  <div className="relative z-20 mt-auto pt-8 border-t border-white/10 flex justify-between items-center">
    <div className="flex items-center gap-6">
      <div className="flex flex-col">
        <span className="text-[8px] uppercase tracking-[0.3em] text-white/20 font-black">Authentication</span>
        <span className="text-[10px] font-mono text-white/40 tracking-tight">PX-2990-SECURE</span>
      </div>
      <div className="w-px h-6 bg-white/5" />
      <div className="flex flex-col">
        <span className="text-[8px] uppercase tracking-[0.3em] text-white/20 font-black">Classification</span>
        <span className="text-[10px] font-mono text-[#00CFCF] tracking-tight">HIGH-INTENT PROPOSAL</span>
      </div>
    </div>
    <div className="flex flex-col items-end">
      <span className="text-[8px] uppercase tracking-[0.3em] text-white/20 font-black">Network</span>
      <span className="text-[10px] font-mono text-white/40 tracking-tight">www.peakintent.com</span>
    </div>
  </div>
);

export default function ProposalPreview({ data }: PreviewProps) {
  const p = proposalText;

  return (
    <div id="proposal-render-root" className="bg-[#050D16] p-8 min-h-screen flex flex-col items-center gap-20 font-sans selection:bg-cyan-500/30 print:p-0 print:bg-white print:gap-0">
      
      {/* PAGE 1: THE COMMAND CENTER COVER */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col p-24 print:shadow-none break-after-page border border-white/5">
        <DecorationGrid />
        <div className="absolute top-0 right-0 w-[80%] h-[80%] bg-gradient-to-bl from-cyan-500/10 via-transparent to-transparent blur-[120px] rounded-full -translate-y-1/4 translate-x-1/4" />
        <div className="absolute -left-20 top-1/4 w-40 h-[50%] bg-[#00CFCF]/5 blur-[80px] rounded-full" />
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex justify-between items-start">
            <div className="space-y-4">
              <Triangle className="w-12 h-12 text-[#00CFCF] fill-[#00CFCF]" />
              <div className="h-1 w-24 bg-[#00CFCF] rounded-full" />
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-[0.5em] text-white/40 font-black mb-1">Established</p>
              <p className="text-sm font-mono text-white/60">MMXXVI</p>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-end pb-32">
            <div className="space-y-12">
              <div className="space-y-4">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-[0.4em] text-[#00CFCF] font-black">
                  Strategic Growth Proposal
                </span>
                <h1 className="text-[110px] font-black tracking-[-0.05em] leading-[0.8] uppercase italic">
                  {data.clientName || "ENTERPRISE"}
                </h1>
              </div>
              <div className="max-w-xl space-y-8">
                <p className="text-2xl text-white/40 font-light leading-tight tracking-wide border-l-2 border-[#00CFCF] pl-8 py-2">
                  Transitioning organic traffic into high-velocity revenue assets. 
                </p>
                <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.6em] text-[#00CFCF] font-black">
                  <Cpu className="w-4 h-4" />
                  <span>Powered by TraceAI Verification</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 pt-16 border-t border-white/10 gap-20">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00CFCF]" />
                <p className="text-[9px] uppercase tracking-[0.3em] text-white/30 font-black">Recipient Entity</p>
              </div>
              <p className="text-4xl font-black tracking-tight">{data.clientContact || "Executive"}</p>
            </div>
            <div className="space-y-4 text-right">
              <div className="flex items-center gap-2 justify-end">
                <p className="text-[9px] uppercase tracking-[0.3em] text-white/30 font-black">Issuing Officer</p>
                <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
              </div>
              <p className="text-4xl font-black tracking-tight text-[#00CFCF]">{data.presenterName || "Advisor"}</p>
            </div>
          </div>
        </div>
      </section>

      {/* PAGE 2: ARCHITECTURE OF PROPOSAL */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-24 print:shadow-none break-after-page border border-white/5">
        <DecorationGrid />
        <PageHeader n="02" title="Architecture of Proposal" />
        <div className="flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-12 gap-12">
            <div className="col-span-5 space-y-8">
              <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9]">
                System <br />
                <span className="text-[#00CFCF]">Index</span>
              </h2>
              <p className="text-white/40 text-sm leading-relaxed max-w-[200px]">
                A modular breakdown of our lead generation framework and strategic delivery.
              </p>
            </div>
            <div className="col-span-7 space-y-1">
              {[
                { n: '04', t: 'Executive Summary', d: 'High-level strategic alignment' },
                { n: '05', t: 'Lead Gen Plan', d: 'Custom data field architecture' },
                { n: '06', t: 'Delivery Process', d: 'Real-time transmission protocol' },
                { n: '07', t: 'Optimization', d: 'A/B Feedback & performance loops' },
                { n: '08', t: 'Benefits Portfolio', d: 'Core organizational value' },
                { n: '09', t: 'Engagement Terms', d: 'Pricing and velocity scale' },
                { n: '10', t: 'Finalization', d: 'Authorization & next steps' }
              ].map((item, i) => (
                <div key={i} className="group flex items-center gap-8 py-5 border-b border-white/5 hover:bg-white/[0.02] transition-colors px-4 rounded-xl">
                  <span className="text-2xl font-black text-[#00CFCF] tabular-nums">0{i+1}</span>
                  <div className="flex-1">
                    <p className="text-xl font-bold tracking-tight group-hover:text-[#00CFCF] transition-colors">{item.t}</p>
                    <p className="text-[10px] uppercase tracking-widest text-white/20 font-black">{item.d}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-[#00CFCF]" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 4: THE STRATEGIC EDGE */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-24 print:shadow-none break-after-page border border-white/5">
        <DecorationGrid />
        <PageHeader n="04" title="Strategic Intelligence" />
        <div className="space-y-20 flex-1 flex flex-col justify-center">
          <div className="max-w-3xl">
            <h2 className="text-7xl font-black tracking-tighter uppercase italic mb-8">Executive <span className="text-[#00CFCF]">Summary</span></h2>
            <div className="flex gap-12">
               <div className="w-1 h-32 bg-gradient-to-b from-[#00CFCF] to-transparent rounded-full flex-shrink-0" />
               <p className="text-2xl text-white/60 leading-tight font-light italic">
                "{p.page4.body}"
               </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px bg-white/10 rounded-[48px] overflow-hidden border border-white/10">
            <div className="p-16 bg-[#050D16] space-y-6 relative group overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
                <Shield className="w-32 h-32 text-[#00CFCF]" />
              </div>
              <p className="text-[10px] uppercase tracking-[0.5em] text-[#00CFCF] font-black">Asset Type A</p>
              <h3 className="text-4xl font-black italic uppercase tracking-tighter">{p.page4.exclusiveTitle}</h3>
              <p className="text-white/40 text-lg font-light leading-relaxed">{p.page4.exclusiveBody}</p>
            </div>
            <div className="p-16 bg-[#050D16] space-y-6 relative group overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
                <Fingerprint className="w-32 h-32 text-[#00CFCF]" />
              </div>
              <p className="text-[10px] uppercase tracking-[0.5em] text-[#00CFCF] font-black">Asset Type B</p>
              <h3 className="text-4xl font-black italic uppercase tracking-tighter">{p.page4.traceTitle}</h3>
              <p className="text-white/40 text-lg font-light leading-relaxed">{p.page4.traceBody}</p>
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 6: TRANSMISSION PROTOCOL */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-24 print:shadow-none break-after-page border border-white/5">
        <DecorationGrid />
        <PageHeader n="06" title="Transmission Protocol" />
        <div className="space-y-24 flex-1 flex flex-col justify-center">
          <div className="space-y-12">
            <h2 className="text-4xl font-black tracking-tighter uppercase italic flex items-center gap-6">
              Exclusive Lead <span className="text-[#00CFCF]">Lifecycle</span>
              <div className="h-px flex-1 bg-white/10" />
            </h2>
            <div className="grid grid-cols-4 gap-8">
              {p.page6.exSteps.map((step, i) => (
                <div key={i} className="space-y-6 group">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl font-black text-[#00CFCF] group-hover:bg-[#00CFCF] group-hover:text-[#050D16] transition-all duration-500">
                      0{i+1}
                    </div>
                    {i < 3 && <ArrowRight className="absolute top-1/2 -right-8 -translate-y-1/2 w-6 h-6 text-white/10" />}
                  </div>
                  <p className="text-sm font-black uppercase tracking-widest leading-tight w-2/3">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-16 rounded-[48px] bg-white text-[#050D16] relative overflow-hidden group">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#00CFCF]/10 rounded-full blur-[60px]" />
            <div className="relative z-10 space-y-12">
               <h2 className="text-4xl font-black tracking-tighter uppercase italic">TraceAI <span className="text-[#00CFCF]">Pipeline</span></h2>
               <div className="flex flex-wrap gap-4">
                 {p.page6.traceRow1.map((item, i) => (
                   <div key={i} className="px-6 py-3 rounded-2xl bg-[#050D16] text-[#00CFCF] text-xs font-black uppercase tracking-widest border border-[#00CFCF]/20">
                     {item}
                   </div>
                 ))}
                 <div className="px-6 py-3 rounded-2xl bg-[#00CFCF] text-[#050D16] text-xs font-black uppercase tracking-widest">
                    Verification Complete
                 </div>
               </div>
               <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-black/40">
                  <BarChart3 className="w-4 h-4" />
                  <span>Real-time dashboard updates active</span>
               </div>
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 9: ENGAGEMENT & VELOCITY */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-24 print:shadow-none break-after-page border border-white/5">
        <DecorationGrid />
        <PageHeader n="09" title="Engagement & Velocity" />
        <div className="space-y-16 flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-12 gap-16">
            <div className="col-span-7 space-y-12">
               <div className="space-y-4">
                 <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.8]">
                   Lead <br /><span className="text-[#00CFCF]">Pricing</span>
                 </h2>
                 <p className="text-white/40 text-lg font-light leading-relaxed max-w-sm">
                   Transparent per-lead unit economics designed for aggressive scaling.
                 </p>
               </div>

               <div className="space-y-4">
                 {[
                   { l: p.page9.exclusivePriceLabel, v: data.exPrice },
                   { l: p.page9.tracePriceLabel, v: data.tracePrice },
                   { l: 'Blended Target Rate', v: data.blendedPrice }
                 ].map((item, i) => (
                   <div key={i} className="flex justify-between items-center p-8 rounded-3xl bg-white/[0.03] border border-white/5">
                     <span className="text-sm font-black uppercase tracking-widest">{item.l}</span>
                     <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-[#00CFCF] tabular-nums">${item.v}</span>
                        <span className="text-[10px] font-black uppercase text-white/20">/ea</span>
                     </div>
                   </div>
                 ))}
               </div>
            </div>

            <div className="col-span-5 space-y-8">
               <div className="p-12 rounded-[48px] bg-white text-[#050D16] space-y-8 shadow-[0_0_60px_rgba(0,207,207,0.1)]">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Target Volume</p>
                    <p className="text-5xl font-black italic">{data.trialLeads || "10"}</p>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-60">Leads / Week</p>
                  </div>
                  <div className="space-y-4 pt-8 border-t border-black/5">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Composition</p>
                    <p className="text-sm font-bold leading-tight">{data.blendedComp || "Standard Configuration"}</p>
                  </div>
               </div>

               <div className="p-12 rounded-[48px] border border-white/10 space-y-6 bg-gradient-to-br from-white/[0.05] to-transparent">
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#00CFCF]">Continuity</p>
                  <div className="space-y-3">
                    {p.page9.payment.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-[11px] font-bold text-white/60 uppercase tracking-tighter">
                        <div className="w-1 h-1 rounded-full bg-[#00CFCF]" />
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
      <section className="w-[8.5in] h-[11in] bg-[#00CFCF] text-[#050D16] relative overflow-hidden shadow-2xl flex flex-col p-24 print:shadow-none border border-white/5">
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
                <h2 className="text-[120px] font-black tracking-[-0.06em] leading-[0.75] uppercase italic">
                   Let's <br />
                   Generate <br />
                   <span className="text-white">Growth.</span>
                </h2>
                <div className="flex gap-12 pt-12 border-t border-black/10">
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

          <div className="flex justify-between items-end border-t border-black/10 pt-8">
             <p className="text-xs font-bold leading-relaxed max-w-sm">
                Strategic alignment is at the core of everything we do. When you grow, PeakIntent grows.
             </p>
             <div className="flex flex-col items-end">
                <div className="px-6 py-2 bg-[#050D16] text-[#00CFCF] text-[10px] font-black uppercase tracking-[0.4em] rounded-full">
                   Execute Strategy
                </div>
             </div>
          </div>
        </div>
      </section>

    </div>
  );
}
