export type Tool = {
  name: string;
  platform: string;
  cli: string;
  repo: string;
  summary: string;
};

const gh = (r: string) => `https://github.com/suenot/${r}`;

export const tools: Tool[] = [
  {
    name: "facebook-automation",
    platform: "Facebook",
    cli: "facebook-automation, facebook-publish",
    repo: gh("facebook-automation"),
    summary:
      "Reads and sends your Messenger messages, from the command line or a local HTTP service. Also publishes a video as a Reel on your profile.",
  },
  {
    name: "instagram-automation",
    platform: "Instagram",
    cli: "instagram-automation, igpub",
    repo: gh("instagram-automation"),
    summary:
      "Reads and sends your direct messages and publishes photos, carousels and videos, from the command line or a local HTTP service.",
  },
  {
    name: "tiktok-automation",
    platform: "TikTok",
    cli: "tiktok-automation, tiktok-publish",
    repo: gh("tiktok-automation"),
    summary:
      "Reads and sends your direct messages and publishes videos and photos through TikTok Studio, from the command line or a local HTTP service.",
  },
  {
    name: "pinterest-automation",
    platform: "Pinterest",
    cli: "pinterest-automation, pinterest-publish",
    repo: gh("pinterest-automation"),
    summary:
      "Reads and sends your direct messages, from the command line or a local HTTP service. Also publishes video Pins to a board you own.",
  },
  {
    name: "threads-automation",
    platform: "Threads",
    cli: "threads-automation, threads-publish",
    repo: gh("threads-automation"),
    summary:
      "Reads and sends your direct messages, from the command line or a local HTTP service. Also publishes a video with its caption.",
  },
  {
    name: "linkedin-automation",
    platform: "LinkedIn",
    cli: "linkedin-automation",
    repo: gh("linkedin-automation"),
    summary:
      "Reads your LinkedIn conversations and sends a message once per request, from the command line or a local HTTP service.",
  },
  {
    name: "x-automation",
    platform: "X",
    cli: "x-automation, x-publish",
    repo: gh("x-automation"),
    summary:
      "Reads and sends your direct messages and publishes posts with text, photos or a video, from the command line or a local HTTP service. Also reads the feed and search.",
  },
  {
    name: "youtube-automation",
    platform: "YouTube",
    cli: "youtube-automation, metadata + prepare",
    repo: gh("youtube-automation"),
    summary:
      "Reads the comments on your channel and publishes your replies, from the command line or a local HTTP service. Two submodules prepare titles, descriptions and subtitles, then upload through YouTube Studio.",
  },
  {
    name: "inbox-automation",
    platform: "Message services",
    cli: "library",
    repo: gh("inbox-automation"),
    summary:
      "The shared core of the message tools: sign-in window, one-time sends and one local HTTP API. Add a network by writing the part that drives its page.",
  },
  {
    name: "metadata-automation",
    platform: "All platforms",
    cli: "metadata-automation",
    repo: gh("metadata-automation"),
    summary:
      "Deterministic per-platform metadata drafts from one editorial JSON brief. No AI calls, no publishing.",
  },
];
