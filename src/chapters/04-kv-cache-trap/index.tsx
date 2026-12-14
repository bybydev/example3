import React from "react";
import { Flame, Gauge, Lock, ShieldCheck, Zap } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgPathDraw } from "../../ui/diagrams";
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
 * Chapter 04 — The Hidden Trap: Compaction vs. the KV Cache (`04-kv-cache-trap`, paragraphs 9–11)
 * Explains Manus's 100:1 token ratio, ~90% prefix-cache discount, why per-turn prefix edits
 * shatter caching, and the append-only + threshold-burst sawtooth solution.
 */
export const KvCacheTrapChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c9 = clips[0];
  const c10 = clips[1];
  const c11 = clips[2];

  const b9 = clipRange(c9, chapter.startFrame, 0, 795);
  const b10 = clipRange(c10, chapter.startFrame, b9.end, 879);
  const b11 = clipRange(c11, chapter.startFrame, b10.end, 755);

  // Beat 1 (P09) cues
  const cacheCue = cueFrame(c9, "cache", 177, chapter.startFrame);
  const manusCue = cueFrame(c9, "Manus", 219, chapter.startFrame);
  const ratioCue = cueFrame(c9, "ratio", 329, chapter.startFrame);
  const discountCue = cueFrame(c9, "discount", 533, chapter.startFrame);
  const latencyCue = cueFrame(c9, "latency", 639, chapter.startFrame);
  const prefixesCue = cueFrame(c9, "prefixes", 700, chapter.startFrame);

  // Beat 2 (P10) cues
  const startCue = cueFrame(c10, "start", 198, chapter.startFrame);
  const downstreamCue = cueFrame(c10, "downstream", 253, chapter.startFrame);
  const paradoxCue = cueFrame(c10, "paradox", 387, chapter.startFrame);
  const mutatingCue = cueFrame(c10, "mutating", 557, chapter.startFrame);
  const shattersCue = cueFrame(c10, "shatters", 711, chapter.startFrame);

  // Beat 3 (P11) cues
  const freezeCue = cueFrame(c11, "freeze", 117, chapter.startFrame);
  const additiveCue = cueFrame(c11, "additive", 320, chapter.startFrame);
  const burstsCue = cueFrame(c11, "bursts", 530, chapter.startFrame);
  const thresholdCue = cueFrame(c11, "threshold", 592, chapter.startFrame);

  const win9 = sceneWindow(frame, b9.start, b9.end);
  const win10 = sceneWindow(frame, b10.start, b10.end);
  const win11 = sceneWindow(frame, b11.start, b11.end, { keepAtEnd: true });

  // Beat 1 (P09) springs
  const cacheP = springAt(frame, fps, cacheCue);
  const manusP = springAt(frame, fps, manusCue);
  const ratioP = springAt(frame, fps, ratioCue, { damping: 18, stiffness: 110 });
  const discountP = springAt(frame, fps, discountCue, { damping: 18, stiffness: 120 });
  const latencyP = springAt(frame, fps, latencyCue);
  const lockP = springAt(frame, fps, prefixesCue);

  // Beat 2 (P10) springs
  const lrArrowP = progressBetween(frame, startCue, startCue + 30);
  const invalidateP = progressBetween(frame, downstreamCue, downstreamCue + 45);
  const paradoxP = springAt(frame, fps, paradoxCue);
  const mutateP = springAt(frame, fps, mutatingCue);
  const shatterP = springAt(frame, fps, shattersCue);

  // Beat 3 (P11) springs
  const freezeP = springAt(frame, fps, freezeCue);
  const ramp1Prog = progressBetween(frame, additiveCue, burstsCue - 12);
  const burstP = springAt(frame, fps, burstsCue, { damping: 16, stiffness: 130 });
  const ramp2Prog = progressBetween(frame, thresholdCue, thresholdCue + 80);

  return (
    <Stage
      chapterIndex="04"
      chapterTitle="The Hidden Trap: Compaction vs. the KV Cache"
      tone="amber"
    >
      {/* Beat 1 SFX */}
      <Sfx name="pop-in" from={manusCue} volume={0.26} />
      <Sfx name="scale-up" from={ratioCue} durationInFrames={36} volume={0.26} />
      <Sfx name="cash-chime" from={discountCue} durationInFrames={38} volume={0.28} />
      <Sfx name="scale-down" from={latencyCue} durationInFrames={32} volume={0.24} />
      <Sfx name="magnetic-snap" from={prefixesCue} volume={0.3} />

      {/* Beat 2 SFX */}
      <Sfx name="error-buzz" from={downstreamCue} durationInFrames={28} volume={0.28} />
      <Sfx name="pop-in" from={mutatingCue} volume={0.28} />
      <Sfx name="glitch-short" from={shattersCue} volume={0.32} />

      {/* Beat 3 SFX */}
      <Sfx name="magnetic-snap" from={freezeCue} volume={0.3} />
      <Sfx name="tick-digital" from={additiveCue} volume={0.3} />
      <Sfx name="pop-out" from={burstsCue} durationInFrames={30} volume={0.28} />
      <Sfx name="chime-positive" from={thresholdCue} durationInFrames={42} volume={0.28} />

      {/* ================= BEAT 1 (P09): 100:1 Agent Ratio & Prefix Economics ================= */}
      <SceneBeat window={win9}>
        <div style={{ position: "relative", width: "100%", height: 840 }}>
          {/* Left Panel: 100:1 Token Ratio — starts centered, glides left on "discount" */}
          <div
            style={{
              position: "absolute",
              left: interpolate(discountP, [0, 1], [360, 0]),
              top: 56,
              width: interpolate(discountP, [0, 1], [1040, 820]),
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
                  marginBottom: 8,
                }}
              >
                {manusP > 0.2
                  ? "MANUS ENGINEERING · PRODUCTION AGENT TELEMETRY"
                  : "HIDDEN SYSTEMS TRAP · KEY-VALUE CACHE"}
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 44,
                  fontWeight: 700,
                }}
              >
                The 100 : 1 Agent Token Ratio
              </div>
            </div>

            {/* Visual 100:1 scale bar */}
            <Card tone="cyan" glow={cacheP > 0.2} padding={30}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 16,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                  }}
                >
                  {cacheP > 0.2 ? "REPLAYED INPUT HISTORY (KV-CACHE)" : "REPLAYED INPUT HISTORY"}
                </span>
                <AnimatedNumber
                  from={10}
                  to={100}
                  progress={ratioP}
                  suffix=" : 1"
                  tone="cyan"
                  size={56}
                />
              </div>

              <div style={{ display: "flex", gap: 10, height: 86, alignItems: "stretch" }}>
                <div
                  style={{
                    flex: interpolate(ratioP, [0, 1], [12, 95]),
                    borderRadius: 14,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2px solid ${TOKENS.colors.accent}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                  }}
                >
                  100 INPUT TOKENS READ
                </div>
                <div
                  style={{
                    width: 68,
                    borderRadius: 14,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2px solid ${TOKENS.colors.accentEmerald}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  1 OUT
                </div>
              </div>
            </Card>

            {/* Locked Context Strip appears on "prefixes" */}
            {lockP > 0.01 ? (
              <div
                style={{
                  opacity: lockP,
                  transform: `translateY(${interpolate(lockP, [0, 1], [18, 0])}px)`,
                }}
              >
                <ContextStrip
                  headerLeft="WARM PREFIX CACHE = #1 COST LEVER"
                  headerRight="PREFIX LOCKED"
                  headerRightTone="emerald"
                  borderTone="emerald"
                  height={88}
                  segments={[
                    { id: "sys", label: "CACHED PREFIX", sublabel: "REUSED", widthPct: 76, tone: "emerald", locked: true },
                    { id: "new", label: "NEW TURN", widthPct: 24, tone: "cyan" },
                  ]}
                />
              </div>
            ) : null}
          </div>

          {/* Right Panel: ~90% Price Discount + TTFT Latency Drop enters on "discount" */}
          {discountP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: 56,
                width: 870,
                opacity: discountP,
                transform: `translateX(${interpolate(discountP, [0, 1], [44, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              <Card tone="emerald" glow padding={30}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 22,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 32,
                      fontWeight: 700,
                    }}
                  >
                    Prefix Caching Economics
                  </span>
                  <Pill tone="emerald" size="md">
                    UP TO 90% OFF · 10× CHEAPER
                  </Pill>
                </div>

                {/* Uncached vs Cached Price Bars */}
                <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        fontWeight: 700,
                        marginBottom: 8,
                      }}
                    >
                      <span style={{ color: TOKENS.colors.textSecondary }}>Uncached Input Tokens</span>
                      <span style={{ color: TOKENS.colors.accentRose }}>~$3.00 / 1M tokens</span>
                    </div>
                    <div style={{ height: 34, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          backgroundColor: TOKENS.colors.accentRose,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        fontWeight: 700,
                        marginBottom: 8,
                      }}
                    >
                      <span style={{ color: TOKENS.colors.textSecondary }}>Warm KV-Cache Hit</span>
                      <span style={{ color: TOKENS.colors.accentEmerald }}>~$0.30 / 1M tokens</span>
                    </div>
                    <div style={{ height: 34, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                      <div
                        style={{
                          width: "10%",
                          height: "100%",
                          backgroundColor: TOKENS.colors.accentEmerald,
                          boxShadow: `0 0 22px ${TOKENS.colors.accentEmeraldGlow}`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </Card>

              {/* TTFT Latency Card enters on "latency" */}
              {latencyP > 0.01 ? (
                <div
                  style={{
                    opacity: latencyP,
                    transform: `translateY(${interpolate(latencyP, [0, 1], [18, 0])}px)`,
                  }}
                >
                  <Card tone="cyan" padding={28}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <Gauge size={34} color={TOKENS.colors.accent} />
                        <div>
                          <div
                            style={{
                              fontFamily: TOKENS.fonts.display,
                              fontSize: 28,
                              fontWeight: 700,
                            }}
                          >
                            Time-To-First-Token Slashed
                          </div>
                          <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
                            Skip prefill recomputation across tens of thousands of tokens
                          </div>
                        </div>
                      </div>
                      <Pill tone="emerald" size="lg">
                        <Zap size={20} />
                        <span>FAST PREFILL</span>
                      </Pill>
                    </div>
                  </Card>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ================= BEAT 2 (P10): Why Naive Compaction Shatters the Cache ================= */}
      <SceneBeat window={win10}>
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
              Prefix Matching Is Strictly{" "}
              <span style={{ color: TOKENS.colors.accent }}>Left → Right</span>
            </div>
            {invalidateP > 0.1 ? (
              <Pill tone="rose" size="lg" style={{ opacity: Math.min(1, invalidateP * 2) }}>
                1 EARLY EDIT = 100% CACHE MISS
              </Pill>
            ) : null}
          </div>

          {/* 4-Turn Stacked Prefix Timeline */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 120,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            {[
              { turn: "TURN 1", len: 48, broken: false, mutatedAt: -1 },
              { turn: "TURN 2", len: 62, broken: invalidateP > 0.15, mutatedAt: 10 },
              { turn: "TURN 3", len: 54, broken: shatterP > 0.15, mutatedAt: 10 },
              { turn: "TURN 4", len: 50, broken: shatterP > 0.35, mutatedAt: 10 },
            ].map((row, idx) => {
              const showWave = idx === 1 ? invalidateP : idx >= 2 ? shatterP : 0;
              return (
                <div
                  key={row.turn}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "130px 1fr 220px",
                    alignItems: "center",
                    gap: 20,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 800,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    {row.turn}
                  </span>

                  <div
                    style={{
                      height: 62,
                      borderRadius: 14,
                      backgroundColor: TOKENS.colors.surfaceMuted,
                      border: `1.5px solid ${
                        row.broken ? TONE_STYLES.rose.border : TOKENS.colors.border
                      }`,
                      padding: 6,
                      display: "flex",
                      gap: 6,
                      overflow: "hidden",
                      position: "relative",
                    }}
                  >
                    {/* Tiny unchanged prefix before mutation */}
                    <div
                      style={{
                        width: "12%",
                        borderRadius: 9,
                        backgroundColor: TONE_STYLES.cyan.bg,
                        border: `1.5px solid ${TOKENS.colors.accent}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        color: TOKENS.colors.accent,
                      }}
                    >
                      SYS
                    </div>

                    {/* Mutation spark on token #12 */}
                    {row.broken ? (
                      <div
                        style={{
                          width: "8%",
                          borderRadius: 9,
                          backgroundColor: TOKENS.colors.accentRose,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 13,
                          fontWeight: 900,
                          color: TOKENS.colors.background,
                        }}
                      >
                        EDIT!
                      </div>
                    ) : null}

                    {/* Downstream blocks */}
                    <div
                      style={{
                        width: `${row.len * (idx === 0 ? interpolate(lrArrowP, [0, 1], [0.55, 1]) : 1)}%`,
                        borderRadius: 9,
                        backgroundColor: row.broken ? TONE_STYLES.rose.bg : TONE_STYLES.emerald.bg,
                        border: `1.5px solid ${
                          row.broken ? TOKENS.colors.accentRose : TOKENS.colors.accentEmerald
                        }`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 800,
                        color: row.broken
                          ? TOKENS.colors.accentRose
                          : TOKENS.colors.accentEmerald,
                        opacity: row.broken ? Math.min(1, showWave * 2) : 1,
                      }}
                    >
                      {row.broken
                        ? "DOWNSTREAM INVALIDATED — RECOMPUTE 100%"
                        : idx === 0
                        ? "WARM KV-CACHE BASELINE"
                        : "PREFIX MATCH → CACHE HIT"}
                    </div>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <Pill tone={row.broken ? "rose" : "emerald"} size="sm">
                      {row.broken ? "CACHE MISS · 10× COST" : "CACHE HIT · 1×"}
                    </Pill>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Row: 3 Cache-Busting Anti-Patterns + Paradox Cost Meter */}
          {paradoxP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 496,
                display: "grid",
                gridTemplateColumns: "1.45fr 0.85fr",
                gap: 28,
                opacity: paradoxP,
                transform: `translateY(${interpolate(paradoxP, [0, 1], [20, 0])}px)`,
              }}
            >
              <Card tone="rose" padding={28}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                    marginBottom: 16,
                  }}
                >
                  COMMON CACHE-SHATTERING ANTI-PATTERNS
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                  {[
                    { title: "Per-Turn Summary", desc: "Rewriting early messages every turn" },
                    { title: "Top Timestamps", desc: "Dynamic clock inside system prompt" },
                    { title: "Mutating Tools", desc: "Adding/removing schemas mid-loop" },
                  ].map((ap) =>
                    mutateP > 0.01 ? (
                      <div
                        key={ap.title}
                        style={{
                          padding: "16px 18px",
                          borderRadius: 14,
                          backgroundColor: TONE_STYLES.rose.bg,
                          border: `1.5px solid ${TONE_STYLES.rose.border}`,
                          opacity: mutateP,
                          transform: `translateY(${interpolate(mutateP, [0, 1], [14, 0])}px)`,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 17,
                            fontWeight: 800,
                            color: TOKENS.colors.accentRose,
                            marginBottom: 6,
                          }}
                        >
                          {ap.title}
                        </div>
                        <div style={{ fontSize: 16, color: TOKENS.colors.textSecondary, lineHeight: 1.35 }}>
                          {ap.desc}
                        </div>
                      </div>
                    ) : (
                      <div key={ap.title} />
                    )
                  )}
                </div>
              </Card>

              {shatterP > 0.01 ? (
                <Card
                  tone="rose"
                  glow
                  padding={28}
                  style={{
                    opacity: shatterP,
                    transform: `translateY(${interpolate(shatterP, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                    <Flame size={28} color={TOKENS.colors.accentRose} />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 800,
                        color: TOKENS.colors.accentRose,
                      }}
                    >
                      THE PARADOX
                    </span>
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, marginBottom: 8 }}>
                    Shorter Prompt, Higher Bill
                  </div>
                  <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, lineHeight: 1.35 }}>
                    Paying full uncached prefill every turn wipes out token savings.
                  </div>
                </Card>
              ) : (
                <div />
              )}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ================= BEAT 3 (P11): Append-Only Until the Threshold (Sawtooth) ================= */}
      <SceneBeat window={win11}>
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
            <div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accentEmerald,
                  marginBottom: 6,
                }}
              >
                PRODUCTION ARCHITECTURE · SAWTOOTH CACHE STRATEGY
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 44, fontWeight: 700 }}>
                Stay Append-Only Between Compaction Bursts
              </div>
            </div>

            {ramp1Prog > 0.1 ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "14px 24px",
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TOKENS.colors.accentEmerald}`,
                }}
              >
                <ShieldCheck size={32} color={TOKENS.colors.accentEmerald} />
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    KV-CACHE HIT RATE
                  </div>
                  <AnimatedNumber
                    from={40}
                    to={94}
                    progress={ramp1Prog}
                    suffix="%"
                    tone="emerald"
                    size={38}
                  />
                </div>
              </div>
            ) : null}
          </div>

          {/* Full-Canvas Sawtooth Cache Timeline SVG */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 146,
              height: 550,
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TOKENS.colors.border}`,
              padding: 24,
              boxSizing: "border-box",
            }}
          >
            <svg width={1710} height={500} viewBox="0 0 1710 500">
              {/* Frozen System + Tool Foundation Band */}
              <rect
                x={80}
                y={372}
                width={1570}
                height={72}
                rx={12}
                fill={TONE_STYLES.cyan.bg}
                stroke={TOKENS.colors.accent}
                strokeWidth={freezeP > 0.2 ? 3 : 1.5}
              />
              <text
                x={865}
                y={415}
                textAnchor="middle"
                fill={TOKENS.colors.accent}
                fontFamily={TOKENS.fonts.mono}
                fontSize={20}
                fontWeight={800}
              >
                FROZEN PREFIX: SYSTEM INSTRUCTIONS + FULL TOOL SCHEMAS (NEVER MUTATED)
              </text>

              {/* Compaction Threshold Dashed Line */}
              <line
                x1={80}
                y1={96}
                x2={1650}
                y2={96}
                stroke={TOKENS.colors.accentWarm}
                strokeWidth={2.5}
                strokeDasharray="10 8"
              />
              <text
                x={1645}
                y={80}
                textAnchor="end"
                fill={TOKENS.colors.accentWarm}
                fontFamily={TOKENS.fonts.mono}
                fontSize={17}
                fontWeight={800}
              >
                COMPACTION THRESHOLD
              </text>

              {/* Sawtooth Ramp 1 (Additive warm turns climbing cleanly) */}
              <SvgPathDraw
                d="M 100 352 L 820 100"
                progress={ramp1Prog}
                tone="emerald"
                strokeWidth={6}
              />

              {/* Warm turn dots along Ramp 1 */}
              {[0.15, 0.32, 0.5, 0.68, 0.85, 1.0].map((frac, idx) => {
                if (ramp1Prog < frac) return null;
                const cx = 100 + (820 - 100) * frac;
                const cy = 352 + (100 - 352) * frac;
                return (
                  <g key={idx}>
                    <circle cx={cx} cy={cy} r={8} fill={TOKENS.colors.accentEmerald} />
                  </g>
                );
              })}

              {ramp1Prog > 0.45 ? (
                <text
                  x={430}
                  y={192}
                  textAnchor="middle"
                  fill={TOKENS.colors.accentEmerald}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={19}
                  fontWeight={800}
                >
                  STRICTLY ADDITIVE TURNS (90%+ CACHE HITS)
                </text>
              ) : null}

              {/* Single Crisp Vertical Compaction Burst Reset */}
              {burstP > 0.01 ? (
                <g opacity={burstP}>
                  <line
                    x1={820}
                    y1={100}
                    x2={820}
                    y2={314}
                    stroke={TOKENS.colors.accentWarm}
                    strokeWidth={5}
                    strokeDasharray="8 6"
                  />
                  <rect
                    x={685}
                    y={198}
                    width={270}
                    height={46}
                    rx={12}
                    fill={TOKENS.colors.background}
                    stroke={TOKENS.colors.accentWarm}
                    strokeWidth={2}
                  />
                  <text
                    x={820}
                    y={227}
                    textAnchor="middle"
                    fill={TOKENS.colors.accentWarm}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={16}
                    fontWeight={800}
                  >
                    1 COMPACTION BURST
                  </text>
                </g>
              ) : null}

              {/* Sawtooth Ramp 2 (Dozens of cheap warm turns afterward) */}
              <SvgPathDraw
                d="M 820 314 L 1600 112"
                progress={ramp2Prog}
                tone="emerald"
                strokeWidth={6}
              />
              {ramp2Prog > 0.4 ? (
                <text
                  x={1240}
                  y={178}
                  textAnchor="middle"
                  fill={TOKENS.colors.accentEmerald}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={19}
                  fontWeight={800}
                >
                  DOZENS OF FAST, CHEAP WARM TURNS →
                </text>
              ) : null}

              {/* X-axis label */}
              <text
                x={865}
                y={484}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={17}
                fontWeight={700}
              >
                AGENT LOOP TURNS OVER TIME →
              </text>
            </svg>
          </div>

          {/* Bottom 3 Discipline Pills */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 726,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
          >
            {freezeP > 0.01 ? (
              <div style={{ opacity: freezeP }}>
                <Pill tone="cyan" size="md" style={{ width: "100%", justifyContent: "center" }}>
                  <Lock size={18} />
                  <span>1. Freeze System + Tool Prefix</span>
                </Pill>
              </div>
            ) : (
              <div />
            )}
            {ramp1Prog > 0.05 ? (
              <Pill tone="emerald" size="md" style={{ width: "100%", justifyContent: "center" }}>
                <span>2. Append Turns Untouched</span>
              </Pill>
            ) : (
              <div />
            )}
            {burstP > 0.05 ? (
              <Pill tone="amber" size="md" style={{ width: "100%", justifyContent: "center" }}>
                <span>3. Compact in Threshold Bursts</span>
              </Pill>
            ) : (
              <div />
            )}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
