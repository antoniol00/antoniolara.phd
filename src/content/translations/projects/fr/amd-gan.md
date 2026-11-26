---
summary: "Cadre WGAN-GP adaptatif par classe qui génère du trafic réseau synthétique configurable pour corriger le déséquilibre extrême des classes en détection d’intrusions."
tags: ["GAN", "NIDS", "Déséquilibre des classes", "TensorFlow"]
---

Chaque classe d’attaque dispose de son propre générateur, avec des configurations adaptatives pour les classes minoritaires (lots plus petits, davantage d’époques, régularisation plus forte). La qualité des données synthétiques est validée par des protocoles Train-Synthetic-Test-Real, et les détecteurs obtenus sont soumis à des tests de résistance face à du trafic adversarial. Validé sur CIC-IDS2017.
