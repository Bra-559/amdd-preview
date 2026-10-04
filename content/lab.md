---
title: 'Lab & HPC'
type: landing

design:
  spacing: '5rem'

sections:
  - block: markdown
    content:
      title: 'Fabrication and Analysis of Solar Cells Laboratory'
      text: |-
        The laboratory works on the fabrication and characterization of solar cells
        and related thin-film materials, closely linked to our simulation work.

        Equipment: Physical Vapor Deposition (PVD), sputtering, photoluminescence (PL), sun simulator, Hall-effect measurement.
    design:
      columns: '1'

  - block: markdown
    content:
      title: 'Materials High-Performance Computing Center'
      subtitle: 'Shiraz University'
      text: |-
        The center provides computing resources for atomistic and quantum-mechanical
        simulation of materials to researchers, students and faculty members.

        ![MHPC center poster](/uploads/hpc-poster.jpg)

        ### How it works
        Users connect with SSH (PuTTY) and transfer files with WinSCP to the main
        server. The main server manages user accounts and the shared `/home` space
        over NFS. Jobs are submitted through the **Slurm** queue manager, which
        schedules them onto the compute nodes. Results are read from the shared
        home directory.

        ### Compute nodes

        | Node | CPU | RAM |
        |---|---|---|
        | Node 1 | 2 × Intel Xeon E5-2680 v4 | 128 GB |
        | Node 2 | 2 × Intel Xeon E5-2680 v4 | 128 GB |
        | Node 3 | Intel Core i7-8700K | 32 GB |

        ### Installed software and codes
        Quantum ESPRESSO, thermo_pw, YAMBO, ABINIT, exciting, LAMMPS, GROMACS, MLIP,
        COMSOL Multiphysics, Ansys, Abaqus, BIOVIA Materials Studio, MATLAB, Python
        and Intel oneAPI.

        ### Features
        - Stable and secure access, with professional administration
        - Optimal resource use through smart queueing and scheduling
        - Support and consultation on software choice, settings and running jobs

        ### Access and contact
        - **Director:** Dr. Mansour Kanani
        - **Technical expert:** Dr. Mohammad Moaddeli, m.moaddeli@shirazu.ac.ir
        - Access policy: researchers from within Shiraz University can use the laboratory and the cluster; contact the director or the technical expert.
    design:
      columns: '1'
---