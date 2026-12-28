---
title: "Leveraging Spatial Context for Positive Pair Sampling in Histopathology Image Representation Learning"
short: "Positive pair sampling"
date: 2025-03-07
authors: "Willmer Rafell Quiñones Robles, Sakonporn Noree, Jongwoo Kim, Young Sin Ko, Bryan Wong, and Mun Yong Yi"
venue: "Preprint 2025"
summary: "We improve self-supervised learning by matching neighboring regions of a pathology image, instead of altered copies of one region."
paperurl: https://arxiv.org/abs/2503.05170
scholar: KlAtU1dfN6UC # Google Scholar article id, for the citation count
figure: pub_pospairsampling_thumb
figure_width: 1251
figure_height: 511
figure_alt: "Overview of spatial positive pair sampling"
bibtex: |
  @article{robles2025pospairs,
    title={Leveraging Spatial Context for Positive Pair Sampling in Histopathology Image Representation Learning},
    author={Quinones Robles, Willmer Rafell and Noree, Sakonporn and Kim, Jongwoo and Ko, Young Sin and Wong, Bryan and Yi, Mun Yong},
    journal={arXiv preprint arXiv:2503.05170},
    year={2025}
  }
---

Deep learning has shown strong potential in cancer classification from whole-slide images (WSIs), but the need for extensive expert annotations often limits its success. Annotation-free approaches, such as multiple instance learning (MIL) and self-supervised learning (SSL), have emerged as promising alternatives to traditional annotation-based methods. However, conventional SSL methods typically rely on synthetic data augmentations, which may fail to capture the spatial structure critical to histopathology. In this work, we propose a spatial context-driven positive pair sampling strategy that enhances SSL by leveraging the morphological coherence of spatially adjacent patches within WSIs. Our method is modular and compatible with established joint embedding SSL frameworks, including Barlow Twins, BYOL, VICReg, and DINOv2. We evaluate its effectiveness on both slide-level classification using MIL and patch-level linear probing. Experiments across four datasets demonstrate consistent performance improvements, with accuracy gains of 5% to 10% compared to standard augmentation-based sampling. These findings highlight the value of spatial context in improving representation learning for computational pathology and provide a biologically meaningful enhancement for pretraining models in annotation-limited settings.
