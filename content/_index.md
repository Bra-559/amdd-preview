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
        **01 · Fabricate:** Thin films and solar cells are made in our own laboratory.

        **02 · Analyse:** Measurements are compared with calculations to understand what controls performance.

        **03 · Simulate:** DFT, molecular dynamics and multiscale models predict structure and properties.

        **04 · Learn from data:** Machine learning accelerates screening and links results across the cycle.
    design:
      columns: '1'

  - block: research-areas
    id: research
    content:
      title: Research
      subtitle: Four connected research lines
      items:
        - title: Computational materials science
          description: Electronic structure, defects, interfaces and dynamics of semiconductors and functional materials.
          icon: hero/cpu-chip
          url: research/
        - title: Fabrication and characterization
          description: Synthesis and analysis of thin films, sensors and energy-storage materials.
          icon: hero/beaker
          url: research/
        - title: Data-driven methods
          description: Machine-learned potentials and screening workflows that complement physics-based models.
          icon: hero/sparkles
          url: research/
        - title: Photovoltaics and optoelectronics
          description: Perovskite and tandem solar cells, from band-gap engineering to device simulation.
          icon: hero/sun
          url: research/
    design:
      layout: cards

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