---
summary: "生成式蜜罐：将微调后的大语言模型与 OpenCanary 和 FastAPI 服务相结合，提供自适应、逼真的 Web 与 API 交互。"
tags: ["蜜罐", "大语言模型", "网络欺骗", "FastAPI", "Docker"]
---

GenPot 不再返回静态的诱饵响应，而是利用微调后的语言模型实时为攻击请求生成可信的应答，在记录攻击行为的同时持续牵制攻击方。项目以 Docker 镜像形式发布，隶属于 CiberIA 研究计划（INCIBE，项目编号 C079/23）。
