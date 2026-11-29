# DisproofRUA

[DisproofRUA](https://disproof.ai/disproofrua/) is a robot-use agent from Disproof AI Lab. This repository serves the project website, the RoboDojo Sim Agent Track pilot results, and the rollout viewer.

GitHub Pages publishes `main` from `/docs`. The gallery reads `docs/data/pilot.json`. Video URLs in `docs/site.config.js` point to the pinned public pilot dataset.

## Local preview

Run `python3 tools/preview.py --static-only`, then open <http://127.0.0.1:4173/disproofrua/>. To use local camera recordings, supply `--checkpoint /path/to/native-checkpoints`. The checkpoint exporter is `tools/checkpoint.py`.
