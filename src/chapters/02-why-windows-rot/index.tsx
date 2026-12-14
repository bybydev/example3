import React from "react";
import { AlertOctagon, Search, ShieldAlert } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgPathDraw } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import { EquationBlock } from "../../ui/math";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { AnimatedNumber, Card, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { ContextStrip } from "../../ui/ContextStrip";

/**
 * Chapter 02 — Why Giant Context Windows Still Rot (`02-why-windows-rot`, paragraphs 2–4)
 * No `whoosh` at start (follows Brand Sting). `{ keepAtEnd: true }` on Beat 3 (P04).
 */
export const WhyWindowsRotChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c2 = clips[0];
  const c3 = clips[1];
  const c4 = clips[2];

  const b2 = clipRange(c2, chapter.startFrame, 0, 856);
  const b3 = clipRange(c3, chapter.startFrame, b2.end, 878);
  const b4 = clipRange(c4, chapter.startFrame, b3.end, 844);

  // Beat 1 (P02) cues
  const ceilingCue = cueFrame(c2, "ceiling", 170, chapter.startFrame);
  const sneakierCue = cueFrame(c2, "sneakier", 345, chapter.startFrame);
  const frontierCue = cueFrame(c2, "frontier", 415, chapter.startFrame);
  const degradeCue = cueFrame(c2, "degrade", 543, chapter.startFrame);
  const confidentCue = cueFrame(c2, "confident", 718, chapter.startFrame);

  // Beat 2 (P03) cues
  const haystackCue = cueFrame(c3, "haystack", 108, chapter.startFrame);
  const keywordsCue = cueFrame(c3, "keywords", 226, chapter.startFrame);
  const easyCue = cueFrame(c3, "easy", 372, chapter.startFrame);
  const distractorsCue = cueFrame(c3, "distractors", 504, chapter.startFrame);
  const explodeCue = cueFrame(c3, "explode", 667, chapter.startFrame);
  const budgetCue = cueFrame(c3, "budget", 768, chapter.startFrame);

  // Beat 3 (P04) cues
  const horizontalCue = cueFrame(c4, "horizontal", 211, chapter.startFrame);
  const jetbrainsCue = cueFrame(c4, "JetBrains", 291, chapter.startFrame);
  const feedbackCue = cueFrame(c4, "feedback", 468, chapter.startFrame);
  const terminalCue = cueFrame(c4, "terminal", 544, chapter.startFrame);
  const reasoningCue = cueFrame(c4, "reasoning", 711, chapter.startFrame);

  const win2 = sceneWindow(frame, b2.start, b2.end);
  const win3 = sceneWindow(frame, b3.start, b3.end);
  const win4 = sceneWindow(frame, b4.start, b4.end, { keepAtEnd: true });

  // Beat 1 (P02) springs
  const wallP = springAt(frame, fps, ceilingCue);
  const rotShiftP = springAt(frame, fps, sneakierCue, { damping: 20, stiffness: 110 });
  const chipsP = springAt(frame, fps, frontierCue);
  const curveProg = progressBetween(frame, degradeCue, degradeCue + 65);
  const softP = springAt(frame, fps, confidentCue);

  // Beat 2 (P03) springs
  const needleLockP = springAt(frame, fps, haystackCue);
  const exactP = springAt(frame, fps, keywordsCue);
  const easyP = springAt(frame, fps, easyCue);
  const decoyP = springAt(frame, fps, distractorsCue, { damping: 18, stiffness: 120 });
  const matrixP = springAt(frame, fps, explodeCue, { damping: 18, stiffness: 120 });
  const budgetP = springAt(frame, fps, budgetCue, { damping: 18, stiffness: 130 });

  // Beat 3 (P04) springs
  const stripP = springAt(frame, fps, horizontalCue);
  const jbP = springAt(frame, fps, jetbrainsCue);
  const surge1P = springAt(frame, fps, feedbackCue, { damping: 22, stiffness: 90 });
  const surge2P = springAt(frame, fps, terminalCue, { damping: 20, stiffness: 95 });
  const sliceP = springAt(frame, fps, reasoningCue);

  const obsPct =
    18 +
    interpolate(surge1P, [0, 1], [0, 32]) +
    interpolate(surge2P, [0, 1], [0, 34]); // climbs 18% -> 50% -> 84%
  const reasonPct = Math.max(16, 100 - obsPct);

  return (
    <Stage
      chapterIndex="02"
      chapterTitle="Why Giant Context Windows Still Rot"
      tone="rose"
    >
      {/* Beat 1 SFX (no whoosh at start — follows Brand Sting) */}
      <Sfx name="error-buzz" from={ceilingCue} durationInFrames={26} volume={0.28} />
      <Sfx name="slide" from={sneakierCue} durationInFrames={28} volume={0.22} />
      <Sfx name="pop-in" from={frontierCue} volume={0.28} />
      <Sfx name="scale-down" from={degradeCue} durationInFrames={42} volume={0.26} />
      <Sfx name="marker-draw" from={confidentCue} volume={0.28} />

      {/* Beat 2 SFX */}
      <Sfx name="ping-radar" from={keywordsCue} durationInFrames={36} volume={0.25} />
      <Sfx name="tape-stop" from={distractorsCue} durationInFrames={26} volume={0.24} />
      <Sfx name="pop-in" from={explodeCue} volume={0.3} />
      <Sfx name="scale-down" from={budgetCue} durationInFrames={36} volume={0.26} />

      {/* Beat 3 SFX */}
      <Sfx name="slide" from={horizontalCue} durationInFrames={28} volume={0.24} />
      <Sfx name="pop-in" from={jetbrainsCue} volume={0.26} />
      <Sfx name="data-blip" from={terminalCue} durationInFrames={28} volume={0.3} />
      <Sfx name="thud-low" from={reasoningCue} volume={0.3} />

      {/* ================= BEAT 1 (P02): Overflow vs. Context Rot ================= */}
      <SceneBeat window={win2}>
        <div style={{ position: "relative", width: "100%", height: 840 }}>
          {/* Subject 1: Context Overflow card starts centered, glides top-left on "sneakier" */}
          <div
            style={{
              position: "absolute",
              left: interpolate(rotShiftP, [0, 1], [370, 0]),
              top: interpolate(rotShiftP, [0, 1], [230, 56]),
              width: interpolate(rotShiftP, [0, 1], [1020, 480]),
            }}
          >
            <Card
              tone={wallP > 0.2 ? "rose" : "neutral"}
              glow={wallP > 0.2}
              padding={rotShiftP > 0.5 ? 24 : 36}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                <AlertOctagon size={32} color={TOKENS.colors.accentRose} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: rotShiftP > 0.5 ? 28 : 38,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Context Overflow
                </span>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: rotShiftP > 0.5 ? 16 : 21,
                  color: TOKENS.colors.accentRose,
                  marginBottom: 14,
                }}
              >
                HARD CEILING · HTTP 400
              </div>
              {/* Token bar hitting hard red wall */}
              <div
                style={{
                  height: 28,
                  borderRadius: 10,
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: `1.5px solid ${TOKENS.colors.border}`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${interpolate(wallP, [0, 1], [68, 100])}%`,
                    height: "100%",
                    backgroundColor: TOKENS.colors.accentRose,
                    boxShadow: `0 0 24px ${TOKENS.colors.accentRoseGlow}`,
                  }}
                />
              </div>
              {wallP > 0.1 ? (
                <div
                  style={{
                    marginTop: 14,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: rotShiftP > 0.5 ? 15 : 19,
                    color: TOKENS.colors.textSecondary,
                    opacity: wallP,
                  }}
                >
                  &quot;max_context_tokens exceeded — request rejected&quot;
                </div>
              ) : null}
            </Card>
          </div>

          {/* Subject 2: Chroma Context Rot Study Chart enters on "sneakier" */}
          {rotShiftP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 520,
                right: 0,
                top: 56,
                height: 720,
                opacity: rotShiftP,
                transform: `translateX(${interpolate(rotShiftP, [0, 1], [40, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    CHROMA RESEARCH · CONTEXT ROT STUDY
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 38,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    18 Frontier Models Degrade Early
                  </div>
                </div>
              </div>

              {/* Lab BrandChips enter on "frontier" */}
              {chipsP > 0.01 ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    opacity: chipsP,
                    transform: `translateY(${interpolate(chipsP, [0, 1], [12, 0])}px)`,
                  }}
                >
                  <BrandChip name="anthropic" size={22} tone="cyan" />
                  <BrandChip name="openai" size={22} tone="emerald" />
                  <BrandChip name="gemini" size={22} tone="amber" />
                  <BrandChip name="qwen" size={22} tone="rose" />
                </div>
              ) : (
                <div style={{ height: 42 }} />
              )}

              {/* Accuracy vs Input Length SVG Chart */}
              <div
                style={{
                  position: "relative",
                  width: 1240,
                  height: 460,
                  borderRadius: 22,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TOKENS.colors.border}`,
                  padding: 20,
                  boxSizing: "border-box",
                }}
              >
                <svg width={1200} height={420} viewBox="0 0 1200 420">
                  {/* Horizontal gridlines */}
                  {[60, 140, 220, 300, 360].map((y, idx) => (
                    <g key={y}>
                      <line
                        x1={90}
                        y1={y}
                        x2={1130}
                        y2={y}
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth={1.5}
                      />
                      <text
                        x={72}
                        y={y + 6}
                        textAnchor="end"
                        fill={TOKENS.colors.textMuted}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={16}
                      >
                        {`${100 - idx * 25}%`}
                      </text>
                    </g>
                  ))}

                  {/* Shaded Context Rot Danger Zone */}
                  <rect
                    x={350}
                    y={60}
                    width={660}
                    height={300}
                    fill="rgba(251, 113, 133, 0.08)"
                    opacity={curveProg}
                  />

                  {/* Max Window Hard Limit Vertical Line */}
                  <line
                    x1={1080}
                    y1={46}
                    x2={1080}
                    y2={360}
                    stroke={TOKENS.colors.accentRose}
                    strokeWidth={2.5}
                    strokeDasharray="8 6"
                  />
                  <text
                    x={1080}
                    y={34}
                    textAnchor="middle"
                    fill={TOKENS.colors.accentRose}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={15}
                    fontWeight={800}
                  >
                    MAX LIMIT
                  </text>

                  {/* Ideal flat expectation line */}
                  <line
                    x1={90}
                    y1={76}
                    x2={1080}
                    y2={76}
                    stroke="rgba(56, 189, 248, 0.35)"
                    strokeWidth={2}
                    strokeDasharray="6 6"
                  />
                  <text
                    x={110}
                    y={64}
                    fill={TOKENS.colors.accent}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={14}
                    fontWeight={700}
                  >
                    ASSUMED UNIFORM RECALL
                  </text>

                  {/* Actual Context Rot Decay Curves (3 representative trajectories) */}
                  <SvgPathDraw
                    d="M 90 80 C 260 85, 420 125, 620 185 C 790 235, 930 272, 1060 295"
                    progress={curveProg}
                    tone="cyan"
                    strokeWidth={4}
                  />
                  <SvgPathDraw
                    d="M 90 86 C 240 105, 400 160, 590 235 C 770 285, 920 318, 1060 335"
                    progress={curveProg}
                    tone="amber"
                    strokeWidth={4}
                  />
                  <SvgPathDraw
                    d="M 90 90 C 220 125, 380 205, 560 265 C 740 315, 890 336, 1060 348"
                    progress={curveProg}
                    tone="rose"
                    strokeWidth={4.5}
                  />

                  {/* X-axis label */}
                  <text
                    x={590}
                    y={404}
                    textAnchor="middle"
                    fill={TOKENS.colors.textSecondary}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={17}
                    fontWeight={700}
                  >
                    INPUT TOKEN LENGTH → (LONG BEFORE OVERFLOW)
                  </text>
                </svg>

                {/* Soft failure callout enters on "confident" */}
                {softP > 0.01 ? (
                  <div
                    style={{
                      position: "absolute",
                      right: 92,
                      top: 108,
                      opacity: softP,
                      transform: `scale(${interpolate(softP, [0, 1], [0.9, 1])})`,
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: "rgba(19, 27, 46, 0.94)",
                        border: `2px solid ${TOKENS.colors.accentRose}`,
                        borderRadius: 16,
                        padding: "16px 22px",
                        boxShadow: `0 0 28px ${TOKENS.colors.accentRoseGlow}`,
                        maxWidth: 340,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 800,
                          color: TOKENS.colors.accentRose,
                          marginBottom: 6,
                        }}
                      >
                        <ShieldAlert size={20} />
                        <span>SILENT SOFT FAILURE</span>
                      </div>
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.handwritten,
                          fontSize: 30,
                          fontWeight: 700,
                          color: TOKENS.colors.accentWarm,
                          lineHeight: 1.15,
                        }}
                      >
                        Confident answer, missing facts!
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ================= BEAT 2 (P03): Needle vs Attention Decay ================= */}
      <SceneBeat window={win3}>
        <div style={{ position: "relative", width: "100%", height: 840 }}>
          {/* Left / Initially Centered Haystack Comparison */}
          <div
            style={{
              position: "absolute",
              left: interpolate(matrixP, [0, 1], [310, 0]),
              top: 66,
              width: interpolate(matrixP, [0, 1], [1140, 840]),
              display: "flex",
              flexDirection: "column",
              gap: 26,
            }}
          >
            {/* Top card: Exact Keyword NIAH */}
            <Card tone="cyan" glow={exactP > 0.2 && decoyP < 0.5} padding={28}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Search size={26} color={TOKENS.colors.accent} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 28,
                      fontWeight: 700,
                    }}
                  >
                    Classic Needle in a Haystack
                  </span>
                </div>
                {exactP > 0.01 ? (
                  <Pill tone={easyP > 0.2 ? "emerald" : "cyan"} size="sm" style={{ opacity: exactP }}>
                    {easyP > 0.2 ? "LITERAL LOOKUP · EASY ~99%" : "EXACT KEYWORD MATCH"}
                  </Pill>
                ) : null}
              </div>

              {/* Clean grid of haystack cells with one bright Cyan needle */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(12, 1fr)",
                  gap: 8,
                }}
              >
                {Array.from({ length: 24 }).map((_, idx) => {
                  const isNeedle = idx === 16;
                  const active = isNeedle && needleLockP > 0.1;
                  return (
                    <div
                      key={idx}
                      style={{
                        height: 36,
                        borderRadius: 8,
                        backgroundColor: active
                          ? TONE_STYLES.cyan.bg
                          : "rgba(255,255,255,0.04)",
                        border: `1.5px solid ${
                          active ? TOKENS.colors.accent : "rgba(255,255,255,0.09)"
                        }`,
                        boxShadow: active ? `0 0 18px ${TOKENS.colors.accentGlow}` : "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        color: active ? TOKENS.colors.accent : TOKENS.colors.textMuted,
                      }}
                    >
                      {active ? "7492" : "···"}
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Bottom card: Real Agent Haystack with Semantic Distractors enters on "distractors" */}
            {decoyP > 0.01 ? (
              <div
                style={{
                  opacity: decoyP,
                  transform: `translateY(${interpolate(decoyP, [0, 1], [20, 0])}px)`,
                }}
              >
                <Card tone="rose" glow padding={28}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 16,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 28,
                        fontWeight: 700,
                        color: TOKENS.colors.accentRose,
                      }}
                    >
                      Real Agent Transcript
                    </span>
                    <Pill tone="rose" size="sm">
                      SEMANTIC LEAPS + DISTRACTORS
                    </Pill>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(6, 1fr)",
                      gap: 10,
                    }}
                  >
                    {[
                      { label: "old fix", tone: "amber" as const },
                      { label: "log #14", tone: "neutral" as const },
                      { label: "decoy err", tone: "rose" as const },
                      { label: "retry #2", tone: "amber" as const },
                      { label: "TRUE RULE", tone: "emerald" as const },
                      { label: "stale diff", tone: "rose" as const },
                      { label: "npm warn", tone: "amber" as const },
                      { label: "decoy err", tone: "rose" as const },
                      { label: "trace #9", tone: "amber" as const },
                      { label: "old spec", tone: "rose" as const },
                      { label: "retry #4", tone: "amber" as const },
                      { label: "json dump", tone: "neutral" as const },
                    ].map((cell, i) => {
                      const t = TONE_STYLES[cell.tone];
                      return (
                        <div
                          key={i}
                          style={{
                            height: 44,
                            borderRadius: 10,
                            backgroundColor: t.bg,
                            border: `1.5px solid ${t.border}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 13,
                            fontWeight: 700,
                            color: t.main,
                          }}
                        >
                          {cell.label}
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>
            ) : null}
          </div>

          {/* Right Panel: O(n^2) Attention Scaling + Diluted Budget Gauge enters on "explode" */}
          {matrixP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: 66,
                width: 860,
                opacity: matrixP,
                transform: `translateX(${interpolate(matrixP, [0, 1], [44, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 26,
              }}
            >
              <Card tone="amber" glow padding={30}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 24,
                  }}
                >
                  <EquationBlock
                    eyebrow="SELF-ATTENTION INTERACTIONS"
                    tex={String.raw`\mathcal{O}\!\left(n^2\right)`}
                    caption="Every token attends to all earlier tokens"
                    tone="amber"
                    size={54}
                    align="left"
                  />

                  {/* Pairwise Attention Matrix SVG */}
                  <svg width={250} height={210} viewBox="0 0 250 210">
                    {Array.from({ length: 8 }).map((_, row) =>
                      Array.from({ length: 8 }).map((__, col) => {
                        if (col > row) return null;
                        const density = interpolate(matrixP, [0, 1], [0.2, 1]);
                        const heat =
                          col === row
                            ? 0.9
                            : col === 0
                            ? 0.65
                            : Math.max(0.14, 0.55 - (row - col) * 0.07);
                        return (
                          <rect
                            key={`${row}-${col}`}
                            x={20 + col * 26}
                            y={12 + row * 24}
                            width={21}
                            height={19}
                            rx={4}
                            fill={
                              col === row || col === 0
                                ? TOKENS.colors.accentWarm
                                : TOKENS.colors.accent
                            }
                            opacity={heat * density}
                          />
                        );
                      })
                    )}
                  </svg>
                </div>
              </Card>

              {/* Finite Attention Budget Dilution Bar enters on "budget" */}
              {budgetP > 0.01 ? (
                <div
                  style={{
                    opacity: budgetP,
                    transform: `translateY(${interpolate(budgetP, [0, 1], [18, 0])}px)`,
                  }}
                >
                  <Card tone="rose" padding={28}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 16,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 800,
                          color: TOKENS.colors.accent,
                        }}
                      >
                        FINITE ATTENTION BUDGET = 100%
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 800,
                          color: TOKENS.colors.accentRose,
                        }}
                      >
                        SPREAD THIN ACROSS CLUTTER
                      </span>
                    </div>

                    {/* Visual sliver dilution across 20 tokens */}
                    <div style={{ display: "flex", gap: 6, height: 64, alignItems: "flex-end" }}>
                      {Array.from({ length: 20 }).map((_, idx) => {
                        const isGoal = idx === 2 || idx === 3;
                        const h = isGoal
                          ? interpolate(budgetP, [0, 1], [62, 22])
                          : interpolate(budgetP, [0, 1], [12, 16 + ((idx * 7) % 14)]);
                        return (
                          <div
                            key={idx}
                            style={{
                              flex: 1,
                              height: h,
                              borderRadius: 6,
                              backgroundColor: isGoal
                                ? TOKENS.colors.accent
                                : TOKENS.colors.accentRose,
                              opacity: isGoal ? 0.95 : 0.45,
                            }}
                          />
                        );
                      })}
                    </div>
                  </Card>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ================= BEAT 3 (P04): 84% Raw Tool Output Bloat ================= */}
      <SceneBeat window={win4}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 36,
            width: "100%",
          }}
        >
          {/* Top Metric Row */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              minHeight: 150,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accentWarm,
                  marginBottom: 8,
                }}
              >
                AUTONOMOUS CODING AGENT · ANATOMY OF CONTEXT
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 52,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Where Token Bloat Actually Lives
              </div>
            </div>

            {jbP > 0.01 ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  opacity: jbP,
                  transform: `translateY(${interpolate(jbP, [0, 1], [16, 0])}px)`,
                }}
              >
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    JETBRAINS RESEARCH (SWE-AGENT)
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    RAW ENVIRONMENT OBSERVATIONS
                  </div>
                </div>
                <AnimatedNumber
                  from={18}
                  to={Math.round(obsPct)}
                  progress={1}
                  suffix="%"
                  tone={obsPct > 65 ? "rose" : "amber"}
                  size={84}
                />
              </div>
            ) : null}
          </div>

          {/* Signature Context Window Strip inflating with tool output */}
          <ContextStrip
            headerLeft={
              stripP > 0.1
                ? "ACTIVE PROMPT TOKEN STRIP"
                : "AGENT CONTEXT WINDOW"
            }
            headerRight={
              sliceP > 0.2
                ? "16% GOAL & REASONING DROWNING IN 84% TOOL LOGS"
                : `${Math.round(obsPct)}% TOOL OBSERVATIONS`
            }
            headerRightTone={sliceP > 0.2 ? "rose" : "amber"}
            borderTone={sliceP > 0.2 ? "rose" : "amber"}
            height={146}
            segments={[
              {
                id: "goal",
                label: "GOAL + REASONING",
                sublabel: `${Math.round(reasonPct)}%`,
                widthPct: reasonPct,
                tone: "cyan",
              },
              {
                id: "reads",
                label: "FILE READS",
                sublabel: "read_file (900L)",
                widthPct: obsPct * 0.34,
                tone: "amber",
              },
              {
                id: "term",
                label: "TERMINAL LOGS",
                sublabel: "npm test / trace",
                widthPct: obsPct * 0.35,
                tone: "amber",
              },
              {
                id: "dumps",
                label: "FAILING TEST DUMPS",
                sublabel: "stale stdout",
                widthPct: obsPct * 0.31,
                tone: "rose",
              },
            ]}
          />

          {/* Bottom Split Callout Row enters on "terminal" and highlights slim slice on "reasoning" */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 28, minHeight: 150 }}>
            {sliceP > 0.01 ? (
              <div
                style={{
                  opacity: sliceP,
                  transform: `translateY(${interpolate(sliceP, [0, 1], [16, 0])}px)`,
                }}
              >
                <Card tone="cyan" glow padding={24}>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                      marginBottom: 8,
                    }}
                  >
                    ONLY ~16% HIGH-SIGNAL CORE
                  </div>
                  <div style={{ fontSize: 22, color: TOKENS.colors.textSecondary, lineHeight: 1.35 }}>
                    User intent, architecture constraints, and step-by-step decisions.
                  </div>
                </Card>
              </div>
            ) : (
              <div />
            )}

            {surge2P > 0.01 ? (
              <div
                style={{
                  opacity: surge2P,
                  transform: `translateY(${interpolate(surge2P, [0, 1], [16, 0])}px)`,
                }}
              >
                <Card tone="rose" padding={24}>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      color: TOKENS.colors.accentRose,
                      marginBottom: 8,
                    }}
                  >
                    ~84% STALE ENVIRONMENT OUTPUT
                  </div>
                  <div style={{ fontSize: 22, color: TOKENS.colors.textSecondary, lineHeight: 1.35 }}>
                    Full file dumps, old grep outputs, and repeated stack traces flood every turn.
                  </div>
                </Card>
              </div>
            ) : (
              <div />
            )}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
