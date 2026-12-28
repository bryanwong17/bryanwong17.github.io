---
title: "Leveraging Multi-Facet Paths for Heterogeneous Graph Representation Learning"
short: "MF2Vec"
date: 2025-08-04
authors: "Jongwoo Kim, SeongYeub Chu, Hyeongmin Park, Bryan Wong, Keejun Han, and Mun Yong Yi"
venue: "CIKM 2025"
summary: "MF2Vec learns several aspects of each node from random paths in a graph, instead of relying on paths predefined by experts."
paperurl: https://doi.org/10.1145/3746252.3761099
scholar: mVmsd5A6BfQC # Google Scholar article id, for the citation count
links:
  - name: Code
    url: https://github.com/kimjongwoo-cell/MF2Vec
figure: pub_mf2vec_thumb
figure_width: 1515
figure_height: 613
figure_alt: "How the choice and length of meta-paths affect accuracy and running time in earlier methods"
bibtex: |
  @inproceedings{kim2025mf2vec,
    title={Leveraging Multi-Facet Paths for Heterogeneous Graph Representation Learning},
    author={Kim, Jongwoo and Chu, SeongYeub and Park, Hyeongmin and Wong, Bryan and Han, Keejun and Yi, Mun Yong},
    booktitle={ACM International Conference on Information and Knowledge Management},
    year={2025}
  }
---

Recent advancements in graph neural networks (GNNs) and heterogeneous GNNs (HGNNs) have advanced node embeddings and relationship learning for various tasks. However, existing methods often rely on domain-specific predefined meta-paths, which are coarse-grained and focus solely on aspects like node type, limiting their ability to capture complex interactions. We introduce MF2Vec, a model that uses multi-faceted (fine-grained) paths instead of predefined meta-paths. MF2Vec extracts paths via random walks and generates multi-faceted vectors, ignoring predefined schemas. This method learns diverse aspects of nodes and their relationships, constructs a homogeneous network, and creates node embeddings for classification, link prediction, and clustering. Extensive experiments show that MF2Vec outperforms existing methods, offering a more flexible and comprehensive framework for analyzing complex networks.
