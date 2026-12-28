---
title: "MicroMIL: Graph-Based Multiple Instance Learning for Context-Aware Diagnosis with Microscopic Images"
short: "MicroMIL"
date: 2025-06-17
authors: "Jongwoo Kim*, Bryan Wong*, Huazhu Fu, Willmer Rafell Quiñones Robles, Young Sin Ko, and Mun Yong Yi"
venue: "MICCAI 2025"
summary: "MicroMIL is the first weakly supervised multiple instance learning framework for conventional microscopes, linking representative images in a graph."
paperurl: https://papers.miccai.org/miccai-2025/0566-Paper0707.html
scholar: 4DMP91E08xMC # Google Scholar article id, for the citation count
links:
  - name: Code
    url: https://github.com/bryanwong17/MicroMIL
  - name: Poster
    url: /assets/pdf/MICCAI2025-0707-Poster.pdf
selected_order: 4
repo: bryanwong17/MicroMIL
figure: pub_micromil_thumb
figure_width: 2049
figure_height: 731
figure_alt: "Slide scanner images compared with light microscope images"
bibtex: |
  @inproceedings{kim2025micromil,
    title={MicroMIL: Graph-Based Multiple Instance Learning for Context-Aware Diagnosis with Microscopic Images},
    author={Kim, Jongwoo and Wong, Bryan and Fu, Huazhu and Quinones Robles, Willmer Rafell and Ko, Young Sin and Yi, Mun Yong},
    booktitle={International Conference on Medical Image Computing and Computer Assisted Intervention},
    year={2025}
  }
---

Cancer diagnosis has greatly benefited from the integration of whole-slide images (WSIs) with multiple instance learning (MIL), enabling high-resolution analysis of tissue morphology. Graph-based MIL (GNN-MIL) approaches have emerged as powerful solutions for capturing contextual information in WSIs, thereby improving diagnostic accuracy. However, WSIs require significant computational and infrastructural resources, limiting accessibility in resource-constrained settings. Conventional light microscopes offer a cost-effective alternative, but applying GNN-MIL to such data is challenging due to extensive redundant images and missing spatial coordinates, which hinder contextual learning. To address these issues, we introduce MicroMIL, the first weakly-supervised MIL framework specifically designed for images acquired from conventional light microscopes. MicroMIL leverages a representative image extractor (RIE) that employs deep cluster embedding (DCE) and hard Gumbel-Softmax to dynamically reduce redundancy and select representative images. These images serve as graph nodes, with edges computed via cosine similarity, eliminating the need for spatial coordinates while preserving contextual information. Extensive experiments on a real-world colon cancer dataset and the BreakHis dataset demonstrate that MicroMIL achieves state-of-the-art performance, improving both diagnostic accuracy and robustness to redundancy.
