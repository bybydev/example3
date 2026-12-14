import React from "react";
import {
  Bot,
  CheckCircle2,
  FileText,
  FolderOpen,
  HardDrive,
  Link2,
  Trash2,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { NodeBox, SvgLink, SvgPacket } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Card, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { ContextStrip } from "../../ui/ContextStrip";

/**
 * Chapter 05 — Beyond Compaction: Disk Anchors & Subagents (`05-beyond-compaction`, paragraphs 12–13)
 * Shows how production agents eliminate lossy-compression amnesia via disk re-injection + file pointers,
 * and prevent bloat at the source using isolated disposable subagents.
 */
export const BeyondCompactionChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c12 = clips[0];
  const c13 = clips[1];

  const b12 = clipRange(c12, chapter.startFrame, 0, 788);
  const b13 = clipRange(c13, chapter.startFrame, b12.end, 773);

  // Beat 1 (P12) cues
  const lossyCue = cueFrame(c12, "lossy", 80, chapter.startFrame);
  const vanishCue = cueFrame(c12, "vanish", 183, chapter.startFrame);
  const durableCue = cueFrame(c12, "durable", 318, chapter.startFrame);
  const reloadedCue = cueFrame(c12, "reloaded", 529, chapter.startFrame);
  const scratchCue = cueFrame(c12, "scratch", 679, chapter.startFrame);

  // Beat 2 (P13) cues
  const fortyCue = cueFrame(c13, "forty", 183, chapter.startFrame);
  const delegatingCue = cueFrame(c13, "delegating", 350, chapter.startFrame);
  const disposableCue = cueFrame(c13, "disposable", 488, chapter.startFrame);
  const verifiedCue = cueFrame(c13, "verified", 609, chapter.startFrame);
  const leanCue = cueFrame(c13, "lean", 685, chapter.startFrame);

  const win12 = sceneWindow(frame, b12.start, b12.end);
  const win13 = sceneWindow(frame, b13.start, b13.end, { keepAtEnd: true });

  // Beat 1 (P12) springs
  const lossyP = springAt(frame, fps, lossyCue);
  const vanishP = springAt(frame, fps, vanishCue);
  const diskP = springAt(frame, fps, durableCue, { damping: 18, stiffness: 120 });
  const reloadP = springAt(frame, fps, reloadedCue, { damping: 18, stiffness: 120 });
  const scratchP = springAt(frame, fps, scratchCue, { damping: 18, stiffness: 125 });

  // Beat 2 (P13) springs
  const warnP = springAt(frame, fps, fortyCue);
  const fanoutP = springAt(frame, fps, delegatingCue, { damping: 18, stiffness: 115 });
  const dispP = springAt(frame, fps, disposableCue, { damping: 18, stiffness: 115 });
  const returnProg = progressBetween(frame, verifiedCue, verifiedCue + 36);
  const verifiedP = springAt(frame, fps, verifiedCue);
  const leanP = springAt(frame, fps, leanCue);

  const subUsage1 =
    dispP < 0.55
      ? Math.round(interpolate(fanoutP, [0, 1], [15, 86]))
      : Math.round(interpolate(dispP, [0.55, 1], [86, 0]));
  const subUsage2 =
    dispP < 0.55
      ? Math.round(interpolate(fanoutP, [0, 1], [12, 78]))
      : Math.round(interpolate(dispP, [0.55, 1], [78, 0]));
  const mainUsage = Math.round(interpolate(leanP, [0, 1], [22, 26]));

  return (
    <Stage
      chapterIndex="05"
      chapterTitle="Beyond Compaction: Disk Anchors & Subagents"
      tone="emerald"
    >
      {/* Beat 1 SFX */}
      <Sfx name="click-subtle" from={lossyCue} volume={0.26} />
      <Sfx name="pop-in" from={durableCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={reloadedCue} volume={0.32} />
      <Sfx name="slide" from={scratchCue} durationInFrames={28} volume={0.24} />
      <Sfx name="success-ding" from={scratchCue + 28} durationInFrames={32} volume={0.26} />

      {/* Beat 2 SFX */}
      <Sfx name="error-buzz" from={fortyCue} durationInFrames={24} volume={0.24} />
      <Sfx name="data-blip" from={delegatingCue} durationInFrames={28} volume={0.28} />
      <Sfx name="pop-out" from={disposableCue} durationInFrames={28} volume={0.26} />
      <Sfx name="success-ding" from={verifiedCue} durationInFrames={34} volume={0.28} />
      <Sfx name="chime-positive" from={leanCue} durationInFrames={42} volume={0.28} />

      {/* ================= BEAT 1 (P12): Compaction-Proof Disk Anchors ================= */}
      <SceneBeat window={win12}>
        <div style={{ position: "relative", width: "100%", height: 840 }}>
          {/* Top Header */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 26,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 44, fontWeight: 700 }}>
              Compaction Is <span style={{ color: TOKENS.colors.accentWarm }}>Lossy</span> — Anchor Durable State on Disk
            </div>
            {lossyP > 0.01 ? (
              <Pill tone="amber" size="md" style={{ opacity: lossyP }}>
                LOSSY COMPRESSION
              </Pill>
            ) : null}
          </div>

          {/* Locked SVG connector layer (matches fixed card coordinates below) */}
          <svg
            width={1760}
            height={840}
            viewBox="0 0 1760 840"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Left Disk Stack (right edge x=410, center y=430) -> Center Prompt Strip (left edge x=550, y=430) */}
            {reloadP > 0.01 ? (
              <>
                <SvgLink
                  x1={410}
                  y1={360}
                  x2={548}
                  y2={360}
                  progress={reloadP}
                  tone="emerald"
                  arrow
                  strokeWidth={3.5}
                />
                <SvgLink
                  x1={410}
                  y1={460}
                  x2={548}
                  y2={460}
                  progress={reloadP}
                  tone="emerald"
                  arrow
                  strokeWidth={3.5}
                />
                <text
                  x={479}
                  y={340}
                  textAnchor="middle"
                  fill={TOKENS.colors.accentEmerald}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={14}
                  fontWeight={800}
                >
                  RE-INJECT
                </text>
              </>
            ) : null}

            {/* Center Prompt Strip (right edge x=1220, y=410) -> Right Scratch Folder (left edge x=1340, y=410) */}
            {scratchP > 0.01 ? (
              <>
                <SvgLink
                  x1={1220}
                  y1={390}
                  x2={1340}
                  y2={390}
                  progress={scratchP}
                  tone="cyan"
                  arrow
                  strokeWidth={3.5}
                />
                <SvgLink
                  x1={1340}
                  y1={465}
                  x2={1220}
                  y2={465}
                  progress={scratchP}
                  tone="emerald"
                  dashed
                  arrow
                  strokeWidth={3}
                />
                <text
                  x={1280}
                  y={374}
                  textAnchor="middle"
                  fill={TOKENS.colors.accent}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={13}
                  fontWeight={800}
                >
                  OFFLOAD
                </text>
                <text
                  x={1280}
                  y={494}
                  textAnchor="middle"
                  fill={TOKENS.colors.accentEmerald}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={13}
                  fontWeight={800}
                >
                  12 TOK PTR
                </text>
              </>
            ) : null}
          </svg>

          {/* Left Card: Durable Disk Anchors (x=0..410, y=250..590) enters on "durable" */}
          {diskP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 250,
                width: 410,
                height: 340,
                opacity: diskP,
                transform: `translateX(${interpolate(diskP, [0, 1], [-36, 0])}px)`,
              }}
            >
              <Card tone="emerald" glow={reloadP > 0.2} padding={26} style={{ height: 340, boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <HardDrive size={26} color={TOKENS.colors.accentEmerald} />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 26,
                        fontWeight: 700,
                        color: TOKENS.colors.accentEmerald,
                      }}
                    >
                      Disk Anchors
                    </span>
                  </div>
                  <BrandChip name="claude-code" label="Auto" size={18} tone="emerald" />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { name: "CLAUDE.md", desc: "Immutable architecture & rules" },
                    { name: "TODO.md", desc: "Active multi-step checklist" },
                    { name: "memory/facts.md", desc: "Persistent project decisions" },
                  ].map((f) => (
                    <div
                      key={f.name}
                      style={{
                        padding: "11px 14px",
                        borderRadius: 12,
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <FileText size={20} color={TOKENS.colors.accentEmerald} />
                      <div>
                        <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                          {f.name}
                        </div>
                        <div style={{ fontSize: 14, color: TOKENS.colors.textSecondary }}>{f.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          ) : null}

          {/* Center Card: Post-Compaction Prompt (starts centered, shifts cleanly when disk enters) */}
          <div
            style={{
              position: "absolute",
              left: interpolate(diskP, [0, 1], [420, 550]),
              top: 250,
              width: interpolate(diskP, [0, 1], [920, 670]),
              height: 340,
            }}
          >
            <Card tone={reloadP > 0.2 ? "cyan" : "amber"} glow padding={28} style={{ height: 340, boxSizing: "border-box" }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: reloadP > 0.2 ? TOKENS.colors.accent : TOKENS.colors.accentWarm,
                  marginBottom: 16,
                }}
              >
                {reloadP > 0.2
                  ? "REBUILT POST-COMPACTION CONTEXT"
                  : "FRESHLY COMPACTED TRANSCRIPT"}
              </div>

              <ContextStrip
                height={102}
                borderTone={reloadP > 0.2 ? "emerald" : "amber"}
                segments={[
                  {
                    id: "rules",
                    label: reloadP > 0.2 ? "CLAUDE.md" : "SUMMARY",
                    sublabel: reloadP > 0.2 ? "FRESH!" : "LOSSY",
                    widthPct: reloadP > 0.2 ? 32 : 38,
                    tone: reloadP > 0.2 ? "emerald" : "amber",
                    locked: reloadP > 0.2,
                  },
                  {
                    id: "state",
                    label: "STATE",
                    sublabel: "CHECKPOINT",
                    widthPct: 30,
                    tone: "cyan",
                  },
                  {
                    id: "ptr",
                    label: scratchP > 0.2 ? "FILE PTR" : "RECENT",
                    sublabel: scratchP > 0.2 ? "12 TOK" : "TURNS",
                    widthPct: 38,
                    tone: scratchP > 0.2 ? "emerald" : "neutral",
                  },
                ]}
              />

              {/* Casual rule vanishing on "vanish" -> replaced by reloaded guarantee on "reloaded" */}
              <div style={{ marginTop: 22 }}>
                {reloadP > 0.2 ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 16px",
                      borderRadius: 12,
                      backgroundColor: TONE_STYLES.emerald.bg,
                      border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: TOKENS.colors.accentEmerald,
                    }}
                  >
                    <CheckCircle2 size={22} />
                    <span>Core rules reloaded fresh from disk after every reset</span>
                  </div>
                ) : vanishP > 0.01 ? (
                  <div
                    style={{
                      opacity: vanishP,
                      padding: "12px 16px",
                      borderRadius: 12,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      color: TOKENS.colors.accentRose,
                      textDecoration: "line-through",
                    }}
                  >
                    Turn 3 casual note: &quot;Never touch legacy auth routes&quot; → VANISHED
                  </div>
                ) : null}
              </div>
            </Card>
          </div>

          {/* Right Card: Scratch Folder + Lightweight File Pointer (x=1340..1760, y=250..590) enters on "scratch" */}
          {scratchP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1340,
                top: 250,
                width: 420,
                height: 340,
                opacity: scratchP,
                transform: `translateX(${interpolate(scratchP, [0, 1], [36, 0])}px)`,
              }}
            >
              <Card tone="cyan" glow padding={26} style={{ height: 340, boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                  <FolderOpen size={26} color={TOKENS.colors.accent} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 26,
                      fontWeight: 700,
                      color: TOKENS.colors.accent,
                    }}
                  >
                    Scratch Offload
                  </span>
                </div>

                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: 12,
                    backgroundColor: "rgba(255,255,255,0.04)",
                    border: `1.5px solid ${TOKENS.colors.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    color: TOKENS.colors.textSecondary,
                    marginBottom: 16,
                  }}
                >
                  <div style={{ color: TOKENS.colors.accentWarm, fontWeight: 800, marginBottom: 4 }}>
                    logs/test-run.txt (5,200 lines)
                  </div>
                  Full raw payload written safely to local scratch folder.
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 14px",
                    borderRadius: 12,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  <Link2 size={20} />
                  <span>Prompt keeps path pointer only</span>
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ================= BEAT 2 (P13): Subagent Context Isolation ================= */}
      <SceneBeat window={win13}>
        <div style={{ position: "relative", width: "100%", height: 840 }}>
          {/* Top Header */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 44, fontWeight: 700 }}>
              Best Compaction: <span style={{ color: TOKENS.colors.accentEmerald }}>Prevent Bloat with Subagents</span>
            </div>
            {leanP > 0.1 ? (
              <Pill tone="emerald" size="lg" style={{ opacity: leanP }}>
                MAIN WINDOW STAYS LEAN ({mainUsage}%)
              </Pill>
            ) : null}
          </div>

          {/* SVG Connector Layer with strictly separated forward (top) & return (bottom) lanes */}
          {fanoutP > 0.01 ? (
            <svg
              width={1760}
              height={840}
              viewBox="0 0 1760 840"
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            >
              {/* Main Agent right edge: x=620. Subagents left edge: x=1040. */}
              {/* Forward dispatch lanes (Cyan) */}
              <SvgLink x1={622} y1={350} x2={1038} y2={230} progress={fanoutP} tone="cyan" arrow strokeWidth={3.5} />
              <SvgLink x1={622} y1={450} x2={1038} y2={560} progress={fanoutP} tone="cyan" arrow strokeWidth={3.5} />
              <text x={820} y={248} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={800}>
                DISPATCH TASK
              </text>

              {/* Separated Return lanes (Emerald — never collide with forward arrows!) */}
              {verifiedP > 0.01 ? (
                <>
                  <SvgLink x1={1038} y1={310} x2={622} y2={410} progress={verifiedP} tone="emerald" arrow strokeWidth={3.5} />
                  <SvgLink x1={1038} y1={640} x2={622} y2={510} progress={verifiedP} tone="emerald" arrow strokeWidth={3.5} />
                  <SvgPacket x1={1038} y1={310} x2={622} y2={410} progress={returnProg} tone="emerald" label="VERIFIED ANSWER" />
                  <SvgPacket x1={1038} y1={640} x2={622} y2={510} progress={returnProg} tone="emerald" label="FIX SUMMARY" />
                </>
              ) : null}
            </svg>
          ) : null}

          {/* Main Orchestrator Agent Node (starts centered, glides left to x=0..620 on "delegating") */}
          <div
            style={{
              position: "absolute",
              left: interpolate(fanoutP, [0, 1], [460, 0]),
              top: 235,
              width: interpolate(fanoutP, [0, 1], [840, 620]),
              height: 390,
            }}
          >
            <Card tone={leanP > 0.2 ? "emerald" : "cyan"} glow padding={30} style={{ height: 390, boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Bot size={34} color={TOKENS.colors.accent} />
                  <div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.accent }}>
                      ORCHESTRATOR
                    </div>
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                      Main Agent Thread
                    </div>
                  </div>
                </div>
                <Pill tone={leanP > 0.2 ? "emerald" : "cyan"} size="md">
                  {mainUsage}% FULL
                </Pill>
              </div>

              <ContextStrip
                height={102}
                borderTone={leanP > 0.2 ? "emerald" : "cyan"}
                segments={[
                  { id: "sys", label: "GOAL", widthPct: 16, tone: "cyan", locked: true },
                  {
                    id: "ans",
                    label: verifiedP > 0.3 ? "2 ANSWERS" : "PLAN",
                    widthPct: verifiedP > 0.3 ? 14 : 8,
                    tone: "emerald",
                  },
                  {
                    id: "free",
                    label: "CLEAN HEADROOM",
                    sublabel: `${100 - mainUsage}% FREE`,
                    widthPct: 100 - mainUsage,
                    tone: "neutral",
                    dashed: true,
                  },
                ]}
              />

              {/* Brief warning callout on "forty" before delegation enters */}
              {warnP > 0.01 && fanoutP < 0.7 ? (
                <div
                  style={{
                    marginTop: 24,
                    opacity: warnP * (1 - fanoutP),
                    padding: "12px 16px",
                    borderRadius: 12,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `1.5px solid ${TONE_STYLES.rose.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    color: TOKENS.colors.accentRose,
                  }}
                >
                  40 raw searches + failed retries in one thread = instant bloat
                </div>
              ) : verifiedP > 0.2 ? (
                <div
                  style={{
                    marginTop: 24,
                    opacity: verifiedP,
                    padding: "12px 16px",
                    borderRadius: 12,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  Received crisp summaries only — zero raw logs imported
                </div>
              ) : null}
            </Card>
          </div>

          {/* Right Column: Two Isolated Disposable Subagents (x=1040..1760) enter on "delegating" */}
          {fanoutP > 0.01 ? (
            <>
              {[
                {
                  top: 160,
                  title: "Subagent A — Codebase Search",
                  tag: "DISPOSABLE CONTEXT",
                  usage: subUsage1,
                  summary: "Found auth middleware @ src/auth.ts:84",
                },
                {
                  top: 486,
                  title: "Subagent B — Test Debugger",
                  tag: "DISPOSABLE CONTEXT",
                  usage: subUsage2,
                  summary: "Isolated race condition + verified patch",
                },
              ].map((sub) => {
                const discarded = dispP > 0.55;
                return (
                  <div
                    key={sub.title}
                    style={{
                      position: "absolute",
                      left: 1040,
                      top: sub.top,
                      width: 720,
                      height: 256,
                      opacity: fanoutP,
                      transform: `translateX(${interpolate(fanoutP, [0, 1], [40, 0])}px)`,
                    }}
                  >
                    <NodeBox
                      tag={discarded ? "WINDOW DISCARDED" : sub.tag}
                      title={sub.title}
                      tone={discarded ? "emerald" : "amber"}
                      glow={!discarded}
                      style={{ height: 256, boxSizing: "border-box" }}
                    >
                      <div style={{ marginTop: 16 }}>
                        {discarded ? (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              padding: "14px 18px",
                              borderRadius: 14,
                              backgroundColor: TONE_STYLES.emerald.bg,
                              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 16,
                              fontWeight: 700,
                              color: TOKENS.colors.accentEmerald,
                            }}
                          >
                            <span>✓ Returned: {sub.summary}</span>
                            <Trash2 size={20} color={TOKENS.colors.textMuted} />
                          </div>
                        ) : (
                          <div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                fontFamily: TOKENS.fonts.mono,
                                fontSize: 15,
                                color: TOKENS.colors.accentWarm,
                                marginBottom: 8,
                              }}
                            >
                              <span>CHURNING RAW GREP + STACK TRACES OFF-SCREEN</span>
                              <span>{sub.usage}%</span>
                            </div>
                            <div
                              style={{
                                height: 26,
                                borderRadius: 10,
                                backgroundColor: "rgba(255,255,255,0.06)",
                                overflow: "hidden",
                              }}
                            >
                              <div
                                style={{
                                  width: `${sub.usage}%`,
                                  height: "100%",
                                  backgroundColor: TOKENS.colors.accentWarm,
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </NodeBox>
                  </div>
                );
              })}
            </>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
