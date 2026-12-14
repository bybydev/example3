# YouTube Publish Metadata

## Recommended Title
**AI Context Compaction Explained: Context Rot, Observation Masking & the KV-Cache Trap**

### Alternative A/B Title Ideas
- Why 1M-Token AI Agents Still Fail (Context Compaction Explained)
- Stop Summarizing Your Context: How Production AI Agents Actually Compact Memory
- AI Context Compaction Explained: Cutting Agent Token Costs by 84% Without Amnesia

---

## Thumbnails (`src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)
- **Primary (`Thumbnail` → `out/thumbnail.png`):** Signature 2-column channel layout — giant 3-line `"CONTEXT COMPACTION EXPLAINED"` title keywords + Claude/OpenAI/Gemini badges on the left, paired with a bespoke SVG Context Compaction Funnel compressing an 84%-noise bloated strip into a lean `PREFIX · SCHEMA · DISK` strip (`-84% TOKENS`, `10× CHEAPER`) on the right.
- **Variant B (`ThumbnailB` → `out/thumbnail-b.png`):** Myth-busting clash (`STOP SUMMARIZING YOUR CONTEXT`) over a Rose vs. Emerald architectural split (`NAIVE SUMMARY · 10× COST` vs. `MASK + ANCHOR · -84% TOK · +39% ACCURACY`).
- **Variant C (`ThumbnailC` → `out/thumbnail-c.png`):** Curiosity-gap paradox (`WHY 1M TOKENS STILL FAILS`) paired with a Context Rot decay curve vs. sawtooth compaction recovery chart + `84% AGENT CONTEXT IS RAW LOGS` stat callout.
- **Safe zone:** Bottom-right YouTube duration badge (`x: 1030..1280, y: 610..720`) is completely unobstructed on all 3 variants.

---

## Description (Copy-Paste Ready)

```text
Modern AI models advertise 200K to 1M+ token context windows—yet halfway through a tough coding session, your agent starts looping on bugs it already fixed, pauses to "compact conversation," and either recovers sharply or silently forgets your architecture rules.

In this deep dive, we unpack what production context compaction actually does under the hood—and why naive chat summarization often backfires. You'll learn how context rot degrades accuracy well before overflow, why simple observation masking often beats LLM summarization, how structured anchored schemas and provider-native APIs (Anthropic, OpenAI, Google ADK) work, and how to avoid shattering your KV-cache prefix.

Chapters:
00:00 Hook
00:32 Why Giant Context Windows Still Rot
01:59 The Compaction Ladder
04:04 The Hidden Trap: Compaction vs. the KV Cache
05:26 Beyond Compaction: Disk Anchors & Subagents
06:19 The 4-Rule Playbook & Outro

Key Takeaways:
• Context rot is a soft failure well before token overflow—and ~84% of coding-agent context is raw environment/tool output.
• Climb the 3-rung compaction ladder: (1) reversible observation masking first, (2) structured anchored summarization next, (3) provider-native / non-destructive compaction APIs.
• Keep system prompts and tool schemas frozen and append turns untouched between threshold compaction bursts so you protect ~90% KV-cache hits (up to 10× cheaper input tokens).
• Pair compaction with disk-backed rule anchors (like CLAUDE.md + scratch file pointers) and disposable subagents so noisy loops never bloat your main thread.

Sources & Further Reading:
• Anthropic Engineering — Effective Context Engineering for AI Agents: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
• Anthropic Docs — Context Editing & Compaction on the Claude Developer Platform: https://docs.anthropic.com/en/docs/build-with-claude/context-editing
• Chroma Research — Context Rot: How Increasing Input Tokens Impacts LLM Performance: https://research.trychroma.com/context-rot
• JetBrains Research & TUM — The Complexity Trap: Simple Observation Masking Is as Efficient as LLM Summarization (NeurIPS 2025 DL4Code): https://arxiv.org/abs/2508.21433
• Manus Engineering — Context Engineering for AI Agents: Lessons from Building Manus: https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus
• OpenAI Docs — Responses API Compaction (/v1/responses/compact): https://platform.openai.com/docs/guides/compaction
• Factory.ai — Evaluating Context Compression for AI Agents: https://factory.ai/news/evaluating-compression
• Google ADK Docs — Context Compaction (EventsCompactionConfig): https://google.github.io/adk-docs/context/compaction/

#AIAgents #ContextEngineering #LLM #ClaudeCode #SoftwareEngineering
```

---

## Tags (Copy-Paste Comma-Separated — 338 chars, under 500 limit)

```text
ai context compaction,context engineering,context rot,ai agents,coding agents,observation masking,kv cache,prompt caching,llm memory,claude code compact,openai responses compact,anthropic context editing,google adk compaction,subagents,agent architecture,token optimization,llm engineering,manus ai,jetbrains complexity trap,spokio studio
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Copied verbatim from `content/youtube-chapters.txt` starting at `00:00`
- **Pinned Comment Idea:**
  > What is the funniest or most painful "agent amnesia" bug you've hit right after a context compaction? Drop it below — and let us know whether you rely more on `/compact`, disk rules like `CLAUDE.md`, or subagents!
- **End Screen:** Right-side 2-card YouTube end-screen zone is completely clean in Chapter 06 (`<OutroScene />`).
