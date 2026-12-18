const papers = [
  {
    id: "T01",
    title:
      "Cellular Demographic Turnover Drives Apparent Myeloid Recovery Across Post-Influenza Lung Regeneration",
    why: "Composition adjustment explains 95.4% of expression variance and the compositional attenuation ratio is 98.9%, with donor bootstrap and 47 sensitivity checks.",
    limit: "Mechanistic interpretation is limited to the analyzed lung atlas.",
  },
  {
    id: "T02",
    title:
      "Decoupling Cross-Compartment Lung Recovery from Chronological Progression and Shared Marker Confounders in Post-Influenza Mice",
    why: "Time-adjusted cross-compartment coupling analysis shows that five of six dyads collapse while endothelial-mesenchymal coupling persists.",
    limit:
      "Temporal coupling is observational and depends on the sampled compartments.",
  },
  {
    id: "T03",
    title:
      "Multilevel Wasserstein Decomposition Decouples Immune Recruitment from Lineage State Shifts in Lung Adenocarcinoma Histology",
    why: "Wasserstein decomposition uses 15 donors with bootstrap, permutation, depth/cell-count adjustment, and lineage stratification to separate recruitment from state.",
    limit: "Histology-derived states are not a direct molecular assay.",
  },
  {
    id: "T04",
    title:
      "Pathway-Constrained Transcriptomics Versus Cellular Composition: Evaluating Donor Transportability in LUAD Histological Subtypes",
    why: "Strict leave-one-donor-out validation shows that pathway-constrained transcriptomics improves transportability over unconstrained RNA while composition remains a strong baseline.",
    limit: "Transfer estimates are tied to the available LUAD donor cohort.",
  },
  {
    id: "T05",
    title:
      "Hierarchical Decomposition of Neoadjuvant Chemotherapy Response in Triple-Negative Breast Cancer Single-Cell Profiles",
    why: "Nested donor-held-out response modeling finds fine composition carries the response signal while deep latent features add no predictive value, with bootstrap and chemistry controls.",
    limit:
      "Predictive conclusions are cohort-specific and not prospective clinical validation.",
  },
  {
    id: "T06",
    title:
      "Quantifying the Measurement Reliability of Triple-Negative Breast Cancer Immune Heterogeneity: An Intraclass Correlation Study",
    why: "Donor split-half MICC directly quantifies reliability: continuous states outperform composition across 101 donors, 200 bootstraps, permutation controls, and cell-depth/lineage checks.",
    limit:
      "The scVI representation is transductive and low-cell tumors were excluded.",
  },
  {
    id: "T07",
    title:
      "Decoupling Lineage Sorting from Intrinsic Phenotypic Adaptation Across Human Kidney Zonation via Latent Optimal Transport",
    why: "Latent transport assigns only 9.25% of divergence to composition; paired-section SNR, 1,000 donor bootstraps, label permutations, and dimensionality checks support intrinsic adaptation.",
    limit:
      "The transport fraction changes with representation and remains atlas-dependent.",
  },
  {
    id: "T08",
    title:
      "Deconstructing Corticomedullary Signature Decay: An Out-of-Donor Evaluation of Compositional versus Transcriptomic Kidney Zonal Classifiers",
    why: "RNA transportability drops across donors while composition remains stable; the positive gap is replicated across eight donors with Holm-adjusted p = 0.0078 and donor falsification.",
    limit: "Cross-donor performance is evaluated within one kidney atlas.",
  },
  {
    id: "T09",
    title:
      "Disentangling Cell Composition Shifts from Within-Population Transcriptional State Remodeling in Ovarian Aging",
    why: "Estrus-synchronized aging decomposition attributes 75.8% to composition, with 92.5% bootstrap composition-dominance and permutation support.",
    limit:
      "Aging conclusions are restricted to the synchronized ovarian cohort.",
  },
  {
    id: "T10",
    title:
      "Robustness of Ovarian Estrous Cycle Representation: Disentangling Physiological State from Slide-seqV2 Sampling Variation and Age Confounding",
    why: "Expression outperforms composition for estrous-stage prediction with a bootstrap interval excluding zero and a permutation p = 0.011.",
    limit:
      "Stage prediction remains sensitive to the sampled physiological window.",
  },
  {
    id: "T11",
    title:
      "Shared Intrinsic Aging Programs Dominate Transcriptional Variation Across White and Gray Matter Oligodendrocytes",
    why: "Donor-level pseudobulk analysis attributes 77.9% of age variance to a shared oligodendrocyte program, supported by bootstrap and 19 perturbations.",
    limit:
      "Spatial regions and oligodendrocytes do not represent all brain cell types.",
  },
  {
    id: "T12",
    title:
      "Evaluating Cross-Region Transfer and Decoupling of Microglial Aging Signatures in Mouse Spatial Transcriptomics",
    why: "Leave-one-region-out transfer shows transcriptomic aging beats abundance, with a bootstrap interval excluding zero and permutation p < 0.001.",
    limit:
      "The result is based on a mouse spatial atlas and its region coverage.",
  },
  {
    id: "T13",
    title:
      "Decoupling Developmental Timing and Disease Dysregulation in Human Down Syndrome Fetal Neocortex",
    why: "Stage adjustment leaves chromosome 21 dosage intact (49/49 positive controls), with donor bootstrap, label-permutation nulls, and 12 sensitivity specifications.",
    limit: "The analysis focuses on the corticogenesis excitatory lineage.",
  },
  {
    id: "T14",
    title:
      "Decoupling Chromosome 21 Dosage from Stage-Specific Neurogenic Cascades in Human Fetal Cortex",
    why: "Chromosome 21 dosage transfers perfectly across stages while genome-wide representations degrade, separating cis-dosage from downstream cascades.",
    limit:
      "Cross-stage transfer is limited by the fetal cohort and representation choice.",
  },
  {
    id: "T15",
    title:
      "Cross-Cohort Transferability of Interferon-Masked Deep Generative Representations in Lupus",
    why: "Interferon-masked scVI transfers across cohorts under leave-one-cohort-out validation, 1,000 bootstraps, permutations, and 27 sensitivity conditions.",
    limit:
      "Masking and cohort transfer do not establish clinical biomarker utility.",
  },
  {
    id: "T16",
    title:
      "Dissecting Population Redistribution versus Intra-State Chromatin Remodeling in Vascular Smooth Muscle Under Atherogenic Diet",
    why: "Composition explains 35.33% while intrinsic chromatin remodeling explains 64.67%, supported by 1,000 bootstraps and 11 sensitivity analyses.",
    limit:
      "The cell-state decomposition is dependent on the chosen chromatin representation.",
  },
  {
    id: "T17",
    title:
      "Generative Compositional Convolution Null Modeling Decouples Population Abundance Shifts from Cell-Intrinsic Transcriptomic Signatures in ALS Lumbar Spinal Cord",
    why: "Composition-controlled ALS residuals agree with within-lineage alterations (Spearman rho = 0.8869), with bootstrap and disease-label permutation collapse.",
    limit:
      "The residual concordance is not a substitute for longitudinal disease evidence.",
  },
  {
    id: "T18",
    title:
      "Disentangling Assay Technology Biases from Disease Expression in Human ALS Spinal Cord Transcriptomics",
    why: "Disease fold changes are negatively correlated across assays (r = -0.2101), replicated by bootstrap and within-assay permutations, exposing a concrete cross-technology failure mode.",
    limit:
      "The cohort has 12 donors and trimming extreme genes weakens the sign inversion.",
  },
  {
    id: "T19",
    title:
      "Ordinal Concordance Decomposition: Dissecting Within-Batch Monotonicity from Batch Design and Lineage Redistribution in Neural Crest Ontogeny",
    why: "Unadjusted PCA is nearly all batch geometry (C = 0.9731); residual expression adds only 0.0075 over composition, with permutation, bootstrap, and leave-one-batch-out diagnostics.",
    limit:
      "The dataset is observational and one batch has substantial leverage.",
  },
  {
    id: "T20",
    title:
      "Resolving Intrinsic Structure from Algorithmic Imposition: Preprocessing Stability and Manifold Invariance in 68,000 Peripheral Blood Mononuclear Cells",
    why: "Independent preprocessing pipelines produce near-disjoint neighborhoods (Jaccard 0.0151), robust across k and bootstrap, establishing a strong method-sensitivity warning.",
    limit:
      "This is a preprocessing result from a single PBMC dataset, not a biological mechanism.",
  },
];
