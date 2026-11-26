---
title: "二进制代码风格溯源"
summary: "利用 Ghidra 伪代码与 GraphCodeBERT，对良性代码与恶意软件的编译后二进制文件进行作者溯源。"
tags: ["恶意软件溯源", "逆向工程", "Transformer"]
---

源文件在多个优化级别（O0–O3）下编译，使用无界面模式（headless）的 Ghidra 反编译，再由 GraphCodeBERT 编码以训练代码风格分类器。支持对新文件进行推理，并提供可解释性报告（混淆矩阵、置信度直方图、词元重要性）。
