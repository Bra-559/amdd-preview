---
title: 'MHPC Center'
summary: 'Materials High-Performance Computing Center (MHPC) at Shiraz University.'
type: landing

design:
  spacing: '0'

sections:
  - block: markdown
    id: hpc-page
    content:
      title: ''
      subtitle: ''
      text: |-
        <style>
        .amdd-sub-hero{width:100vw;margin-left:calc(50% - 50vw);background:linear-gradient(90deg,rgba(20,33,61,0.88) 0%,rgba(20,33,61,0.52) 48%,rgba(20,33,61,0.08) 100%),var(--amdd-hero-bg,url(/uploads/hpc-banner.jpg)) right center/cover no-repeat #14213D;padding:4.2rem clamp(1.5rem,4vw,3.5rem) 3.8rem;box-sizing:border-box;text-align:left;color:#FFFFFF}
        .amdd-sub-wrap{width:min(1180px,92vw);margin:0 auto;text-align:left}
        .amdd-sub-eyebrow{display:inline-block;font-size:.73rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#CBD5E1;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.16);padding:.3rem .78rem;border-radius:999px;margin:0 0 1.1rem}
        .amdd-sub-h1{font-size:clamp(1.8rem,3vw,2.5rem);font-weight:700;line-height:1.18;letter-spacing:-.02em;color:#FFFFFF;max-width:620px;margin:0 0 .95rem}
        .amdd-sub-lead{font-size:1.02rem;line-height:1.7;color:#CBD5E1;max-width:580px;margin:0 0 1.85rem}
        .amdd-kpi-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.85rem;max-width:640px}
        .amdd-kpi{background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.14);border-radius:8px;padding:.95rem 1.15rem}
        .amdd-kpi-val{font-size:1.28rem;font-weight:700;color:#FFFFFF;line-height:1.2}
        .amdd-kpi-lbl{font-size:.76rem;color:#CBD5E1;margin-top:.22rem}
        .amdd-sec{width:100vw;margin-left:calc(50% - 50vw);padding:3.4rem 0;box-sizing:border-box;background:#FFFFFF}
        .amdd-sec.alt{background:#F6F7F9;border-top:1px solid #E5E5E5;border-bottom:1px solid #E5E5E5}
        .amdd-kicker{font-size:.74rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#526075;margin:0 0 .4rem}
        .amdd-h2{font-size:clamp(1.38rem,2.1vw,1.82rem);font-weight:700;color:#14213D;letter-spacing:-.015em;line-height:1.25;margin:0 0 .55rem}
        .amdd-subtext{font-size:.96rem;color:#526075;line-height:1.68;max-width:760px;margin:0 0 2rem}
        .amdd-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1.15rem;margin-bottom:2rem}
        .amdd-step{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.35rem 1.35rem}
        .amdd-step-num{font-size:1.35rem;font-weight:700;color:#14213D;line-height:1;margin-bottom:.55rem}
        .amdd-card-title{font-size:1.03rem;font-weight:700;color:#14213D;line-height:1.35;margin:0 0 .4rem}
        .amdd-card-desc{font-size:.89rem;color:#526075;line-height:1.62;margin:0}
        .amdd-card-tag{font-size:.7rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#526075;margin-bottom:.45rem}
        .amdd-two-col{display:grid;grid-template-columns:1.15fr .85fr;gap:1.5rem;align-items:start}
        .amdd-table-wrap{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;overflow:hidden}
        .amdd-table{width:100%;border-collapse:collapse;font-size:.92rem;text-align:left}
        .amdd-table thead th{background:#14213D;color:#FFFFFF;font-weight:600;padding:.9rem 1.15rem;font-size:.84rem;letter-spacing:.04em;text-transform:uppercase}
        .amdd-table tbody td{padding:.9rem 1.15rem;color:#1E293B;border-bottom:1px solid #E5E5E5}
        .amdd-table tbody tr:last-child td{border-bottom:none}
        .amdd-table tbody tr:nth-child(even){background:#FAFBFD}
        .amdd-feat-box{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.45rem 1.6rem}
        .amdd-feat-list{list-style:none;padding:0;margin:.75rem 0 0;display:flex;flex-direction:column;gap:.75rem}
        .amdd-feat-list li{font-size:.9rem;color:#1E293B;line-height:1.55;padding-left:1.15rem;position:relative}
        .amdd-feat-list li::before{content:'';position:absolute;left:0;top:.52rem;width:6px;height:6px;border-radius:50%;background:#14213D}
        .amdd-poster-box{margin-top:1.75rem;background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1rem;text-align:center}
        .amdd-poster-box img{max-width:100%;height:auto;border-radius:6px;margin:0 auto;display:block}
        .amdd-sw-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.25rem}
        .amdd-sw-card{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.4rem 1.5rem}
        .amdd-chips{display:flex;flex-wrap:wrap;gap:.45rem;margin-top:.85rem}
        .amdd-chip{font-size:.8rem;font-weight:500;color:#14213D;background:#F6F7F9;border:1px solid #DCE4EE;padding:.28rem .68rem;border-radius:5px}
        .amdd-pub-list{display:flex;flex-direction:column;gap:.9rem}
        .amdd-pub-item{background:#FFFFFF;border:1px solid #E5E5E5;border-left:3px solid #14213D;border-radius:8px;padding:1.15rem 1.4rem;display:flex;justify-content:space-between;align-items:flex-start;gap:1.2rem}
        .amdd-pub-title{font-size:.98rem;font-weight:600;color:#14213D;line-height:1.45;margin:0 0 .35rem}
        .amdd-pub-meta{font-size:.86rem;color:#526075;line-height:1.5;margin:0}
        .amdd-pub-doi{flex:none;display:inline-flex;align-items:center;padding:.38rem .78rem;border-radius:6px;border:1px solid #CBD5E1;background:#F8FAFC;color:#14213D !important;font-size:.8rem;font-weight:600;text-decoration:none !important;white-space:nowrap;transition:background .2s ease,border-color .2s ease}
        .amdd-pub-doi:hover{background:#14213D;color:#FFFFFF !important;border-color:#14213D}
        .amdd-contact-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:1.5rem;align-items:stretch}
        .amdd-contact-panel{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.65rem 1.85rem}
        .amdd-contact-panel.navy{background:#14213D;border-color:#14213D;color:#FFFFFF;display:flex;flex-direction:column;justify-content:space-between;gap:1.2rem}
        .amdd-person-row{padding:.75rem 0;border-bottom:1px solid #E5E5E5}
        .amdd-person-row:last-child{border-bottom:none;padding-bottom:0}
        .amdd-person-role{font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#526075}
        .amdd-person-name{font-size:1.02rem;font-weight:700;color:#14213D;margin:.15rem 0}
        .amdd-person-name a{color:#14213D !important;text-decoration:none !important;transition:color .2s ease}
        .amdd-person-name a:hover{color:#1D4E89 !important;text-decoration:underline !important}
        .amdd-person-mail{font-size:.88rem;color:#1D4E89 !important;text-decoration:none !important}
        .amdd-person-mail:hover{text-decoration:underline !important}
        .amdd-btn-solid{display:inline-flex;align-items:center;gap:.4rem;padding:.68rem 1.35rem;border-radius:6px;background:#FFFFFF;color:#14213D !important;font-weight:600;font-size:.9rem;text-decoration:none !important;width:fit-content;transition:background .2s ease}
        .amdd-btn-solid:hover{background:#F1F5F9}
        .amdd-btn-outline{display:inline-flex;align-items:center;gap:.4rem;padding:.62rem 1.2rem;border-radius:6px;border:1px solid #14213D;color:#14213D !important;font-weight:600;font-size:.88rem;text-decoration:none !important;margin-top:1.25rem;transition:background .2s ease,color .2s ease}
        .amdd-btn-outline:hover{background:#14213D;color:#FFFFFF !important}
        @media(max-width:960px){.amdd-kpi-row,.amdd-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.amdd-two-col,.amdd-sw-grid,.amdd-contact-grid{grid-template-columns:1fr}}
        @media(max-width:768px){.amdd-sub-hero{background:linear-gradient(180deg,rgba(20,33,61,0.88) 0%,rgba(20,33,61,0.78) 100%),var(--amdd-hero-bg,url(/uploads/hpc-banner.jpg)) center/cover no-repeat #14213D}}
        @media(max-width:600px){.amdd-kpi-row,.amdd-steps{grid-template-columns:1fr}.amdd-pub-item{flex-direction:column}}
        </style>
        <div id="amdd-hpc-root"></div>
    design:
      columns: '1'
      spacing:
        padding: ['0', '0', '0', '0']
---
