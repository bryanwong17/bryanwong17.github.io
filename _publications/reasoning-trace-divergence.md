---
title: "Reasoning Trace Divergence: An Empirical Signal for Trustworthy Black-Box MLLMs in Histopathology Classification"
short: "Reasoning Trace Divergence"
date: 2026-06-01
authors: "Anastasiia Kazmina, Constantin Venhoff, Bryan Wong, Sungrae Hong, Yutong Xie, and Mun Yong Yi"
venue: "MICCAI 2026"
summary: "We show that when small image changes shift a multimodal model’s reasoning, its answer is less reliable, even if that answer stays the same."
paperurl: https://papers.miccai.org/miccai-2026/0865-Paper6450.html
scholar: IWHjjKOFINEC # Google Scholar article id, for the citation count
links:
  - name: Code
    url: https://github.com/anastlibr99/reasoning-trace-divergence-blackbox-mllms-histopath
figure: pub_rtd_thumb
figure_width: 1891
figure_height: 808
figure_alt: "Overview of Reasoning Trace Divergence"
bibtex: |
  @inproceedings{kazmina2026rtd,
    title={Reasoning Trace Divergence: An Empirical Signal for Trustworthy Black-Box MLLMs in Histopathology Classification},
    author={Kazmina, Anastasiia and Venhoff, Constantin and Wong, Bryan and Hong, Sungrae and Xie, Yutong and Yi, Mun Yong},
    booktitle={International Conference on Medical Image Computing and Computer Assisted Intervention},
    year={2026}
  }
---

Multimodal Large Language Models (MLLMs) offer transformative potential for medical diagnostics, yet their tendency to generate plausible but ungrounded hallucinations remains a critical barrier. In black-box settings, where internal model states are inaccessible, existing uncertainty quantification methods like visual-induced agreement rely on final label consistency, which often fails to capture systematic overconfidence. In this work, we move from visual stability to reasoning stability, identifying a failure mode where models maintain consistent labels despite divergent and fabricated logic. We introduce Reasoning Trace Divergence (RTD), a novel empirical signal that exposes these latent hallucinations by probing the stability of the model’s logical paths under stochastic visual perturbations. Evaluating this signal on two patch-level histopathology datasets using Gemini and MedGemma, we demonstrate that reasoning instability is a robust predictor of grounding failures. By filtering for high reasoning stability, we identify a safe operating zone that significantly improves classification reliability, providing a principled direction for trustworthy black-box medical AI.
