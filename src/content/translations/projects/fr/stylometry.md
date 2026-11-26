---
title: "Attribution par stylométrie des binaires"
summary: "Attribution d’auteur à partir de binaires compilés, pour du code bénin comme pour des logiciels malveillants, à l’aide du pseudocode Ghidra et de GraphCodeBERT."
tags: ["Attribution de malwares", "Rétro-ingénierie", "Transformers"]
---

Les fichiers sources sont compilés à plusieurs niveaux d’optimisation (O0–O3), décompilés avec Ghidra en mode headless et encodés avec GraphCodeBERT pour entraîner un classifieur de style. Inclut l’inférence sur de nouveaux fichiers et des rapports d’explicabilité (matrices de confusion, histogrammes de confiance, importance des tokens).
