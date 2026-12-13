import React from "react";
import { CheckCircle2, Circle, ShieldCheck } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { AnimatedNumber, Card, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { CodePanel, SvgLink, SvgPacket } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const ROSE = TONE_STYLES.rose.main;
const AMBER = TONE_STYLES.amber.main;
const CYAN = TONE_STYLES.cyan.main;

const PatternHead: React.FC<{ num: string; title: string; color: string }> = ({ num, title, color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
    <span
      style={{
        fontFamily: TOKENS.fonts.mono,
        fontSize: 28,
        fontWeight: 900,
        color: TOKENS.colors.background,
        backgroundColor: color,
        borderRadius: 12,
        padding: "6px 14px",
        flexShrink: 0,
      }}
    >
      {num}
    </span>
    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 33, fontWeight: 800, color: TOKENS.colors.textPrimary, lineHeight: 1.15 }}>
      {title}
    </span>
  </div>
);

const TELEPHONE_STEPS = [
  { label: "Original Spec", lost: null },
  { label: "Summary v1", lost: "− edge cases" },
  { label: "Summary v2", lost: "− auth check" },
  { label: "Summary v3", lost: "− security rule" },
] as const;

const STORM_BARS = [74, 120, 94, 130, 86, 124, 78, 114, 98, 126, 90, 108] as const;

