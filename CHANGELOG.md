# Changelog

Format: [Keep a Changelog](https://keepachangelog.com). Versions follow SemVer.

## [Unreleased]

## [0.9.0] - 2026-12-27

### Changed
- The Instagram, TikTok and X entries say what these tools publish now: photos and carousels as well as videos, and on X a post with text only. Publishing works from the command line and through the local HTTP service, like the messages.
- The lead and the page description name photos next to videos.

## [0.8.0] - 2026-12-24

### Changed
- Facebook is now a network whose messages the tools read and answer. Its entry names the new command `facebook-automation` next to `facebook-publish`.
- The page description names Facebook among the networks with messages.

## [0.7.0] - 2026-12-24

### Changed
- YouTube is now a network whose comments the tools read and answer. Its entry names the new command `youtube-automation` next to the metadata and upload submodules.
- The page description names YouTube comments.

## [0.6.0] - 2026-12-24

### Changed
- Threads is now a network whose direct messages the tools read and answer. Its entry names both commands: `threads-automation` for messages, `threads-publish` for videos.
- The lead no longer lists the networks with messages: the list below it says what each tool does.

## [0.5.0] - 2026-12-24

### Changed
- TikTok joins LinkedIn, X, Instagram and Pinterest as a network whose direct messages the tools read and answer. Its entry names both commands: `tiktok-automation` for messages, `tiktok-publish` for videos.

## [0.4.0] - 2026-12-24

### Changed
- Pinterest joins LinkedIn, X and Instagram as a network whose direct messages the tools read and answer. Its entry names both commands: `pinterest-automation` for messages, `pinterest-publish` for Pins.

## [0.3.0] - 2026-12-24

### Changed
- Instagram joins LinkedIn and X as a network whose direct messages the tools read and answer. Its entry names both commands: `instagram-automation` for messages, `igpub` for posts.

### Security
- Next.js 16.5.3 instead of 16.4.3, which has published security advisories.

## [0.2.0] - 2026-12-24

### Added
- inbox-automation, the shared core of the message tools, is on the list.

### Changed
- The page says what the tools do now: they publish videos and, on LinkedIn and X, read and answer direct messages.
- The X entry names both of its commands: `x-automation` for messages, `x-publish` for posts.
- The README describes this site.

## [0.1.0] - 2026-12-22

### Added
- The page with the publishing tools and the link to the workspace (2026-10-31), then linkedin-automation (2026-12-22).
