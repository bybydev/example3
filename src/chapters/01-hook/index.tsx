import React from "react";
import { AlertTriangle, CheckCircle2, Cpu, Database, Layers, RefreshCw } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { CodePanel } from "../../ui/diagrams";
import { clipRange, cueFrame, pulse, sceneWindow, springAt } from "../../ui/motion";
import { Card, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { ContextStrip } from "../../ui/ContextStrip";
import type { StripSegment } from "../../ui/ContextStrip";

/**
 * Chapter 01 — Hook (`01-hook`, paragraph 1)
 * Full-canvas opening beat (no SectionTitle). Keeps frame 0 alive (`fadeInFrames: 0`),
 * zero `whoosh`/`swish` SFX at start or end (Brand Sting boundary), and `{ keepAtEnd: true }`.
 */
export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  // Verified Whisper cueFrame anchors in P01
  const booksCue = cueFrame(clip, "books", 140, chapter.startFrame);
  const loopCue = cueFrame(clip, "looping", 256, chapter.startFrame);
  const pauseCue = cueFrame(clip, "pauses", 344, chapter.startFrame);
  const forgetCue = cueFrame(clip, "forgets", 499, chapter.startFrame);
  const summarizeCue = cueFrame(clip, "summarize", 660, chapter.startFrame);
  const hierarchyCue = cueFrame(clip, "hierarchy", 795, chapter.startFrame);

  // Calm opening at frame 0 + hold calmly under Brand Sting wipe-in
  const win = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  // Smooth spring progressions
  const fillP = springAt(frame, fps, booksCue, { damping: 22, stiffness: 90 });
  const loopP = springAt(frame, fps, loopCue, { damping: 16, stiffness: 150 });
  const pauseP = springAt(frame, fps, pauseCue, { damping: 18, stiffness: 130 });
  const splitP = springAt(frame, fps, forgetCue, { damping: 18, stiffness: 140 });
  const mythP = springAt(frame, fps, summarizeCue, { damping: 18, stiffness: 150 });
  const thesisP = springAt(frame, fps, hierarchyCue, { damping: 18, stiffness: 135 });

  // Strip evolves: starts empty-ish 18% -> grows to 42% on "books" -> compresses to 16% on "pauses"
  const rawToolWidth = interpolate(fillP, [0, 1], [6, 26]);
  const compactedToolWidth = interpolate(pauseP, [0, 1], [rawToolWidth, 5]);
  const rawConvWidth = interpolate(fillP, [0, 1], [6, 12]);
  const compactedConvWidth = interpolate(pauseP, [0, 1], [rawConvWidth, 7]);
  const usedPct = Math.round(
    10 + compactedConvWidth + compactedToolWidth
  );

  const segments: StripSegment[] = [
    { id: "sys", label: "SYS + TOOLS", sublabel: "10%", widthPct: 10, tone: "cyan", locked: true },
    {
      id: "chat",
      label: pauseP > 0.5 ? "SUMMARY" : "CHAT",
      sublabel: pauseP > 0.5 ? "7%" : `${Math.round(compactedConvWidth)}%`,
      widthPct: compactedConvWidth,
      tone: pauseP > 0.5 ? "emerald" : "cyan",
    },
    {
      id: "obs",
      label: pauseP > 0.5 ? "MASKED" : "TOOL LOGS + DIFFS",
      sublabel: `${Math.round(compactedToolWidth)}%`,
      widthPct: compactedToolWidth,
      tone: loopP > 0.4 && pauseP < 0.5 ? "rose" : pauseP > 0.5 ? "emerald" : "amber",
    },
    {
      id: "free",
      label: "UNUSED CAPACITY",
      sublabel: `${100 - usedPct}% FREE`,
      widthPct: Math.max(8, 100 - usedPct),
      tone: "neutral",
      dashed: true,
    },
  ];

  // Lower stage cross-fades cleanly across 3 visual sub-beats:
  // Sub-beat A (0 -> forgetCue): Coding agent terminal + compaction banner
  // Sub-beat B (forgetCue -> hierarchyCue): Split outcome cards (Sharp Focus vs Constraint Amnesia) + naive myth pill
  // Sub-beat C (hierarchyCue -> end): 3-pillar Memory Hierarchy thesis strip
  const terminalOpacity = interpolate(splitP, [0, 0.7], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outcomeOpacity =
    splitP *
    interpolate(thesisP, [0, 0.75], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Gentle vertical shift of the Context Strip so it starts vertically centered and glides smoothly to top row
  const stripLift = interpolate(Math.max(fillP * 0.5, loopP), [0, 1], [110, 0]);
  const spinnerDeg = frame * 8;
  const loopPulse = pulse(frame, loopCue, 32);

  return (
    <Stage chapterIndex="01" chapterTitle="Hook" tone="cyan">
      <Sfx name="glitch-short" from={loopCue} volume={0.3} />
      <Sfx name="click-subtle" from={pauseCue} volume={0.28} />
      <Sfx name="thud-low" from={forgetCue} volume={0.32} />
      <Sfx name="error-buzz" from={summarizeCue} durationInFrames={22} volume={0.24} />
      <Sfx name="chime-positive" from={hierarchyCue} durationInFrames={45} volume={0.28} />

      <SceneBeat window={win}>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 820,
          }}
        >
          {/* Top Signature Motif: Context Window Strip */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 40 + stripLift,
            }}
          >
            <ContextStrip
              segments={segments}
              headerLeft="AGENT CONTEXT WINDOW — 1,000,000 TOKEN CAPACITY"
              headerRight={
                pauseP > 0.5
                  ? `COMPACTED → ${usedPct}% ACTIVE`
                  : loopP > 0.3
                  ? `ONLY ${usedPct}% FULL · QUALITY DROPPING`
                  : `${usedPct}% UTILIZED`
              }
              headerRightTone={
                pauseP > 0.5 ? "emerald" : loopP > 0.3 ? "rose" : "cyan"
              }
              borderTone={
                pauseP > 0.5 ? "emerald" : loopP > 0.3 ? "rose" : "cyan"
              }
              height={112}
            />
          </div>

          {/* Sub-beat A: Coding Agent Terminal + Compaction Banner */}
          {terminalOpacity > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 140,
                right: 140,
                top: 230,
                opacity: terminalOpacity,
                transform: `translateY(${interpolate(fillP, [0, 1], [10, 0])}px)`,
              }}
            >
              <CodePanel
                title="coding-agent — session #42"
                badge={
                  pauseP > 0.2
                    ? "COMPACTING..."
                    : loopP > 0.2
                    ? "LOOP DETECTED"
                    : "TURN 18"
                }
                tone={pauseP > 0.2 ? "amber" : loopP > 0.2 ? "rose" : "cyan"}
                fontSize={21}
                lines={[
                  { text: "$ agent fix auth-middleware.ts --strict", tone: "cyan" },
                  { text: "  [turn 14] Fixed JWT expiry check in src/auth.ts:84", tone: "emerald" },
                  {
                    text:
                      loopP > 0.1
                        ? "  [turn 29] Re-applying JWT expiry check... (already fixed!)"
                        : "  [turn 18] Reading test suite output (14,200 tokens)...",
                    tone: loopP > 0.1 ? "rose" : "neutral",
                    highlight: loopP > 0.1,
                  },
                  {
                    text:
                      loopP > 0.35
                        ? "  [turn 31] Re-applying JWT expiry check... (looping)"
                        : "  [turn 19] Running integration checks...",
                    tone: loopP > 0.35 ? "rose" : "neutral",
                    highlight: loopP > 0.35,
                  },
                ]}
              />

              {/* Compaction Spinner Pill on "pauses" */}
              {pauseP > 0.01 ? (
                <div
                  style={{
                    marginTop: 26,
                    display: "flex",
                    justifyContent: "center",
                    opacity: pauseP,
                    transform: `scale(${interpolate(pauseP, [0, 1], [0.9, 1])})`,
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 14,
                      padding: "14px 28px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `2px solid ${TOKENS.colors.accentWarm}`,
                      boxShadow: `0 0 36px ${TOKENS.colors.accentWarmGlow}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    <RefreshCw
                      size={24}
                      color={TOKENS.colors.accentWarm}
                      style={{ transform: `rotate(${spinnerDeg}deg)` }}
                    />
                    <span>Compacting conversation history...</span>
                  </div>
                </div>
              ) : loopP > 0.2 ? (
                <div
                  style={{
                    marginTop: 22,
                    display: "flex",
                    justifyContent: "center",
                    opacity: loopP,
                  }}
                >
                  <Pill tone="rose" size="md">
                    <AlertTriangle
                      size={20}
                      style={{ opacity: 0.65 + 0.35 * Math.sin(loopPulse * Math.PI * 2) }}
                    />
                    <span>58% Window Still Free — Yet Accuracy Collapsed</span>
                  </Pill>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Sub-beat B: Split Outcome Cards + Naive Myth Callout */}
          {outcomeOpacity > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 40,
                right: 40,
                top: 235,
                opacity: outcomeOpacity,
                transform: `translateY(${interpolate(splitP, [0, 1], [24, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 36,
                }}
              >
                <Card tone="emerald" glow padding={34} style={{ height: 248, boxSizing: "border-box" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                    <CheckCircle2 size={34} color={TOKENS.colors.accentEmerald} />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 34,
                        fontWeight: 700,
                        color: TOKENS.colors.accentEmerald,
                      }}
                    >
                      Sharp Focus Restored
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 23,
                      lineHeight: 1.45,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    Stale logs cleared, active goals pinned cleanly, loop broken immediately.
                  </div>
                </Card>

                <Card tone="rose" glow padding={34} style={{ height: 248, boxSizing: "border-box" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                    <AlertTriangle size={34} color={TOKENS.colors.accentRose} />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 34,
                        fontWeight: 700,
                        color: TOKENS.colors.accentRose,
                      }}
                    >
                      Constraint Amnesia
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 23,
                      lineHeight: 1.45,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    Architecture rules silently dropped; agent invents broken workarounds.
                  </div>
                </Card>
              </div>

              {/* Naive Myth pill enters on "summarize" */}
              {mythP > 0.01 ? (
                <div
                  style={{
                    marginTop: 34,
                    display: "flex",
                    justifyContent: "center",
                    opacity: mythP,
                    transform: `translateY(${interpolate(mythP, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "16px 30px",
                      borderRadius: 18,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    <span style={{ color: TOKENS.colors.accentRose }}>MYTH:</span>
                    <span
                      style={{
                        textDecoration: "line-through",
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      &quot;Just summarize the chat when the window gets full&quot;
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Sub-beat C: 3-Pillar Memory Hierarchy Thesis Strip */}
          {thesisP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 235,
                opacity: thesisP,
                transform: `translateY(${interpolate(thesisP, [0, 1], [26, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 30,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 48,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Context Compaction Is a{" "}
                <span style={{ color: TOKENS.colors.accent }}>Memory Hierarchy</span>
              </div>

              <div
                style={{
                  width: "100%",
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 28,
                }}
              >
                {[
                  {
                    icon: <Cpu size={32} color={TOKENS.colors.accent} />,
                    tone: "cyan" as const,
                    title: "Attention Budget",
                    desc: "Fight context rot before accuracy silently collapses",
                  },
                  {
                    icon: <Layers size={32} color={TOKENS.colors.accentWarm} />,
                    tone: "amber" as const,
                    title: "KV-Cache Economics",
                    desc: "Protect warm prefixes for 10× cheaper, faster turns",
                  },
                  {
                    icon: <Database size={32} color={TOKENS.colors.accentEmerald} />,
                    tone: "emerald" as const,
                    title: "Durable State",
                    desc: "Preserve exact files, rules, and error signals across resets",
                  },
                ].map((item) => (
                  <Card
                    key={item.title}
                    tone={item.tone}
                    glow
                    padding={30}
                    style={{ height: 220, boxSizing: "border-box" }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                      {item.icon}
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 28,
                          fontWeight: 700,
                          color: TONE_STYLES[item.tone].main,
                        }}
                      >
                        {item.title}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 21,
                        lineHeight: 1.4,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      {item.desc}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
