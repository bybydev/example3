import React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Database,
  Lock,
  RotateCcw,
  Server,
  Sparkles,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { CodePanel, SvgLink } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import {
  AnimatedNumber,
  Card,
  MeterBar,
  Pill,
  SceneBeat,
} from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { ContextStrip } from "../../ui/ContextStrip";

/**
 * Chapter 03 — The Compaction Ladder (`03-the-compaction-ladder`, paragraphs 5–8)
 * Walks progressively through Rung 1 (Observation Masking), The Complexity Trap + Anthropic
 * Context Editing benchmarks, Rung 2 (Structured Anchored Summarization), and Rung 3
 * (Provider-Native & Non-Destructive APIs).
 */
export const CompactionLadderChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c5 = clips[0];
  const c6 = clips[1];
  const c7 = clips[2];
  const c8 = clips[3];

  const b5 = clipRange(c5, chapter.startFrame, 0, 861);
  const b6 = clipRange(c6, chapter.startFrame, b5.end, 1024);
  const b7 = clipRange(c7, chapter.startFrame, b6.end, 978);
  const b8 = clipRange(c8, chapter.startFrame, b7.end, 880);

  // Beat 1 (P05) cues
  const expensiveCue = cueFrame(c5, "expensive", 144, chapter.startFrame);
  const ladderCue = cueFrame(c5, "ladder", 237, chapter.startFrame);
  const agesCue = cueFrame(c5, "ages", 348, chapter.startFrame);
  const swapsCue = cueFrame(c5, "swaps", 468, chapter.startFrame);
  const placeholderCue = cueFrame(c5, "placeholder", 524, chapter.startFrame);
  const pathsCue = cueFrame(c5, "paths", 619, chapter.startFrame);
  const fastCue = cueFrame(c5, "fast", 780, chapter.startFrame);

  // Beat 2 (P06) cues
  const trapCue = cueFrame(c6, "trap", 169, chapter.startFrame);
  const halfCue = cueFrame(c6, "half", 375, chapter.startFrame);
  const smoothCue = cueFrame(c6, "smooth", 549, chapter.startFrame);
  const erasingCue = cueFrame(c6, "erasing", 594, chapter.startFrame);
  const anthropicCue = cueFrame(c6, "Anthropic", 735, chapter.startFrame);
  const memoryCue = cueFrame(c6, "memory", 856, chapter.startFrame);
  const liftedCue = cueFrame(c6, "lifted", 939, chapter.startFrame);

  // Beat 3 (P07) cues
  const marathonCue = cueFrame(c7, "marathon", 87, chapter.startFrame);
  const rungCue = cueFrame(c7, "rung", 246, chapter.startFrame);
  const freeformCue = cueFrame(c7, "Freeform", 312, chapter.startFrame);
  const driftCue = cueFrame(c7, "drift", 409, chapter.startFrame);
  const templatesCue = cueFrame(c7, "templates", 625, chapter.startFrame);
  const anchoredCue = cueFrame(c7, "anchored", 795, chapter.startFrame);
  const evictedCue = cueFrame(c7, "evicted", 853, chapter.startFrame);

  // Beat 4 (P08) cues
  const serverCue = cueFrame(c8, "server", 167, chapter.startFrame);
  const openaiCue = cueFrame(c8, "OpenAI", 327, chapter.startFrame);
  const encryptedCue = cueFrame(c8, "encrypted", 431, chapter.startFrame);
  const frameworksCue = cueFrame(c8, "frameworks", 585, chapter.startFrame);
  const slidingCue = cueFrame(c8, "sliding", 665, chapter.startFrame);
  const auditCue = cueFrame(c8, "audit", 839, chapter.startFrame);

  const win5 = sceneWindow(frame, b5.start, b5.end);
  const win6 = sceneWindow(frame, b6.start, b6.end);
  const win7 = sceneWindow(frame, b7.start, b7.end);
  const win8 = sceneWindow(frame, b8.start, b8.end, { keepAtEnd: true });

  // Beat 1 (P05) springs
  const skipRewriteP = springAt(frame, fps, expensiveCue);
  const ladderP = springAt(frame, fps, ladderCue);
  const agesP = springAt(frame, fps, agesCue);
  const collapseP = springAt(frame, fps, swapsCue, { damping: 18, stiffness: 100 });
  const placeholderP = springAt(frame, fps, placeholderCue);
  const pathsP = springAt(frame, fps, pathsCue);
  const fastP = springAt(frame, fps, fastCue);

  const maskedTool1 = interpolate(collapseP, [0, 1], [28, 6]);
  const maskedTool2 = interpolate(collapseP, [0, 1], [27, 6]);
  const maskedTool3 = interpolate(collapseP, [0, 1], [25, 6]);
  const reclaimedPct = Math.round(100 - (18 + maskedTool1 + maskedTool2 + maskedTool3));

  // Beat 2 (P06) springs
  const trapP = springAt(frame, fps, trapCue);
  const halfP = springAt(frame, fps, halfCue);
  const smoothP = springAt(frame, fps, smoothCue);
  const eraseP = springAt(frame, fps, erasingCue);
  const splitBenchP = springAt(frame, fps, anthropicCue, { damping: 18, stiffness: 115 });
  const dropP = progressBetween(frame, memoryCue, memoryCue + 36);
  const liftP = springAt(frame, fps, liftedCue);

  // Beat 3 (P07) springs
  const marathonP = springAt(frame, fps, marathonCue, { damping: 20, stiffness: 90 });
  const rung2P = springAt(frame, fps, rungCue);
  const freeformP = springAt(frame, fps, freeformCue);
  const driftP = springAt(frame, fps, driftCue);
  const schemaP = springAt(frame, fps, templatesCue, { damping: 18, stiffness: 120 });
  const anchorP = springAt(frame, fps, anchoredCue);
  const mergeP = springAt(frame, fps, evictedCue, { damping: 16, stiffness: 125 });

  // Beat 4 (P08) springs
  const lane1P = springAt(frame, fps, serverCue);
  const lane2P = springAt(frame, fps, openaiCue);
  const encryptP = springAt(frame, fps, encryptedCue);
  const lane3P = springAt(frame, fps, frameworksCue);
  const slideWinP = springAt(frame, fps, slidingCue);
  const auditP = springAt(frame, fps, auditCue);

  return (
    <Stage
      chapterIndex="03"
      chapterTitle="The Compaction Ladder"
      tone="emerald"
    >
      {/* Beat 1 SFX */}
      <Sfx name="pop-in" from={ladderCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={placeholderCue} volume={0.3} />
      <Sfx name="click-subtle" from={pathsCue} volume={0.28} />
      <Sfx name="success-ding" from={fastCue} durationInFrames={34} volume={0.28} />

      {/* Beat 2 SFX */}
      <Sfx name="slide" from={trapCue} durationInFrames={28} volume={0.24} />
      <Sfx name="cash-chime" from={halfCue} durationInFrames={36} volume={0.24} />
      <Sfx name="error-buzz" from={erasingCue} durationInFrames={26} volume={0.26} />
      <Sfx name="scale-down" from={memoryCue} durationInFrames={36} volume={0.26} />
      <Sfx name="chime-positive" from={liftedCue} durationInFrames={42} volume={0.28} />

      {/* Beat 3 SFX */}
      <Sfx name="page-turn" from={freeformCue} volume={0.28} />
      <Sfx name="glitch-short" from={driftCue} volume={0.28} />
      <Sfx name="pop-in" from={templatesCue} volume={0.3} />
      <Sfx name="magnetic-snap" from={evictedCue} volume={0.32} />

      {/* Beat 4 SFX */}
      <Sfx name="data-blip" from={serverCue} durationInFrames={28} volume={0.28} />
      <Sfx name="magnetic-snap" from={encryptedCue} volume={0.3} />
      <Sfx name="slide" from={slidingCue} durationInFrames={28} volume={0.24} />
      <Sfx name="success-ding" from={auditCue} durationInFrames={36} volume={0.28} />

      {/* ================= BEAT 1 (P05): Rung 1 — Observation Masking ================= */}
      <SceneBeat window={win5}>
        <div style={{ position: "relative", width: "100%", height: 840 }}>
          {/* Top-Left Ladder Badge enters on "ladder" (reframes strip down cleanly) */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {ladderP > 0.01 ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  opacity: ladderP,
                  transform: `translateX(${interpolate(ladderP, [0, 1], [-24, 0])}px)`,
                }}
              >
                <Pill tone="emerald" size="lg">
                  RUNG 1 OF 3
                </Pill>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 44,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Observation Masking
                </span>
              </div>
            ) : (
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 44,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Don&apos;t Rewrite First — Mask Stale Outputs
              </div>
            )}

            {skipRewriteP > 0.01 ? (
              <div
                style={{
                  opacity: skipRewriteP,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  color: TOKENS.colors.accentRose,
                  textDecoration: "line-through",
                }}
              >
                EXPENSIVE FULL REWRITE
              </div>
            ) : null}
          </div>

          {/* Animated Context Strip collapsing bulky tool outputs into slim Emerald placeholders */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 150 }}>
            <ContextStrip
              headerLeft="CONTEXT STRIP — LIVE MASKING PASS"
              headerRight={
                collapseP > 0.5
                  ? `RECLAIMED +${reclaimedPct}% HEADROOM`
                  : agesP > 0.2
                  ? "STALE TOOL RESULTS (>5 TURNS OLD)"
                  : "98% BLOATED WITH RAW TOOL OUTPUTS"
              }
              headerRightTone={collapseP > 0.5 ? "emerald" : agesP > 0.2 ? "rose" : "amber"}
              borderTone={collapseP > 0.5 ? "emerald" : "amber"}
              height={132}
              segments={[
                { id: "chat", label: "GOAL + CHAT", sublabel: "18%", widthPct: 18, tone: "cyan" },
                {
                  id: "t1",
                  label: collapseP > 0.55 ? "[cleared]" : "read_file (900L)",
                  sublabel: collapseP > 0.55 ? "14 tok" : "28%",
                  widthPct: maskedTool1,
                  tone: collapseP > 0.55 ? "emerald" : "amber",
                },
                {
                  id: "t2",
                  label: collapseP > 0.55 ? "[cleared]" : "npm test dump",
                  sublabel: collapseP > 0.55 ? "12 tok" : "27%",
                  widthPct: maskedTool2,
                  tone: collapseP > 0.55 ? "emerald" : "amber",
                },
                {
                  id: "t3",
                  label: collapseP > 0.55 ? "[cleared]" : "grep 400 hits",
                  sublabel: collapseP > 0.55 ? "11 tok" : "25%",
                  widthPct: maskedTool3,
                  tone: collapseP > 0.55 ? "emerald" : "rose",
                },
                {
                  id: "free",
                  label: "RECLAIMED SPACE",
                  sublabel: `${reclaimedPct}% FREE`,
                  widthPct: Math.max(0, reclaimedPct),
                  tone: "emerald",
                  dashed: true,
                },
              ]}
            />
          </div>

          {/* Magnified Inspect Card enters on "paths" (or placeholder metadata on "placeholder") */}
          {placeholderP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 356,
                display: "grid",
                gridTemplateColumns: "1.25fr 0.75fr",
                gap: 32,
                opacity: placeholderP,
                transform: `translateY(${interpolate(placeholderP, [0, 1], [22, 0])}px)`,
              }}
            >
              <CodePanel
                title="masked-tool-turn.json"
                badge="PLACEHOLDER KEPT"
                tone="emerald"
                fontSize={20}
                lines={[
                  { text: `{ "tool": "read_file", "path": "src/auth.ts" }`, tone: "cyan", highlight: pathsP > 0.2 },
                  { text: `{ "status": "ok", "lines": 914,`, tone: "neutral" },
                  { text: `  "content": "[output cleared — 14 tokens]" }`, tone: "emerald", highlight: true },
                ]}
              />

              {pathsP > 0.01 ? (
                <div
                  style={{
                    opacity: pathsP,
                    transform: `translateX(${interpolate(pathsP, [0, 1], [24, 0])}px)`,
                  }}
                >
                  <Card tone="cyan" glow padding={28} style={{ height: "100%", boxSizing: "border-box" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                      <RotateCcw size={28} color={TOKENS.colors.accent} />
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 28,
                          fontWeight: 700,
                          color: TOKENS.colors.accent,
                        }}
                      >
                        Re-Fetch Anytime
                      </span>
                    </div>
                    <div style={{ fontSize: 21, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
                      Because exact file paths and commands remain visible, nothing is permanently lost.
                    </div>
                  </Card>
                </div>
              ) : (
                <div />
              )}
            </div>
          ) : null}

          {/* Bottom 3 Emerald Value Chips enter on "fast" */}
          {fastP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 660,
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 24,
                opacity: fastP,
                transform: `translateY(${interpolate(fastP, [0, 1], [18, 0])}px)`,
              }}
            >
              {[
                { label: "FAST", desc: "Deterministic string swap" },
                { label: "ZERO EXTRA LLM CALLS", desc: "No summarizer latency or spend" },
                { label: "100% REVERSIBLE", desc: "Pointers stay in history" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    padding: "18px 24px",
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <CheckCircle2 size={26} color={TOKENS.colors.accentEmerald} />
                  <div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 800,
                        color: TOKENS.colors.accentEmerald,
                      }}
                    >
                      {item.label}
                    </div>
                    <div style={{ fontSize: 16, color: TOKENS.colors.textSecondary }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ================= BEAT 2 (P06): The Complexity Trap & Anthropic Benchmarks ================= */}
      <SceneBeat window={win6}>
        <div style={{ position: "relative", width: "100%", height: 840 }}>
          {/* Left Panel: JetBrains Research "The Complexity Trap" — starts centered, glides left on "Anthropic" */}
          <div
            style={{
              position: "absolute",
              left: interpolate(splitBenchP, [0, 1], [340, 0]),
              top: 54,
              width: interpolate(splitBenchP, [0, 1], [1080, 860]),
              display: "flex",
              flexDirection: "column",
              gap: 24,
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
                  marginBottom: 6,
                }}
              >
                JETBRAINS RESEARCH · NEURIPS 2025 DL4CODE
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 40,
                  fontWeight: 700,
                }}
              >
                &quot;The Complexity Trap&quot;
              </div>
            </div>

            <Card tone="neutral" padding={28}>
              <div style={{ display: "flex", flexDirection: "column", gap: 22, minHeight: 240 }}>
                <MeterBar
                  label="Raw Unmanaged Trajectory (Cost Baseline)"
                  percent={100 * trapP}
                  tone="rose"
                  valueLabel="100% cost"
                />
                {trapP > 0.01 ? (
                  <div style={{ opacity: trapP }}>
                    <MeterBar
                      label="Full LLM Summarization"
                      percent={78 * trapP}
                      tone="amber"
                      valueLabel="Higher overhead"
                    />
                  </div>
                ) : null}
                {halfP > 0.01 ? (
                  <div style={{ opacity: halfP }}>
                    <MeterBar
                      label="Simple Observation Masking"
                      percent={50 * halfP}
                      tone="emerald"
                      valueLabel="~50% cost · Matches/Beats Solve Rate"
                    />
                  </div>
                ) : null}
              </div>
            </Card>

            {/* Why LLM summaries backfire: smoothed error trace enters on "smooth" and glows on "erasing" */}
            {smoothP > 0.01 ? (
              <div
                style={{
                  opacity: smoothP,
                  transform: `translateY(${interpolate(smoothP, [0, 1], [18, 0])}px)`,
                }}
              >
                <Card tone="rose" glow={eraseP > 0.2} padding={24}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                    <AlertCircle size={24} color={TOKENS.colors.accentRose} />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 17,
                        fontWeight: 800,
                        color: TOKENS.colors.accentRose,
                      }}
                    >
                      FAILURE SMOOTHING TRAP
                    </span>
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr auto 1fr",
                      alignItems: "center",
                      gap: 16,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                    }}
                  >
                    <div
                      style={{
                        padding: "10px 14px",
                        borderRadius: 10,
                        backgroundColor: "rgba(251, 113, 133, 0.12)",
                        color: TOKENS.colors.accentRose,
                      }}
                    >
                      AssertionError: null token @ auth.ts:84
                    </div>
                    <span style={{ color: TOKENS.colors.textMuted, fontSize: 22 }}>→</span>
                    <div
                      style={{
                        padding: "10px 14px",
                        borderRadius: 10,
                        backgroundColor: "rgba(245, 158, 11, 0.12)",
                        color: TOKENS.colors.accentWarm,
                      }}
                    >
                      &quot;Minor auth snag&quot; → repeats bug!
                    </div>
                  </div>
                </Card>
              </div>
            ) : null}
          </div>

          {/* Right Panel: Anthropic Context Editing + Memory Tool enters on "Anthropic" */}
          {splitBenchP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: 54,
                width: 850,
                opacity: splitBenchP,
                transform: `translateX(${interpolate(splitBenchP, [0, 1], [48, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: TOKENS.colors.accent,
                      marginBottom: 6,
                    }}
                  >
                    ANTHROPIC DEVELOPER PLATFORM
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 38,
                      fontWeight: 700,
                    }}
                  >
                    Context Editing + Memory
                  </div>
                </div>
                <BrandChip name="anthropic" size={24} tone="cyan" />
              </div>

              <CodePanel
                title="messages.create — context_management"
                badge="SERVER-SIDE"
                tone="cyan"
                fontSize={18}
                lines={[
                  { text: `edits: [{`, tone: "neutral" },
                  { text: `  type: "clear_tool_uses_20250919",`, tone: "cyan", highlight: true },
                  { text: `  trigger: { input_tokens: 100000 },`, tone: "amber" },
                  { text: `  keep: { tool_uses: 5 }`, tone: "emerald" },
                  { text: `}]`, tone: "neutral" },
                ]}
              />

              {/* -84% Token Reduction & +39% Task Performance cards */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
                {dropP > 0.01 ? (
                  <Card tone="cyan" glow padding={24} style={{ opacity: Math.min(1, dropP * 2) }}>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 700,
                        color: TOKENS.colors.textSecondary,
                        marginBottom: 8,
                      }}
                    >
                      TOKEN CONSUMPTION
                    </div>
                    <AnimatedNumber
                      from={0}
                      to={84}
                      progress={dropP}
                      prefix="-"
                      suffix="%"
                      tone="cyan"
                      size={66}
                    />
                    <div style={{ marginTop: 8, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                      100-round agent search eval
                    </div>
                  </Card>
                ) : (
                  <div />
                )}

                {liftP > 0.01 ? (
                  <Card
                    tone="emerald"
                    glow
                    padding={24}
                    style={{
                      opacity: liftP,
                      transform: `translateY(${interpolate(liftP, [0, 1], [16, 0])}px)`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 700,
                        color: TOKENS.colors.textSecondary,
                        marginBottom: 8,
                      }}
                    >
                      TASK PERFORMANCE
                    </div>
                    <AnimatedNumber
                      from={0}
                      to={39}
                      progress={liftP}
                      prefix="+"
                      suffix="%"
                      tone="emerald"
                      size={66}
                    />
                    <div style={{ marginTop: 8, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                      +29% from tool clearing alone
                    </div>
                  </Card>
                ) : (
                  <div />
                )}
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ================= BEAT 3 (P07): Rung 2 — Structured Anchored Summarization ================= */}
      <SceneBeat window={win7}>
        <div style={{ position: "relative", width: "100%", height: 840 }}>
          {/* Top Header Row */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 34,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <Pill tone="cyan" size="lg">
                {rung2P > 0.2 ? "RUNG 2 OF 3" : "MARATHON SESSIONS"}
              </Pill>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 42,
                  fontWeight: 700,
                }}
              >
                {rung2P > 0.2
                  ? "Structured Anchored Summarization"
                  : "Even Masked Dialogue Eventually Fills Up"}
              </span>
            </div>

            {schemaP > 0.1 ? (
              <div style={{ display: "flex", gap: 12, opacity: schemaP }}>
                <BrandChip name="claude-code" label="Claude Code (9-Section)" size={20} tone="cyan" />
                <Pill tone="emerald" size="sm">
                  FACTORY · ANCHORED MERGE
                </Pill>
              </div>
            ) : null}
          </div>

          {/* Top Compact Context Strip showing newly evicted span bracket */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 126 }}>
            <ContextStrip
              headerLeft="LONG-HORIZON TRANSCRIPT"
              headerRight={
                mergeP > 0.3
                  ? "ONLY NEWLY EVICTED SPAN MERGED → EARLIER FACTS LOCKED"
                  : "82% FULL — MASKING ALONE NO LONGER ENOUGH"
              }
              headerRightTone={mergeP > 0.3 ? "emerald" : "amber"}
              borderTone={mergeP > 0.3 ? "cyan" : "amber"}
              height={92}
              segments={[
                { id: "anchor", label: "ANCHORED CHECKPOINT", sublabel: "LOCKED", widthPct: 22, tone: "emerald", locked: true },
                {
                  id: "evicted",
                  label: mergeP > 0.2 ? "EVICTED SPAN (DELTA)" : "TURNS 15–32",
                  sublabel: mergeP > 0.2 ? "MERGE ONLY THIS" : "AGING",
                  widthPct: interpolate(mergeP, [0, 1], [interpolate(marathonP, [0, 1], [16, 34]), 14]),
                  tone: mergeP > 0.2 ? "cyan" : "amber",
                },
                { id: "recent", label: "RECENT ACTIVE TURNS", sublabel: "VERBATIM", widthPct: 26, tone: "cyan" },
                { id: "headroom", label: "FREE", widthPct: interpolate(mergeP, [0, 1], [interpolate(marathonP, [0, 1], [36, 18]), 38]), tone: "neutral", dashed: true },
              ]}
            />
          </div>

          {/* Left Column: Freeform Prose "Telephone Game" Drift (enters on "Freeform", strikes on "drift") */}
          {freeformP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 290,
                width: 640,
                opacity: freeformP,
                transform: `translateY(${interpolate(freeformP, [0, 1], [20, 0])}px)`,
              }}
            >
              <Card tone="rose" glow={driftP > 0.2 && schemaP < 0.3} padding={28}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                    marginBottom: 16,
                  }}
                >
                  FREEFORM PROSE · RECONSTRUCTION DRIFT
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {[
                    {
                      tag: "Summary v1",
                      text: "Fix JWT check in src/auth.ts:84; keep strict mode.",
                      fade: 1,
                    },
                    {
                      tag: "Summary v2",
                      text: "Updated authentication check in auth module.",
                      fade: driftP > 0.2 ? 0.72 : 1,
                    },
                    {
                      tag: "Summary v3",
                      text: "Worked on login stuff earlier.",
                      fade: driftP > 0.2 ? 0.45 : 1,
                    },
                  ].map((item) => (
                    <div
                      key={item.tag}
                      style={{
                        padding: "12px 16px",
                        borderRadius: 12,
                        backgroundColor: "rgba(251, 113, 133, 0.08)",
                        border: `1px solid ${TONE_STYLES.rose.border}`,
                        opacity: item.fade,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 13,
                          fontWeight: 800,
                          color: TOKENS.colors.accentRose,
                          marginBottom: 4,
                        }}
                      >
                        {item.tag}
                      </div>
                      <div
                        style={{
                          fontSize: 18,
                          color: TOKENS.colors.textPrimary,
                          textDecoration:
                            driftP > 0.4 && item.tag === "Summary v3"
                              ? "line-through"
                              : "none",
                        }}
                      >
                        {item.text}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          ) : null}

          {/* Right Column: Structured 4-Slot Anchored State Card enters on "templates" */}
          {schemaP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: 290,
                width: 1060,
                opacity: schemaP,
                transform: `translateX(${interpolate(schemaP, [0, 1], [36, 0])}px)`,
              }}
            >
              <Card tone="emerald" glow padding={30}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 20,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Sparkles size={26} color={TOKENS.colors.accentEmerald} />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 30,
                        fontWeight: 700,
                      }}
                    >
                      Mandatory Anchored State Schema
                    </span>
                  </div>
                  {anchorP > 0.2 ? (
                    <Pill tone="cyan" size="sm">
                      INCREMENTAL DELTA MERGE
                    </Pill>
                  ) : null}
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 18,
                  }}
                >
                  {[
                    {
                      slot: "1. SESSION INTENT",
                      tone: "cyan" as const,
                      body: "Enforce strict JWT expiry without breaking refresh flow",
                    },
                    {
                      slot: "2. MODIFIED FILES",
                      tone: "emerald" as const,
                      body: "src/auth.ts:84 · tests/jwt.spec.ts (2 passing)",
                    },
                    {
                      slot: "3. LOCKED DECISIONS",
                      tone: "amber" as const,
                      body: "Never bypass middleware; reject clock skew > 30s",
                    },
                    {
                      slot: "4. NEXT STEPS",
                      tone: "cyan" as const,
                      body:
                        mergeP > 0.3
                          ? "+ Merged: add edge test for expired refresh token"
                          : "Verify refresh token rotation on expired session",
                    },
                  ].map((slot) => {
                    const isMerged = mergeP > 0.3 && slot.slot.startsWith("4.");
                    const t = TONE_STYLES[isMerged ? "emerald" : slot.tone];
                    return (
                      <div
                        key={slot.slot}
                        style={{
                          padding: "16px 20px",
                          borderRadius: 16,
                          backgroundColor: isMerged ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.03)",
                          border: `1.5px solid ${t.border}`,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 14,
                            fontWeight: 800,
                            color: t.main,
                            marginBottom: 8,
                          }}
                        >
                          {slot.slot}
                        </div>
                        <div
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 17,
                            lineHeight: 1.4,
                            color: TOKENS.colors.textPrimary,
                          }}
                        >
                          {slot.body}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ================= BEAT 4 (P08): Rung 3 — Provider-Native & Non-Destructive APIs ================= */}
      <SceneBeat window={win8}>
        <div style={{ position: "relative", width: "100%", height: 840 }}>
          {/* Top Banner */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 26,
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <Pill tone="cyan" size="lg">
              RUNG 3 OF 3
            </Pill>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 44,
                fontWeight: 700,
              }}
            >
              Platform-Native &amp; Non-Destructive APIs
            </span>
          </div>

          {/* 3 Explicit-Height Horizontal Architecture Lanes (fixed Y coordinates — zero flex jumping!) */}
          {/* Lane 1: Anthropic Server-Side Compaction */}
          {lane1P > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 130,
                height: 186,
                opacity: lane1P,
                transform: `translateY(${interpolate(lane1P, [0, 1], [22, 0])}px)`,
              }}
            >
              <Card tone="cyan" glow padding={24} style={{ height: 186, boxSizing: "border-box" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "330px 1fr 440px",
                    alignItems: "center",
                    gap: 24,
                    height: "100%",
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <BrandChip name="anthropic" label="Anthropic API" size={24} tone="cyan" />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      compact_20260112 · server trigger
                    </span>
                  </div>

                  <svg width={880} height={90} viewBox="0 0 880 90">
                    <rect x={10} y={20} width={280} height={50} rx={12} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2} />
                    <text x={150} y={51} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
                      THRESHOLD HIT (100K+)
                    </text>
                    <SvgLink x1={298} y1={45} x2={520} y2={45} progress={lane1P} tone="cyan" arrow strokeWidth={3} />
                    <text x={409} y={32} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                      SERVER COMPACT
                    </text>
                    <rect x={530} y={20} width={330} height={50} rx={12} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2} />
                    <text x={695} y={51} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
                      CHECKPOINT BLOCK EMITTED
                    </text>
                  </svg>

                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Server size={28} color={TOKENS.colors.accent} />
                    <span style={{ fontSize: 20, color: TOKENS.colors.textSecondary, lineHeight: 1.35 }}>
                      Server auto-discards earlier turns once the checkpoint block returns.
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          ) : null}

          {/* Lane 2: OpenAI Responses API /responses/compact */}
          {lane2P > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 344,
                height: 186,
                opacity: lane2P,
                transform: `translateY(${interpolate(lane2P, [0, 1], [22, 0])}px)`,
              }}
            >
              <Card tone="emerald" glow={encryptP > 0.2} padding={24} style={{ height: 186, boxSizing: "border-box" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "330px 1fr 440px",
                    alignItems: "center",
                    gap: 24,
                    height: "100%",
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <BrandChip name="openai" label="OpenAI Responses" size={24} tone="emerald" />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      POST /v1/responses/compact
                    </span>
                  </div>

                  <svg width={880} height={90} viewBox="0 0 880 90">
                    <rect x={10} y={20} width={280} height={50} rx={12} fill="rgba(255,255,255,0.05)" stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
                    <text x={150} y={51} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={700}>
                      FULL HISTORY ARRAY
                    </text>
                    <SvgLink x1={298} y1={45} x2={520} y2={45} progress={encryptP} tone="emerald" arrow strokeWidth={3} />
                    <text x={409} y={32} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                      STATELESS / ZDR
                    </text>
                    <rect x={530} y={20} width={330} height={50} rx={12} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={2} />
                    <text x={695} y={51} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
                      encrypted_content ITEM
                    </text>
                  </svg>

                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Lock size={28} color={TOKENS.colors.accentEmerald} />
                    <span style={{ fontSize: 20, color: TOKENS.colors.textSecondary, lineHeight: 1.35 }}>
                      Opaque encrypted checkpoint preserves deeper trajectory state beyond prose.
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          ) : null}

          {/* Lane 3: Google ADK Non-Destructive Sliding Windows */}
          {lane3P > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 558,
                height: 218,
                opacity: lane3P,
                transform: `translateY(${interpolate(lane3P, [0, 1], [22, 0])}px)`,
              }}
            >
              <Card tone="amber" glow={auditP > 0.2} padding={24} style={{ height: 218, boxSizing: "border-box" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "330px 1fr 440px",
                    alignItems: "center",
                    gap: 24,
                    height: "100%",
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <BrandChip name="gemini" label="Google ADK" size={24} tone="amber" />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      EventsCompactionConfig
                    </span>
                  </div>

                  {/* Dual separated lanes: top trimmed prompt view + bottom intact audit log */}
                  <svg width={880} height={140} viewBox="0 0 880 140">
                    <rect x={10} y={42} width={220} height={54} rx={12} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2} />
                    <text x={120} y={74} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={800}>
                      SLIDING WINDOW
                    </text>

                    {/* Upper lane: Trimmed Prompt View */}
                    <SvgLink x1={238} y1={52} x2={470} y2={28} progress={slideWinP} tone="cyan" arrow strokeWidth={3} />
                    <rect x={480} y={8} width={380} height={46} rx={11} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2} />
                    <text x={670} y={37} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={800}>
                      PROMPT VIEW: SUMMARY + RECENT
                    </text>

                    {/* Lower lane: Immutable Raw Audit Log on Disk */}
                    <SvgLink x1={238} y1={86} x2={470} y2={108} progress={slideWinP} tone="emerald" arrow strokeWidth={3} />
                    <rect
                      x={480}
                      y={84}
                      width={380}
                      height={46}
                      rx={11}
                      fill={TONE_STYLES.emerald.bg}
                      stroke={TOKENS.colors.accentEmerald}
                      strokeWidth={auditP > 0.2 ? 3 : 2}
                    />
                    <text x={670} y={113} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={800}>
                      DISK STORE: FULL RAW AUDIT LOG
                    </text>
                  </svg>

                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Database size={28} color={TOKENS.colors.accentEmerald} />
                    <span style={{ fontSize: 20, color: TOKENS.colors.textSecondary, lineHeight: 1.35 }}>
                      Non-destructive: prompt stays lean while full history stays auditable on disk.
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
