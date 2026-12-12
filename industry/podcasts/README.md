# Podcasts

Audio overviews of external articles and papers, in Hebrew, as a two-host discussion. Each episode
walks through one source in order and explains its jargon for developers new to agents.

They exist because reading a 40-minute white paper twice is worse than listening to a 25-minute
argument about it once — and because a discussion names what the author assumes you already know.

| Episode | Source | Date | Length | Files |
|---|---|---|---|---|
| Building Persistent Agents | [LangChain](https://www.langchain.com/blog/building-persistent-agents) | 2026-12-12 | 29:51 | [audio](2026-12-12-building-persistent-agents-he.mp3) · [transcript](2026-12-12-building-persistent-agents-he.md) |
| Building Always-On Agents | [Anthropic](https://claude.com/resources/articles/building-always-on-agents) | 2026-12-12 | 20:50 | [audio](2026-12-12-building-always-on-agents-he.mp3) · [transcript](2026-12-12-building-always-on-agents-he.md) |
| openJiuwen: Beyond Static Harnesses | [arXiv 2608.27969](https://arxiv.org/abs/2608.27969v2) | 2026-12-12 | 25:24 | [audio](2026-12-12-openjiuwen-paper-he.mp3) · [transcript](2026-12-12-openjiuwen-paper-he.md) |

## Format

Two hosts, Dana and Yossi, alternating. Not a verbatim read-out: the article is restructured as
question and answer, with each technical term explained where it first appears. Coverage follows the
source's own section order so a listener can map the episode back to the document.

Known limitations, stated plainly:

- The hosts never overlap; it is a clean alternation, not a studio conversation.
- Diagrams and tables are described in words, not shown.
- Hebrew speech renders embedded English terms (harness, sandbox, trace) unevenly.
- The transcripts are the scripts the audio was generated from, so they match the audio word for
  word — but they paraphrase the source rather than quoting it.

## How they are made

A script in the form `speaker: text`, one paragraph per line, is rendered segment by segment with
`edge-tts` (voices `he-IL-HilaNeural` and `he-IL-AvriNeural`) and joined with `ffmpeg`. The build
script and the working copies live outside this repository; what is committed here is the result.

Rebuilding a single line costs about a second, which is why the segments are kept separately during
production rather than regenerating a whole episode for one corrected sentence.
