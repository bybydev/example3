import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { CheckRow } from "../../ui/diagrams";
import { clipRange, cueFrame, sceneWindow, springAt } from "../../ui/motion";
import { OutroScene } from "../../ui/OutroScene";
import { SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

/**
 * Chapter 06 — The 4-Rule Playbook & Outro (`06-recap-outro`, paragraphs 14–15)
 * Beat 1 (P14): Dedicated Recap beat with centered SectionTitle tightly coupled to 4
 * progressive checklist rows (fixed layout wrapper that smoothly glides upward as rows enter —
 * zero jumping flex stacks, zero pre-dimmed spoilers).
 * Beat 2 (P15): Separate CTA-only `<OutroScene />` with `{ keepAtEnd: true }`.
 */
export const RecapOutroChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c14 = clips[0];
  const c15 = clips[1];

  const b14 = clipRange(c14, chapter.startFrame, 0, 786);
  const b15 = clipRange(c15, chapter.startFrame, b14.end, 359);

  // Beat 1 (P14) verified Whisper cues
  const r1Cue = cueFrame(c14, "freeze", 160, chapter.startFrame);
  const r2Cue = cueFrame(c14, "mask", 290, chapter.startFrame);
  const r3Cue = cueFrame(c14, "schema", 491, chapter.startFrame);
  const r4Cue = cueFrame(c14, "isolate", 584, chapter.startFrame);

  const win14 = sceneWindow(frame, b14.start, b14.end);

  const p1 = springAt(frame, fps, r1Cue);
  const p2 = springAt(frame, fps, r2Cue);
  const p3 = springAt(frame, fps, r3Cue);
  const p4 = springAt(frame, fps, r4Cue);

  // Smoothly center the stack as rows 1 -> 4 enter (no jumping justifyContent: "center")
  const visibleSum = p1 + p2 + p3 + p4;
  const stackOffsetY = interpolate(visibleSum, [0, 4], [210, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rules = [
    {
      p: p1,
      icon: "1",
      tone: "cyan" as const,
      label: "Freeze System Instructions & Tool Schemas",
      detail: "Keep your front prefix strictly immutable to protect ~90% KV-cache hits.",
      status: "10× CHEAPER",
    },
    {
      p: p2,
      icon: "2",
      tone: "emerald" as const,
      label: "Mask Stale Tool Outputs Before Summarizing",
      detail: "Clear bulky logs with path placeholders first — fast, reversible, zero drift.",
      status: "-84% BLOAT",
    },
    {
      p: p3,
      icon: "3",
      tone: "amber" as const,
      label: "Compact Into a Strict Schema + Disk Anchors",
      detail: "Merge newly evicted spans incrementally and reload project rules fresh from disk.",
      status: "ZERO AMNESIA",
    },
    {
      p: p4,
      icon: "4",
      tone: "cyan" as const,
      label: "Isolate Noisy Loops Inside Disposable Subagents",
      detail: "Run messy searches off-screen and return only crisp verified answers.",
      status: "LEAN MAIN WINDOW",
    },
  ];

  return (
    <Stage
      chapterIndex="06"
      chapterTitle="The 4-Rule Playbook & Outro"
      tone="emerald"
    >
      {/* Beat 1 SFX */}
      <Sfx name="pop-in" from={r1Cue} volume={0.28} />
      <Sfx name="pop-in" from={r2Cue} volume={0.28} />
      <Sfx name="pop-in" from={r3Cue} volume={0.28} />
      <Sfx name="chime-positive" from={r4Cue} durationInFrames={42} volume={0.28} />

      {/* ================= BEAT 1 (P14): The 4-Rule Context Playbook ================= */}
      <SceneBeat window={win14}>
        <div
          style={{
            width: 1360,
            margin: "0 auto",
            height: 760,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            transform: `translateY(${stackOffsetY}px)`,
          }}
        >
          <SectionTitle
            eyebrow="PRODUCTION AGENT CHECKLIST"
            title="The 4-Rule Context Playbook"
            tone="emerald"
            align="center"
            style={{ marginBottom: 34 }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {rules.map((rule) =>
              rule.p > 0.01 ? (
                <div
                  key={rule.icon}
                  style={{
                    opacity: rule.p,
                    transform: `translateY(${interpolate(rule.p, [0, 1], [20, 0])}px)`,
                  }}
                >
                  <CheckRow
                    icon={rule.icon}
                    label={rule.label}
                    detail={rule.detail}
                    status={rule.status}
                    tone={rule.tone}
                    active
                    style={{ padding: "20px 26px" }}
                  />
                </div>
              ) : null
            )}
          </div>
        </div>
      </SceneBeat>

      {/* ================= BEAT 2 (P15): Dedicated Spokio Studio Outro ================= */}
      <OutroScene
        clip={c15}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
        startFrame={b15.start}
        headline="Thanks for watching!"
        signoff="See you in the next one!"
      />
    </Stage>
  );
};
