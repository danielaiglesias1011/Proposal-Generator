import React, { useState, useRef, useEffect } from 'react';
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Triangle, Download, X, FileDown, Loader2, Check } from "lucide-react";
import ProposalPreview from "@/components/ProposalPreview";
import { jsPDF } from 'jspdf';
import { toJpeg } from 'html-to-image';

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
    exLeads: '10',
    traceLeads: '15',
    optionalLeads: ''
  });

  const blendedPrice = React.useMemo(() => {
    const ex = parseFloat(formData.exPrice) || 0;
    const tr = parseFloat(formData.tracePrice) || 0;
    const exCount = parseInt(formData.exLeads) || 0;
    const trCount = parseInt(formData.traceLeads) || 0;
    const totalCount = exCount + trCount;
    if (totalCount === 0) return '0.00';
    return ((ex * exCount + tr * trCount) / totalCount).toFixed(2);
  }, [formData.exPrice, formData.tracePrice, formData.exLeads, formData.traceLeads]);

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
      alert('Preview is not ready.');
      return;
    }
    
    setIsGenerating(true);
    setGenerateSuccess(false);
    
    try {
      // Allow UI to update and fonts to load
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Use exact pixel dimensions for an 8.5x11 inch page at 96 DPI
      const PAGE_WIDTH = 816;
      const PAGE_HEIGHT = 1056;

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [PAGE_WIDTH, PAGE_HEIGHT]
      });

      const pages = previewRef.current.querySelectorAll('section');
      
      if (pages.length === 0) {
        throw new Error("No pages found to render.");
      }
      
      for (let i = 0; i < pages.length; i++) {
        const page = pages[i] as HTMLElement;
        
        // Temporarily force exact dimensions on the element to guarantee consistent capture
        const originalWidth = page.style.width;
        const originalHeight = page.style.height;
        page.style.width = `${PAGE_WIDTH}px`;
        page.style.height = `${PAGE_HEIGHT}px`;
        page.style.display = 'flex';
        
        // Use html-to-image which handles gradients and SVGs better
        // Using pixelRatio: 3 (approx 288 DPI) for extremely crisp rendering
        const dataUrl = await toJpeg(page, {
          quality: 1.0,
          pixelRatio: 3,
          width: PAGE_WIDTH,
          height: PAGE_HEIGHT,
          style: {
            transform: 'scale(1)',
            transformOrigin: 'top left',
          },
          filter: (node: HTMLElement) => {
            // Optional: filtering out specific nodes if needed
            if (node.tagName === 'IFRAME' || node.tagName === 'VIDEO') return false;
            return true;
          }
        });

        // Restore original dimensions
        page.style.width = originalWidth;
        page.style.height = originalHeight;

        if (i > 0) pdf.addPage();
        
        // Add image matching the exact dimensions of US Letter in pixels
        // The image is rendered at 3x resolution but placed at 1x physical size
        // This packs 3x the pixels into the same space, fixing blurriness
        pdf.addImage(dataUrl, 'JPEG', 0, 0, PAGE_WIDTH, PAGE_HEIGHT);
      }

      const safeName = formData.clientName.replace(/[^a-z0-9_\-\s]/gi, '').trim().replace(/\s+/g, '_') || 'proposal';
      pdf.save(`PeakIntent_Proposal_${safeName}.pdf`);
      
      setGenerateSuccess(true);
      setTimeout(() => setGenerateSuccess(false), 3000);
      
    } catch (error: any) {
      console.error('PDF Error:', error);
      alert(`Error generating PDF: ${error?.message || error}. Falling back to browser print.`);
      window.print();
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
        <ProposalPreview data={{ ...formData, blendedPrice }} innerRef={previewRef} />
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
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
            </div>
            
            <div className="flex items-baseline gap-2 mb-5 mt-8 border-t border-white/5 pt-8">
              <p className="font-bold text-[#00CFCF] text-[10px] tracking-[0.14em] uppercase">Target Volume</p>
              <span className="text-[#6B9AAE] text-[11px]">leads per week</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <Label htmlFor="exLeads" className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.08em]">
                  Exclusive Leads
                </Label>
                <Input
                  id="exLeads"
                  value={formData.exLeads}
                  onChange={handleInputChange}
                  className="bg-black/25 border-white/[0.07] rounded-xl px-4 py-6 text-white text-[13px] focus:border-[#00CFCF]/60 focus:ring-[#00CFCF]/10 border-none"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="traceLeads" className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.08em]">
                  TraceAI Leads
                </Label>
                <Input
                  id="traceLeads"
                  value={formData.traceLeads}
                  onChange={handleInputChange}
                  className="bg-black/25 border-white/[0.07] rounded-xl px-4 py-6 text-white text-[13px] focus:border-[#00CFCF]/60 focus:ring-[#00CFCF]/10 border-none"
                />
              </div>
            </div>
            
            <div className="p-4 rounded-xl bg-[#00CFCF]/5 border border-[#00CFCF]/10 flex items-center justify-between mt-6">
               <span className="text-[11px] font-semibold text-[#00CFCF] uppercase tracking-[0.08em]">Calculated Blended Rate</span>
               <span className="text-xl font-black text-white">${blendedPrice}</span>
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
