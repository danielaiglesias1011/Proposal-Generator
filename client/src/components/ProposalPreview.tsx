import React from 'react';
import { Triangle, Shield, Monitor, Check, ArrowRight } from "lucide-react";
import { proposalText } from "@/lib/proposal-content";
import { Card } from "@/components/ui/card";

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

export default function ProposalPreview({ data }: PreviewProps) {
  const p = proposalText;

  return (
    <div id="proposal-render-root" className="bg-slate-100 p-8 min-h-screen flex flex-col items-center gap-12 font-sans selection:bg-cyan-500/30">
      {/* PAGE 1: COVER */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-16 print:shadow-none break-after-page">
        {/* Design Elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[50%] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[30%] bg-cyan-900/20 blur-[100px] rounded-full" />
        <div className="absolute right-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex justify-between items-center border-b border-white/10 pb-8">
            <div className="flex items-center gap-3">
              <Triangle className="w-6 h-6 text-[#00CFCF] fill-[#00CFCF]" />
              <span className="font-bold text-xl tracking-tight text-white">Peak<span className="text-[#00CFCF]">Intent</span></span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">Proposal 01 / 10</span>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-px w-12 bg-[#00CFCF]" />
                <span className="text-xs uppercase tracking-[0.4em] text-[#00CFCF] font-bold">Strategic Partnership</span>
              </div>
              <h1 className="text-8xl font-black tracking-tighter leading-[0.85] text-white break-words">
                {data.clientName || "Your Company"}
              </h1>
              <p className="text-xl text-white/40 font-light tracking-wide max-w-lg">
                High-intent lead generation strategies designed for scalable financial growth.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 pt-12 border-t border-white/10">
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Presented To</p>
              <p className="text-2xl font-bold">{data.clientContact || data.clientName || "Lead Executive"}</p>
              <p className="text-sm text-white/40">{data.clientName || "Organization"}</p>
            </div>
            <div className="space-y-2 text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Prepared By</p>
              <p className="text-2xl font-bold">{data.presenterName || "PeakIntent Team"}</p>
              <p className="text-sm text-[#00CFCF]">Strategic Growth Advisor</p>
            </div>
          </div>
          <div className="mt-12 text-center">
            <p className="text-[9px] uppercase tracking-[0.5em] text-white/20">www.peakintent.com • info@peakintent.com</p>
          </div>
        </div>
      </section>

      {/* PAGE 4: EXECUTIVE SUMMARY */}
      <section className="w-[8.5in] h-[11in] bg-white text-[#050D16] relative overflow-hidden shadow-2xl flex flex-col p-16 print:shadow-none break-after-page">
        <div className="flex justify-between items-center border-b border-black/5 pb-8 mb-12">
          <div className="flex items-center gap-2">
            <Triangle className="w-4 h-4 text-[#00CFCF] fill-[#00CFCF]" />
            <span className="font-bold text-sm tracking-tight">Peak<span className="text-[#00CFCF]">Intent</span></span>
          </div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-black/20 font-bold">Section 04 / 10</span>
        </div>

        <div className="space-y-12">
          <div className="max-w-2xl">
            <h2 className="text-5xl font-black tracking-tight mb-6">Executive <span className="text-[#00CFCF]">Summary</span></h2>
            <p className="text-lg text-black/60 leading-relaxed">
              {p.page4.body}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 transition-colors hover:bg-[#050D16] hover:text-white duration-500">
              <Shield className="w-10 h-10 text-[#00CFCF] mb-6" />
              <h3 className="text-xl font-bold mb-3">{p.page4.exclusiveTitle}</h3>
              <p className="text-sm opacity-60 leading-relaxed">
                {p.page4.exclusiveBody}
              </p>
            </div>
            <div className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 transition-colors hover:bg-[#050D16] hover:text-white duration-500">
              <Monitor className="w-10 h-10 text-[#00CFCF] mb-6" />
              <h3 className="text-xl font-bold mb-3">{p.page4.traceTitle}</h3>
              <p className="text-sm opacity-60 leading-relaxed">
                {p.page4.traceBody}
              </p>
            </div>
          </div>

          <div className="pt-12 border-t border-black/5">
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-[#00CFCF] mb-8">Core Value Propositions</h4>
            <div className="grid grid-cols-2 gap-y-6 gap-x-12">
              {p.page4.why.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-5 h-5 rounded-full bg-cyan-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#00CFCF] stroke-[3]" />
                  </div>
                  <p className="text-sm">
                    <span className="font-bold">{item.bold}</span> {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PAGE 9: ENGAGEMENT TERMS */}
      <section className="w-[8.5in] h-[11in] bg-[#050D16] text-white relative overflow-hidden shadow-2xl flex flex-col p-16 print:shadow-none">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-0 right-0 w-1/2 h-1/2 border-r border-t border-white/20 translate-x-1/2 -translate-y-1/2 rotate-45" />
        </div>

        <div className="flex justify-between items-center border-b border-white/10 pb-8 mb-12">
          <div className="flex items-center gap-2">
            <Triangle className="w-4 h-4 text-[#00CFCF] fill-[#00CFCF]" />
            <span className="font-bold text-sm tracking-tight text-white">Peak<span className="text-[#00CFCF]">Intent</span></span>
          </div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">Section 09 / 10</span>
        </div>

        <div className="space-y-12 relative z-10">
          <div>
            <h2 className="text-5xl font-black tracking-tight mb-6">Engagement <span className="text-[#00CFCF]">Terms</span></h2>
            <p className="text-white/60 max-w-xl italic border-l-2 border-[#00CFCF] pl-6 py-2">
              {p.page9.scopeBody}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="p-10 rounded-[40px] bg-white text-[#050D16] space-y-8 flex flex-col justify-between shadow-2xl shadow-cyan-500/10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] font-black opacity-30 mb-8">Lead Pricing Structure</p>
                <div className="space-y-6">
                  <div className="flex justify-between items-end border-b border-black/5 pb-4">
                    <span className="text-sm font-bold">{p.page9.exclusivePriceLabel}</span>
                    <span className="text-3xl font-black text-[#00CFCF]">${data.exPrice}<span className="text-xs text-black/20 font-bold uppercase ml-1">/ea</span></span>
                  </div>
                  <div className="flex justify-between items-end border-b border-black/5 pb-4">
                    <span className="text-sm font-bold">{p.page9.tracePriceLabel}</span>
                    <span className="text-3xl font-black text-[#00CFCF]">${data.tracePrice}<span className="text-xs text-black/20 font-bold uppercase ml-1">/ea</span></span>
                  </div>
                  {data.blendedPrice && (
                    <div className="flex justify-between items-end border-b border-black/5 pb-4">
                      <span className="text-sm font-bold">Blended Rate</span>
                      <span className="text-3xl font-black text-[#00CFCF]">${data.blendedPrice}<span className="text-xs text-black/20 font-bold uppercase ml-1">/ea</span></span>
                    </div>
                  )}
                </div>
              </div>
              <div className="bg-cyan-50 p-6 rounded-3xl flex items-center justify-between group">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-900 opacity-60">Estimated Weekly Velocity</span>
                <span className="text-xl font-black text-[#00CFCF]">{data.trialLeads || "10"} Leads</span>
              </div>
            </div>

            <div className="space-y-8">
              <div className="p-8 rounded-[40px] bg-white/5 border border-white/10 space-y-6">
                <p className="text-[10px] uppercase tracking-[0.3em] font-black opacity-30">Billing & Continuity</p>
                <div className="space-y-4">
                  {p.page9.payment.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00CFCF]" />
                      <span className="text-sm font-medium text-white/80">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-[40px] bg-cyan-500 text-[#050D16] space-y-4">
                <p className="text-[10px] uppercase tracking-[0.3em] font-black opacity-60">Next Immediate Step</p>
                <h4 className="text-2xl font-black leading-tight">Authorize Campaign Launch</h4>
                <div className="flex items-center gap-2 font-bold text-sm">
                  <span>Sign terms & deploy leads</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
