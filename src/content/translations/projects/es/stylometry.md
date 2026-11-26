---
title: "Atribución por estilometría de binarios"
summary: "Atribución de autoría a partir de binarios compilados, tanto de código benigno como de malware, usando pseudocódigo de Ghidra y GraphCodeBERT."
tags: ["Atribución de malware", "Ingeniería inversa", "Transformers"]
---

Los ficheros fuente se compilan con varios niveles de optimización (O0–O3), se descompilan con Ghidra en modo headless y se codifican con GraphCodeBERT para entrenar un clasificador de estilo. Incluye inferencia sobre nuevos ficheros e informes de explicabilidad (matrices de confusión, histogramas de confianza, importancia de los tokens).
