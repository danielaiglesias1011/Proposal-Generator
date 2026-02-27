import React from 'react';
import { Triangle, Shield, Monitor, Check, ArrowRight, List, Zap, Users, Search, Target, DollarSign, Mail, Globe, MessageSquare } from "lucide-react";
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

const PageHeader = ({ n }: { n: string }) => (
  <div className="flex justify-between items-center border-b border-white/10 pb-6 mb-10 print:mb-6">
    <div className="flex items-center gap-2">
      <Triangle className="w-4 h-4 text-[#00CFCF] fill-[#00CFCF]" />
      <span className="font-bold text-sm tracking-tight text-white">Peak<span className="text-[#00CFCF]">Intent</span></span>
    </div>
    <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">Section {n} / 10</span>
  </div>
);

const PageFooter = () => (
  <div className="mt-auto pt-6 border-t border-white/10 flex justify-between items-center text-[9px] uppercase tracking-[0.2em] text-white/20 font-bold">
    <span>Confidential & Proprietary</span>
    <span>www.peakintent.com • info@peakintent.com</span>
  </div>
);

export default function ProposalPreview({ data }: PreviewProps) {
  const p = proposalText;

  return (
    <div id="proposal-render-root" className="bg-slate-200 p-8 min-h-screen flex flex-col items-center gap-12 font-sans selection:bg-cyan-500/30 print:p-0 print:bg-white print:gap-0">
      
      {/* PAGE 1: COVER */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-20 print:shadow-none break-after-page">
        <div className="absolute top-[-10%] right-[-10%] w-[70%] h-[60%] bg-cyan-500/10 blur-[150px] rounded-full" />
        <div className="absolute right-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Triangle className="w-8 h-8 text-[#00CFCF] fill-[#00CFCF]" />
              <span className="font-bold text-2xl tracking-tight text-white uppercase">Peak<span className="text-[#00CFCF]">Intent</span></span>
            </div>
            <span className="text-[11px] uppercase tracking-[0.4em] text-white/40 font-bold">Proposal 01 / 10</span>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="h-px w-16 bg-[#00CFCF]" />
                <span className="text-sm uppercase tracking-[0.5em] text-[#00CFCF] font-bold">Lead Generation Proposal</span>
              </div>
              <h1 className="text-8xl font-black tracking-tighter leading-[0.85] text-white uppercase italic">
                {data.clientName || "Your Company"}
              </h1>
              <p className="text-2xl text-white/30 font-light tracking-wide max-w-xl">
                Precision-engineered high-intent leads for scalable financial operations.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 pt-16 border-t border-white/10">
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold">Presented To</p>
              <p className="text-3xl font-black">{data.clientContact || "Lead Executive"}</p>
              <p className="text-base text-[#00CFCF] font-medium">{data.clientName || "Organization"}</p>
            </div>
            <div className="space-y-3 text-right">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold">Strategic Advisor</p>
              <p className="text-3xl font-black">{data.presenterName || "Andre Couderec"}</p>
              <p className="text-base text-white/40">PeakIntent Strategic Growth</p>
            </div>
          </div>
        </div>
      </section>

      {/* PAGE 2: TABLE OF CONTENTS */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-20 print:shadow-none break-after-page">
        <PageHeader n="02" />
        <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
          <h2 className="text-7xl font-black tracking-tight mb-16 uppercase italic">Table of <span className="text-[#00CFCF]">Content</span></h2>
          <div className="space-y-8">
            {[
              { n: '04', t: 'Executive Summary' },
              { n: '05', t: 'Lead Generation Plan' },
              { n: '06', t: 'Lead Delivery Process' },
              { n: '07', t: 'Collaboration & Optimization' },
              { n: '08', t: 'Benefits' },
              { n: '09', t: 'Conclusion & Next Steps' },
              { n: '10', t: 'Engagement Terms' }
            ].map((item, i) => (
              <div key={i} className="flex items-center group cursor-pointer">
                <span className="text-[#00CFCF] font-black text-2xl w-12">{item.n}</span>
                <span className="text-2xl font-bold tracking-tight border-b border-white/5 flex-1 pb-2 group-hover:border-[#00CFCF] transition-colors">{item.t}</span>
              </div>
            ))}
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 3: MANIFESTO */}
      <section className="w-[8.5in] h-[11in] bg-[#00CFCF] text-[#050D16] relative overflow-hidden shadow-2xl flex flex-col p-20 print:shadow-none break-after-page">
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="text-8xl font-black tracking-tighter leading-[0.85] uppercase italic mb-8">
            Leads that mean <br />
            <span className="text-white">business</span>, not <br />
            just clicks.
          </h2>
          <div className="h-2 w-32 bg-white rounded-full" />
        </div>
        <div className="text-[10px] uppercase tracking-[0.5em] font-black opacity-40">PeakIntent Strategic Growth Manifesto</div>
      </section>

      {/* PAGE 4: EXECUTIVE SUMMARY */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-20 print:shadow-none break-after-page">
        <PageHeader n="04" />
        <div className="space-y-16 flex-1">
          <div className="max-w-2xl">
            <h2 className="text-6xl font-black tracking-tight mb-8 uppercase italic">Executive <span className="text-[#00CFCF]">Summary</span></h2>
            <p className="text-xl text-white/60 leading-relaxed font-light">
              {p.page4.body}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="p-10 rounded-[40px] bg-white/5 border border-white/10 space-y-4">
              <Shield className="w-12 h-12 text-[#00CFCF]" />
              <h3 className="text-2xl font-black">{p.page4.exclusiveTitle}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{p.page4.exclusiveBody}</p>
            </div>
            <div className="p-10 rounded-[40px] bg-white/5 border border-white/10 space-y-4">
              <Zap className="w-12 h-12 text-[#00CFCF]" />
              <h3 className="text-2xl font-black">{p.page4.traceTitle}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{p.page4.traceBody}</p>
            </div>
          </div>
          <div className="space-y-6">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#00CFCF] font-black">Strategic Edge</p>
            <div className="grid grid-cols-2 gap-8">
              {p.page4.why.map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-2 h-2 rounded-full bg-[#00CFCF] mt-2 flex-shrink-0" />
                  <p className="text-sm leading-relaxed"><span className="font-bold text-white">{item.bold}</span> <span className="text-white/60">{item.text}</span></p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 5: LEAD GENERATION PLAN */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-20 print:shadow-none break-after-page">
        <PageHeader n="05" />
        <div className="space-y-16 flex-1">
          <h2 className="text-6xl font-black tracking-tight uppercase italic leading-tight">Lead Generation <br /><span className="text-[#00CFCF]">Plan</span></h2>
          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#00CFCF] font-black">Lead Type & Focus</p>
                <div className="p-8 rounded-[40px] bg-white text-[#050D16] space-y-4">
                  <p className="text-xl font-black">Exclusive to {data.clientName || "Duckrow Financial Services"}</p>
                  <p className="text-sm font-medium opacity-60 italic">Campaigns are unbranded, focusing entirely on client exclusivity.</p>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-black">Exclusive Data Fields</p>
                <div className="grid grid-cols-2 gap-3">
                  {p.page5.mandatory.map((f, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 px-4 py-3 rounded-2xl flex items-center gap-3">
                      <Check className="w-3 h-3 text-[#00CFCF]" />
                      <span className="text-xs font-bold">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-black">TraceAI Data Enrichment</p>
                <div className="p-8 rounded-[40px] bg-white/5 border border-white/10 space-y-4">
                  {p.page5.trace.map((f, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-[#00CFCF] rounded-full" />
                      <span className="text-white/70">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
              {data.optionalLeads && (
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#00CFCF] font-black">Custom Requirements</p>
                  <div className="bg-cyan-500/10 border border-[#00CFCF]/20 p-6 rounded-[32px] text-xs text-[#00CFCF] font-bold leading-relaxed">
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
      <section className="w-[8.5in] h-[11in] bg-white text-[#050D16] relative overflow-hidden shadow-2xl flex flex-col p-20 print:shadow-none break-after-page">
        <div className="flex justify-between items-center border-b border-black/5 pb-6 mb-10">
          <div className="flex items-center gap-2">
            <Triangle className="w-4 h-4 text-[#00CFCF] fill-[#00CFCF]" />
            <span className="font-bold text-sm tracking-tight">Peak<span className="text-[#00CFCF]">Intent</span></span>
          </div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-black/20 font-bold">Section 06 / 10</span>
        </div>
        <div className="space-y-20 flex-1">
          <div className="space-y-8">
            <h2 className="text-4xl font-black tracking-tight uppercase italic">{p.page6.exTitle}</h2>
            <div className="flex justify-between items-center relative">
              <div className="absolute top-1/2 left-0 right-0 h-px bg-black/5 -translate-y-1/2 z-0" />
              {p.page6.exSteps.map((step, i) => (
                <div key={i} className="relative z-10 bg-white px-4 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#050D16] text-[#00CFCF] flex items-center justify-center mx-auto shadow-xl">
                    {i + 1}
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-wider w-24">{step}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl font-black tracking-tight uppercase italic">{p.page6.traceTitle}</h2>
            <div className="grid grid-cols-4 gap-4">
              {p.page6.traceRow1.map((step, i) => (
                <div key={i} className="p-6 rounded-[32px] bg-slate-50 border border-slate-100 text-center space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-wider opacity-40">Step 0{i+1}</p>
                  <p className="text-xs font-black">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-auto pt-6 border-t border-black/5 flex justify-between items-center text-[9px] uppercase tracking-[0.2em] text-black/20 font-bold">
          <span>Delivery Infrastructure v4.2</span>
          <span>PeakIntent Strategic Delivery</span>
        </div>
      </section>

      {/* PAGE 7: COLLABORATION */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-20 print:shadow-none break-after-page">
        <PageHeader n="07" />
        <div className="space-y-16 flex-1">
          <h2 className="text-6xl font-black tracking-tight uppercase italic leading-tight">Optimization <br /><span className="text-[#00CFCF]">& Benefits</span></h2>
          <div className="grid grid-cols-3 gap-6">
            {p.page7.collab.map((item, i) => (
              <div key={i} className="p-8 rounded-[40px] bg-white/5 border border-white/10 space-y-4">
                <Target className="w-8 h-8 text-[#00CFCF]" />
                <p className="text-lg font-bold leading-tight">{item}</p>
              </div>
            ))}
          </div>
          <div className="p-12 rounded-[48px] bg-[#00CFCF] text-[#050D16]">
            <p className="text-[10px] uppercase tracking-[0.4em] font-black mb-8 opacity-40">Client Benefits Portfolio</p>
            <div className="grid grid-cols-2 gap-y-6 gap-x-12">
              {p.page7.benefits.map((benefit, i) => (
                <div key={i} className="flex gap-4 items-center">
                  <Check className="w-5 h-5 flex-shrink-0" />
                  <p className="text-lg font-black tracking-tight">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 8: CONCLUSION */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-20 print:shadow-none break-after-page">
        <PageHeader n="08" />
        <div className="flex-1 space-y-16">
          <div className="grid grid-cols-2 gap-16">
            <div className="space-y-10">
              <h2 className="text-5xl font-black tracking-tight uppercase italic">{p.page8.conclusionTitle}</h2>
              <div className="space-y-8">
                {p.page8.conclusion.map((item, i) => (
                  <div key={i} className="space-y-2">
                    <p className="text-xl font-black text-[#00CFCF]">{item.title}</p>
                    <p className="text-sm text-white/50 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-10">
              <h2 className="text-5xl font-black tracking-tight uppercase italic">{p.page8.nextTitle}</h2>
              <div className="space-y-6">
                {p.page8.next.map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <span className="text-2xl font-black text-white/10 group-hover:text-[#00CFCF] transition-colors">0{i+1}</span>
                    <div className="space-y-1">
                      <p className="text-base font-bold">{item.title}</p>
                      <p className="text-xs text-white/40">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 9: ENGAGEMENT TERMS */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-20 print:shadow-none break-after-page">
        <PageHeader n="09" />
        <div className="space-y-12 flex-1">
          <div className="max-w-2xl">
            <h2 className="text-6xl font-black tracking-tight uppercase italic leading-tight">Engagement <br /><span className="text-[#00CFCF]">Terms</span></h2>
            <p className="text-white/50 text-lg font-light leading-relaxed mt-6 italic border-l-2 border-[#00CFCF] pl-8">
              {p.page9.scopeBody}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="p-12 rounded-[48px] bg-white text-[#050D16] flex flex-col justify-between shadow-2xl shadow-cyan-500/10">
              <div className="space-y-10">
                <p className="text-[10px] uppercase tracking-[0.4em] font-black opacity-30">Cost Structure</p>
                <div className="space-y-6">
                  <div className="flex justify-between items-end border-b-2 border-slate-100 pb-4">
                    <span className="text-sm font-black uppercase tracking-wider">Exclusive Leads</span>
                    <span className="text-4xl font-black text-[#00CFCF]">${data.exPrice}<span className="text-xs opacity-30 ml-1 italic uppercase">/ea</span></span>
                  </div>
                  <div className="flex justify-between items-end border-b-2 border-slate-100 pb-4">
                    <span className="text-sm font-black uppercase tracking-wider">TraceAI Leads</span>
                    <span className="text-4xl font-black text-[#00CFCF]">${data.tracePrice}<span className="text-xs opacity-30 ml-1 italic uppercase">/ea</span></span>
                  </div>
                  {data.blendedPrice && (
                    <div className="flex justify-between items-end border-b-2 border-slate-100 pb-4">
                      <span className="text-sm font-black uppercase tracking-wider">Blended Rate</span>
                      <span className="text-4xl font-black text-[#00CFCF]">${data.blendedPrice}<span className="text-xs opacity-30 ml-1 italic uppercase">/ea</span></span>
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-12 bg-slate-50 p-6 rounded-[32px] flex items-center justify-between">
                <p className="text-[10px] font-black uppercase opacity-40">Weekly Target Volume</p>
                <p className="text-xl font-black uppercase">{data.trialLeads || "10"} Leads</p>
              </div>
            </div>
            <div className="space-y-8">
              <div className="p-10 rounded-[48px] bg-white/5 border border-white/10 space-y-6">
                <p className="text-[10px] uppercase tracking-[0.3em] font-black opacity-30">Payment Infrastructure</p>
                <div className="space-y-4">
                  {p.page9.payment.map((item, i) => (
                    <div key={i} className="flex gap-4 items-center">
                      <div className="w-1.5 h-1.5 bg-[#00CFCF] rounded-full" />
                      <span className="text-sm font-bold text-white/70 tracking-tight">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-10 rounded-[48px] bg-[#00CFCF] text-[#050D16] space-y-4">
                <p className="text-[10px] uppercase tracking-[0.4em] font-black opacity-40">Execution Protocol</p>
                <h3 className="text-2xl font-black tracking-tight leading-tight italic uppercase">Launch Sequence Authorized</h3>
                <div className="flex items-center gap-2 font-black text-xs uppercase tracking-widest">
                  <span>Contact Strategic Growth</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <PageFooter />
      </section>

      {/* PAGE 10: CONTACT */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-20 print:shadow-none break-after-page">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent pointer-events-none" />
        <div className="flex-1 flex flex-col justify-center items-center text-center space-y-12 relative z-10">
          <div className="flex flex-col items-center gap-6">
             <Triangle className="w-20 h-20 text-[#00CFCF] fill-[#00CFCF]" />
             <h2 className="text-7xl font-black tracking-tighter uppercase italic">Let's Work <br /><span className="text-[#00CFCF]">Together</span></h2>
          </div>
          <p className="text-xl text-white/50 max-w-lg leading-relaxed font-light italic">
            "{p.page10.body2}"
          </p>
          <div className="grid grid-cols-2 gap-12 w-full max-w-xl">
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-black">Electronic Mail</p>
              <p className="text-xl font-bold">{p.page10.email}</p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-black">Digital Headquarters</p>
              <p className="text-xl font-bold">{p.page10.website}</p>
            </div>
          </div>
        </div>
        <div className="text-center pb-8 opacity-20 text-[10px] uppercase tracking-[1em] font-black">
          {p.page10.tagline}
        </div>
        <PageFooter />
      </section>

    </div>
  );
}
