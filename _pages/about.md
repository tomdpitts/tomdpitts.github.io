---
layout: about
title: about
permalink: /
# subtitle:

profile:
  align: right
  image: tom.JPG
  image_circular: false # crops the image to make it circular
  # more_info: >
  # <p>555 your office number</p>
  # <p>123 your address street</p>
  # <p>Your City, State 12345</p>

selected_papers: false # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page

announcements:
  enabled: true # includes a list of news items
  scrollable: false # adds a vertical scroll bar if there are more than 3 news items
  limit: # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

I'm a machine learning researcher working on geospatial AI: world models and weakly supervised learning for remote sensing data. My current work focuses on two linked problems: perceiving land systems from aerial and satellite imagery with minimal supervision (e.g. [box-supervised tree crown instance segmentation](https://arxiv.org/abs/2609.26549)), and modelling their dynamics under weather and climate (e.g. an [invertible world model of rangeland response to rainfall and evaporative demand](https://arxiv.org/abs/2610.03744)). The applications are in ecology, carbon accounting and agriculture.

At the Data Science Institute, University of Technology Sydney (UTS), I'm an AI researcher with an appointment as Industry/Professional Fellow, working in research groups with Dr Bin Liang (UTS) and Prof. Zhiyong Wang (University of Sydney). Before moving into research I worked at Sydney-based AI company [Lumachain](https://lumachain.io), first as a software engineer building global tracking and data-driven systems, then as Chief Product Officer, responsible for the full product portfolio. That included Lumachain's core product: an end-to-end computer vision platform for the production plants of global blue-chip food and beverage companies. I hold a Bachelor's degree in Mathematics and Philosophy from King's College London (First-class Honours).

[CV (PDF)](/assets/pdf/Thomas_Pitts_CV.pdf)

## news

- 12/2026 - dataset [EMOS-19: Eastern Mediterranean Oil Slicks in SAR](https://doi.org/10.5281/zenodo.25792428) released on Zenodo and [Hugging Face](https://huggingface.co/datasets/tomdpitts/emos-19): pixel-level oil-slick masks for 3,655 Sentinel-1 patches
- 12/2026 - [Black-Scholes for the Land](https://arxiv.org/abs/2610.03744) accepted for oral presentation at the AAAI 2027 AgriAI Workshop
- 09/2026 - preprint [LACE: box-supervised tree crown instance segmentation](https://arxiv.org/abs/2609.26549) available on arXiv
- 06/2026 - honorary appointment as Industry/Professional Fellow at the University of Technology Sydney (Data Science Institute)
- 04/2026 - completed Stanford module XCS236 - Deep Generative Models
- 03/2026 - contribution merged into PyTorch core: GPU QR decomposition (`torch.linalg.qr`) for Apple silicon, including the Metal kernel ([PR #172536](https://github.com/pytorch/pytorch/pull/172536))
- 01/2026 - survey preprint [Large Language Models for Time Series Anomaly Detection](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6033215) available on SSRN
- 01/2026 - NVIDIA-Certified Associate: AI Infrastructure and Operations
- 12/2025 - Session Chair, [17th Asian Conference on Machine Learning (ACML 2025)](https://www.acml-conf.org/2025/), Taipei

## research interests

- Computer vision & remote sensing: weakly-supervised instance segmentation; vision foundation models and ViTs; multispectral, hyperspectral & SAR imagery
- World models & dynamical systems: generative and transition-density models; counterfactuals and sensitivity analysis; time series; land surface models and digital twins
- Applications: ecology, climate & carbon accounting, agriculture
- Also: neuro-inspired AI, including spiking neural networks and noisy dynamical systems

## papers

{% include selected_papers.liquid %}

## service

- Session Chair, 17th Asian Conference on Machine Learning (ACML 2025)
- Reviewer, AAAI 2027 Workshop on AI in Agriculture (AgriAI)
