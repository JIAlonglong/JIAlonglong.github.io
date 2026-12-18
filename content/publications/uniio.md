---
id: uniio
title: "UniIO: Unified Cross-Platform Inertial Odometry via Self-Supervised Motion Representation Learning"
authors: [Yuexin Mu, Jialong Liu, Zhaoyi Wang, Yufei Zhang, Changhao Chen]
venue: "arXiv"
venueType: preprint
year: 2026
month: December
status: preprint
isFirstAuthor: false
keywords: [Inertial Odometry, Self-Supervised Learning, Motion Representation Learning]
links:
  paper: https://arxiv.org/pdf/2612.15125
  arxiv: https://arxiv.org/abs/2612.15125
emoji: "🤖"
featuredImage: /images/uniio-overview.png
---

UniIO estimates motion across platforms with a single inertial odometry model. We pretrain an encoder to reconstruct masked segments of unlabeled IMU recordings, then fine-tune it with a shared head that predicts velocity and its uncertainty. Covariance intersection combines predictions from overlapping time windows. Across five public datasets, UniIO reduces average velocity error by 41.5% and absolute trajectory error by 31.4% on average compared with the strongest baseline on each dataset.
