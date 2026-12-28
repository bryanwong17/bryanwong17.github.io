---
title: "A Predicted-Loss Based Active Learning Approach for Robust Cancer Pathology Image Analysis in the Workplace"
short: "Predicted-loss active learning"
date: 2024-01-02
authors: "Mujin Kim, Willmer Rafell Quiñones Robles, Young Sin Ko, Bryan Wong, Sol Lee, and Mun Yong Yi"
venue: "BMC Medical Imaging 2024"
summary: "We use predicted loss to choose the most informative images to label while filtering out noisy ones."
paperurl: https://link.springer.com/article/10.1186/s12880-023-01170-8
scholar: 9yKSN-GCB0IC # Google Scholar article id, for the citation count
figure: pub_predictedlossal_thumb
figure_width: 1479
figure_height: 1060
figure_alt: "Overview of the active learning method"
bibtex: |
  @article{kim2024predictedloss,
    title={A Predicted-Loss Based Active Learning Approach for Robust Cancer Pathology Image Analysis in the Workplace},
    author={Kim, Mujin and Quinones Robles, Willmer Rafell and Ko, Young Sin and Wong, Bryan and Lee, Sol and Yi, Mun Yong},
    journal={BMC Medical Imaging},
    year={2024},
    volume={24},
    number={1},
    pages={5}
  }
---

**Background.** Convolutional neural network-based image processing research is actively being conducted for pathology image analysis. As a convolutional neural network model requires a large amount of image data for training, active learning (AL) has been developed to produce efficient learning with a small amount of training data. However, existing studies have not specifically considered the characteristics of pathological data collected from the workplace. For various reasons, noisy patches can be selected instead of clean patches during AL, thereby reducing its efficiency. This study proposes an effective AL method for cancer pathology that works robustly on noisy datasets.

**Methods.** Our proposed method to develop a robust AL approach for noisy histopathology datasets consists of the following three steps: 1) training a loss prediction module, 2) collecting predicted loss values, and 3) sampling data for labeling. This proposed method calculates the amount of information in unlabeled data as predicted loss values and removes noisy data based on predicted loss values to reduce the rate at which noisy data are selected from the unlabeled dataset. We identified a suitable threshold for optimizing the efficiency of AL through sensitivity analysis.

**Results.** We compared the results obtained with the identified threshold with those of existing representative AL methods. In the final iteration, the proposed method achieved a performance of 91.7% on the noisy dataset and 92.4% on the clean dataset, resulting in a performance reduction of less than 1%. Concomitantly, the noise selection ratio averaged only 2.93% on each iteration.

**Conclusions.** The proposed AL method showed robust performance on datasets containing noisy data by avoiding data selection in predictive loss intervals where noisy data are likely to be distributed. The proposed method contributes to medical image analysis by screening data and producing a robust and effective classification model tailored for cancer pathology image processing in the workplace.
