// script.js — PeakIntent Proposal Generator v5
// Premium redesign · Geometric · Bold

const T = proposalText;

const btn     = document.getElementById('generateBtn');
const status  = document.getElementById('statusMsg');
const preview = document.getElementById('proposalPreview');

const esc  = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const show = (msg, cls) => {
  status.textContent = msg;
  status.className = cls;
  status.classList.remove('hidden');
};

// ── SVG icon library ──────────────────────────────────────────────────────────
const S = (d, size=22) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#00CFCF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

const ico = {
  tri:     S('<polygon points="12 2 22 20 2 20"/>',16),
  shield:  S('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'),
  zap:     S('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
  chart:   S('<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'),
  users:   S('<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>'),
  search:  S('<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'),
  cloud:   S('<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/>'),
  clock:   S('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
  code:    S('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'),
  filter:  S('<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>'),
  gear:    S('<circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M12 2v2M12 20v2M2 12h2M20 12h2M4.93 19.07l1.41-1.41M18.36 18.36l1.41 1.41"/>'),
  target:  S('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'),
  trend:   S('<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>'),
  monitor: S('<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>'),
  house:   S('<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'),
  check:   S('<polyline points="20 6 9 17 4 12"/>',12),
  dollar:  S('<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>'),
  bolt:    S('<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>'),
};

// ── Component helpers ─────────────────────────────────────────────────────────
const ib   = k => `<div class="ib">${ico[k]||''}</div>`;
const ibSm = k => `<div class="ib-sm">${ico[k]||''}</div>`;
const chk  = ()  => `<div class="chk">${ico.check}</div>`;
const logo = () =>
  `<div class="lp"><div class="lp-ico">${ico.tri}</div><span class="lp-txt">Peak<em>Intent</em></span></div>`;

// ── Page shells ───────────────────────────────────────────────────────────────
const dark = (n, body) => `
<div class="page">
  <div class="corner-glow"></div>
  <div class="corner-glow-bl"></div>
  <div class="p-bar"></div>
  <div class="ghost-pg">${String(n).padStart(2,'0')}</div>
  <div class="pg-wrap">
    <div class="ph">${logo()}<span class="pn">${n} / 10</span></div>
    <div class="pc">${body}</div>
    <div class="pf"><span class="pft">PeakIntent — Confidential</span><span class="pft">www.peakintent.com | info@peakintent.com</span></div>
  </div>
</div>`;

const light = (n, body) => `
<div class="page lt">
  <div class="ghost-pg">${String(n).padStart(2,'0')}</div>
  <div class="pg-wrap">
    <div class="ph">${logo()}<span class="pn">${n} / 10</span></div>
    <div class="pc">${body}</div>
    <div class="pf"><span class="pft">PeakIntent — Confidential</span><span class="pft">www.peakintent.com | info@peakintent.com</span></div>
  </div>
</div>`;

// ══════════════════════════════════════════════════════════════════════
// PAGE 1 — COVER
// ══════════════════════════════════════════════════════════════════════
const p1 = (name, contact, presenter) => `
<div class="page page-cover">
  <div class="corner-glow"></div>
  <div class="p-bar"></div>
  <div class="cv-diag"><div class="cv-diag-l1"></div><div class="cv-diag-l2"></div><div class="cv-diag-l3"></div></div>
  <div class="cv-geo"></div>
  <div class="cv-geo2"></div>

  <div class="cv-inner">
    <div class="cv-top">
      ${logo()}
      <span class="cv-pn">01 / 10</span>
    </div>

    <div class="cv-mid">
      <p class="cv-eye">Lead Generation Proposal</p>
      <p class="cv-pre">Prepared exclusively for</p>
      <h1 class="cv-name">${esc(name)}</h1>
      <div class="cv-rule">
        <div class="cv-rule-dot"></div>
        <div class="cv-rule-dot2"></div>
      </div>
    </div>

    <div class="cv-btm">
      <div class="cbt-col">
        <span class="cbt-lbl">Presented To</span>
        <span class="cbt-val">${esc(contact || name)}</span>
        <span class="cbt-sub">${esc(name)}</span>
      </div>
      <div class="cbt-col">
        <span class="cbt-lbl">Presented By</span>
        <span class="cbt-val">${esc(presenter)}</span>
        <span class="cbt-sub">PeakIntent</span>
      </div>
    </div>
    <p class="cv-web">www.peakintent.com &nbsp;·&nbsp; info@peakintent.com</p>
  </div>
</div>`;

// ══════════════════════════════════════════════════════════════════════
// PAGE 2 — TABLE OF CONTENTS
// ══════════════════════════════════════════════════════════════════════
const p2 = () => {
  const rows = [
    ['Cover',                    '01', ''],
    ['Table of Contents',        '02', ''],
    ['Why PeakIntent',           '03', 'Key differentiators and value proposition'],
    ['Executive Summary',        '04', 'Overview of our lead generation approach'],
    ['Lead Generation Plan',     '05', 'Lead types, data fields, and customization'],
    ['Lead Delivery Process',    '06', 'How leads reach you in real-time'],
    ['Collaboration & Benefits', '07', 'Ongoing optimization and partnership value'],
    ['Conclusion & Next Steps',  '08', 'Summary and action plan'],
    ['Engagement Terms',         '09', 'Pricing, delivery, and payment structure'],
    ["Let's Work Together",      '10', 'Contact information and getting started'],
  ];
  return dark(2,`
    <div class="toc-head">Table of<br><span class="toc-head-accent">Contents</span></div>
    <div class="toc-list">
      ${rows.map(([l,n,d]) => `
      <div class="toc-row">
        <div class="toc-left">
          <span class="toc-lbl">${esc(l)}</span>
          ${d ? `<span class="toc-desc">${esc(d)}</span>` : ''}
        </div>
        <span class="toc-num">${n}</span>
      </div>`).join('')}
    </div>`);
};

// ══════════════════════════════════════════════════════════════════════
// PAGE 3 — WHY PEAKINTENT
// ══════════════════════════════════════════════════════════════════════
const p3 = () => dark(3,`
  <div class="abar"></div>
  <div class="p3-title">Why<br>PeakIntent</div>
  <div class="stat-cols">
    <div class="stat-col">
      <div class="stat-n">100<sup>%</sup></div>
      <p class="stat-l">Exclusive Leads</p>
    </div>
    <div class="stat-col">
      <div class="stat-n">1–3</div>
      <p class="stat-l">Minute Delivery</p>
    </div>
    <div class="stat-col">
      <div class="stat-n">AI</div>
      <p class="stat-l">Verified &amp; Enriched</p>
    </div>
  </div>
  <div class="quote-blk">
    <div class="qmark">"</div>
    <p class="qtext">${esc(T.page3.quote)}</p>
    <div class="qrule"></div>
    <p class="qsrc">— PeakIntent</p>
  </div>`);

// ══════════════════════════════════════════════════════════════════════
// PAGE 4 — EXECUTIVE SUMMARY (light)
// ══════════════════════════════════════════════════════════════════════
const p4 = () => {
  const p = T.page4;
  return light(4,`
    <div class="abar"></div>
    <div class="p4-title">${esc(p.title)}</div>
    <p class="bt" style="margin-bottom:16px;flex-shrink:0;">${esc(p.body)}</p>

    <p class="lbl" style="margin-bottom:10px;flex-shrink:0;">${esc(p.leadTypesTitle)}</p>
    <div class="lt-grid">
      <div class="card lt-card">
        ${ib('shield')}
        <div class="lt-txt">
          <h4>${esc(p.exclusiveTitle)}<em>${esc(p.exclusiveTag)}</em></h4>
          <p>${esc(p.exclusiveBody)}</p>
        </div>
      </div>
      <div class="card lt-card">
        ${ib('monitor')}
        <div class="lt-txt">
          <h4>${esc(p.traceTitle)}<em>${esc(p.traceTag)}</em></h4>
          <p>${esc(p.traceBody)}</p>
        </div>
      </div>
    </div>

    <p class="lbl" style="margin-bottom:10px;flex-shrink:0;">${esc(p.whyTitle)}</p>
    <div class="why-list">
      ${p.why.map(w => `
      <div class="why-item">
        <div class="why-dot"></div>
        <span class="why-txt"><b>${esc(w.bold)}</b> ${esc(w.text)}</span>
      </div>`).join('')}
    </div>
    <p class="exec-end">${esc(p.conclusion)}</p>`);
};

// ══════════════════════════════════════════════════════════════════════
// PAGE 5 — LEAD GENERATION PLAN
// ══════════════════════════════════════════════════════════════════════
const p5 = (optLeads) => {
  const p = T.page5;
  const focuses = [
    { k:'house',   lbl:'Niche / Industry Focus' },
    { k:'shield',  lbl:'Exclusive to Your Organization' },
    { k:'monitor', lbl:'Unbranded — No Competing Ads' },
  ];
  const optHtml = optLeads.trim()
    ? `<div class="opt-box"><p class="opt-box-h">${esc(p.optionalLeadsTitle)}</p><p>${esc(optLeads.trim())}</p></div>`
    : `<p class="bts" style="font-style:italic;margin-top:10px;opacity:.65;">Fully customizable — specify during onboarding.</p>`;

  return dark(5,`
    <div class="abar"></div>
    <div class="p5-title">${esc(p.title)}</div>

    <p class="lbl" style="margin-bottom:10px;flex-shrink:0;">${esc(p.focusTitle)}</p>
    <div class="focus-row">
      ${focuses.map((f,i) => `
        <div class="fi">${ib(f.k)}<p>${esc(f.lbl)}</p></div>
        ${i < focuses.length-1 ? '<div class="fi-sep"></div>' : ''}`).join('')}
    </div>
    <div class="hr" style="margin-bottom:16px;flex-shrink:0;"></div>

    <div class="plan-cols">
      <div class="plan-col">
        <p class="plan-hd">${esc(p.exclusiveTitle)}</p>
        <p class="lbl" style="margin-bottom:9px;">${esc(p.mandatoryTitle)}</p>
        <ul class="flist">
          ${p.mandatory.map(f => `<li>${esc(f)}</li>`).join('')}
        </ul>
        <p class="lbl" style="margin-top:16px;margin-bottom:9px;">${esc(p.optionalTitle)}</p>
        ${optHtml}
      </div>
      <div class="plan-div"></div>
      <div class="plan-col">
        <p class="plan-hd">${esc(p.traceTitle)}</p>
        <ul class="flist" style="margin-top:2px;">
          ${p.trace.map(f => `<li>${esc(f)}</li>`).join('')}
        </ul>
      </div>
    </div>`);
};

// ══════════════════════════════════════════════════════════════════════
// PAGE 6 — DELIVERY PROCESS
// ══════════════════════════════════════════════════════════════════════
const p6 = () => {
  const p = T.page6;

  const step = (num, title, desc) =>
    `<div class="step">
      <div class="step-n">0${num}</div>
      <div>
        <div class="step-title">${esc(title)}</div>
        ${desc ? `<div class="step-desc">${esc(desc)}</div>` : ''}
      </div>
    </div>`;

  const exDescs = ['Prospect fills in lead form on a targeted ad', 'AI scores and verifies lead data in real time', 'Delivered to your CRM or inbox instantly', 'Guaranteed arrival within 1–3 minutes'];
  const trDescs = ['Pixel identifies website visitors anonymously', 'AI maps visitor identity from behavioral data', 'Contact data enriched with name, email, phone', 'Data is cleansed, validated, and formatted', 'AI scores and verifies lead quality', 'Matched contacts are sent to your outreach queue'];

  return dark(6,`
    <div class="abar"></div>
    <div class="p6-title">${esc(p.title)}</div>

    <div class="proc-wrap">
      <div class="proc-sec">
        <p class="proc-lbl">${esc(p.exTitle)}</p>
        <div class="step-grid">
          ${p.exSteps.map((s,i) => step(i+1, s, exDescs[i])).join('')}
        </div>
      </div>
      <div class="hr"></div>
      <div class="proc-sec">
        <p class="proc-lbl">${esc(p.traceTitle)}</p>
        <div class="step-grid">
          ${[...p.traceRow1, ...p.traceRow2].map((s,i) => step(i+1, s, trDescs[i])).join('')}
        </div>
      </div>
    </div>`);
};

// ══════════════════════════════════════════════════════════════════════
// PAGE 7 — COLLABORATION & BENEFITS
// ══════════════════════════════════════════════════════════════════════
const p7 = () => {
  const p = T.page7;
  const cIcons = ['search', 'trend', 'users'];
  const cDescs = [
    'We analyze past campaigns to identify what worked and fine-tune targeting.',
    'Ongoing market research keeps your campaigns ahead of industry shifts.',
    'Regular feedback loops ensure your campaigns evolve for maximum ROI.',
  ];
  return dark(7,`
    <div class="abar"></div>
    <div class="p7-title">${esc(p.collabTitle)}</div>

    <div class="collab-row" style="flex-shrink:0;">
      ${p.collab.map((c,i) => `
        <div class="ci">
          ${ib(cIcons[i])}
          <h5>${esc(c)}</h5>
          <p>${esc(cDescs[i])}</p>
        </div>`).join('')}
    </div>

    <div class="hr" style="margin-top:18px;flex-shrink:0;"></div>

    <div class="ben-head">${esc(p.benefitsTitle)}</div>
    <div class="ben-grid">
      ${p.benefits.map(b => `
      <div class="ben-item">
        ${chk()}
        <p>${esc(b)}</p>
      </div>`).join('')}
    </div>`);
};

// ══════════════════════════════════════════════════════════════════════
// PAGE 8 — CONCLUSION & NEXT STEPS
// ══════════════════════════════════════════════════════════════════════
const p8 = () => {
  const p = T.page8;
  const cIcons = ['target', 'monitor', 'users', 'clock'];
  return dark(8,`
    <div class="p8-hdr">
      <div class="abar"></div>
      <div class="p8-hdr-title">Conclusion &amp;<br>Next Steps</div>
    </div>
    <div class="two-col">
      <div class="col-l">
        <p class="col-hd">${esc(p.conclusionTitle)}</p>
        <div class="ci-items">
          ${p.conclusion.map((c,i) => `
          <div class="ci-item">
            ${ib(cIcons[i])}
            <div>
              <h4>${esc(c.title)}</h4>
              <p>${esc(c.body)}</p>
            </div>
          </div>`).join('')}
        </div>
      </div>
      <div class="col-sep"></div>
      <div class="col-r">
        <p class="col-hd">${esc(p.nextTitle)}</p>
        <div class="ns-items">
          ${p.next.map((n,i) => `
          <div class="ns-item">
            <span class="ns-num">0${i+1}</span>
            <div>
              <h4>${esc(n.title)}</h4>
              <p>${esc(n.body)}</p>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>`);
};

// ══════════════════════════════════════════════════════════════════════
// PAGE 9 — ENGAGEMENT TERMS (light)
// ══════════════════════════════════════════════════════════════════════
const p9 = (exPrice, tracePrice, blendedPrice, trialLeads, blendedComp) => {
  const p = T.page9;
  const trial = trialLeads || '10';
  const comp  = blendedComp || p.blendedComp;

  return light(9,`
    <div class="abar"></div>
    <div class="p9-title">${esc(p.title)}</div>

    <p class="et-scope">${esc(p.scopeBody)}</p>

    <div class="price-strip">
      <div class="price-block">
        <p class="price-lbl">${esc(p.exclusivePriceLabel)}</p>
        <div class="price-num">$${esc(exPrice)}<small>/ ${esc(p.perLead)}</small></div>
      </div>
      <div class="price-block">
        <p class="price-lbl">${esc(p.tracePriceLabel)}</p>
        <div class="price-num" style="font-size:50px;">$${esc(tracePrice)}<small>/ ${esc(p.perLead)}</small></div>
      </div>
    </div>

    <div class="et-grid">
      <div class="et-card">
        <p class="et-sh">${esc(p.deliveryTitle)}</p>
        <p class="et-dlbl">${esc(p.deliveryMethod)}</p>
        <p class="et-dsub">Real-time delivery to your CRM or email inbox.</p>
        <div class="et-badge"><b>${esc(trial)}</b><span>leads / week trial</span></div>
      </div>
      <div class="et-card">
        <p class="et-sh">${esc(p.blendedTitle)}</p>
        ${blendedPrice
          ? `<div class="et-blend-num">$${esc(blendedPrice)}<small>/ ${esc(p.perLead)}</small></div>`
          : `<p class="et-pr-dash">—</p>`}
        <p class="et-blend-comp">${esc(comp)}</p>
      </div>
      <div class="et-card">
        <p class="et-sh">${esc(p.paymentTitle)}</p>
        <ul class="et-pay-list">
          ${p.payment.map((pt,i) => `
          <li class="et-pay-li">
            ${chk()}
            <span>${i === 0 ? `<b>${esc(pt)}</b>` : esc(pt)}</span>
          </li>`).join('')}
        </ul>
      </div>
      <div class="et-card et-scope-card">
        <p class="et-sh" style="color:var(--w);">Scope of Engagement</p>
        <p style="font-size:12px;color:rgba(255,255,255,.52);line-height:1.75;font-weight:300;">${esc(p.scopeBody)}</p>
      </div>
    </div>`);
};

// ══════════════════════════════════════════════════════════════════════
// PAGE 10 — CLOSE (light)
// ══════════════════════════════════════════════════════════════════════
const p10 = () => {
  const p = T.page10;
  return light(10,`
    <div class="abar"></div>
    <h2 class="close-ttl">Let's Work<span class="close-ttl-serif">Together.</span></h2>
    <div class="close-body">
      <div class="close-txts">
        <p class="close-txt">${esc(p.body1)}</p>
        <p class="close-txt">${esc(p.body2)}</p>
      </div>
      <div class="contact-blk">
        <div>
          <h3>${esc(p.contactTitle)}</h3>
          <p>${esc(p.email)}<br>${esc(p.website)}</p>
        </div>
        ${logo()}
      </div>
    </div>
    <p class="close-tag"><em>${esc(p.tagline)}</em></p>
    <p class="close-fn">${esc(p.footerNote)}</p>
  `);
};

// ══════════════════════════════════════════════════════════════════════
// ASSEMBLE & EXPORT
// ══════════════════════════════════════════════════════════════════════
function build(d) {
  return [
    p1(d.clientName, d.clientContact, d.presenterName),
    p2(), p3(), p4(),
    p5(d.optionalLeads),
    p6(), p7(), p8(),
    p9(d.exPrice, d.tracePrice, d.blendedPrice, d.trialLeads, d.blendedComp),
    p10(),
  ].join('\n');
}

async function exportPDF(clientName) {
  const { jsPDF } = window.jspdf;
  const pdf   = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pages = preview.querySelectorAll('.page');
  for (let i = 0; i < pages.length; i++) {
    show(`Rendering page ${i + 1} of ${pages.length}…`, 'info');
    const c = await html2canvas(pages[i], {
      scale: 2,
      useCORS: true,
      backgroundColor: null,
      logging: false,
    });
    if (i > 0) pdf.addPage();
    pdf.addImage(c.toDataURL('image/jpeg', .93), 'JPEG', 0, 0, 210, 297);
  }
  const safe = clientName.replace(/[^a-z0-9_\-\s]/gi, '').trim().replace(/\s+/g, '_');
  pdf.save(`PeakIntent_Proposal_${safe}.pdf`);
}

btn.addEventListener('click', async () => {
  const d = {
    clientName:    document.getElementById('clientName').value.trim(),
    clientContact: document.getElementById('clientContact').value.trim(),
    presenterName: document.getElementById('presenterName').value.trim(),
    optionalLeads: document.getElementById('optionalLeads').value,
    exPrice:       document.getElementById('exPrice').value.trim(),
    tracePrice:    document.getElementById('tracePrice').value.trim(),
    blendedPrice:  document.getElementById('blendedPrice').value.trim(),
    trialLeads:    document.getElementById('trialLeads').value.trim(),
    blendedComp:   document.getElementById('blendedComp').value.trim(),
  };

  if (!d.clientName)    { show('Please enter the client company name.', 'error');    return; }
  if (!d.presenterName) { show('Please enter the presenter name.', 'error');         return; }
  if (!d.exPrice)       { show('Please enter the Exclusive lead price.', 'error');   return; }
  if (!d.tracePrice)    { show('Please enter the TraceAI lead price.', 'error');     return; }

  btn.disabled = true;
  show('Building proposal…', 'info');
  try {
    preview.innerHTML = build(d);
    await new Promise(r => setTimeout(r, 1200));
    show('Generating PDF…', 'info');
    await exportPDF(d.clientName);
    preview.innerHTML = '';
    show('PDF saved successfully! Check your downloads.', 'success');
  } catch (err) {
    console.error(err);
    show('Something went wrong. Check the console for details.', 'error');
    preview.innerHTML = '';
  } finally {
    btn.disabled = false;
  }
});
