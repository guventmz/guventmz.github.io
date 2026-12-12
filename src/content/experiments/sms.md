---
order: 1
title: Turkish SMS filter
summary: A Turkish BERT distilled to 3 MB for an iOS message filter. F1 went from 61.9% to 97.4%.
more: Fine-tuned a Turkish BERT on 600 messages I labelled, with folds grouped by sender so templates can't leak. F1 went from 61.9% to 97.4%. Then I distilled it into a 3 MB model that runs in an iOS message filter, checked to give the same answer as Python on every message.
figure: distill
stack: [PyTorch, Transformers, scikit-learn, Swift]
year: "2026"
status: On my phone daily
---