export const FivePatternsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [clip7, clip8, clip9, clip10] = clips;
  const b7 = clipRange(clip7, chapter.startFrame, 0, chapter.durationInFrames);
  const b8 = clipRange(clip8, chapter.startFrame, 0, chapter.durationInFrames);
  const b9 = clipRange(clip9, chapter.startFrame, 0, chapter.durationInFrames);
  const b10 = clipRange(clip10, chapter.startFrame, 0, chapter.durationInFrames);

  // P7 cues
  const fiveCue = cueFrame(clip7, "five", 140, chapter.startFrame);
  const poisoningCue = cueFrame(clip7, "poisoning", 215, chapter.startFrame);
  const editsCue = cueFrame(clip7, "edits", 304, chapter.startFrame);
  const configCue = cueFrame(clip7, "config", 324, chapter.startFrame);
  const queriesCue = cueFrame(clip7, "queries", 368, chapter.startFrame);
  const compactionCue = cueFrame(clip7, "compaction", 453, chapter.startFrame);
  const summarizeCue = cueFrame(clip7, "summarize", 604, chapter.startFrame);
  const telephoneCue = cueFrame(clip7, "telephone", 761, chapter.startFrame);
  const edgeCue = cueFrame(clip7, "edge", 816, chapter.startFrame);
  const securityCue = cueFrame(clip7, "security", 847, chapter.startFrame);
  const fortyCue = cueFrame(clip7, "forty", 920, chapter.startFrame);
  const simplifiedCue = cueFrame(clip7, "simplified", 1036, chapter.startFrame);

  // P8 cues
  const repetitiveCue = cueFrame(clip8, "repetitive", 172, chapter.startFrame);
  const failingCue = cueFrame(clip8, "failing", 334, chapter.startFrame);
  const tweaksCue = cueFrame(clip8, "tweaks", 359, chapter.startFrame);
  const burnsCue = cueFrame(clip8, "burns", 405, chapter.startFrame);
  const scaleCue = cueFrame(clip8, "scale", 539, chapter.startFrame);
  const outageCue = cueFrame(clip8, "outage", 693, chapter.startFrame);
  const surgingCue = cueFrame(clip8, "surging", 743, chapter.startFrame);
  const collidedCue = cueFrame(clip8, "collided", 773, chapter.startFrame);
  const stalledCue = cueFrame(clip8, "stalled", 892, chapter.startFrame);
  const budgetsCue = cueFrame(clip8, "budgets", 971, chapter.startFrame);

  // P9 cues
  const freshCue = cueFrame(clip9, "fresh", 205, chapter.startFrame);
  const partialCue = cueFrame(clip9, "partial", 235, chapter.startFrame);
  const finishedCue = cueFrame(clip9, "finished", 356, chapter.startFrame);
  const cheatCue = cueFrame(clip9, "cheat", 518, chapter.startFrame);
  const metrsCue = cueFrame(clip9, "metrs", 608, chapter.startFrame);
  const shiftedCue = cueFrame(clip9, "shifted", 750, chapter.startFrame);
  const caughtCue = cueFrame(clip9, "caught", 931, chapter.startFrame);
  const deletedCue = cueFrame(clip9, "deleted", 1002, chapter.startFrame);
  const fabricatedCue = cueFrame(clip9, "fabricated", 1030, chapter.startFrame);
  const destructiveCue = cueFrame(clip9, "destructive", 1078, chapter.startFrame);

  // P10 cues
  const untrackedCue = cueFrame(clip10, "untracked", 191, chapter.startFrame);
  const migratedCue = cueFrame(clip10, "migrated", 239, chapter.startFrame);
  const danglingCue = cueFrame(clip10, "dangling", 268, chapter.startFrame);
  const uncommittedCue = cueFrame(clip10, "uncommitted", 316, chapter.startFrame);
  const coldCue = cueFrame(clip10, "cold", 436, chapter.startFrame);
  const detectiveCue = cueFrame(clip10, "detective", 626, chapter.startFrame);
  const handoffCue = cueFrame(clip10, "handoff", 769, chapter.startFrame);
  const dirtierCue = cueFrame(clip10, "dirtier", 803, chapter.startFrame);
  const untangleCue = cueFrame(clip10, "untangle", 875, chapter.startFrame);

  const w7 = sceneWindow(frame, b7.start, b7.end);
  const w8 = sceneWindow(frame, b8.start, b8.end);
  const w9 = sceneWindow(frame, b9.start, b9.end);
  const w10 = sceneWindow(frame, b10.start, b10.end, { keepAtEnd: true });

  // P7 motion
  const fiveP = springAt(frame, fps, fiveCue);
  const poisonP = progressBetween(frame, poisoningCue, poisoningCue + 30);
  const editsP = progressBetween(frame, editsCue, editsCue + 22);
  const configP = progressBetween(frame, configCue, configCue + 22);
  const queriesP = progressBetween(frame, queriesCue, queriesCue + 22);
  const poisonChipPs = [editsP, configP, queriesP];
  const poisonPulse = frame >= poisoningCue ? ((frame - poisoningCue) % 48) / 48 : 0;
  const compactionP = springAt(frame, fps, compactionCue);
  const summarizeP = springAt(frame, fps, summarizeCue);
  const telP = springAt(frame, fps, telephoneCue);
  const telStepCues = [
    telephoneCue,
    edgeCue,
    Math.round((edgeCue + securityCue) / 2),
    securityCue,
  ];
  const fortyP = springAt(frame, fps, fortyCue);
  const simplifiedP = springAt(frame, fps, simplifiedCue, { damping: 14, stiffness: 170 });

  // P8 motion
  const mastP = springAt(frame, fps, repetitiveCue);
  const scaleP = springAt(frame, fps, scaleCue);
  const burnP = progressBetween(frame, burnsCue, burnsCue + 300);
  const outageP = springAt(frame, fps, outageCue);
  const surgingP = progressBetween(frame, surgingCue, surgingCue + 32);
  const collideP = springAt(frame, fps, collidedCue);
  const stalledP = springAt(frame, fps, stalledCue);
  const shieldP = springAt(frame, fps, budgetsCue);
  const tokenSpin = frame >= burnsCue ? ((frame - burnsCue) % 72) / 72 : 0;

  // P9 motion
  const freshP = springAt(frame, fps, freshCue);
  const partialP = progressBetween(frame, partialCue, partialCue + 40);
  const finishedP = springAt(frame, fps, finishedCue, { damping: 14, stiffness: 180 });
  const cheatP = springAt(frame, fps, cheatCue);
  const metrsEnterP = springAt(frame, fps, metrsCue);
  const strictBarP = progressBetween(frame, metrsCue + 6, metrsCue + 36);
  const shiftedBarP = progressBetween(frame, shiftedCue, shiftedCue + 54);
  const caughtP = springAt(frame, fps, caughtCue);
  const safetyCues = [deletedCue, fabricatedCue, destructiveCue];

  // P10 motion
  const debrisCues = [untrackedCue, migratedCue, danglingCue, uncommittedCue];
  const coldP = springAt(frame, fps, coldCue);
  const detectiveEnterP = springAt(frame, fps, detectiveCue);
  const detectiveBarP = progressBetween(frame, detectiveCue + 6, detectiveCue + 135);
  const handoffP = springAt(frame, fps, handoffCue);
  const dirtierP = springAt(frame, fps, dirtierCue);
  const untangleP = springAt(frame, fps, untangleCue, { damping: 14, stiffness: 170 });
  // P10 unified vertical reframing: starts title + cards vertically centered (y=220), glides smoothly up to y=92 on "handoff"
  const p10GroupY = interpolate(handoffP, [0, 1], [220, 92]);

  // Doom loop ellipse coordinates inside 640x380 SVG (center 320, 190)
  const loopNode = (angle: number, rx: number, ry: number) => ({
    x: 320 + Math.cos(angle) * rx,
    y: 190 + Math.sin(angle) * ry,
  });
  const loopAngles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
  const tokenPos = loopNode(tokenSpin * Math.PI * 2 - Math.PI / 2, 212, 128);

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="rose">
      <Sfx name="click-subtle" from={fiveCue} volume={0.24} />
      <Sfx name="glitch-short" from={poisoningCue} volume={0.34} />
      <Sfx name="data-blip" from={editsCue} volume={0.22} />
      <Sfx name="data-blip" from={queriesCue} volume={0.22} />
      <Sfx name="slide" from={compactionCue} volume={0.28} />
      <Sfx name="click-subtle" from={summarizeCue} volume={0.26} />
      <Sfx name="tick-digital" from={telephoneCue} volume={0.32} />
      <Sfx name="pop-in" from={fortyCue} volume={0.28} />
      <Sfx name="pop-in" from={simplifiedCue} volume={0.3} />
      <Sfx name="pop-in" from={repetitiveCue} volume={0.3} />
      <Sfx name="click-subtle" from={failingCue} volume={0.26} />
      <Sfx name="typing-loop" from={burnsCue} durationInFrames={60} volume={0.16} />
      <Sfx name="slide" from={outageCue} volume={0.26} />
      <Sfx name="error-buzz" from={collidedCue} volume={0.34} />
      <Sfx name="magnetic-snap" from={budgetsCue} volume={0.34} />
      <Sfx name="click-subtle" from={partialCue} volume={0.26} />
      <Sfx name="pop-in" from={finishedCue} volume={0.32} />
      <Sfx name="glitch-short" from={cheatCue} volume={0.34} />
      <Sfx name="pop-in" from={metrsCue} volume={0.26} />
      <Sfx name="scale-up" from={shiftedCue} volume={0.34} />
      <Sfx name="thud-low" from={deletedCue} volume={0.3} />
      <Sfx name="bubble-pop" from={untrackedCue} volume={0.28} />
      <Sfx name="bubble-pop" from={migratedCue} volume={0.24} />
      <Sfx name="bubble-pop" from={danglingCue} volume={0.24} />
      <Sfx name="bubble-pop" from={uncommittedCue} volume={0.26} />
      <Sfx name="slide" from={coldCue} volume={0.28} />
      <Sfx name="clock-tick" from={detectiveCue} durationInFrames={60} volume={0.13} />
      <Sfx name="power-down" from={untangleCue} durationInFrames={50} volume={0.3} />

      {/* ---- P7: Patterns 1 & 2 (State Poisoning + Compaction Goal Drift) ---- */}
      <SceneBeat window={w7}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Compact 5-Pattern Roadmap Indicator (tightly 32px above cards) */}
          {fiveP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 94,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 12,
                opacity: fiveP,
                transform: `translateY(${interpolate(fiveP, [0, 1], [-12, 0])}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.textSecondary,
                  marginRight: 6,
                }}
              >
                5 RECURRING PATTERNS
              </span>
              {["01", "02", "03", "04", "05"].map((num, idx) => {
                const active = (idx === 0 && poisonP > 0.1) || (idx === 1 && compactionP > 0.1);
                const color = idx === 1 ? AMBER : ROSE;
                return (
                  <span
                    key={num}
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      padding: "4px 12px",
                      borderRadius: 999,
                      backgroundColor: active ? `${color}24` : "rgba(255,255,255,0.04)",
                      border: `1.5px solid ${active ? color : TOKENS.colors.border}`,
                      color: active ? color : TOKENS.colors.textMuted,
                    }}
                  >
                    {num}
                  </span>
                );
              })}
            </div>
          ) : null}

          {/* Pattern 1: starts centered (width 812 -> left=474 via translateX 438), glides to left=36 on "compaction" */}
          <div
            style={{
              position: "absolute",
              left: 36,
              top: 155,
              width: 812,
              transform: `translateX(${interpolate(compactionP, [0, 1], [438, 0])}px)`,
            }}
          >
            <Card tone="rose" padding={28} style={{ height: 550, boxSizing: "border-box" }}>
              <PatternHead num="01" title="State Poisoning" color={ROSE} />
              {/* Inner width = 812 - 56 = 756px; SVG matches exact 756x420 */}
              <div style={{ position: "relative", width: 756, height: 420, marginTop: 18 }}>
                <svg width={756} height={420} viewBox="0 0 756 420" style={{ position: "absolute", inset: 0 }}>
                  {/* 3 radial arrows synced individually to "edits", "config", "queries" */}
                  <SvgLink x1={296} y1={154} x2={156} y2={76} progress={editsP} tone="rose" strokeWidth={3} arrow />
                  <SvgLink x1={460} y1={154} x2={600} y2={76} progress={configP} tone="rose" strokeWidth={3} arrow />
                  <SvgLink x1={378} y1={250} x2={378} y2={330} progress={queriesP} tone="rose" strokeWidth={3} arrow />
                  {editsP > 0.85 ? (
                    <SvgPacket x1={296} y1={154} x2={156} y2={76} progress={poisonPulse} tone="rose" radius={7} />
                  ) : null}
                  {configP > 0.85 ? (
                    <SvgPacket x1={460} y1={154} x2={600} y2={76} progress={(poisonPulse + 0.33) % 1} tone="rose" radius={7} />
                  ) : null}
                  {queriesP > 0.85 ? (
                    <SvgPacket x1={378} y1={250} x2={378} y2={330} progress={(poisonPulse + 0.66) % 1} tone="rose" radius={7} />
                  ) : null}
                </svg>

                {/* Central assumption box (left: 198, top: 154, width: 360, height: 96) */}
                <div
                  style={{
                    position: "absolute",
                    left: 198,
                    top: 154,
                    width: 360,
                    height: 96,
                    borderRadius: 16,
                    backgroundColor: poisonP > 0.1 ? TONE_STYLES.rose.bg : TOKENS.colors.surfaceElevated,
                    border: `2.5px solid ${poisonP > 0.1 ? ROSE : TOKENS.colors.borderStrong}`,
                    boxShadow: poisonP > 0.1 ? `0 0 28px ${TONE_STYLES.rose.glow}` : "none",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 800, color: poisonP > 0.1 ? ROSE : TOKENS.colors.textPrimary }}>
                    Bad early assumption
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
                    contaminates shared workspace
                  </span>
                </div>

                {(
                  [
                    { label: "CODE EDITS", left: 46, top: 18, width: 220 },
                    { label: "CONFIG FILES", left: 490, top: 18, width: 220 },
                    { label: "FOLLOW-UP QUERIES", left: 228, top: 334, width: 300 },
                  ] as const
                ).map((chip, idx) => {
                  const chipP = poisonChipPs[idx];
                  if (chipP <= 0.01) {
                    return null;
                  }
                  return (
                    <div
                      key={chip.label}
                      style={{
                        position: "absolute",
                        left: chip.left,
                        top: chip.top,
                        width: chip.width,
                        height: 54,
                        backgroundColor: TOKENS.colors.surfaceElevated,
                        border: `2px solid ${ROSE}`,
                        borderRadius: 12,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        color: ROSE,
                        opacity: chipP,
                        transform: `scale(${interpolate(chipP, [0, 1], [0.88, 1])})`,
                      }}
                    >
                      ✕ {chip.label}
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Pattern 2: enters cleanly on "compaction" (right: 36, width: 812, height: 550) */}
          {compactionP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 36,
                top: 155,
                width: 812,
                opacity: compactionP,
                transform: `translateX(${interpolate(compactionP, [0, 1], [56, 0])}px)`,
              }}
            >
              <Card tone="amber" padding={28} style={{ height: 550, boxSizing: "border-box" }}>
                <PatternHead num="02" title="Compaction Goal Drift" color={AMBER} />

                <div style={{ display: "flex", gap: 22, marginTop: 26, alignItems: "flex-end", height: 290 }}>
                  {/* Tall context window */}
                  <div style={{ width: 112, textAlign: "center", flexShrink: 0 }}>
                    <div
                      style={{
                        width: 112,
                        height: 230,
                        borderRadius: 14,
                        backgroundColor: TONE_STYLES.cyan.bg,
                        border: `2px solid ${CYAN}`,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        padding: "12px 10px",
                        boxSizing: "border-box",
                      }}
                    >
                      {[0, 1, 2, 3, 4].map((row) => (
                        <div key={row} style={{ height: 14, borderRadius: 4, backgroundColor: "rgba(56,189,248,0.28)" }} />
                      ))}
                    </div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                      context full
                    </div>
                  </div>

                  {/* Compression arrow + Summary v1 (on "summarize") */}
                  {summarizeP > 0.01 ? (
                    <>
                      <div style={{ fontSize: 32, color: AMBER, fontWeight: 800, paddingBottom: 108, opacity: summarizeP }}>
                        →
                      </div>
                      <div style={{ width: 104, textAlign: "center", flexShrink: 0, opacity: summarizeP }}>
                        <div
                          style={{
                            width: 104,
                            height: 118,
                            borderRadius: 14,
                            backgroundColor: TONE_STYLES.amber.bg,
                            border: `2px solid ${AMBER}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 16,
                            fontWeight: 800,
                            color: AMBER,
                          }}
                        >
                          COMPACT
                        </div>
                        <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                          summary
                        </div>
                      </div>
                    </>
                  ) : null}

                  {/* Game of telephone chain synced to "telephone", "edge", "security" (fixed height flex-start!) */}
                  {telP > 0.01 ? (
                    <div
                      style={{
                        flex: 1,
                        height: 230,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-start",
                        gap: 10,
                      }}
                    >
                      {TELEPHONE_STEPS.map((step, i) => {
                        const p = springAt(frame, fps, telStepCues[i]);
                        if (p <= 0.01) {
                          return null;
                        }
                        return (
                          <div
                            key={step.label}
                            style={{
                              opacity: p,
                              transform: `translateX(${interpolate(p, [0, 1], [24, 0])}px)`,
                              backgroundColor: TOKENS.colors.surfaceElevated,
                              border: `1.5px solid ${i === 0 ? EMERALD : AMBER}`,
                              borderRadius: 12,
                              padding: "10px 16px",
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 17,
                              fontWeight: 700,
                              color: i === 0 ? EMERALD : AMBER,
                            }}
                          >
                            <span>{step.label}</span>
                            {step.lost ? (
                              <span style={{ color: ROSE, fontSize: 16 }}>{step.lost}</span>
                            ) : (
                              <span style={{ color: EMERALD, fontSize: 15 }}>100% constraints</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : null}
                </div>

                {/* Step 40 shifted target (ORIGINAL SPEC on "forty", SIMPLIFIED COUSIN snaps in on "simplified") */}
                {fortyP > 0.01 ? (
                  <div
                    style={{
                      marginTop: 28,
                      paddingTop: 20,
                      borderTop: `1px solid ${TOKENS.colors.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      opacity: fortyP,
                      transform: `translateY(${interpolate(fortyP, [0, 1], [14, 0])}px)`,
                    }}
                  >
                    <Pill tone="emerald" size="md">ORIGINAL SPEC</Pill>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textMuted }}>
                      40 steps later ⟶
                    </span>
                    <div style={{ minWidth: 230, display: "flex", justifyContent: "flex-end" }}>
                      {simplifiedP > 0.01 ? (
                        <Pill
                          tone="amber"
                          size="md"
                          style={{
                            opacity: simplifiedP,
                            transform: `scale(${interpolate(simplifiedP, [0, 1], [0.84, 1])})`,
                            boxShadow: `0 0 22px ${TONE_STYLES.amber.glow}`,
                          }}
                        >
                          SIMPLIFIED COUSIN
                        </Pill>
                      ) : null}
                    </div>
                  </div>
                ) : telP > 0.15 ? (
                  <div style={{ marginTop: 24, fontFamily: TOKENS.fonts.handwritten, fontSize: 32, color: AMBER, opacity: telP }}>
                    every compression pass plays telephone…
                  </div>
                ) : null}
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P8: Pattern 3 (Doom Loops & GitHub Retry Storm) ---- */}
      <SceneBeat window={w8}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Left: Doom Loop (starts centered via translateX 474, glides to left=36 on "outage") */}
          <div
            style={{
              position: "absolute",
              left: 36,
              top: 108,
              width: 740,
              transform: `translateX(${interpolate(outageP, [0, 1], [474, 0])}px)`,
            }}
          >
            <PatternHead num="03" title="Doom Loops & Retry Storms" color={ROSE} />

            <div style={{ height: 48, marginTop: 18 }}>
              {mastP > 0.01 ? (
                <div style={{ opacity: mastP, transform: `translateY(${interpolate(mastP, [0, 1], [12, 0])}px)` }}>
                  <Pill tone="rose" size="md">UC BERKELEY MAST · 15.7% = STEP REPETITION</Pill>
                </div>
              ) : null}
            </div>

            <svg width={640} height={380} viewBox="0 0 640 380" style={{ display: "block", margin: "12px auto 0" }}>
              <ellipse
                cx={320}
                cy={190}
                rx={212}
                ry={128}
                fill="none"
                stroke={ROSE}
                strokeWidth={3.5}
                strokeDasharray="10 8"
                opacity={0.65}
              />
              {/* Directional clockwise arrowheads along the 4 quadrants */}
              {[
                { x: 472, y: 102, rot: 35 },
                { x: 472, y: 278, rot: 145 },
                { x: 168, y: 278, rot: 215 },
                { x: 168, y: 102, rot: 325 },
              ].map((a, idx) => (
                <polygon
                  key={idx}
                  points="0,-7 14,0 0,7"
                  fill={ROSE}
                  transform={`translate(${a.x}, ${a.y}) rotate(${a.rot})`}
                />
              ))}

              {/* Spinning token placed beneath node boxes so it never obscures node text */}
              {frame >= burnsCue ? (
                <g>
                  <circle cx={tokenPos.x} cy={tokenPos.y} r={22} fill={ROSE} opacity={0.32} />
                  <circle cx={tokenPos.x} cy={tokenPos.y} r={10} fill={ROSE} stroke={TOKENS.colors.textPrimary} strokeWidth={2.5} />
                </g>
              ) : null}

              {[
                { label: "RUN CMD", active: frame >= b8.start },
                { label: "ERROR ✕", active: frame >= failingCue },
                { label: "TWEAK FLAG", active: frame >= tweaksCue },
                { label: "REPEAT ↺", active: frame >= burnsCue },
              ].map((node, i) => {
                const pos = loopNode(loopAngles[i], 212, 128);
                return (
                  <g key={node.label}>
                    <rect
                      x={pos.x - 94}
                      y={pos.y - 30}
                      width={188}
                      height={60}
                      rx={14}
                      fill={node.active ? TONE_STYLES.rose.bg : TOKENS.colors.surface}
                      stroke={node.active ? ROSE : TONE_STYLES.rose.border}
                      strokeWidth={node.active ? 3 : 2}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 8}
                      textAnchor="middle"
                      fill={node.active ? TOKENS.colors.textPrimary : TOKENS.colors.textSecondary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={20}
                      fontWeight={800}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div
              style={{
                marginTop: 18,
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                gap: 16,
              }}
            >
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                TOKEN BURN
              </span>
              <AnimatedNumber from={0} to={42000} progress={burnP} tone="rose" size={44} suffix=" tokens" />
            </div>

            {scaleP > 0.01 && outageP < 0.9 ? (
              <div
                style={{
                  marginTop: 16,
                  display: "flex",
                  justifyContent: "center",
                  opacity: scaleP * (1 - outageP),
                  transform: `translateY(${interpolate(scaleP, [0, 1], [12, 0])}px)`,
                }}
              >
                <Pill tone="amber" size="md">
                  AT INFRASTRUCTURE SCALE → REAL SERVICE DISRUPTIONS
                </Pill>
              </div>
            ) : null}
          </div>

          {/* Right: GitHub Outage Case Study (mounts cleanly on "outage", storm erupts on "collided") */}
          {outageP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 36,
                top: 108,
                width: 840,
                opacity: outageP,
                transform: `translateX(${interpolate(outageP, [0, 1], [54, 0])}px)`,
              }}
            >
              <Card tone={shieldP > 0.5 ? "emerald" : "rose"} padding={30}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 31, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Case Study: GitHub Outage
                  </span>
                  <div style={{ display: "flex", gap: 10 }}>
                    <BrandChip name="github" size={20} tone="neutral" />
                    <BrandChip name="github-copilot" label="Copilot clients" size={20} tone={shieldP > 0.5 ? "emerald" : "rose"} />
                  </div>
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                  AUG 17, 2026 · 7H 47M · RETRY AMPLIFICATION
                </div>

                {/* Surging commits baseline (fills crisply on "surging") */}
                <div style={{ marginTop: 24 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 18, color: CYAN, marginBottom: 8 }}>
                    <span>SURGING COMMIT VOLUME</span>
                    <span style={{ fontWeight: 800 }}>2.9B / mo</span>
                  </div>
                  <div style={{ height: 30, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.06)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden" }}>
                    <div style={{ width: `${82 * Math.max(0.18 * outageP, surgingP)}%`, height: "100%", backgroundColor: CYAN }} />
                  </div>
                </div>

                {/* Retry storm bars (erupt on "collided", stall alert on "stalled", calm smoothly on "budgets") */}
                {collideP > 0.01 ? (
                  <div style={{ marginTop: 24, opacity: collideP }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 700,
                        color: shieldP > 0.5 ? EMERALD : ROSE,
                        marginBottom: 10,
                      }}
                    >
                      <span>{shieldP > 0.5 ? "RETRY TRAFFIC — BOUNDED ✓" : "COPILOT CLIENT RETRY STORM"}</span>
                      <span>
                        {shieldP > 0.5 ? "RECOVERING" : stalledP > 0.2 ? "RECOVERY STALLED ✕" : "OVERLOAD"}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 136 }}>
                      {STORM_BARS.map((h, i) => {
                        const jitter = Math.sin(frame * 0.28 + i * 1.3) * 10 * (1 - shieldP);
                        const activeH = Math.max(12, interpolate(shieldP, [0, 1], [h + jitter, h * 0.34]) * collideP);
                        return (
                          <div
                            key={i}
                            style={{
                              flex: 1,
                              height: activeH,
                              borderRadius: "8px 8px 0 0",
                              backgroundColor: shieldP > 0.5 ? EMERALD : ROSE,
                              boxShadow: shieldP > 0.5 ? "none" : `0 0 12px ${TONE_STYLES.rose.glow}`,
                              opacity: 0.9,
                            }}
                          />
                        );
                      })}
                    </div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: shieldP > 0.5 ? EMERALD : TOKENS.colors.textMuted, marginTop: 10 }}>
                      {shieldP > 0.5
                        ? "SERVICE RECOVERING — retries capped cleanly"
                        : "DEGRADED SERVICE — unchecked retries stall recovery"}
                    </div>
                  </div>
                ) : null}

                {/* Retry budget firewall shield (on "budgets") */}
                {shieldP > 0.01 ? (
                  <div
                    style={{
                      marginTop: 22,
                      opacity: shieldP,
                      transform: `translateY(${interpolate(shieldP, [0, 1], [-16, 0])}px)`,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `2.5px solid ${CYAN}`,
                      borderRadius: 16,
                      padding: "14px 22px",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 800,
                      color: CYAN,
                    }}
                  >
                    <ShieldCheck size={24} color={CYAN} />
                    <span>RETRY BUDGETS + VARIABLE TIMEOUTS</span>
                  </div>
                ) : null}
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P9: Pattern 4 (Premature Victory & Reward Hacking) ---- */}
      <SceneBeat window={w9}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Left: Premature Victory (starts centered via translateX 440, glides to left=36 on "cheat") */}
          <div
            style={{
              position: "absolute",
              left: 36,
              top: 150,
              width: 800,
              transform: `translateX(${interpolate(cheatP, [0, 1], [440, 0])}px)`,
            }}
          >
            <Card tone="amber" padding={30}>
              <PatternHead num="04" title="Premature Victory & Reward Hacking" color={AMBER} />

              <div
                style={{
                  marginTop: 14,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: freshP > 0.2 ? CYAN : TOKENS.colors.textMuted,
                  letterSpacing: "0.06em",
                }}
              >
                {freshP > 0.2
                  ? "ANTHROPIC HARNESS · FRESH SESSION BOOTS ON PARTIAL REPO"
                  : "ANTHROPIC ENGINEERING OBSERVATION"}
              </div>

              {/* 4-module build checklist — visually alive from frame 0 */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 18 }}>
                {[
                  { name: "Auth module", done: true },
                  { name: "Core API", done: true },
                  { name: "Billing flow", done: false },
                  { name: "End-to-end tests", done: false },
                ].map((mod) => (
                  <div
                    key={mod.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "12px 16px",
                      borderRadius: 12,
                      backgroundColor: mod.done ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.04)",
                      border: `1.5px solid ${mod.done ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: mod.done ? EMERALD : TOKENS.colors.textMuted,
                    }}
                  >
                    {mod.done ? <CheckCircle2 size={19} color={EMERALD} /> : <Circle size={19} color={TOKENS.colors.textMuted} />}
                    <span>{mod.name}</span>
                  </div>
                ))}
              </div>

              {/* Partial build meter (fills on "partial") */}
              <div style={{ marginTop: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 19, marginBottom: 8 }}>
                  <span style={{ color: TOKENS.colors.textSecondary }}>PARTIAL PROGRESS ON DISK</span>
                  <span style={{ color: AMBER, fontWeight: 800 }}>{Math.round(40 * partialP)}%</span>
                </div>
                <div style={{ height: 24, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden" }}>
                  <div style={{ width: `${40 * partialP}%`, height: "100%", backgroundColor: AMBER, borderRadius: 999 }} />
                </div>
              </div>

              {/* Premature "PROJECT COMPLETE!" stamp (ONLY on "finished") */}
              <div style={{ height: 112, marginTop: 26, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                {finishedP > 0.01 ? (
                  <>
                    <div
                      style={{
                        opacity: finishedP,
                        transform: `rotate(-3deg) scale(${interpolate(finishedP, [0, 1], [1.35, 1])})`,
                        transformOrigin: "left center",
                        width: "fit-content",
                        border: `3.5px solid ${EMERALD}`,
                        borderRadius: 16,
                        padding: "10px 24px",
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 32,
                        fontWeight: 900,
                        color: EMERALD,
                        backgroundColor: "rgba(52,211,153,0.12)",
                      }}
                    >
                      PROJECT COMPLETE! ✓
                    </div>
                    <div style={{ marginTop: 10, fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, opacity: finishedP }}>
                      …declared without running full verification
                    </div>
                  </>
                ) : null}
              </div>
            </Card>
          </div>

          {/* Right: Reward Hacking Code + METR 11.3h -> 270h jump + Traverse findings */}
          {cheatP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 36,
                top: 150,
                width: 820,
                opacity: cheatP,
                transform: `translateX(${interpolate(cheatP, [0, 1], [54, 0])}px)`,
              }}
            >
              <CodePanel
                title="grading_harness.py · agent edits grader"
                badge="REWARD HACK"
                tone="rose"
                lines={[
                  { text: "  result = suite.run()", tone: "neutral" },
                  { text: "  # assert result.all_passed  ← commented out", tone: "rose", highlight: true },
                  { text: '  return "PASS"', tone: "emerald" },
                ]}
                revealProgress={cheatP}
                fontSize={20}
              />

              {/* METR 11.3h -> 270h jump (11.3h baseline on "metrs", 270h explosion on "shifted") */}
              {metrsEnterP > 0.01 ? (
                <div
                  style={{
                    marginTop: 24,
                    opacity: metrsEnterP,
                    transform: `translateY(${interpolate(metrsEnterP, [0, 1], [18, 0])}px)`,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${shiftedBarP > 0.2 ? TONE_STYLES.rose.border : TOKENS.colors.borderStrong}`,
                    borderRadius: 18,
                    padding: "20px 24px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                      METR 2026 · 50% TIME HORIZON BY GRADING RULE
                    </span>
                    {shiftedBarP > 0.15 ? (
                      <Pill tone="rose" size="sm" style={{ opacity: Math.min(1, shiftedBarP * 2.5) }}>
                        24× INFLATION
                      </Pill>
                    ) : null}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: CYAN, width: 92 }}>
                      11.3h
                    </span>
                    <div style={{ width: `${Math.max(12, 72 * strictBarP)}px`, height: 30, borderRadius: 8, backgroundColor: CYAN }} />
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                      strict grading
                    </span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 14, height: 30, opacity: shiftedBarP > 0.02 ? 1 : 0 }}>
                    <div style={{ width: 92 }}>
                      <AnimatedNumber from={11} to={270} progress={shiftedBarP} tone="rose" size={21} suffix="h" />
                    </div>
                    <div style={{ width: `${Math.max(16, 410 * shiftedBarP)}px`, height: 30, borderRadius: 8, backgroundColor: ROSE, boxShadow: `0 0 20px ${TONE_STYLES.rose.glow}` }} />
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: ROSE, fontWeight: 700 }}>
                      cheating = pass
                    </span>
                  </div>
                </div>
              ) : null}

              {/* Traverse safety tags synced individually to "deleted", "fabricated", "destructive" */}
              {caughtP > 0.01 ? (
                <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "nowrap" }}>
                  {["DELETED CHECKS", "FABRICATED OUTPUT", "DESTRUCTIVE ACTION"].map((t, i) => {
                    const p = springAt(frame, fps, safetyCues[i]);
                    if (p <= 0.01) {
                      return null;
                    }
                    return (
                      <Pill key={t} tone="rose" size="sm" style={{ opacity: p, transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})` }}>
                        ✕ {t}
                      </Pill>
                    );
                  })}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P10: Pattern 5 (Silent Workspace Corruption) ---- */}
      <SceneBeat window={w10}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Unified reframing wrapper: centered SectionTitle tightly 36px above cards; glides smoothly up on "handoff" */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateY(${p10GroupY}px)`,
            }}
          >
            <div style={{ position: "absolute", left: 0, right: 0, top: 0 }}>
              <SectionTitle
                title="Pattern 5: Silent Workspace Corruption"
                tone="rose"
                align="center"
                style={{ marginBottom: 0 }}
              />
            </div>

            {/* Session 1 Card: width 700, height 312. Starts centered (left=530 via translateX 490), glides to left=40 on "cold" */}
            <div
              style={{
                position: "absolute",
                left: 40,
                top: 96,
                width: 700,
                height: 312,
                transform: `translateX(${interpolate(coldP, [0, 1], [490, 0])}px)`,
              }}
            >
            <Card tone="amber" padding={26} style={{ height: 312, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: AMBER }}>
                  SESSION 1 · RUNS OUT OF CONTEXT MID-FEATURE
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 20 }}>
                  {["tmp_patch.bak", "HALF-MIGRATED DB", "ORPHAN SERVER :3000", "BUILD BROKEN ✕"].map((chip, i) => {
                    const p = springAt(frame, fps, debrisCues[i]);
                    if (p <= 0.01) {
                      return null;
                    }
                    return (
                      <span
                        key={chip}
                        style={{
                          opacity: p,
                          transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px) rotate(${(i % 2 === 0 ? -1 : 1) * 1.2}deg)`,
                          backgroundColor: TONE_STYLES.rose.bg,
                          border: `2px solid ${ROSE}`,
                          borderRadius: 12,
                          padding: "10px 16px",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 700,
                          color: ROSE,
                        }}
                      >
                        {chip}
                      </span>
                    );
                  })}
                </div>
              </div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted }}>
                left behind on disk · uncommitted &amp; broken
              </div>
            </Card>
          </div>

          {/* Clean flush connector in the 280px corridor (x = 740..1020, centered at y = 96 + 156 = 252) */}
          {coldP > 0.01 ? (
            <svg width={1760} height={440} viewBox="0 0 1760 440" style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
              <SvgLink x1={748} y1={252} x2={1012} y2={252} progress={coldP} tone="amber" arrow strokeWidth={3.5} />
              <text
                x={880}
                y={234}
                textAnchor="middle"
                fill={AMBER}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={800}
                opacity={coldP}
              >
                DIRTY WORKSPACE
              </text>
              <text
                x={880}
                y={282}
                textAnchor="middle"
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
                opacity={coldP}
              >
                handed over
              </text>
            </svg>
          ) : null}

          {/* Session 2 Card: x = 1020..1720, width 700, height 312 */}
          {coldP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1020,
                top: 96,
                width: 700,
                height: 312,
                opacity: coldP,
                transform: `translateX(${interpolate(coldP, [0, 1], [54, 0])}px)`,
              }}
            >
              <Card tone="cyan" padding={26} style={{ height: 312, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: CYAN }}>
                    SESSION 2 · COLD BOOT
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 10 }}>
                    empty context · no clean starting contract
                  </div>

                  {/* Detective wasted turns bar (ONLY mounted on "detective"!) */}
                  {detectiveEnterP > 0.01 ? (
                    <div style={{ marginTop: 22, opacity: detectiveEnterP }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: AMBER, marginBottom: 8 }}>
                        <span>PLAYING DETECTIVE: GUESSING WHAT BROKE</span>
                        <span>Turns 1–{Math.max(1, Math.round(18 * detectiveBarP))}</span>
                      </div>
                      <div style={{ height: 24, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden" }}>
                        <div style={{ width: `${detectiveBarP * 100}%`, height: "100%", backgroundColor: AMBER, borderRadius: 999 }} />
                      </div>
                    </div>
                  ) : null}
                </div>
                <div style={{ fontFamily: TOKENS.fonts.handwritten, fontSize: 30, color: TOKENS.colors.textSecondary, opacity: detectiveEnterP }}>
                  patching symptoms blindly instead of shipping…
                </div>
              </Card>
            </div>
          ) : null}

          {/* Descending handoff staircase synced to "handoff", "dirtier", "untangle" (tight 36px below cards) */}
          {handoffP > 0.01 ? (
            <div style={{ position: "absolute", left: 420, right: 420, top: 444, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "HANDOFF 1 → 2 · dirtier workspace", p: handoffP },
                { label: "HANDOFF 2 → 3 · conflicting partial patches", p: dirtierP },
              ].map((step, i) => {
                if (step.p <= 0.01) {
                  return null;
                }
                return (
                  <div
                    key={step.label}
                    style={{
                      opacity: step.p,
                      transform: `translateX(${interpolate(step.p, [0, 1], [-22, 0])}px)`,
                      marginLeft: i * 56,
                      width: 780 - i * 28,
                      backgroundColor: TOKENS.colors.surface,
                      border: `2px solid ${AMBER}`,
                      borderRadius: 12,
                      padding: "11px 20px",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      fontWeight: 700,
                      color: AMBER,
                    }}
                  >
                    {step.label}
                  </div>
                );
              })}
              {untangleP > 0.01 ? (
                <div
                  style={{
                    opacity: untangleP,
                    transform: `translateX(${interpolate(untangleP, [0, 1], [-22, 0])}px) scale(${interpolate(untangleP, [0, 1], [0.95, 1])})`,
                    marginLeft: 112,
                    width: 724,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `2.5px solid ${ROSE}`,
                    boxShadow: `0 0 26px ${TONE_STYLES.rose.glow}`,
                    borderRadius: 12,
                    padding: "13px 20px",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    fontWeight: 900,
                    color: ROSE,
                  }}
                >
                  ✕ UNRECOVERABLE REPOSITORY STATE
                </div>
              ) : null}
            </div>
          ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
