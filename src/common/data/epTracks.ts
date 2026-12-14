export type Track = {
  id: number;
  title: string;
  audioPreview: string;
};

export const previewLengthSeconds = 30;

const waitingAgain = { id: 1, title: "Waiting Again", audioPreview: "/audio/waiting-again.mp3" };
const middleDistanceBaby = { id: 2, title: "Middle Distance Baby", audioPreview: "/audio/middle-distance-baby.mp3" };

export const release = {
  title: "Quick Hitters",
  artwork: "/QuickHitters.webp",
  published: "May 2025",
  tracks: [
    waitingAgain,
    middleDistanceBaby,
    { id: 3, title: "Spin", audioPreview: "/audio/spin.mp3" },
    { id: 4, title: "Avaline", audioPreview: "/audio/avaline.mp3" },
    { id: 5, title: "Zynnie", audioPreview: "/audio/zynnie.mp3" },
  ] satisfies Track[],
};

export const pressTracks: Track[] = [
  { id: 6, title: "Gotta Be Taken", audioPreview: "/audio/gotta-be-taken.mp3" },
  waitingAgain,
  middleDistanceBaby,
];
