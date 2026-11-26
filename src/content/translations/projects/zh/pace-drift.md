---
summary: "何时自适应：面向流式入侵检测的低成本、无监督协变量偏移触发器（Proactive Adaptation via Covariate-shift Estimation）。"
tags: ["概念漂移", "流式机器学习", "NIDS"]
---

基于对输入流量的重构误差监测，驱动双 Page-Hinkley 触发器，在带标签反馈暴露准确率下降之前即发出预警。在 CIC-IDS2018 与 UNSW-NB15 上，主动触发相比基于误差的被动自适应提升了持续 F1，每个样本的开销低于 0.5 毫秒。
