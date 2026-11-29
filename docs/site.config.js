export const site = {
  method: "DisproofRUA writes and runs its own control programs during each episode. It grounds every step in camera images and measured robot feedback, checks motions before executing them, and changes course when an action doesn’t go as planned, all within the benchmark’s native step budget.",
  status: "Local pilot on the RoboDojo Sim Agent Track, in simulation. Official evaluation pending.",
  previewAuthors: ["Ziyue Wang", "Liyi Zhou"],
  previewCitation: null,
  codeUrl: null,
  datasetUrl: "https://huggingface.co/datasets/DisproofAILab/disproofrua-robodojo-pilot",
  // Pinned to a dataset commit so the videos cannot change under the site.
  // Paths relative to this URL: <episode-id>/<camera>.mp4.
  datasetMediaBase: "https://huggingface.co/datasets/DisproofAILab/disproofrua-robodojo-pilot/resolve/7fe2db5a178c4058a6f2ee898694b1f786df5a03/robodojo-sim-agent-rgb-pilot-2026-11-29",
  protocolUrl: "https://robodojo-benchmark.com/leaderboard/protocol?lang=en",
  demo: {
    episodeId: "fold_clothes-003",
    image: "./assets/fold-clothes.jpg",
    clip: "./assets/fold-clothes.mp4",
    alt: "Two robot grippers fold an orange shirt on a simulation workbench",
  },
};
