import React, { useState, useRef, useEffect } from 'react';
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Triangle, Download, X, FileDown, Loader2, Check } from "lucide-react";
import ProposalPreview from "@/components/ProposalPreview";
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

export default function ProposalGenerator() {
  const [showPreview, setShowPreview] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateSuccess, setGenerateSuccess] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    clientName: '',
    clientContact: '',
    presenterName: '',
    exPrice: '85',
    tracePrice: '10',
    blendedPrice: '40',
    trialLeads: '10',
    blendedComp: '10 Exclusive + 15 TraceAI',
    optionalLeads: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  useEffect(() => {
    if (showPreview) {
      console.log("Preview mode active, ref status:", previewRef.current);
    }
  }, [showPreview]);

  const downloadPDF = async () => {
    if (!previewRef.current) {
      console.error('Preview ref is null');
      return;
    }
    
    setIsGenerating(true);
    setGenerateSuccess(false);
    
    try {
      // Allow UI to update with loading state
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true
      });

      const pages = previewRef.current.querySelectorAll('section');
      
      if (pages.length === 0) {
        throw new Error('No sections found in previewRef');
      }

      // Temporarily store the original styles
      const originalDisplay = previewRef.current.style.display;
      previewRef.current.style.display = 'block';

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i] as HTMLElement;
        
        const canvas = await html2canvas(page, {
          scale: 2,
          useCORS: true,
          backgroundColor: '#050D16',
          logging: false,
          width: 794,
          height: 1123,
          windowWidth: 794,
          windowHeight: 1123,
          onclone: (clonedDoc) => {
            const el = clonedDoc.getElementById('proposal-render-root');
            if (el) {
              el.style.width = '210mm';
              el.style.display = 'block';
              el.style.padding = '0';
              el.style.margin = '0';
              el.style.position = 'static';
              el.style.transform = 'none';
            }
            clonedDoc.querySelectorAll('section').forEach(s => {
              const sect = s as HTMLElement;
              sect.style.width = '210mm';
              sect.style.height = '297mm';
              sect.style.display = 'block';
              sect.style.margin = '0';
              sect.style.padding = '64px';
              // Force background for html2canvas
              sect.style.backgroundColor = '#050D16';
            });
            // Force fonts
            const style = clonedDoc.createElement('style');
            style.textContent = `
              * {
                -webkit-print-color-adjust: exact !important;
                color-adjust: exact !important;
              }
            `;
            clonedDoc.head.appendChild(style);
          }
        });

        if (i > 0) pdf.addPage();
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
      }

      // Restore original display
      previewRef.current.style.display = originalDisplay;

      const safeName = formData.clientName.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'proposal';
      pdf.save(`PeakIntent_Proposal_${safeName}.pdf`);
      
      setGenerateSuccess(true);
      setTimeout(() => setGenerateSuccess(false), 3000);
      
    } catch (error) {
      console.error('PDF Generation failed error details:', error);
      alert('PDF generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  if (showPreview) {
    return (
      <div className="relative">
        <div className="fixed top-6 right-6 z-[9999] flex gap-3 print:hidden">
          <Button 
            onClick={downloadPDF}
            disabled={isGenerating || generateSuccess}
            className={`rounded-full px-6 font-bold shadow-2xl flex gap-2 transition-all duration-300 ${
              generateSuccess 
                ? 'bg-emerald-500 text-white hover:bg-emerald-600' 
                : 'bg-[#00CFCF] text-[#050D16] hover:bg-[#00BABA]'
            }`}
          >
            {isGenerating ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : generateSuccess ? (
              <Check className="w-5 h-5" />
            ) : (
              <FileDown className="w-5 h-5" />
            )}
            {isGenerating ? 'Generating...' : generateSuccess ? 'PDF Saved!' : 'Download PDF'}
          </Button>
          <Button 
            onClick={() => setShowPreview(false)}
            className="bg-[#050D16] text-white hover:bg-slate-800 rounded-full w-12 h-12 p-0 shadow-2xl"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>
        <ProposalPreview data={formData} innerRef={previewRef} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050D16] text-white font-sans selection:bg-cyan-500/30">
      <div className="max-w-[680px] mx-auto px-6 py-14">
        {/* Header */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="inline-flex items-center gap-2.5 bg-[#0D1B2A] border border-white/[0.08] rounded-xl px-5 py-2.5 mb-6 shadow-xl shadow-cyan-500/5">
            <Triangle className="w-4 h-4 text-[#00CFCF] fill-[#00CFCF]" />
            <span className="font-bold text-[#00CFCF] tracking-wide text-[15px]">
              Peak<em className="not-italic text-white">Intent</em>
            </span>
          </div>
          <h1 className="font-bold text-[38px] text-white leading-tight mb-3 tracking-tight">
            Proposal Generator
          </h1>
          <p className="text-[#6B9AAE] text-[14px] leading-relaxed max-w-sm mx-auto">
            Fill in the fields below to instantly generate a client-ready PDF proposal.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
          {/* Client */}
          <Card className="bg-[#112438] border-white/[0.08] rounded-2xl p-6 shadow-2xl border-none">
            <p className="font-bold text-[#00CFCF] text-[10px] tracking-[0.14em] uppercase mb-5">Client</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="clientName" className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.08em]">
                  Company Name <span className="text-[#00CFCF]">*</span>
                </Label>
                <Input
                  id="clientName"
                  value={formData.clientName}
                  onChange={handleInputChange}
                  placeholder="e.g. Stated Income Group"
                  className="bg-black/25 border-white/[0.07] rounded-xl px-4 py-6 text-white text-[13px] placeholder:text-white/20 focus:border-[#00CFCF]/60 focus:ring-[#00CFCF]/10 border-none"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="clientContact" className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.08em]">
                  Contact Name
                </Label>
                <Input
                  id="clientContact"
                  value={formData.clientContact}
                  onChange={handleInputChange}
                  placeholder="e.g. Jeffrey Stanger"
                  className="bg-black/25 border-white/[0.07] rounded-xl px-4 py-6 text-white text-[13px] placeholder:text-white/20 focus:border-[#00CFCF]/60 focus:ring-[#00CFCF]/10 border-none"
                />
              </div>
            </div>
          </Card>

          {/* Rep */}
          <Card className="bg-[#112438] border-white/[0.08] rounded-2xl p-6 shadow-2xl border-none">
            <p className="font-bold text-[#00CFCF] text-[10px] tracking-[0.14em] uppercase mb-5">PeakIntent Rep</p>
            <div className="space-y-2">
              <Label htmlFor="presenterName" className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.08em]">
                Presented By <span className="text-[#00CFCF]">*</span>
              </Label>
              <Input
                id="presenterName"
                value={formData.presenterName}
                onChange={handleInputChange}
                placeholder="e.g. Andre Couderec"
                className="bg-black/25 border-white/[0.07] rounded-xl px-4 py-6 text-white text-[13px] placeholder:text-white/20 focus:border-[#00CFCF]/60 focus:ring-[#00CFCF]/10 border-none"
                required
              />
            </div>
          </Card>

          {/* Pricing */}
          <Card className="bg-[#112438] border-white/[0.08] rounded-2xl p-6 shadow-2xl border-none">
            <div className="flex items-baseline gap-2 mb-5">
              <p className="font-bold text-[#00CFCF] text-[10px] tracking-[0.14em] uppercase">Pricing</p>
              <span className="text-[#6B9AAE] text-[11px]">per lead</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="space-y-2">
                <Label htmlFor="exPrice" className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.08em]">
                  Exclusive <span className="text-[#00CFCF]">*</span>
                </Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00CFCF] font-bold text-[13px]">$</span>
                  <Input
                    id="exPrice"
                    value={formData.exPrice}
                    onChange={handleInputChange}
                    className="bg-black/25 border-white/[0.07] rounded-xl pl-8 pr-4 py-6 text-white text-[13px] focus:border-[#00CFCF]/60 focus:ring-[#00CFCF]/10 border-none"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tracePrice" className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.08em]">
                  TraceAI <span className="text-[#00CFCF]">*</span>
                </Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00CFCF] font-bold text-[13px]">$</span>
                  <Input
                    id="tracePrice"
                    value={formData.tracePrice}
                    onChange={handleInputChange}
                    className="bg-black/25 border-white/[0.07] rounded-xl pl-8 pr-4 py-6 text-white text-[13px] focus:border-[#00CFCF]/60 focus:ring-[#00CFCF]/10 border-none"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="blendedPrice" className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.08em]">
                  Blended
                </Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00CFCF] font-bold text-[13px]">$</span>
                  <Input
                    id="blendedPrice"
                    value={formData.blendedPrice}
                    onChange={handleInputChange}
                    className="bg-black/25 border-white/[0.07] rounded-xl pl-8 pr-4 py-6 text-white text-[13px] focus:border-[#00CFCF]/60 focus:ring-[#00CFCF]/10 border-none"
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="trialLeads" className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.08em]">
                  Trial Volume
                </Label>
                <Input
                  id="trialLeads"
                  value={formData.trialLeads}
                  onChange={handleInputChange}
                  className="bg-black/25 border-white/[0.07] rounded-xl px-4 py-6 text-white text-[13px] focus:border-[#00CFCF]/60 focus:ring-[#00CFCF]/10 border-none"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="blendedComp" className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.08em]">
                  Composition
                </Label>
                <Input
                  id="blendedComp"
                  value={formData.blendedComp}
                  onChange={handleInputChange}
                  className="bg-black/25 border-white/[0.07] rounded-xl px-4 py-6 text-white text-[13px] focus:border-[#00CFCF]/60 focus:ring-[#00CFCF]/10 border-none"
                />
              </div>
            </div>
          </Card>

          {/* Optional Leads */}
          <Card className="bg-[#112438] border-white/[0.08] rounded-2xl p-6 shadow-2xl border-none">
            <div className="flex items-baseline gap-2 mb-5">
              <p className="font-bold text-[#00CFCF] text-[10px] tracking-[0.14em] uppercase">Optional Leads</p>
              <span className="text-[#6B9AAE] text-[11px]">page 5 custom fields</span>
            </div>
            <div className="space-y-2">
              <Label htmlFor="optionalLeads" className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.08em]">
                Custom Lead Fields
              </Label>
              <Textarea
                id="optionalLeads"
                value={formData.optionalLeads}
                onChange={handleInputChange}
                rows={4}
                placeholder="e.g.&#10;Property Type&#10;Estimated Value"
                className="bg-black/25 border-white/[0.07] rounded-xl px-4 py-3 text-white text-[13px] placeholder:text-white/20 focus:border-[#00CFCF]/60 focus:ring-[#00CFCF]/10 resize-none min-h-[120px] border-none"
              />
            </div>
          </Card>

          {/* Generate Button */}
          <Button
            type="button"
            onClick={() => setShowPreview(true)}
            className="w-full flex items-center justify-center gap-3 py-8 bg-[#00CFCF] text-[#0D1B2A] font-bold text-[17px] tracking-wide rounded-2xl shadow-[0_6px_36px_rgba(0,207,207,0.28)] hover:bg-[#00BABA] hover:shadow-[#00CFCF]/40 active:scale-[0.98] transition-all duration-300 mt-4 border-none"
          >
            <Download className="w-5 h-5 stroke-[2.5]" />
            Preview & Generate PDF
          </Button>
        </form>
      </div>
    </div>
  );
}
