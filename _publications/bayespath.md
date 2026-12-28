---
title: "BayesPath: Reliability-Aware Bayesian Reasoning for Whole-Slide Pathology Agents"
short: "BayesPath"
date: 2026-11-25
authors: "Bryan Wong, Xun Xu, Jongwoo Kim, Huazhu Fu, Nancy F. Chen, and Mun Yong Yi"
venue: "Preprint 2026"
summary: "BayesPath is an agent that uses Bayesian reasoning to decide where to look, what to trust, and when to stop."
paperurl: https://arxiv.org/abs/2611.33935
scholar: qUcmZB5y_30C # Google Scholar article id, for the citation count
links:
  - name: Code
    url: https://github.com/bryanwong17/BayesPath
selected_order: 1
repo: bryanwong17/BayesPath
figure: pub_bayespath_thumb
figure_width: 2469
figure_height: 833
figure_alt: "Overview of BayesPath compared with existing pathology agents"
bibtex: |
  @article{wong2026bayespath,
    title={BayesPath: Reliability-Aware Bayesian Reasoning for Whole-Slide Pathology Agents},
    author={Wong, Bryan and Xu, Xun and Kim, Jongwoo and Fu, Huazhu and Chen, Nancy F. and Yi, Mun Yong},
    journal={arXiv preprint arXiv:2611.33935},
    year={2026}
  }
---

Diagnosing whole-slide images (WSIs) requires hypothesis-driven reasoning: pathologists form a differential diagnosis, seek discriminative evidence, weigh its reliability, and stop once it suffices. However, existing training-free WSI agents lack an explicit framework for such reasoning. They typically use a large language model (LLM) to aggregate the region descriptions of a multimodal LLM (MLLM), without a belief over the candidates or regard for the descriptions' reliability. Consequently, a repeated model error counts as independent evidence for an incorrect diagnosis. We introduce BayesPath, a training-free WSI agent that casts the pathologist's Scan-Look-Weigh-Decide process as reliability-aware Bayesian reasoning. An explicit belief over the candidates is updated with each observation through a reliability-aware likelihood and guides where to look next and when to stop. This likelihood corrects for the models' answer bias, discounts correlated observations, and captures diagnostic confusions estimated without labels. The updates form an interpretable evidence trail of how each observation shapes the belief. On five MultiPathQA tasks spanning slide classification and slide VQA, BayesPath achieves the highest average accuracy among training-free agents, 58.6% against 34.1% for the next best, with large gains on slide classification. On identical observations, Bayesian updating outperforms LLM aggregation on average, even with a larger LLM. BayesPath's belief is also better calibrated than naive Bayes, so uncertain cases can be deferred to pathologists.
