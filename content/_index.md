---
title: ''
summary: ''
date: 2026-10-04
type: landing

sections:
  - block: markdown
    id: hero
    content:
      title: ''
      subtitle: ''
      text: |-
        <div style="width:100vw;margin-left:calc(50% - 50vw);padding:0 6vw;box-sizing:border-box;text-align:left">
        <div style="min-height:70vh;display:flex;flex-direction:column;justify-content:center;gap:2.2rem;padding:3.5rem 0">
        <div style="max-width:560px">
        <p style="font-size:.78rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#7EE8CF;margin:0 0 .9rem">Department of Materials Science and Engineering · Shiraz University</p>
        <div style="font-size:2.15rem;line-height:1.18;font-weight:600;color:#fff;margin:0 0 1rem">Investigating, designing and discovering next-generation energy materials through experiments, computation and AI.</div>
        <p style="font-size:1.05rem;line-height:1.6;color:#E6EEF7;margin:0 0 1.6rem">We combine first-principles and molecular dynamics computations, device modelling and simulation, and laboratory fabrication, enhanced with data-driven approaches. Lighting up the scientific pathway.</p>
        <a href="#vision" style="display:inline-block;padding:.7rem 1.5rem;border-radius:4px;background:#17C3A5;color:#08263F;font-weight:600;margin-right:.75rem;text-decoration:none">Vision</a>
        <a href="#research" style="display:inline-block;padding:.7rem 1.5rem;border-radius:4px;border:1px solid #fff;color:#fff;font-weight:600;text-decoration:none">Research</a>
        </div>
        <div style="display:flex;gap:1rem;align-items:center;max-width:560px">
        <img src="uploads/profile.jpg" alt="Dr. Mansour Kanani" style="width:88px;height:88px;flex:none;border-radius:50%;object-fit:cover;border:2px solid #fff;margin:0">
        <div><div style="font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:#7EE8CF">Group leader</div><div style="font-size:1.25rem;font-weight:600;color:#fff">Dr. Mansour Kanani</div><div style="font-size:.92rem;color:#E6EEF7">Assistant Professor, Materials Physics and Advanced Simulations · <a href="experience/" style="color:#7EE8CF">Profile →</a></div></div>
        </div>
        </div>
        </div>
    design:
      columns: '1'
      background:
        text_color_light: true
        image:
          filename: hero.jpg
          filters:
            brightness: 0.5

  - block: markdown
    id: vision
    content:
      title: 'Vision'
      subtitle: 'Combined experiment, physics-based modelling and Scientific AI'
      text: |-
        <style>
        .ac-wrap{width:min(1100px,92vw);margin-left:calc(50% - min(1100px,92vw)/2)}
        .ac-grid{display:grid;gap:1.5rem;grid-template-columns:repeat(4,1fr)}
        .ac-grid.two{grid-template-columns:repeat(2,1fr)}
        @media(max-width:900px){.ac-grid,.ac-grid.two{grid-template-columns:1fr 1fr}}
        @media(max-width:560px){.ac-grid,.ac-grid.two{grid-template-columns:1fr}}
        .ac{background:#fff;border:1px solid #DCE5EE;border-radius:8px;overflow:hidden;text-align:left}
        .ac-ph{position:relative;aspect-ratio:16/10;background:#E3F4F0;border-bottom:2px dashed #067A68;display:flex;align-items:center;justify-content:center;color:#05665A;font-size:.8rem;font-weight:600;text-align:center;padding:.5rem}
        .ac-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;margin:0}
        .ac-b{padding:1.1rem 1.25rem 1.3rem}
        .ac-n{font-size:1.6rem;font-weight:600;color:#067A68;line-height:1}
        .ac-t{font-size:1.15rem;font-weight:600;color:#14263B;margin:.35rem 0}
        .ac-t a{color:#14263B;text-decoration:none}
        .ac-d{font-size:.95rem;color:#51647A;line-height:1.5}
        </style>
        <div class="ac-wrap"><div class="ac-grid">
        <div class="ac"><div class="ac-ph">[Photo: lab fabrication]<img src="uploads/vision-fabricate.jpg" alt="" onerror="this.style.display='none'"></div><div class="ac-b"><div class="ac-n">01</div><div class="ac-t">Fabricate</div><div class="ac-d">Thin films and solar cells are made in our own laboratory.</div></div></div>
        <div class="ac"><div class="ac-ph">[Photo: measurement setup]<img src="uploads/vision-analyse.jpg" alt="" onerror="this.style.display='none'"></div><div class="ac-b"><div class="ac-n">02</div><div class="ac-t">Analyse</div><div class="ac-d">Measurements are compared with calculations to understand what controls performance.</div></div></div>
        <div class="ac"><div class="ac-ph">[Photo: simulation / DFT output]<img src="uploads/vision-simulate.jpg" alt="" onerror="this.style.display='none'"></div><div class="ac-b"><div class="ac-n">03</div><div class="ac-t">Simulate</div><div class="ac-d">DFT, molecular dynamics and multiscale models predict structure and properties.</div></div></div>
        <div class="ac"><div class="ac-ph">[Image: data / ML workflow]<img src="uploads/vision-data.jpg" alt="" onerror="this.style.display='none'"></div><div class="ac-b"><div class="ac-n">04</div><div class="ac-t">Learn from data</div><div class="ac-d">Machine learning accelerates screening and links results across the cycle.</div></div></div>
        </div></div>
    design:
      columns: '1'

  - block: markdown
    id: research
    content:
      title: 'Research'
      subtitle: 'Four connected research lines'
      text: |-
        <div class="ac-wrap"><div class="ac-grid two">
        <div class="ac"><div class="ac-ph" style="aspect-ratio:21/9">[Photo: DFT / atomistic model]<img src="uploads/research-computational.jpg" alt="" onerror="this.style.display='none'"></div><div class="ac-b"><div class="ac-t"><a href="research/">Computational materials science</a></div><div class="ac-d">Electronic structure, defects, interfaces and dynamics of semiconductors and functional materials.</div></div></div>
        <div class="ac"><div class="ac-ph" style="aspect-ratio:21/9">[Photo: lab or film sample]<img src="uploads/research-fabrication.jpg" alt="" onerror="this.style.display='none'"></div><div class="ac-b"><div class="ac-t"><a href="research/">Fabrication and characterization</a></div><div class="ac-d">Synthesis and analysis of thin films, sensors and energy-storage materials.</div></div></div>
        <div class="ac"><div class="ac-ph" style="aspect-ratio:21/9">[Image: ML / screening workflow]<img src="uploads/research-data.jpg" alt="" onerror="this.style.display='none'"></div><div class="ac-b"><div class="ac-t"><a href="research/">Data-driven methods</a></div><div class="ac-d">Machine-learned potentials and screening workflows that complement physics-based models.</div></div></div>
        <div class="ac"><div class="ac-ph" style="aspect-ratio:21/9">[Photo: solar cell / device]<img src="uploads/research-pv.jpg" alt="" onerror="this.style.display='none'"></div><div class="ac-b"><div class="ac-t"><a href="research/">Photovoltaics and optoelectronics</a></div><div class="ac-d">Perovskite and tandem solar cells, from band-gap engineering to device simulation.</div></div></div>
        </div></div>
    design:
      columns: '1'

  - block: markdown
    id: lab
    content:
      title: 'Lab and HPC'
      subtitle: ''
      text: |-
        ### Fabrication and Analysis of Solar Cells Laboratory
        The experimental side of the group: fabrication and characterization of solar cells and thin-film materials.

        - Physical Vapor Deposition (PVD)
        - Sputtering
        - Photoluminescence (PL)
        - Sun simulator
        - Hall-effect measurement

        ### Materials High-Performance Computing Center
        A Slurm-managed cluster for atomistic and quantum-mechanical simulation. Installed codes include Quantum ESPRESSO, LAMMPS, YAMBO, ABINIT, exciting, GROMACS and COMSOL.

        ### Collaboration
        Researchers from within Shiraz University can use the laboratory and the computing cluster. [Contact us](contact/) to arrange access.

        [Lab and HPC details →](lab/)
    design:
      columns: '1'

  - block: collection
    id: papers
    content:
      title: Selected Publications
      filters:
        folders:
          - publications
        featured_only: true
    design:
      view: article-grid
      columns: 2

  - block: team-showcase
    id: members
    content:
      title: Members
      text: Our group brings together MSc and PhD students working across simulation and experiment.
    design: {}

  - block: collection
    id: news
    content:
      title: News
      page_type: blog
      count: 3
      order: desc
    design:
      view: card
---