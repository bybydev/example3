import React from "react";
import { RotateCcw, Search, ShieldAlert } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
  stagger,
} from "../../ui/motion";
import { Card, MeterBar, Pill, SceneBeat, StackedBar } from "../../ui/primitives";
import { CodePanel, SvgLink, SvgPathDraw } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const ROSE = TONE_STYLES.rose.main;
const AMBER = TONE_STYLES.amber.main;
const CYAN = TONE_STYLES.cyan.main;

const NEEDLE_IDX = 17; // Step 18 (0-based 17) inside 100-step 20x5 trace

// Cubic bezier evaluator for the replayed derailment spur in P12
const sampleReplaySpur = (t: number): { x: number; y: number } => {
  const u = Math.max(0, Math.min(1, t));
  const inv = 1 - u;
  return {
    x: inv * inv * inv * 180 + 3 * inv * inv * u * 390 + 3 * inv * u * u * 480 + u * u * u * 742,
    y: inv * inv * inv * 74 + 3 * inv * inv * u * 80 + 3 * inv * u * u * 178 + u * u * u * 190,
  };
};

export const NaiveFixesChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip11 = clips[0];
  const clip12 = clips[1];
  const b11 = clipRange(clip11, chapter.startFrame, 0, chapter.durationInFrames);
  const b12 = clipRange(clip12, chapter.startFrame, 0, chapter.durationInFrames);

  // P11 cues
  const reflectionCue = cueFrame(clip11, "reflection", 167, chapter.startFrame);
  const inspectCue = cueFrame(clip11, "inspect", 308, chapter.startFrame);
  const struggleCue = cueFrame(clip11, "struggle", 386, chapter.startFrame);
  const traverseCue = cueFrame(clip11, "traverse", 455, chapter.startFrame);
  const pinpointedCue = cueFrame(clip11, "pinpointed", 527, chapter.startFrame);
  const scoringCue = cueFrame(clip11, "scoring", 655, chapter.startFrame);
  const sprawlingCue = cueFrame(clip11, "sprawling", 760, chapter.startFrame);
  const singleCue = cueFrame(clip11, "single", 813, chapter.startFrame);

  // P12 cues
  const snapshotsCue = cueFrame(clip12, "snapshots", 121, chapter.startFrame);
  const rewindCue = cueFrame(clip12, "rewind", 160, chapter.startFrame, 0);
  const corruptsCue = cueFrame(clip12, "corrupts", 266, chapter.startFrame);
  const catchCue = cueFrame(clip12, "catch", 327, chapter.startFrame);
  const localCue = cueFrame(clip12, "local", 428, chapter.startFrame);
  const fiftyCue = cueFrame(clip12, "fifty", 512, chapter.startFrame);
  const brokenCue = cueFrame(clip12, "broken", 596, chapter.startFrame);
  const policyCue = cueFrame(clip12, "policy", 710, chapter.startFrame);
  const invalidatingCue = cueFrame(clip12, "invalidating", 766, chapter.startFrame);

  const w11 = sceneWindow(frame, b11.start, b11.end);
  const w12 = sceneWindow(frame, b12.start, b12.end, { keepAtEnd: true });

  // P11 motion
  const reflectionP = springAt(frame, fps, reflectionCue);
  const inspectP = springAt(frame, fps, inspectCue);
  const struggleP = springAt(frame, fps, struggleCue);
  const traverseP = springAt(frame, fps, traverseCue);
  const ceilingP = springAt(frame, fps, pinpointedCue);
  const scoringBarP = progressBetween(frame, scoringCue, scoringCue + 54);
  const sprawlP = springAt(frame, fps, sprawlingCue);
  const singleP = springAt(frame, fps, singleCue);
  const needlePulse = pulse(frame, singleCue, 42);
  // P11 left column starts vertically centered (y=190 -> outer y=354, clear of top: 26 badge!), glides smoothly up on "inspect"
  const p11LeftY = interpolate(inspectP, [0, 1], [190, 0]);
  // P11 right column starts vertically centered on "traverse", glides up smoothly when 100-step grid mounts on "sprawling"
  const p11RightY = interpolate(sprawlP, [0, 1], [132, 0]);

  // P12 motion
  const snapshotSaved = frame >= snapshotsCue;
  const snapP = progressBetween(frame, rewindCue, rewindCue + 48);
  const corruptsP = springAt(frame, fps, corruptsCue);
  const catchP = springAt(frame, fps, catchCue);
  const localP = springAt(frame, fps, localCue);
  const fiftyP = progressBetween(frame, fiftyCue, fiftyCue + 36);
  const brokenTierP = springAt(frame, fps, brokenCue);
  const policyP = springAt(frame, fps, policyCue);
  const replayP = progressBetween(frame, invalidatingCue, invalidatingCue + 78);
  const replayEnterP = springAt(frame, fps, invalidatingCue);
  const replayDotT = frame >= invalidatingCue + 12 ? ((frame - (invalidatingCue + 12)) % 68) / 68 : 0;
  const replayDot = sampleReplaySpur(replayDotT);
  // P12 left & right columns start vertically centered and reframe upward smoothly as lower sections enter
  const p12LeftY =
    interpolate(corruptsP, [0, 1], [216, 176]) - interpolate(brokenTierP, [0, 1], [0, 176]);
  const p12RightY = interpolate(replayEnterP, [0, 1], [148, 0]);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="amber">
      <Sfx name="pop-in" from={reflectionCue} volume={0.3} />
      <Sfx name="click-subtle" from={inspectCue} volume={0.26} />
      <Sfx name="slide" from={traverseCue} volume={0.26} />
      <Sfx name="thud-low" from={pinpointedCue} volume={0.32} />
      <Sfx name="data-blip" from={scoringCue} volume={0.28} />
      <Sfx name="data-blip" from={sprawlingCue} volume={0.3} />
      <Sfx name="marker-draw" from={singleCue} durationInFrames={40} volume={0.3} />
      <Sfx name="click-subtle" from={snapshotsCue} volume={0.26} />
      <Sfx name="slide" from={rewindCue} volume={0.28} />
      <Sfx name="ping-radar" from={catchCue} volume={0.26} />
      <Sfx name="pop-in" from={localCue} volume={0.3} />
      <Sfx name="thud-low" from={fiftyCue} volume={0.32} />
      <Sfx name="error-buzz" from={policyCue} volume={0.34} />
      <Sfx name="glitch-short" from={invalidatingCue} volume={0.34} />

      {/* ---- P11: Self-Grading Blind Spot ---- */}
      <SceneBeat window={w11}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Left column (starts centered X & Y, glides up on "inspect" and left on "traverse") */}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 64,
              width: 800,
              transform: `translate(${interpolate(traverseP, [0, 1], [440, 0])}px, ${p11LeftY}px)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Pill tone="amber" size="lg">
                INTUITIVE PATCH 1 · SELF-CRITIQUE &amp; LLM JUDGES
              </Pill>
            </div>

            {/* Agent + Reflection Loop + Frontier Judge card (arch sits cleanly BELOW label!) */}
            <div style={{ marginTop: 24 }}>
              <Card tone="amber" padding={24}>
                <div style={{ position: "relative", height: 172 }}>
                  {/* Agent Box */}
                  <div
                    style={{
                      position: "absolute",
                      left: 16,
                      top: 62,
                      width: 240,
                      height: 98,
                      borderRadius: 16,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `2.5px solid ${AMBER}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                      Coding Agent
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: AMBER, marginTop: 3 }}>
                      {reflectionP > 0.2 ? "“double-check work”" : "running long trace"}
                    </span>
                  </div>

                  {/* Self-reflection loop SVG curving cleanly BELOW label & OVER Agent + arrow to Judge */}
                  <svg width={752} height={172} viewBox="0 0 752 172" style={{ position: "absolute", inset: 0 }}>
                    {reflectionP > 0.01 ? (
                      <>
                        {/* Self-loop arching over top of Agent box (peak y ~ 34; label cleanly above at y = 16!) */}
                        <SvgPathDraw
                          d="M 190 60 C 190 26, 82 26, 82 54"
                          progress={reflectionP}
                          tone="amber"
                          strokeWidth={3.5}
                        />
                        {reflectionP > 0.85 ? (
                          <polygon points="75,49 89,49 82,61" fill={AMBER} />
                        ) : null}
                        <text
                          x={136}
                          y={16}
                          textAnchor="middle"
                          fill={AMBER}
                          fontFamily={TOKENS.fonts.mono}
                          fontSize={15}
                          fontWeight={800}
                          opacity={reflectionP}
                        >
                          SELF-CRITIQUE ↺
                        </text>
                      </>
                    ) : null}

                    {inspectP > 0.01 ? (
                      <>
                        <SvgLink x1={262} y1={111} x2={466} y2={111} progress={inspectP} tone="cyan" strokeWidth={3} arrow />
                        <text
                          x={364}
                          y={96}
                          textAnchor="middle"
                          fill={CYAN}
                          fontFamily={TOKENS.fonts.mono}
                          fontSize={15}
                          fontWeight={700}
                          opacity={inspectP}
                        >
                          100-step log
                        </text>
                      </>
                    ) : null}
                  </svg>

                  {/* Separate LLM Judge Box (enters on "inspect") */}
                  {inspectP > 0.01 ? (
                    <div
                      style={{
                        position: "absolute",
                        left: 472,
                        top: 62,
                        width: 260,
                        height: 98,
                        borderRadius: 16,
                        backgroundColor: TOKENS.colors.surfaceElevated,
                        border: `2px solid ${struggleP > 0.2 ? ROSE : CYAN}`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: inspectP,
                        transform: `translateX(${interpolate(inspectP, [0, 1], [24, 0])}px)`,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <Search size={20} color={struggleP > 0.2 ? ROSE : CYAN} />
                        <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 23, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                          LLM Judge
                        </span>
                      </div>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: struggleP > 0.2 ? ROSE : TOKENS.colors.textSecondary, marginTop: 3 }}>
                        {struggleP > 0.2 ? "struggles on long traces" : "inspects full transcript"}
                      </span>
                    </div>
                  ) : null}
                </div>

                <div style={{ marginTop: 10, fontFamily: TOKENS.fonts.mono, fontSize: 18, color: struggleP > 0.2 ? AMBER : TOKENS.colors.textMuted }}>
                  {struggleP > 0.2
                    ? "both approaches struggle to isolate the earliest silent fault"
                    : "intuitive fix: ask the model to review its own reasoning"}
                </div>
              </Card>
            </div>

            {/* Transcript CodePanel (enters on "inspect", flags hidden fault on "struggle") */}
            {inspectP > 0.01 ? (
              <div
                style={{
                  marginTop: 22,
                  opacity: inspectP,
                  transform: `translateY(${interpolate(inspectP, [0, 1], [20, 0])}px)`,
                }}
              >
                <CodePanel
                  title="trajectory_trace.log · frontier judge scan"
                  badge={struggleP > 0.2 ? "MISSED ROOT FAULT" : "100 STEPS"}
                  tone={struggleP > 0.2 ? "rose" : "amber"}
                  lines={[
                    { text: "  step 001 · inspect repo structure ✓", tone: "neutral" },
                    {
                      text: "  step 018 · silent assumption: schema_v1",
                      tone: struggleP > 0.2 ? "rose" : "amber",
                      highlight: struggleP > 0.2,
                    },
                    { text: "  step 042 · migration generated from v1", tone: "neutral" },
                    { text: "  step 077 · tests patched to pass", tone: "neutral" },
                    { text: "  step 100 · agent declares “complete”", tone: "neutral" },
                  ]}
                  revealProgress={inspectP}
                  fontSize={19}
                />
              </div>
            ) : null}
          </div>

          {/* Right column: Traverse Localization Bars + Compact 20x5 Needle Grid (mounts on "traverse") */}
          {traverseP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 896,
                top: 64,
                width: 824,
                opacity: traverseP,
                transform: `translate(${interpolate(traverseP, [0, 1], [48, 0])}px, ${p11RightY}px)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                  First-Mistake Localization
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted }}>
                  Traverse benchmark
                </span>
              </div>

              {/* MeterBars + per-track 33% ceiling ticks (ZERO line slicing through labels!) */}
              <div
                style={{
                  position: "relative",
                  marginTop: 24,
                  paddingBottom: 38,
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <div style={{ position: "relative" }}>
                  <MeterBar
                    label="Gemini 3.1 Pro · SWE-bench"
                    percent={26.8 * scoringBarP}
                    tone="amber"
                    valueLabel={scoringBarP > 0.05 ? `${(26.8 * scoringBarP).toFixed(1)}%` : "…"}
                  />
                  {ceilingP > 0.01 ? (
                    <div
                      style={{
                        position: "absolute",
                        left: "33%",
                        bottom: -4,
                        height: 36,
                        borderLeft: `3px dashed ${ROSE}`,
                        opacity: ceilingP,
                      }}
                    />
                  ) : null}
                </div>

                <div style={{ position: "relative" }}>
                  <MeterBar
                    label="GPT-5.5 · TerminalBench"
                    percent={32.3 * scoringBarP}
                    tone="amber"
                    valueLabel={scoringBarP > 0.05 ? `${(32.3 * scoringBarP).toFixed(1)}%` : "…"}
                  />
                  {ceilingP > 0.01 ? (
                    <div
                      style={{
                        position: "absolute",
                        left: "33%",
                        bottom: -8,
                        height: 40,
                        borderLeft: `3px dashed ${ROSE}`,
                        opacity: ceilingP,
                      }}
                    />
                  ) : null}
                </div>

                {/* Ceiling label positioned cleanly BELOW the bars */}
                {ceilingP > 0.01 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: "33%",
                      bottom: 0,
                      transform: "translateX(-50%)",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 800,
                      color: ROSE,
                      opacity: ceilingP,
                      whiteSpace: "nowrap",
                    }}
                  >
                    ▲ 33% ceiling (less than 1 in 3)
                  </div>
                ) : null}
              </div>

              {/* Compact 20x5 100-step trace grid (height: 174px — fits comfortably inside 880!) */}
              {sprawlP > 0.01 ? (
                <div
                  style={{
                    marginTop: 26,
                    opacity: sprawlP,
                    transform: `translateY(${interpolate(sprawlP, [0, 1], [18, 0])}px)`,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TOKENS.colors.border}`,
                    borderRadius: 18,
                    padding: "20px 24px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, marginBottom: 14 }}>
                    <span>100-STEP TRACE · SPOT STEP #18</span>
                    <span style={{ color: ROSE, fontWeight: 800 }}>1 poisoned step / 100</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(20, 32px)", gap: 7 }}>
                    {Array.from({ length: 100 }, (_, i) => {
                      const isNeedle = i === NEEDLE_IDX;
                      const cellP = springAt(frame, fps, stagger(sprawlingCue, Math.floor(i / 4), 1));
                      return (
                        <div
                          key={i}
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: 6,
                            backgroundColor: isNeedle ? ROSE : "rgba(255,255,255,0.08)",
                            border: `1.5px solid ${isNeedle ? ROSE : TOKENS.colors.border}`,
                            boxShadow: isNeedle
                              ? `0 0 ${14 + needlePulse * 14}px ${TONE_STYLES.rose.glow}`
                              : "none",
                            opacity: cellP,
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {/* Stamp enters on "single" (5.8s remaining) */}
              {singleP > 0.01 ? (
                <div
                  style={{
                    marginTop: 22,
                    opacity: singleP,
                    transform: `scale(${interpolate(singleP, [0, 1], [0.9, 1])})`,
                    transformOrigin: "left center",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 12,
                    border: `2.5px solid ${ROSE}`,
                    borderRadius: 14,
                    padding: "12px 22px",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 900,
                    color: ROSE,
                    backgroundColor: TONE_STYLES.rose.bg,
                  }}
                >
                  <ShieldAlert size={24} color={ROSE} />
                  <span>NEEDLE-IN-A-TRAJECTORY BLINDNESS</span>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P12: Why Naive Checkpoints Replay Poisoned Plans ---- */}
      <SceneBeat window={w12}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Left column (starts centered X & Y, glides smoothly left on "local" and up on "broken") */}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 56,
              width: 800,
              transform: `translate(${interpolate(localP, [0, 1], [440, 0])}px, ${p12LeftY}px)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Pill tone="amber" size="lg">
                INTUITIVE PATCH 2 · AUTOMATIC DISK CHECKPOINTS
              </Pill>
            </div>

            {/* Rewind diagram */}
            <div style={{ display: "flex", alignItems: "center", marginTop: 26 }}>
              <div
                style={{
                  width: 340,
                  height: 176,
                  borderRadius: 18,
                  backgroundColor: snapP > 0.55 ? TONE_STYLES.emerald.bg : TONE_STYLES.rose.bg,
                  border: `2.5px solid ${snapP > 0.55 ? EMERALD : ROSE}`,
                  padding: "20px 24px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 800, color: snapP > 0.55 ? EMERALD : ROSE }}>
                  {snapP > 0.55 ? "Workspace Restored ✓" : "Crashed Workspace ✕"}
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                  {snapP > 0.55 ? "disk rewound to clean state" : "tool call corrupted a file"}
                </span>
              </div>

              <svg width={180} height={176} viewBox="0 0 180 176">
                <SvgLink x1={164} y1={88} x2={16} y2={88} progress={snapP} tone="cyan" arrow strokeWidth={4} />
                <text x={90} y={64} textAnchor="middle" fill={CYAN} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800} opacity={snapP > 0.05 ? 1 : 0}>
                  REWIND
                </text>
              </svg>

              <div
                style={{
                  width: 280,
                  height: 176,
                  borderRadius: 18,
                  backgroundColor: snapshotSaved ? TONE_STYLES.cyan.bg : TOKENS.colors.surfaceElevated,
                  border: `2px solid ${snapshotSaved ? CYAN : TOKENS.colors.borderStrong}`,
                  boxShadow: snapshotSaved ? `0 0 22px ${TONE_STYLES.cyan.glow}` : "none",
                  padding: "20px 24px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <RotateCcw size={22} color={CYAN} />
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Git Snapshot
                  </span>
                </div>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: snapshotSaved ? EMERALD : TOKENS.colors.textMuted, marginTop: 8 }}>
                  {snapshotSaved ? "checkpoint ✓ saved" : "ready to snapshot"}
                </span>
              </div>
            </div>

            {/* File-corruption confirmation -> Catch alert (bridges rewind -> local cleanly!) */}
            {corruptsP > 0.01 && brokenTierP < 0.05 ? (
              <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
                <div style={{ opacity: corruptsP, transform: `translateY(${interpolate(corruptsP, [0, 1], [12, 0])}px)` }}>
                  <Pill tone="emerald" size="md">
                    ✓ HELPS WHEN A TOOL CALL CORRUPTS A FILE
                  </Pill>
                </div>
                {catchP > 0.01 ? (
                  <div style={{ opacity: catchP, transform: `translateY(${interpolate(catchP, [0, 1], [14, 0])}px)` }}>
                    <Pill tone="rose" size="md">
                      THE CATCH: WHAT IF THE BUG ISN&apos;T IN A FILE?
                    </Pill>
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Two-tier Plan vs Disk architecture (Disk tier enters on "broken", poisoned Plan tier ignites on "policy") */}
            {brokenTierP > 0.01 ? (
              <div
                style={{
                  marginTop: 32,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    height: 112,
                    borderRadius: 16,
                    backgroundColor: policyP > 0.1 ? TONE_STYLES.rose.bg : TOKENS.colors.surface,
                    border: `2.5px solid ${policyP > 0.1 ? ROSE : TOKENS.colors.border}`,
                    boxShadow: policyP > 0.1 ? `0 0 28px ${TONE_STYLES.rose.glow}` : "none",
                    padding: "0 26px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: policyP,
                    transform: `translateY(${interpolate(policyP, [0, 1], [18, 0])}px)`,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 800, color: AMBER }}>
                      HIGH-LEVEL PLAN / POLICY
                    </div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                      still holds the flawed mental model
                    </div>
                  </div>
                  <Pill tone="rose" size="sm">OUTSIDE SNAPSHOT ✕</Pill>
                </div>

                {/* Snapshot boundary line */}
                <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: brokenTierP }}>
                  <div style={{ flex: 1, borderTop: `2px dashed ${CYAN}` }} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: CYAN }}>
                    CHECKPOINT BOUNDARY (DISK ONLY)
                  </span>
                  <div style={{ flex: 1, borderTop: `2px dashed ${CYAN}` }} />
                </div>

                <div
                  style={{
                    height: 112,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2.5px solid ${CYAN}`,
                    padding: "0 26px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: brokenTierP,
                    transform: `translateY(${interpolate(brokenTierP, [0, 1], [18, 0])}px)`,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 800, color: CYAN }}>
                      DISK STATE
                    </div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                      files, git index, working tree
                    </div>
                  </div>
                  <Pill tone="emerald" size="sm">REWINDS CLEANLY ✓</Pill>
                </div>
              </div>
            ) : null}
          </div>

          {/* Right column: 35 vs 56 Breakdown (35 on "local", 56 expands on "fifty"!) + Replay Rail */}
          {localP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 896,
                top: 120,
                width: 824,
                opacity: localP,
                transform: `translate(${interpolate(localP, [0, 1], [50, 0])}px, ${p12RightY}px)`,
              }}
            >
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary, marginBottom: 18 }}>
                Would a local checkpoint fix it?
              </div>

              <StackedBar
                headerLeft="arXiv:2611.13254 · 95 FAILED RUNS"
                headerRight={fiftyP > 0.15 ? "35 vs. 56 split" : "35 / 95 fixed"}
                borderTone="amber"
                height={146}
                segments={[
                  { label: "35 FIXED", sublabel: "local rollback", widthPct: 36.8 * localP, tone: "emerald" },
                  { label: "56 PLAN FAULTS", sublabel: "unchanged policy", widthPct: 58.9 * fiftyP, tone: "rose" },
                  { label: "4", widthPct: 4.3 * fiftyP, tone: "neutral", dashed: true },
                ]}
              />

              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 14 }}>
                {fiftyP > 0.2
                  ? "backups repair corrupted files — not a poisoned plan"
                  : "local checkpoints only recover 35 of 95 failures"}
              </div>

              {/* Replay Rail (zero text/arc collision + animated derailment packet!) */}
              {replayP > 0.01 ? (
                <div
                  style={{
                    marginTop: 36,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.rose.border}`,
                    borderRadius: 20,
                    padding: "20px 24px",
                    opacity: Math.min(1, replayP * 3),
                  }}
                >
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: ROSE, marginBottom: 6 }}>
                    REPLAY: SAME POISONED PLAN → SAME DERAILMENT
                  </div>
                  <svg width={776} height={224} viewBox="0 0 776 224">
                    {/* Main emerald rail */}
                    <line x1={26} y1={74} x2={750} y2={74} stroke={EMERALD} strokeWidth={6} strokeLinecap="round" opacity={0.45} />
                    {/* Rewind arc back to Step 18 — peaks at y=38, cleanly BELOW "DISK REWOUND" at y=20! */}
                    <path d="M 380 62 C 330 30, 230 30, 192 62" fill="none" stroke={CYAN} strokeWidth={3} strokeDasharray="6 5" />
                    <polygon points="186,66 196,52 203,64" fill={CYAN} />
                    <text x={285} y={20} textAnchor="middle" fill={CYAN} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={800}>
                      DISK REWOUND
                    </text>

                    {/* Rewound agent node */}
                    <circle cx={180} cy={74} r={13} fill={AMBER} stroke={TOKENS.colors.textPrimary} strokeWidth={3} />
                    <text x={180} y={114} textAnchor="middle" fill={AMBER} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
                      SAME PLAN
                    </text>

                    {/* Identical rose derailed spur + animated travelling packet */}
                    <SvgPathDraw d="M 180 74 C 390 80, 480 178, 742 190" progress={replayP} tone="rose" strokeWidth={7} />
                    {frame >= invalidatingCue + 12 ? (
                      <g opacity={Math.min(1, replayP * 2)}>
                        <circle cx={replayDot.x} cy={replayDot.y} r={16} fill={TONE_STYLES.rose.glow} />
                        <circle cx={replayDot.x} cy={replayDot.y} r={7.5} fill={ROSE} stroke={TOKENS.colors.textPrimary} strokeWidth={2} />
                      </g>
                    ) : null}

                    {/* Label seated cleanly in wide open pocket above spur & below rail */}
                    <rect
                      x={468}
                      y={96}
                      width={268}
                      height={36}
                      rx={10}
                      fill={TONE_STYLES.rose.bg}
                      stroke={ROSE}
                      strokeWidth={1.6}
                      opacity={Math.min(1, replayP * 2)}
                    />
                    <text
                      x={602}
                      y={120}
                      textAnchor="middle"
                      fill={ROSE}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={19}
                      fontWeight={900}
                      opacity={Math.min(1, replayP * 2)}
                    >
                      identical derailment ↺
                    </text>
                  </svg>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
