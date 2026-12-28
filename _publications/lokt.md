---
title: "Not All Options Are Created Equal: Textual Option Weighting for Token-Efficient LLM-Based Knowledge Tracing"
short: "LOKT"
date: 2025-08-20
authors: "Jongwoo Kim*, SeongYeub Chu*, Bryan Wong, and Mun Yong Yi"
venue: "EMNLP 2025 Findings"
summary: "LOKT turns students’ answer choices into short text labels, so a large language model can predict their performance with fewer tokens."
paperurl: https://aclanthology.org/2025.findings-emnlp.874/
scholar: Wp0gIr-vW9MC # Google Scholar article id, for the citation count
links:
  - name: Code
    url: https://github.com/kimjongwoo-cell/LOKT_model
  - name: Poster
    url: /assets/pdf/EMNLP_2025_Find-2887_Poster.pdf
figure: pub_lokt_thumb
figure_width: 1445
figure_height: 1056
figure_alt: "Overview of LOKT"
bibtex: |
  @inproceedings{kim2025lokt,
    title={Not All Options Are Created Equal: Textual Option Weighting for Token-Efficient LLM-Based Knowledge Tracing},
    author={Kim, Jongwoo and Chu, SeongYeub and Wong, Bryan and Yi, Mun Yong},
    booktitle={Findings of the Conference on Empirical Methods in Natural Language Processing},
    year={2025}
  }
---

Large Language Models (LLMs) have recently emerged as promising tools for knowledge tracing (KT) due to their strong reasoning and generalization abilities. While recent LLM-based KT methods have proposed new prompt formats, they struggle to represent the full interaction histories of example learners within a single prompt during in-context learning (ICL), resulting in limited scalability and high computational cost under token constraints. In this work, we present _LLM-based Option-weighted Knowledge Tracing (LOKT)_, a simple yet effective framework that encodes the interaction histories of example learners in context as _textual categorical option weights (TCOW)_. TCOW are semantic labels (e.g., “inadequate”) assigned to the options selected by learners when answering questions, enhancing the interpretability of LLMs. Experiments on multiple-choice datasets show that LOKT outperforms existing non-LLM and LLM-based KT models in both cold-start and warm-start settings. Moreover, LOKT enables scalable and cost-efficient inference, achieving strong performance even under strict token constraints.
