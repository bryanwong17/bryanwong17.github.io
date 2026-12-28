---
title: "Towards Classifying Histopathological Microscope Images as Time Series Data"
short: "Microscope images as time series"
date: 2025-01-02
authors: "Sungrae Hong, Hyeongmin Park, Young Sin Ko, Sol Lee, Bryan Wong, and Mun Yong Yi"
venue: "IEEE ISBI 2025"
summary: "We treat the microscope images of each case as a time series, so one model can handle any number of images."
paperurl: https://doi.org/10.1109/ISBI60581.2025.10981309
scholar: QIV2ME_5wuYC # Google Scholar article id, for the citation count
links:
  - name: Poster
    url: /assets/pdf/ISBI_2025_Timeseries_MIL.pdf
figure: pub_timeseriesmil_thumb
figure_width: 1481
figure_height: 533
figure_alt: "Overview of the time series method"
bibtex: |
  @inproceedings{hong2025timeseriesmil,
    title={Towards Classifying Histopathological Microscope Images as Time Series Data},
    author={Hong, Sungrae and Park, Hyeongmin and Ko, Young Sin and Lee, Sol and Wong, Bryan and Yi, Mun Yong},
    booktitle={IEEE International Symposium on Biomedical Imaging},
    year={2025}
  }
---

As the frontline data for cancer diagnosis, microscopic pathology images are fundamental for providing patients with rapid and accurate treatment. However, despite their practical value, the deep learning community has largely overlooked their usage. This paper proposes a novel approach to classifying microscopy images as time series data, addressing the unique challenges posed by their manual acquisition and weakly labeled nature. The proposed method fits image sequences of varying lengths to a fixed-length target by leveraging Dynamic Time-series Warping (DTW). Attention-based pooling is employed to predict the class of the case simultaneously. We demonstrate the effectiveness of our approach by comparing performance with various baselines and showcasing the benefits of using various inference strategies in achieving stable and reliable results. Ablation studies further validate the contribution of each component. Our approach contributes to medical image analysis by not only embracing microscopic images but also lifting them to a trustworthy level of performance.
