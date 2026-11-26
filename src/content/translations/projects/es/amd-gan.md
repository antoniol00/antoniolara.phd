---
summary: "Framework WGAN-GP adaptativo por clase que genera tráfico de red sintético configurable para corregir el desbalanceo extremo de clases en la detección de intrusiones."
tags: ["GAN", "NIDS", "Desbalanceo de clases", "TensorFlow"]
---

Cada clase de ataque tiene su propio generador, con configuraciones adaptativas para las clases minoritarias (lotes más pequeños, más épocas y una regularización más fuerte). La calidad de los datos sintéticos se valida con protocolos Train-Synthetic-Test-Real, y los detectores resultantes se someten a pruebas de estrés con tráfico adversarial. Validado sobre CIC-IDS2017.
