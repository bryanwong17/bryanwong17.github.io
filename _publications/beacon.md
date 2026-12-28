---
title: "Beyond Relevance: Bayesian Evidence Acquisition for Agentic Whole-Slide Image Reasoning"
short: "BEACON"
date: 2026-08-06
authors: "Bryan Wong, Xun Xu, Huazhu Fu, Nancy F. Chen, and Mun Yong Yi"
venue: "Preprint 2026"
summary: "BEACON is an agent that examines the most informative image regions first, reducing uncertainty in fewer steps at lower API cost."
paperurl: https://arxiv.org/abs/2608.05757
scholar: 7PzlFSSx8tAC # Google Scholar article id, for the citation count
links:
  - name: Code
    url: https://github.com/bryanwong17/BEACON
selected_order: 2
repo: bryanwong17/BEACON
figure: pub_beacon_thumb
figure_width: 4001
figure_height: 2067
figure_alt: "Overview of BEACON: choosing image regions by how much they reduce uncertainty"
bibtex: |
  @article{wong2026beacon,
    title={Beyond Relevance: Bayesian Evidence Acquisition for Agentic Whole-Slide Image Reasoning},
    author={Wong, Bryan and Xu, Xun and Fu, Huazhu and Chen, Nancy F. and Yi, Mun Yong},
    journal={arXiv preprint arXiv:2608.05757},
    year={2026}
  }
---

Whole-slide image (WSI) reasoning requires an agent to sequentially acquire visual evidence before answering a diagnostic question. Existing training-free agentic frameworks formulate this process as iterative patch retrieval based on semantic relevance to the question. However, semantic relevance does not necessarily imply diagnostic informativeness in computational pathology, where competing diagnoses often exhibit similar and overlapping morphological patterns, making many patches semantically relevant yet diagnostically non-discriminative. Consequently, relevance-based retrieval may acquire redundant observations and leave diagnostic uncertainty unresolved. We propose BEACON, a plug-and-play agentic framework that reformulates WSI reasoning as a Bayesian evidence acquisition problem. BEACON maintains a probabilistic belief over competing diagnostic hypotheses and sequentially acquires patches by maximizing expected information gain (EIG) to reduce diagnostic uncertainty. An evidence controller then determines whether to answer, acquire additional evidence, or perform higher-resolution inspection. Built entirely from off-the-shelf foundation models, BEACON requires no additional training or fine-tuning. Extensive zero-shot experiments across five WSI-VQA benchmarks demonstrate that BEACON achieves the strongest overall performance among training-free agentic frameworks while substantially improving evidence acquisition efficiency, establishing Bayesian evidence acquisition as a principled paradigm for uncertainty-aware agentic WSI reasoning.
