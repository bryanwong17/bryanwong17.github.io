---
title: "PreMix: Label-Efficient Multiple Instance Learning via Non-Contrastive Pre-Training and Feature Mixing"
short: "PreMix"
date: 2024-08-02
authors: "Bryan Wong and Mun Yong Yi"
venue: "Preprint 2024"
summary: "PreMix combines self-supervised pre-training on unlabeled pathology images with feature mixing to improve classification when labels are limited."
paperurl: https://arxiv.org/abs/2408.01162
scholar: zYLM7Y9cAGgC # Google Scholar article id, for the citation count
links:
  - name: Code
    url: https://github.com/bryanwong17/PreMix
repo: bryanwong17/PreMix
figure: pub_premix_thumb
figure_width: 7443
figure_height: 4383
figure_alt: "Overview of PreMix"
bibtex: |
  @article{wong2024premix,
    title={PreMix: Label-Efficient Multiple Instance Learning via Non-Contrastive Pre-Training and Feature Mixing},
    author={Wong, Bryan and Yi, Mun Yong},
    journal={arXiv preprint arXiv:2408.01162},
    year={2024}
  }
---

Multiple instance learning (MIL) has emerged as a powerful framework for weakly supervised whole slide image (WSI) classification, enabling slide-level predictions without requiring detailed patch-level annotations. Despite its success, a critical limitation of current MIL methods lies in the underutilization of pre-training for the MIL aggregator. Most existing approaches initialize the aggregator randomly and train it from scratch, making performance highly sensitive to the quantity of labeled WSIs and ignoring the abundance of unlabeled WSIs commonly available in clinical settings. To address this, we propose PreMix, a novel framework that leverages a non-contrastive pre-training method, Barlow Twins, augmented with the Slide Mixing approach to generate additional positive pairs and enhance feature learning, particularly under limited labeled WSI conditions. Fine-tuning with Mixup and Manifold Mixup further enhances robustness by effectively handling the diverse sizes of gigapixel WSIs. Experimental results demonstrate that integrating PreMix as a plug-in module into HIPT yields an average F1 improvement of 4.7% over the baseline HIPT across various WSI training sizes and datasets. These findings underscore its potential to advance WSI classification with limited labeled data and its applicability to real-world histopathology practices.
