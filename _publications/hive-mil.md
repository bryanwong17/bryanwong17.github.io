---
title: "Few-Shot Learning from Gigapixel Images via Hierarchical Vision-Language Alignment and Modeling"
short: "HiVE-MIL"
date: 2025-09-18
authors: "Bryan Wong*, Jongwoo Kim*, Huazhu Fu, and Mun Yong Yi"
venue: "NeurIPS 2025"
summary: "HiVE-MIL adapts vision-language foundation models to few-shot classification through hierarchical image-text alignment and modeling across magnifications."
paperurl: https://papers.nips.cc/paper_files/paper/2025/hash/675dc71676eb3bec5326824365a9bac2-Abstract-Conference.html
scholar: ZeXyd9-uunAC # Google Scholar article id, for the citation count
links:
  - name: Code
    url: https://github.com/bryanwong17/HiVE-MIL
  - name: Poster & video
    url: https://neurips.cc/virtual/2025/loc/san-diego/poster/117369
selected_order: 3
repo: bryanwong17/HiVE-MIL
figure: pub_hivemil_thumb
figure_width: 2117
figure_height: 812
figure_alt: "HiVE-MIL compared with earlier multiple instance learning methods"
bibtex: |
  @inproceedings{wong2025hivemil,
    title={Few-Shot Learning from Gigapixel Images via Hierarchical Vision-Language Alignment and Modeling},
    author={Wong, Bryan and Kim, Jongwoo and Fu, Huazhu and Yi, Mun Yong},
    booktitle={The Thirty-Ninth Annual Conference on Neural Information Processing Systems},
    year={2025}
  }
---

Vision-language models (VLMs) have recently been integrated into multiple instance learning (MIL) frameworks to address the challenge of few-shot, weakly supervised classification of whole slide images (WSIs). A key trend involves leveraging multi-scale information to better represent hierarchical tissue structures. However, existing methods often face two key limitations: (1) insufficient modeling of interactions within the same modalities across scales (e.g., 5x and 20x) and (2) inadequate alignment between visual and textual modalities on the same scale. To address these gaps, we propose HiVE-MIL, a hierarchical vision-language framework that constructs a unified graph consisting of (1) parent-child links between coarse (5x) and fine (20x) visual/textual nodes to capture hierarchical relationships, and (2) heterogeneous intra-scale edges linking visual and textual nodes on the same scale. To further enhance semantic consistency, HiVE-MIL incorporates a two-stage, text-guided dynamic filtering mechanism that removes weakly correlated patch-text pairs, and introduces a hierarchical contrastive loss to align textual semantics across scales. Extensive experiments on TCGA breast, lung, and kidney cancer datasets demonstrate that HiVE-MIL consistently outperforms both traditional MIL and recent VLM-based MIL approaches, achieving gains of up to 4.1% in macro F1 under 16-shot settings. Our results demonstrate the value of jointly modeling hierarchical structure and multimodal alignment for efficient and scalable learning from limited pathology data.
