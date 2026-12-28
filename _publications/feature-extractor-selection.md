---
title: "Rethinking Pre-Trained Feature Extractor Selection in Multiple Instance Learning for Whole Slide Image Classification"
short: "Feature extractor selection"
date: 2025-01-03
authors: "Bryan Wong, Sungrae Hong, and Mun Yong Yi"
venue: "IEEE ISBI 2025"
summary: "We compare feature extractors for gigapixel images and find that the self-supervised learning method matters more than using same-domain data."
paperurl: https://doi.org/10.1109/ISBI60581.2025.10981015
scholar: qxL8FJ1GzNcC # Google Scholar article id, for the citation count
links:
  - name: Code
    url: https://github.com/bryanwong17/MIL-Feature-Extractor-Selection
  - name: Poster
    url: /assets/pdf/ISBI_2025_Poster_Rethinking_MIL_Feature_Extractor_Selection.pdf
repo: bryanwong17/MIL-Feature-Extractor-Selection
figure: pub_rethinkingmil_thumb
figure_width: 3360
figure_height: 1804
figure_alt: "Overview of the feature extractor study"
bibtex: |
  @inproceedings{wong2025rethinking,
    title={Rethinking Pre-Trained Feature Extractor Selection in Multiple Instance Learning for Whole Slide Image Classification},
    author={Wong, Bryan and Hong, Sungrae and Yi, Mun Yong},
    booktitle={IEEE International Symposium on Biomedical Imaging},
    year={2025}
  }
---

Multiple instance learning (MIL) has become a preferred method for gigapixel whole slide image (WSI) classification without requiring patch-level annotations. Current MIL research primarily relies on embedding-based approaches, which extract patch features using a pre-trained feature extractor and aggregate them for slide-level prediction. Despite the critical role of feature extraction, there is limited guidance on selecting optimal feature extractors to maximize WSI performance. This study addresses this gap by systematically evaluating MIL feature extractors across three dimensions: pre-training dataset, backbone model, and pre-training method. Extensive experiments were conducted on two public WSI datasets (TCGA-NSCLC and Camelyon16) using four state-of-the-art (SOTA) MIL models. Our findings reveal that: 1) selecting a robust self-supervised learning (SSL) method has a greater impact on performance than relying solely on an in-domain pre-training dataset; 2) prioritizing Transformer-based backbones with deeper architectures over CNN-based models; and 3) using larger, more diverse pre-training datasets significantly enhances classification outcomes. We hope that these insights can provide practical guidance for optimizing WSI classification and explain the reasons behind the performance advantages of the current SOTA pathology foundation models. Furthermore, this work may inform the development of more effective pathology foundation models.
