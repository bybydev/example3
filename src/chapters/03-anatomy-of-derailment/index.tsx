import React from "react";
import { AlertCircle, AlertTriangle, Layers } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
  stagger,
} from "../../ui/motion";
import { AnimatedNumber, Card, GaugeRing, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { SvgPacket } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const ROSE = TONE_STYLES.rose.main;
const AMBER = TONE_STYLES.amber.main;
const CYAN = TONE_STYLES.cyan.main;

const CARD_BASELINE_Y = 382; // inside 462px tall comparison card; max bar height 224px (58.1%)

const StickinessCard: React.FC<{
  title: string;
  cleanPct: string;
  cleanHeight: number;
  errorPct: string;
  errorHeight: number;
  multiplier: string;
  errorProgress: number;
  cleanSub: string;
  errorSub: string;
}> = ({
  title,
  cleanPct,
  cleanHeight,
  errorPct,
  errorHeight,
  multiplier,
  errorProgress,
  cleanSub,
  errorSub,
}) => {
  const curErrorH = Math.max(4, errorHeight * errorProgress);
  const cleanTop = CARD_BASELINE_Y - cleanHeight;
  const errTop = CARD_BASELINE_Y - curErrorH;

  return (
    <Card tone="neutral" padding={0} style={{ position: "relative", width: 760, height: 462, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 30,
          right: 30,
          top: 22,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
          {title}
        </span>
        {errorProgress > 0.35 ? (
          <Pill tone="rose" size="md" style={{ opacity: Math.min(1, (errorProgress - 0.35) * 2) }}>
            {multiplier} JUMP
          </Pill>
        ) : null}
      </div>

      {/* Baseline & grid + clean non-colliding Y-axis labels */}
      <svg width={760} height={462} viewBox="0 0 760 462" style={{ position: "absolute", inset: 0 }}>
        {[
          { y: CARD_BASELINE_Y, label: "0%", strong: true },
          { y: CARD_BASELINE_Y - 115, label: "30%", strong: false },
          { y: CARD_BASELINE_Y - 224, label: "60%", strong: false },
        ].map((g) => (
          <g key={g.label}>
            <line
              x1={76}
              y1={g.y}
              x2={696}
              y2={g.y}
              stroke={g.strong ? TOKENS.colors.borderStrong : TOKENS.colors.border}
              strokeWidth={g.strong ? 2 : 1.2}
              strokeDasharray={g.strong ? undefined : "6 6"}
            />
            <text
              x={64}
              y={g.y + 6}
              textAnchor="end"
              fill={TOKENS.colors.textMuted}
              fontFamily={TOKENS.fonts.mono}
              fontSize={15}
              fontWeight={700}
            >
              {g.label}
            </text>
          </g>
        ))}

        {/* Curved jump connector routed strictly in the clean corridor between bars (never overlaps numbers!) */}
        {errorProgress > 0.25 ? (
          <g opacity={errorProgress * 0.85}>
            <path
              d={`M 284 ${cleanTop - 16} Q 372 ${Math.min(cleanTop, errTop) - 24} 454 ${errTop + 18}`}
              fill="none"
              stroke={ROSE}
              strokeWidth={2.5}
              strokeDasharray="6 6"
            />
            <polygon
              points={`445,${errTop + 11} 459,${errTop + 19} 444,${errTop + 26}`}
              fill={ROSE}
            />
          </g>
        ) : null}
      </svg>

      {/* Clean bar (left, centered at x=210) */}
      <div
        style={{
          position: "absolute",
          left: 145,
          top: cleanTop - 38,
          width: 130,
          textAlign: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 26,
          fontWeight: 800,
          color: EMERALD,
        }}
      >
        {cleanPct}
      </div>
      <div
        style={{
          position: "absolute",
          left: 150,
          top: cleanTop,
          width: 120,
          height: cleanHeight,
          borderRadius: "12px 12px 0 0",
          background: `linear-gradient(180deg, ${EMERALD}, ${EMERALD}55)`,
          border: `2px solid ${EMERALD}`,
          borderBottom: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 110,
          top: CARD_BASELINE_Y + 14,
          width: 200,
          textAlign: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 17,
          color: TOKENS.colors.textSecondary,
        }}
      >
        {cleanSub}
      </div>

      {/* Error bar (right, centered at x=530) */}
      <div
        style={{
          position: "absolute",
          left: 465,
          top: errTop - 40,
          width: 130,
          textAlign: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 28,
          fontWeight: 900,
          color: ROSE,
          opacity: errorProgress > 0.05 ? 1 : 0,
        }}
      >
        {errorPct}
      </div>
      <div
        style={{
          position: "absolute",
          left: 470,
          top: errTop,
          width: 120,
          height: curErrorH,
          borderRadius: "12px 12px 0 0",
          background: `linear-gradient(180deg, ${ROSE}, ${ROSE}55)`,
          border: `2px solid ${ROSE}`,
          borderBottom: "none",
          boxShadow: `0 0 28px ${TONE_STYLES.rose.glow}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 430,
          top: CARD_BASELINE_Y + 14,
          width: 200,
          textAlign: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 17,
          color: TOKENS.colors.textSecondary,
        }}
      >
        {errorSub}
      </div>
    </Card>
  );
};

export const AnatomyChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip4 = clips[0];
  const clip5 = clips[1];
  const clip6 = clips[2];
  const b4 = clipRange(clip4, chapter.startFrame, 0, chapter.durationInFrames);
  const b5 = clipRange(clip5, chapter.startFrame, 0, chapter.durationInFrames);
  const b6 = clipRange(clip6, chapter.startFrame, 0, chapter.durationInFrames);

  // P4 cues
  const traverseCue = cueFrame(clip4, "traverse", 98, chapter.startFrame);
  const spanningCue = cueFrame(clip4, "spanning", 220, chapter.startFrame);
  const catalogedCue = cueFrame(clip4, "cataloged", 382, chapter.startFrame);
  const stickinessCue = cueFrame(clip4, "stickiness", 508, chapter.startFrame);
  const jumpedCue = cueFrame(clip4, "jumped", 620, chapter.startFrame);
  const slipsCue = cueFrame(clip4, "slips", 778, chapter.startFrame);
  const plowingCue = cueFrame(clip4, "plowing", 883, chapter.startFrame);

  // P5 cues
  const delayCue = cueFrame(clip5, "delay", 100, chapter.startFrame);
  const auditCue = cueFrame(clip5, "audit", 176, chapter.startFrame);
  const medianCue = cueFrame(clip5, "median", 328, chapter.startFrame);
  const surfaceCue = cueFrame(clip5, "surface", 444, chapter.startFrame);
  const busyCue = cueFrame(clip5, "busy", 620, chapter.startFrame);
  const layersCue = cueFrame(clip5, "layers", 722, chapter.startFrame);
  const crackedCue = cueFrame(clip5, "cracked", 818, chapter.startFrame);

  // P6 cues
  const ignoreCue = cueFrame(clip6, "ignore", 77, chapter.startFrame);
  const contradictingCue = cueFrame(clip6, "contradicting", 204, chapter.startFrame);
  const failingCue = cueFrame(clip6, "failing", 248, chapter.startFrame);
  const emptyCue = cueFrame(clip6, "empty", 272, chapter.startFrame);
  const mismatchedCue = cueFrame(clip6, "mismatched", 316, chapter.startFrame);
  const seventyCue = cueFrame(clip6, "seventy", 394, chapter.startFrame);
  const actedCue = cueFrame(clip6, "acted", 475, chapter.startFrame);
  const biasCue = cueFrame(clip6, "bias", 665, chapter.startFrame);
  const hypothesisCue = cueFrame(clip6, "hypothesis", 788, chapter.startFrame);
  const outweighCue = cueFrame(clip6, "outweigh", 837, chapter.startFrame);

  const w4 = sceneWindow(frame, b4.start, b4.end);
  const w5 = sceneWindow(frame, b5.start, b5.end);
  const w6 = sceneWindow(frame, b6.start, b6.end, { keepAtEnd: true });

  // P4 motion
  const countP = progressBetween(frame, traverseCue, spanningCue + 20);
  const domainsP = springAt(frame, fps, spanningCue);
  const mistakesP = springAt(frame, fps, catalogedCue);
  const stickP = springAt(frame, fps, stickinessCue);
  const sweRoseP = progressBetween(frame, stickinessCue + 8, stickinessCue + 52);
  const jumpedP = progressBetween(frame, jumpedCue, jumpedCue + 46);
  const slipsP = springAt(frame, fps, slipsCue);
  const meterP = progressBetween(frame, plowingCue, plowingCue + 54);

  // P5 motion
  const delayP = progressBetween(frame, delayCue, delayCue + 46);
  const auditScanP = progressBetween(frame, auditCue, medianCue);
  const medianP = springAt(frame, fps, medianCue);
  const medianRing = pulse(frame, medianCue, 46);
  const surfaceP = progressBetween(frame, surfaceCue, surfaceCue + 64);
  const busyP = springAt(frame, fps, busyCue);
  const busyPacket = frame >= busyCue ? ((frame - busyCue) % 64) / 64 : 0;
  const layersP = springAt(frame, fps, layersCue);
  const crackedP = springAt(frame, fps, crackedCue);

  // P6 motion
  const ignoreP = springAt(frame, fps, ignoreCue);
  // Ring fills right on "seventy two percent" (zero 11s premature spoiler!)
  const ringP = progressBetween(frame, seventyCue - 4, seventyCue + 46);
  const chipsP = springAt(frame, fps, contradictingCue);
  const chipCues = [failingCue, emptyCue, mismatchedCue];
  const actedP = springAt(frame, fps, actedCue);
  const biasP = springAt(frame, fps, biasCue);
  const hypP = springAt(frame, fps, hypothesisCue);
  const outweighP = progressBetween(frame, outweighCue, outweighCue + 44);
  // Counter-clockwise tilt (left heavy hypothesis drops DOWN, right ignored error rises UP)
  const tiltDeg = interpolate(outweighP, [0, 1], [0, 10]);
  const tiltRad = (tiltDeg * Math.PI) / 180;
  const pivotX = 410;
  const pivotY = 128;
  const halfBeam = 240;
  const leftTipX = pivotX - halfBeam * Math.cos(tiltRad);
  const leftTipY = pivotY + halfBeam * Math.sin(tiltRad);
  const rightTipX = pivotX + halfBeam * Math.cos(tiltRad);
  const rightTipY = pivotY - halfBeam * Math.sin(tiltRad);
  const cordLen = 84;

  // P4 Phase B vertical reframing: starts centered before 72.6% meter enters, glides smoothly up on "slips"
  const p4PhaseBY = interpolate(slipsP, [0, 1], [96, 0]);
  // P5 vertical reframing: header + track start vertically centered, glide smoothly up on "layers"
  const p5ShiftY = interpolate(layersP, [0, 1], [168, 0]);
  // P6 unified vertical & horizontal reframing:
  // - Title + GaugeRing start vertically centered (y=196) with tight 36px gap, clear of top: 26 badge
  // - Smoothly glide upward as ~10% card ("acted") and Balance Scale ("bias") enter
  // - GaugeRing stays truly centered horizontally (x=740) -> centers ring+chips (x=577) -> glides left (x=48) on "bias"
  const p6GroupY =
    interpolate(actedP, [0, 1], [196, 118]) - interpolate(biasP, [0, 1], [0, 62]);
  const p6LeftX =
    interpolate(chipsP, [0, 1], [740, 577]) - interpolate(biasP, [0, 1], [0, 529]);

  // P5 track coordinates (inside 1760x380 SVG at top: 100)
  const T_X0 = 120;
  const T_W = 1520;
  const originX = T_X0 + T_W * 0.18; // 393.6
  const crashX = T_X0 + T_W * 0.85; // 1412

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="rose">
      <Sfx name="pop-in" from={spanningCue} volume={0.28} />
      <Sfx name="data-blip" from={catalogedCue} volume={0.3} />
      <Sfx name="slide" from={stickinessCue} volume={0.28} />
      <Sfx name="scale-up" from={jumpedCue} volume={0.34} />
      <Sfx name="thud-low" from={plowingCue} volume={0.34} />
      <Sfx name="click-subtle" from={delayCue} volume={0.28} />
      <Sfx name="click-subtle" from={auditCue} volume={0.24} />
      <Sfx name="ping-radar" from={medianCue} volume={0.32} />
      <Sfx name="riser-short" from={surfaceCue} durationInFrames={65} volume={0.2} />
      <Sfx name="pop-in" from={layersCue} volume={0.28} />
      <Sfx name="thud-low" from={crackedCue} volume={0.34} />
      <Sfx name="data-blip" from={failingCue} volume={0.28} />
      <Sfx name="data-blip" from={emptyCue} volume={0.28} />
      <Sfx name="data-blip" from={mismatchedCue} volume={0.28} />
      <Sfx name="pop-in" from={seventyCue} volume={0.32} />
      <Sfx name="scale-down" from={actedCue} volume={0.32} />
      <Sfx name="slide" from={biasCue} volume={0.28} />
      <Sfx name="power-down" from={outweighCue} durationInFrames={50} volume={0.3} />

      {/* ---- P4: Traverse Error Stickiness ---- */}
      <SceneBeat window={w4}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Phase A (0 -> stickiness): Centered Dataset Hero Card */}
          {stickP < 0.98 ? (
            <div
              style={{
                position: "absolute",
                left: 360,
                top: 230,
                width: 1040,
                opacity: 1 - stickP,
                transform: `translateY(${interpolate(stickP, [0, 1], [0, -170])}px) scale(${interpolate(
                  stickP,
                  [0, 1],
                  [1, 0.85]
                )})`,
              }}
            >
              <Card tone="cyan" glow padding={36} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 700, letterSpacing: "0.08em", color: CYAN }}>
                  TRAVERSE AUDIT · arXiv:2609.17930
                </div>
                <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", justifyContent: "center", gap: 18 }}>
                  <AnimatedNumber from={100} to={2518} progress={countP} tone="cyan" size={66} />
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 44, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    agent trajectories
                  </span>
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, color: TOKENS.colors.textSecondary, marginTop: 10 }}>
                  20 to 200 steps per run · real tool execution logs
                </div>

                {domainsP > 0.01 ? (
                  <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
                    {["SWE · CODING", "COMPUTER USE", "SCIENCE"].map((domain, i) => {
                      const p = springAt(frame, fps, stagger(spanningCue, i, 8));
                      return (
                        <Pill key={domain} tone="cyan" size="md" style={{ opacity: p, transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)` }}>
                          {domain}
                        </Pill>
                      );
                    })}
                    {mistakesP > 0.01 ? (
                      <Pill
                        tone="rose"
                        size="md"
                        style={{ opacity: mistakesP, transform: `scale(${interpolate(mistakesP, [0, 1], [0.82, 1])})` }}
                      >
                        6,967 MISTAKES CATALOGED
                      </Pill>
                    ) : null}
                  </div>
                ) : null}
              </Card>
            </div>
          ) : null}

          {/* Phase B (stickiness -> end): Compact Header Strip + Side-by-Side Comparison Cards + 72.6% Meter */}
          {stickP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: stickP,
                transform: `translateY(${p4PhaseBY}px)`,
              }}
            >
              {/* Compact header strip */}
              <div
                style={{
                  position: "absolute",
                  left: 80,
                  right: 80,
                  top: 20,
                  height: 82,
                  borderRadius: 18,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  padding: "0 28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Error Stickiness
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted }}>
                    Traverse · 2,518 runs · 6,967 mistakes
                  </span>
                </div>
                <Pill tone="rose" size="sm">
                  NEXT-STEP ERROR PROBABILITY
                </Pill>
              </div>

              {/* Two side-by-side comparison cards (top: 132, height: 462 -> bottom: 594) */}
              <div
                style={{
                  position: "absolute",
                  left: 80,
                  top: 132,
                  display: "flex",
                  gap: 80,
                }}
              >
                <StickinessCard
                  title="Software Engineering"
                  cleanPct="3.0%"
                  cleanHeight={14}
                  errorPct="40.4%"
                  errorHeight={156}
                  multiplier="13.5×"
                  errorProgress={sweRoseP}
                  cleanSub="after clean step"
                  errorSub="after one mistake"
                />
                <StickinessCard
                  title="Computer Use"
                  cleanPct="5.3%"
                  cleanHeight={22}
                  errorPct="58.1%"
                  errorHeight={224}
                  multiplier="11×"
                  errorProgress={jumpedP}
                  cleanSub="after clean move"
                  errorSub="right after failure"
                />
              </div>

              {/* Bottom 72.6% unfixed continuation meter (top: 646 -> bottom: 786, safe!) */}
              {slipsP > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 160,
                    right: 160,
                    top: 648,
                    opacity: slipsP,
                    transform: `translateY(${interpolate(slipsP, [0, 1], [18, 0])}px)`,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.rose.border}`,
                    borderRadius: 18,
                    padding: "20px 28px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      fontFamily: TOKENS.fonts.mono,
                      marginBottom: 12,
                    }}
                  >
                    <span style={{ fontSize: 21, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                      Keep plowing ahead or declare victory without fixing root fault
                    </span>
                    <span style={{ fontSize: 30, fontWeight: 900, color: ROSE }}>
                      {meterP > 0.05 ? `${(72.6 * meterP).toFixed(1)}%` : "…"}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 28,
                      borderRadius: 999,
                      backgroundColor: "rgba(255,255,255,0.07)",
                      border: `1px solid ${TOKENS.colors.border}`,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${72.6 * meterP}%`,
                        height: "100%",
                        background: `linear-gradient(90deg, ${AMBER}, ${ROSE})`,
                        boxShadow: `0 0 18px ${TONE_STYLES.rose.glow}`,
                        borderRadius: 999,
                      }}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P5: Early Fault Injection, Late Visible Crash ---- */}
      <SceneBeat window={w5}>
        <div
          style={{
            position: "relative",
            width: 1760,
            height: 880,
            transform: `translateY(${p5ShiftY}px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 120,
              right: 120,
              top: 32,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            <span>TRAJECTORY AUDIT · arXiv:2611.13254 · n = 95 FAILED RUNS</span>
            <Pill tone="amber" size="sm">CAUSE → SYMPTOM LATENCY</Pill>
          </div>

          {/* Upper half: 0% to 100% trajectory rail (y = 90..490) */}
          <svg width={1760} height={420} viewBox="0 0 1760 420" style={{ position: "absolute", left: 0, top: 86 }}>
            {/* Shaded rose +67% latency span */}
            {surfaceP > 0.01 ? (
              <g>
                <rect
                  x={originX}
                  y={184}
                  width={(crashX - originX) * surfaceP}
                  height={44}
                  rx={10}
                  fill={ROSE}
                  opacity={0.28}
                />
                {surfaceP > 0.45 ? (
                  <text
                    x={(originX + crashX) / 2}
                    y={170}
                    textAnchor="middle"
                    fill={ROSE}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={22}
                    fontWeight={800}
                    opacity={Math.min(1, (surfaceP - 0.45) * 2)}
                  >
                    +67% OF RUN · SILENT LATENCY GAP
                  </text>
                ) : null}
              </g>
            ) : null}

            {/* Main emerald railway track */}
            <line x1={T_X0} y1={206} x2={T_X0 + T_W} y2={206} stroke={EMERALD} strokeWidth={7} strokeLinecap="round" />
            {Array.from({ length: 21 }, (_, i) => T_X0 + i * (T_W / 20)).map((x) => (
              <line key={x} x1={x} y1={192} x2={x} y2={220} stroke={EMERALD} strokeWidth={2.5} opacity={0.38} />
            ))}

            {/* Percentage scale markers (0%, 25%, 50%, 75%, 100%) */}
            {[0, 25, 50, 75, 100].map((pct) => {
              const x = T_X0 + (T_W * pct) / 100;
              return (
                <g key={pct} opacity={0.4 + 0.6 * delayP}>
                  <line x1={x} y1={224} x2={x} y2={236} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
                  <text
                    x={x}
                    y={260}
                    textAnchor="middle"
                    fill={TOKENS.colors.textMuted}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={18}
                    fontWeight={600}
                  >
                    {pct}%
                  </text>
                </g>
              );
            })}

            {/* Outside view "busy & productive" travelling pulse on "busy" */}
            {busyP > 0.01 ? (
              <g opacity={busyP}>
                <SvgPacket x1={originX} y1={206} x2={crashX} y2={206} progress={busyPacket} tone="emerald" radius={9} />
                <rect
                  x={(originX + crashX) / 2 - 260}
                  y={56}
                  width={520}
                  height={46}
                  rx={23}
                  fill={TONE_STYLES.emerald.bg}
                  stroke={TONE_STYLES.emerald.border}
                  strokeWidth={1.8}
                />
                <text
                  x={(originX + crashX) / 2}
                  y={86}
                  textAnchor="middle"
                  fill={EMERALD}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={20}
                  fontWeight={800}
                >
                  OUTSIDE VIEW: ✓ BUSY &amp; PRODUCTIVE
                </text>
              </g>
            ) : null}

            {/* Live audit scanner sweeping 0% -> 18% between "audit" and "median" */}
            {auditScanP > 0.01 && medianP < 0.85 ? (
              <g opacity={Math.min(1, auditScanP * 4) * (1 - medianP)}>
                <line
                  x1={T_X0 + (originX - T_X0) * auditScanP}
                  y1={142}
                  x2={T_X0 + (originX - T_X0) * auditScanP}
                  y2={270}
                  stroke={CYAN}
                  strokeWidth={2.5}
                  strokeDasharray="5 5"
                />
                <circle
                  cx={T_X0 + (originX - T_X0) * auditScanP}
                  cy={206}
                  r={10}
                  fill={CYAN}
                  stroke={TOKENS.colors.textPrimary}
                  strokeWidth={2.5}
                />
                <rect
                  x={T_X0 + (originX - T_X0) * auditScanP - 108}
                  y={96}
                  width={216}
                  height={36}
                  rx={10}
                  fill={TONE_STYLES.cyan.bg}
                  stroke={CYAN}
                  strokeWidth={1.6}
                />
                <text
                  x={T_X0 + (originX - T_X0) * auditScanP}
                  y={120}
                  textAnchor="middle"
                  fill={CYAN}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={16}
                  fontWeight={800}
                >
                  AUDITING 95 RUNS…
                </text>
              </g>
            ) : null}

            {/* Origin fault pin at 18% — label anchored cleanly to the RIGHT so it never clips */}
            {medianP > 0.01 ? (
              <g opacity={medianP}>
                <circle
                  cx={originX}
                  cy={206}
                  r={14 + medianRing * 22}
                  fill="none"
                  stroke={AMBER}
                  strokeWidth={3}
                  opacity={1 - medianRing}
                />
                <circle cx={originX} cy={206} r={11} fill={AMBER} stroke={TOKENS.colors.background} strokeWidth={3} />
                <line x1={originX} y1={220} x2={originX} y2={316} stroke={AMBER} strokeWidth={4} />
                <polygon points={`${originX - 11},312 ${originX + 11},312 ${originX},334`} fill={AMBER} />
                <rect
                  x={originX + 20}
                  y={284}
                  width={365}
                  height={46}
                  rx={12}
                  fill={TONE_STYLES.amber.bg}
                  stroke={AMBER}
                  strokeWidth={2}
                />
                <text
                  x={originX + 202}
                  y={314}
                  textAnchor="middle"
                  fill={AMBER}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={21}
                  fontWeight={800}
                >
                  ORIGIN FAULT · 18% (MEDIAN)
                </text>
              </g>
            ) : null}

            {/* Visible Crash pin at 85% */}
            {surfaceP > 0.65 ? (
              <g opacity={Math.min(1, (surfaceP - 0.65) * 3)}>
                <circle cx={crashX} cy={206} r={12} fill={ROSE} stroke={TOKENS.colors.textPrimary} strokeWidth={3} />
                <line x1={crashX} y1={192} x2={crashX} y2={112} stroke={ROSE} strokeWidth={4} />
                <rect
                  x={crashX - 180}
                  y={52}
                  width={360}
                  height={56}
                  rx={14}
                  fill={TONE_STYLES.rose.bg}
                  stroke={ROSE}
                  strokeWidth={2}
                />
                <text x={crashX} y={77} textAnchor="middle" fill={ROSE} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={900}>
                  VISIBLE CRASH · 85%
                </text>
                <text x={crashX} y={99} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={16}>
                  right near the finish
                </text>
              </g>
            ) : null}
          </svg>

          {/* Lower half (ONLY revealed on "layers" -> zero premature spoilers!) */}
          {layersP > 0.01 ? (
            <>
              {/* Clean L-shaped connector from 18% origin pin flush into foundation left edge (x=311, y=765) */}
              <svg width={1760} height={880} viewBox="0 0 1760 880" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                <path
                  d={`M ${originX} 422 L ${originX} 488 L 240 488 L 240 765 L 304 765`}
                  fill="none"
                  stroke={AMBER}
                  strokeWidth={3}
                  strokeDasharray="8 7"
                  opacity={layersP * 0.85}
                />
                <polygon points="298,757 311,765 298,773" fill={AMBER} opacity={layersP * 0.9} />
              </svg>

              {/* Stacked unstable layers atop cracked foundation */}
              <div style={{ position: "absolute", left: 296, top: 514, width: 420, opacity: layersP }}>
                <div style={{ display: "flex", flexDirection: "column-reverse", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      position: "relative",
                      width: 390,
                      height: 82,
                      borderRadius: 14,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `2.5px solid ${crackedP > 0.2 ? ROSE : AMBER}`,
                      boxShadow: `0 0 24px ${crackedP > 0.2 ? TONE_STYLES.rose.glow : TONE_STYLES.amber.glow}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 900,
                      color: crackedP > 0.2 ? ROSE : AMBER,
                      overflow: "hidden",
                    }}
                  >
                    {crackedP > 0.05 ? (
                      <svg
                        width={390}
                        height={82}
                        viewBox="0 0 390 82"
                        style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: crackedP * 0.5 }}
                      >
                        <path
                          d="M 148 0 L 160 24 L 146 44 L 164 64 L 154 82"
                          fill="none"
                          stroke={ROSE}
                          strokeWidth={2.5}
                        />
                        <path
                          d="M 272 0 L 260 26 L 274 52 L 264 82"
                          fill="none"
                          stroke={ROSE}
                          strokeWidth={2}
                        />
                      </svg>
                    ) : null}
                    <AlertCircle size={22} color={crackedP > 0.2 ? ROSE : AMBER} />
                    <span>CRACKED FOUNDATION (18%)</span>
                  </div>
                  {(["Plausible Code", "DB Migrations", "Workarounds"] as const).map((label, i) => {
                    const p = fadeIn(frame, stagger(layersCue + 8, i, 12), 10);
                    return (
                      <div
                        key={label}
                        style={{
                          width: 356 - i * 32,
                          height: 60,
                          borderRadius: 12,
                          backgroundColor: TOKENS.colors.surfaceElevated,
                          border: `2px solid ${TOKENS.colors.borderStrong}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 10,
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 22,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                          opacity: p,
                          transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px) rotate(${(i - 1) * 1.8}deg)`,
                        }}
                      >
                        <Layers size={18} color={CYAN} />
                        <span>{label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : null}

          {/* Closing insight — enters cleanly on "cracked" */}
          {crackedP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 820,
                top: 560,
                width: 820,
                opacity: crackedP,
                transform: `translateX(${interpolate(crackedP, [0, 1], [32, 0])}px)`,
              }}
            >
              <Card tone="rose" padding={30}>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: ROSE, letterSpacing: "0.08em" }}>
                  DEBUGGING REALITY
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 36,
                    fontWeight: 800,
                    color: TOKENS.colors.textPrimary,
                    lineHeight: 1.25,
                  }}
                >
                  Cause at <span style={{ color: AMBER }}>18%</span> · Symptom at <span style={{ color: ROSE }}>85%</span>
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  dozens of tool calls stacked on an early bad assumption
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P6: Ignored Evidence & Confirmation Bias ---- */}
      <SceneBeat window={w6}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Unified reframing wrapper keeps centered SectionTitle tightly 36px above visuals at all times */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateY(${p6GroupY}px)`,
            }}
          >
            <div style={{ position: "absolute", left: 0, right: 0, top: 0 }}>
              <SectionTitle
                title="Ignored Evidence & Confirmation Bias"
                tone="amber"
                align="center"
                style={{ marginBottom: 0 }}
              />
            </div>

            {/* Left column: 72% Ring + 3 Log Chips + 10% Acted On card (centered until "bias", then x = 48..788) */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 96,
                width: 740,
                transform: `translateX(${p6LeftX}px)`,
              }}
            >
            <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
              <GaugeRing
                percent={72}
                progress={ringP}
                tone="amber"
                size={280}
                valueLabel={ringP > 0.05 ? `${Math.round(72 * ringP)}%` : ignoreP > 0.2 ? "n = 95" : "LOGS"}
                label={
                  ringP > 0.2
                    ? "68 / 95 runs · logs showed proof"
                    : ignoreP > 0.2
                      ? "auditing pre-crash logs…"
                      : "failed run audit · n = 95"
                }
              />
              {chipsP > 0.01 ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-start",
                    gap: 14,
                    height: 210,
                    paddingTop: 18,
                    boxSizing: "border-box",
                  }}
                >
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.textMuted, letterSpacing: "0.08em", opacity: chipsP }}>
                    CONTRADICTING LOGS
                  </div>
                  {["FAILING TRACE", "0 ROWS RETURNED", "SCHEMA MISMATCH"].map((c, i) => {
                    const p = springAt(frame, fps, chipCues[i]);
                    if (p <= 0.01) {
                      return null;
                    }
                    return (
                      <Pill
                        key={c}
                        tone="rose"
                        size="md"
                        style={{
                          opacity: p,
                          transform: `translateX(${interpolate(p, [0, 1], [24, 0])}px)`,
                        }}
                      >
                        ✕ {c}
                      </Pill>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* ~10% acted-on contrast card cleanly below the ring — ZERO collision with right column */}
            {actedP > 0.01 ? (
              <div
                style={{
                  marginTop: 34,
                  opacity: actedP,
                  transform: `translateY(${interpolate(actedP, [0, 1], [18, 0])}px)`,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `2px solid ${ROSE}`,
                  borderRadius: 18,
                  padding: "20px 26px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: ROSE }}>
                    ACTED ON WARNINGS
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, fontWeight: 900, color: ROSE }}>
                    ~10% (7 / 68)
                  </span>
                </div>
                <div style={{ height: 20, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                  <div style={{ width: `${10.3 * actedP}%`, height: "100%", backgroundColor: ROSE, borderRadius: 999 }} />
                </div>
              </div>
            ) : null}
          </div>

          {/* Right column: Geometrically locked Confirmation Bias Balance Scale (x = 860..1700, 36px below title) */}
          {biasP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 860,
                top: 96,
                width: 840,
                opacity: biasP,
                transform: `translateX(${interpolate(biasP, [0, 1], [44, 0])}px)`,
              }}
            >
              <div style={{ textAlign: "center", fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, letterSpacing: "0.08em", color: AMBER }}>
                AUTOREGRESSIVE CONFIRMATION BIAS
              </div>

              <svg width={840} height={510} viewBox="0 0 840 510">
                {/* Pedestal & Fulcrum */}
                <line x1={pivotX} y1={pivotY} x2={pivotX} y2={430} stroke={TOKENS.colors.borderStrong} strokeWidth={8} strokeLinecap="round" />
                <rect x={pivotX - 110} y={426} width={220} height={18} rx={9} fill={TOKENS.colors.surfaceElevated} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
                <polygon points={`${pivotX},${pivotY - 12} ${pivotX - 24},${pivotY + 28} ${pivotX + 24},${pivotY + 28}`} fill={TOKENS.colors.surfaceElevated} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />

                {/* Hanger cords pinned to rotating tips */}
                <line x1={leftTipX} y1={leftTipY} x2={leftTipX} y2={leftTipY + cordLen} stroke={AMBER} strokeWidth={3} strokeDasharray="5 4" />
                <line x1={rightTipX} y1={rightTipY} x2={rightTipX} y2={rightTipY + cordLen} stroke={frame >= outweighCue ? TOKENS.colors.textMuted : ROSE} strokeWidth={3} strokeDasharray="5 4" />

                {/* Rotating Beam — locked mathematically to (leftTipX, leftTipY) -> (rightTipX, rightTipY) */}
                <line
                  x1={leftTipX}
                  y1={leftTipY}
                  x2={rightTipX}
                  y2={rightTipY}
                  stroke={TOKENS.colors.textSecondary}
                  strokeWidth={8}
                  strokeLinecap="round"
                />
                <circle cx={pivotX} cy={pivotY} r={12} fill={AMBER} stroke={TOKENS.colors.background} strokeWidth={3} />
                <circle cx={leftTipX} cy={leftTipY} r={7} fill={AMBER} />
                <circle cx={rightTipX} cy={rightTipY} r={7} fill={frame >= outweighCue ? TOKENS.colors.textMuted : ROSE} />

                {/* Left Heavy Pan: Prior Reasoning Hypothesis (glows on "hypothesis", drops DOWN on "outweigh") */}
                <g>
                  {hypP > 0.05 ? (
                    <rect
                      x={leftTipX - 151}
                      y={leftTipY + cordLen - 6}
                      width={302}
                      height={134}
                      rx={22}
                      fill="none"
                      stroke={AMBER}
                      strokeWidth={6}
                      opacity={hypP * 0.28}
                    />
                  ) : null}
                  <rect
                    x={leftTipX - 145}
                    y={leftTipY + cordLen}
                    width={290}
                    height={122}
                    rx={18}
                    fill={TONE_STYLES.amber.bg}
                    stroke={AMBER}
                    strokeWidth={3}
                  />
                  <text
                    x={leftTipX}
                    y={leftTipY + cordLen + 52}
                    textAnchor="middle"
                    fill={AMBER}
                    fontFamily={TOKENS.fonts.display}
                    fontSize={24}
                    fontWeight={800}
                  >
                    Prior Reasoning
                  </text>
                  <text
                    x={leftTipX}
                    y={leftTipY + cordLen + 82}
                    textAnchor="middle"
                    fill={TOKENS.colors.textPrimary}
                    fontFamily={TOKENS.fonts.display}
                    fontSize={22}
                    fontWeight={700}
                  >
                    Hypothesis
                  </text>
                  <text
                    x={leftTipX}
                    y={leftTipY + cordLen + 108}
                    textAnchor="middle"
                    fill={AMBER}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={15}
                    fontWeight={700}
                  >
                    HIGH WEIGHT
                  </text>
                </g>

                {/* Right Light Pan: Raw Tool Error Output (floats UP & dims on "outweigh") */}
                <g opacity={interpolate(outweighP, [0, 1], [1, 0.52])}>
                  <rect
                    x={rightTipX - 145}
                    y={rightTipY + cordLen}
                    width={290}
                    height={122}
                    rx={18}
                    fill={frame >= outweighCue ? "rgba(255,255,255,0.04)" : TONE_STYLES.rose.bg}
                    stroke={frame >= outweighCue ? TOKENS.colors.textMuted : ROSE}
                    strokeWidth={2.5}
                  />
                  <text
                    x={rightTipX}
                    y={rightTipY + cordLen + 52}
                    textAnchor="middle"
                    fill={frame >= outweighCue ? TOKENS.colors.textMuted : ROSE}
                    fontFamily={TOKENS.fonts.display}
                    fontSize={24}
                    fontWeight={800}
                  >
                    Raw Tool Error
                  </text>
                  <text
                    x={rightTipX}
                    y={rightTipY + cordLen + 82}
                    textAnchor="middle"
                    fill={frame >= outweighCue ? TOKENS.colors.textMuted : TOKENS.colors.textPrimary}
                    fontFamily={TOKENS.fonts.display}
                    fontSize={22}
                    fontWeight={700}
                  >
                    Output
                  </text>
                  <text
                    x={rightTipX}
                    y={rightTipY + cordLen + 108}
                    textAnchor="middle"
                    fill={frame >= outweighCue ? TOKENS.colors.textMuted : ROSE}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={15}
                    fontWeight={700}
                  >
                    {frame >= outweighCue ? "BACKGROUND NOISE" : "RED FLAG"}
                  </text>
                </g>
              </svg>

              <div
                style={{
                  textAlign: "center",
                  marginTop: -22,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 700,
                  color: frame >= outweighCue ? TOKENS.colors.textSecondary : AMBER,
                }}
              >
                {frame >= outweighCue ? (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                    <AlertTriangle size={20} color={AMBER} />
                    Earlier hypothesis outweighs obvious tool red flags
                  </span>
                ) : (
                  "Confident prior thoughts anchor the model's next turn"
                )}
              </div>
            </div>
          ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
