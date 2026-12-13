import React from "react";
import {
  Check,
  Cpu,
  CreditCard,
  Database,
  FileJson,
  FileText,
  Globe,
  Lock,
  Mail,
  MessageSquareOff,
  Server,
  Terminal,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
  stagger,
} from "../../ui/motion";
import { AnimatedNumber, Card, Pill, SceneBeat } from "../../ui/primitives";
import { CodePanel, NodeBox, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const ROSE = TONE_STYLES.rose.main;
const AMBER = TONE_STYLES.amber.main;
const CYAN = TONE_STYLES.cyan.main;

const LAYER_DEFS = [
  {
    num: "01",
    title: "Stateless Brain",
    sub: "harness · runs the control loop with no sticky memory inside",
    Icon: Cpu,
    tone: "cyan" as const,
  },
  {
    num: "02",
    title: "Disposable Hands",
    sub: "ephemeral sandboxes · execute tools, destroy & recreate cleanly",
    Icon: Terminal,
    tone: "cyan" as const,
  },
  {
    num: "03",
    title: "Append-Only Session",
    sub: "durable event log · state survives crashes outside context window",
    Icon: Database,
    tone: "emerald" as const,
  },
] as const;

export const DistributedSystemsFixesChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [clip13, clip14, clip15, clip16] = clips;
  const b13 = clipRange(clip13, chapter.startFrame, 0, chapter.durationInFrames);
  const b14 = clipRange(clip14, chapter.startFrame, 0, chapter.durationInFrames);
  const b15 = clipRange(clip15, chapter.startFrame, 0, chapter.durationInFrames);
  const b16 = clipRange(clip16, chapter.startFrame, 0, chapter.durationInFrames);

  // P13 cues
  const stopCue = cueFrame(clip13, "stop", 132, chapter.startFrame);
  const distributedCue = cueFrame(clip13, "distributed", 205, chapter.startFrame);
  const externalizingCue = cueFrame(clip13, "externalizing", 293, chapter.startFrame);
  const initializerCue = cueFrame(clip13, "initializer", 485, chapter.startFrame);
  const jsonCue = cueFrame(clip13, "json", 547, chapter.startFrame);
  const startupCue = cueFrame(clip13, "startup", 611, chapter.startFrame);
  const progressCue = cueFrame(clip13, "progress", 644, chapter.startFrame);
  const failingCue = cueFrame(clip13, "failing", 728, chapter.startFrame);
  const markdownCue = cueFrame(clip13, "markdown", 821, chapter.startFrame);
  const changeCue = cueFrame(clip13, "change", 958, chapter.startFrame);

  // P14 cues
  const resetsCue = cueFrame(clip14, "resets", 141, chapter.startFrame);
  const coupleCue = cueFrame(clip14, "couple", 266, chapter.startFrame);
  const memoryCue = cueFrame(clip14, "memory", 293, chapter.startFrame, 0);
  const controlCue = cueFrame(clip14, "control", 307, chapter.startFrame);
  const sandboxCue = cueFrame(clip14, "sandbox", 333, chapter.startFrame, 0);
  const tanglesCue = cueFrame(clip14, "tangles", 455, chapter.startFrame);
  const splitCue = cueFrame(clip14, "split", 583, chapter.startFrame);
  const brainCue = cueFrame(clip14, "brain", 688, chapter.startFrame);
  const disposableCue = cueFrame(clip14, "disposable", 721, chapter.startFrame);
  const appendCue = cueFrame(clip14, "append", 803, chapter.startFrame);
  const commitsCue = cueFrame(clip14, "commits", 971, chapter.startFrame);
  const updatesCue = cueFrame(clip14, "updates", 1009, chapter.startFrame);
  const freshCue = cueFrame(clip14, "fresh", 1072, chapter.startFrame);

  // P15 cues
  const separatesCue = cueFrame(clip15, "separates", 39, chapter.startFrame);
  const neverCue = cueFrame(clip15, "never", 116, chapter.startFrame);
  const handCue = cueFrame(clip15, "hand", 254, chapter.startFrame);
  const deterministicCue = cueFrame(clip15, "deterministic", 394, chapter.startFrame);
  const probesCue = cueFrame(clip15, "probes", 441, chapter.startFrame);
  const browserCue = cueFrame(clip15, "browser", 471, chapter.startFrame);
  const specializedCue = cueFrame(clip15, "specialized", 515, chapter.startFrame);
  const compactCue = cueFrame(clip15, "compact", 676, chapter.startFrame);
  const selectionCue = cueFrame(clip15, "selection", 773, chapter.startFrame);
  const spottingCue = cueFrame(clip15, "spotting", 901, chapter.startFrame);

  // P16 cues
  const borrowCue = cueFrame(clip16, "borrow", 53, chapter.startFrame);
  const wrapCue = cueFrame(clip16, "wrap", 235, chapter.startFrame);
  const escalationCue = cueFrame(clip16, "escalation", 356, chapter.startFrame);
  const tripCue = cueFrame(clip16, "trip", 538, chapter.startFrame);
  const invalidateCue = cueFrame(clip16, "invalidate", 629, chapter.startFrame);
  const keysCue = cueFrame(clip16, "keys", 810, chapter.startFrame);
  const emailsCue = cueFrame(clip16, "emails", 837, chapter.startFrame);
  const billingCue = cueFrame(clip16, "billing", 868, chapter.startFrame);
  const servicesCue = cueFrame(clip16, "services", 909, chapter.startFrame);
  const replayedCue = cueFrame(clip16, "replayed", 952, chapter.startFrame);

  const w13 = sceneWindow(frame, b13.start, b13.end);
  const w14 = sceneWindow(frame, b14.start, b14.end);
  const w15 = sceneWindow(frame, b15.start, b15.end);
  const w16 = sceneWindow(frame, b16.start, b16.end, { keepAtEnd: true });

  // P13 motion
  const stopP = springAt(frame, fps, stopCue);
  const distP = springAt(frame, fps, distributedCue);
  const extP = springAt(frame, fps, externalizingCue);
  const initP = springAt(frame, fps, initializerCue);
  const fileCues = [jsonCue, startupCue, progressCue];
  const failP = springAt(frame, fps, failingCue);
  const markdownP = springAt(frame, fps, markdownCue);
  const changeP = springAt(frame, fps, changeCue);
  const verified = frame >= changeCue;
  const p13LeftY = interpolate(initP, [0, 1], [148, 0]);

  // P14 motion
  const resetsP = springAt(frame, fps, resetsCue);
  const coupleP = springAt(frame, fps, coupleCue);
  const monoPartCues = [memoryCue, controlCue, sandboxCue];
  const tanglesP = springAt(frame, fps, tanglesCue);
  const splitP = springAt(frame, fps, splitCue);
  const commitP = springAt(frame, fps, commitsCue);
  const p14PhaseBY = interpolate(commitP, [0, 1], [86, 0]);
  const handoffCues = [commitsCue, updatesCue, freshCue];
  const layerCues = [brainCue, disposableCue, appendCue];
  const layerPacket = frame >= appendCue ? ((frame - appendCue) % 54) / 54 : 0;

  // P15 motion
  const firewallP = springAt(frame, fps, separatesCue);
  const neverP = springAt(frame, fps, neverCue);
  const handP = springAt(frame, fps, handCue);
  const handPacket = frame >= handCue ? ((frame - handCue) % 64) / 64 : 0;
  const probesP = springAt(frame, fps, deterministicCue);
  const probeCues = [deterministicCue, probesCue, browserCue];
  const specializedP = springAt(frame, fps, specializedCue);
  const scoutP = springAt(frame, fps, compactCue);
  const scoutBarP = progressBetween(frame, selectionCue, selectionCue + 64);
  const spottingP = springAt(frame, fps, spottingCue);
  // P15 unified vertical reframing: centered Pill + Builder/Verifier start vertically balanced (y=156), glide up to y=48 on "deterministic"
  const p15GroupY = interpolate(probesP, [0, 1], [156, 48]);

  // P16 motion
  const borrowP = springAt(frame, fps, borrowCue);
  const wrapP = springAt(frame, fps, wrapCue);
  const escP = springAt(frame, fps, escalationCue);
  const tripP = progressBetween(frame, tripCue, tripCue + 48);
  const tripEnterP = springAt(frame, fps, tripCue);
  const invP = springAt(frame, fps, invalidateCue);
  const keysP = springAt(frame, fps, keysCue);
  const sideEffectCues = [emailsCue, billingCue, servicesCue];
  const replayedP = springAt(frame, fps, replayedCue);
  const tripped = frame >= tripCue;
  // P16 Fix 4 vertical reframing: starts pill + 3-state breaker centered (y=260), smoothly climbs as wrap/ladder/rail enter
  const p16LeftY =
    interpolate(wrapP, [0, 1], [260, 224]) -
    interpolate(escP, [0, 1], [0, 128]) -
    interpolate(tripEnterP, [0, 1], [0, 96]);

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="click-subtle" from={stopCue} volume={0.24} />
      <Sfx name="pop-in" from={distributedCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={externalizingCue} volume={0.34} />
      <Sfx name="pop-in" from={jsonCue} volume={0.28} />
      <Sfx name="pop-in" from={startupCue} volume={0.26} />
      <Sfx name="pop-in" from={progressCue} volume={0.26} />
      <Sfx name="click-subtle" from={failingCue} volume={0.3} />
      <Sfx name="success-ding" from={changeCue} durationInFrames={40} volume={0.32} />
      <Sfx name="click-subtle" from={resetsCue} volume={0.24} />
      <Sfx name="error-buzz" from={tanglesCue} volume={0.3} />
      <Sfx name="scale-up" from={splitCue} volume={0.32} />
      <Sfx name="data-blip" from={disposableCue} volume={0.3} />
      <Sfx name="chime-positive" from={commitsCue} durationInFrames={50} volume={0.3} />
      <Sfx name="magnetic-snap" from={separatesCue} volume={0.34} />
      <Sfx name="slide" from={handCue} volume={0.26} />
      <Sfx name="tick-digital" from={deterministicCue} volume={0.26} />
      <Sfx name="tick-digital" from={probesCue} volume={0.26} />
      <Sfx name="tick-digital" from={browserCue} volume={0.26} />
      <Sfx name="pop-in" from={compactCue} volume={0.3} />
      <Sfx name="chime-positive" from={selectionCue} durationInFrames={50} volume={0.3} />
      <Sfx name="pop-in" from={borrowCue} volume={0.3} />
      <Sfx name="tick-digital" from={escalationCue} volume={0.3} />
      <Sfx name="toggle-off" from={tripCue} volume={0.34} />
      <Sfx name="success-ding" from={keysCue} durationInFrames={40} volume={0.32} />
      <Sfx name="pop-in" from={replayedCue} volume={0.26} />

      {/* ---- P13: Fix 1 — Externalized Machine-Readable Done Conditions ---- */}
      <SceneBeat window={w13}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Phase A (0 -> externalizing): Centered Paradigm Shift Intro (glides cleanly left on "distributed"!) */}
          {extP < 0.98 ? (
            <div
              style={{
                position: "absolute",
                left: 240,
                top: 260,
                width: 1280,
                opacity: 1 - extP,
                transform: `translateY(${interpolate(extP, [0, 1], [0, -60])}px)`,
                height: 280,
              }}
            >
              {/* Left Card starts centered (left = 380) and glides to left = 0 on "distributed" */}
              <div
                style={{
                  position: "absolute",
                  left: interpolate(distP, [0, 1], [380, 0]),
                  top: 0,
                  width: 520,
                }}
              >
                <Card
                  tone="rose"
                  glow={stopP > 0.2 && distP < 0.5}
                  padding={32}
                  style={{ width: 520, boxSizing: "border-box", textAlign: "center", opacity: interpolate(distP, [0, 1], [1, 0.58]) }}
                >
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
                    <MessageSquareOff size={44} color={ROSE} />
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: ROSE }}>
                    {stopP > 0.2 ? "✕ STOP TREATING AGENTS LIKE" : "HOW MOST TEAMS RUN AGENTS"}
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 800, color: TOKENS.colors.textPrimary, marginTop: 8 }}>
                    Ephemeral Chat Threads
                  </div>
                </Card>
              </div>

              {distP > 0.01 ? (
                <>
                  <span
                    style={{
                      position: "absolute",
                      left: 586,
                      top: 100,
                      fontSize: 44,
                      fontWeight: 900,
                      color: CYAN,
                      opacity: distP,
                    }}
                  >
                    →
                  </span>

                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      top: 0,
                      width: 560,
                      opacity: distP,
                      transform: `scale(${interpolate(distP, [0, 1], [0.9, 1])})`,
                    }}
                  >
                    <Card tone="cyan" glow padding={32} style={{ width: 560, boxSizing: "border-box", textAlign: "center" }}>
                      <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
                        <Server size={44} color={CYAN} />
                      </div>
                      <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: CYAN }}>
                        START APPLYING
                      </div>
                      <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 800, color: TOKENS.colors.textPrimary, marginTop: 8 }}>
                        Distributed Systems
                      </div>
                    </Card>
                  </div>
                </>
              ) : null}
            </div>
          ) : null}

          {/* Phase B (externalizing -> end): Fix 1 Architecture (centered X & Y, glides up on "initializer" and left on "failing") */}
          {extP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 40,
                top: 66,
                width: 780,
                opacity: extP,
                transform: `translate(${interpolate(failP, [0, 1], [450, 0])}px, ${p13LeftY}px)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Pill tone="cyan" size="lg">
                  FIX 1 · MACHINE-READABLE DONE CONDITIONS
                </Pill>
              </div>

              {/* Flush Chat -> Disk Anchor Diagram (exact geometry: chat bottom=72, arrow 76->148, disk top=152) */}
              <div style={{ position: "relative", width: 780, height: 292, marginTop: 28 }}>
                <div
                  style={{
                    position: "absolute",
                    left: 80,
                    top: 0,
                    width: 620,
                    height: 72,
                    borderRadius: "20px 20px 20px 6px",
                    backgroundColor: TOKENS.colors.surfaceElevated,
                    border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                    padding: "0 24px",
                    boxSizing: "border-box",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: 0.65,
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 21, color: TOKENS.colors.textSecondary }}>
                    Ephemeral chat prompt: “finish the refactor”
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: ROSE, fontWeight: 700 }}>
                    DRIFTS
                  </span>
                </div>

                <svg width={780} height={292} viewBox="0 0 780 292" style={{ position: "absolute", inset: 0 }}>
                  <SvgLink x1={390} y1={76} x2={390} y2={148} progress={extP} tone="cyan" arrow strokeWidth={3.5} />
                  <text x={412} y={118} fill={CYAN} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={800}>
                    EXTERNALIZE
                  </text>
                </svg>

                <div
                  style={{
                    position: "absolute",
                    left: 80,
                    top: 154,
                    width: 620,
                    height: 118,
                    borderRadius: 18,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2.5px solid ${CYAN}`,
                    boxShadow: `0 0 32px ${TONE_STYLES.cyan.glow}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 800, color: CYAN }}>
                    Goal Anchored on Disk
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 6 }}>
                    source of truth · immune to compaction drift
                  </span>
                </div>
              </div>

              {/* Initializer Pass 3 files synced individually to "json", "startup", "progress" */}
              {initP > 0.01 ? (
                <div style={{ marginTop: 22 }}>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: TOKENS.colors.textSecondary, marginBottom: 14, opacity: initP }}>
                    ANTHROPIC INITIALIZER PASS GENERATES
                  </div>
                  <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                    {[
                      { name: "feature_list.json", Icon: FileJson },
                      { name: "init.sh", Icon: Terminal },
                      { name: "claude-progress.txt", Icon: FileText },
                    ].map(({ name, Icon }, i) => {
                      const p = springAt(frame, fps, fileCues[i]);
                      if (p <= 0.01) {
                        return null;
                      }
                      return (
                        <span
                          key={name}
                          style={{
                            opacity: p,
                            transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 10,
                            backgroundColor: TOKENS.colors.surface,
                            border: `2px solid ${CYAN}`,
                            borderRadius: 12,
                            padding: "12px 18px",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 19,
                            fontWeight: 700,
                            color: CYAN,
                          }}
                        >
                          <Icon size={20} color={CYAN} />
                          <span>{name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Right column: feature_list.json CodePanel (ONLY mounts on "failing" — zero empty wireframe!) */}
          {failP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 880,
                top: 106,
                width: 840,
                opacity: failP,
                transform: `translateX(${interpolate(failP, [0, 1], [54, 0])}px)`,
              }}
            >
              <CodePanel
                title="feature_list.json"
                badge={verified ? "VERIFIED PASS ✓" : "ALL FAILING"}
                tone={verified ? "emerald" : "cyan"}
                lines={[
                  { text: "[", tone: "neutral" },
                  { text: '  { "id": "auth_01", "desc": "JWT refresh edge cases",', tone: "neutral" },
                  verified
                    ? { text: '    "passes": true },   // ← flipped by test runner', tone: "emerald", highlight: true }
                    : { text: '    "passes": false },  // ← starts failing', tone: "amber", highlight: true },
                  { text: '  { "id": "pay_02", "desc": "idempotent checkout retry",', tone: "neutral" },
                  verified
                    ? { text: '    "passes": true }', tone: "emerald", highlight: true }
                    : { text: '    "passes": false }', tone: "amber", highlight: true },
                  { text: "]", tone: "neutral" },
                ]}
                revealProgress={failP}
                fontSize={20}
              />

              {/* Contrast note on "markdown" -> replaced cleanly by lock & verification badges on "change" */}
              {markdownP > 0.01 && changeP < 0.05 ? (
                <div
                  style={{
                    marginTop: 22,
                    opacity: markdownP,
                    transform: `translateY(${interpolate(markdownP, [0, 1], [12, 0])}px)`,
                  }}
                >
                  <Pill tone="rose" size="md">
                    ✕ Loose prose &amp; Markdown checklists — models rewrite them
                  </Pill>
                </div>
              ) : null}

              {changeP > 0.01 ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: 12,
                    marginTop: 22,
                    opacity: changeP,
                    transform: `translateY(${interpolate(changeP, [0, 1], [14, 0])}px)`,
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      backgroundColor: TOKENS.colors.surfaceElevated,
                      border: `2px solid ${CYAN}`,
                      borderRadius: 999,
                      padding: "10px 20px",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    <Lock size={19} color={CYAN} /> Immutable spec — agent cannot edit descriptions
                  </span>
                  <Pill tone="emerald" size="md">
                    ✓ Status flips ONLY after real verification passes
                  </Pill>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P14: Fix 2 — Decouple Brain, Hands, and Session + Clean Resets ---- */}
      <SceneBeat window={w14}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Phase A (0 -> split): Single Container Monolith (stays alive while narrated, cracks on "tangles") */}
          {splitP < 0.98 ? (
            <div
              style={{
                position: "absolute",
                left: 330,
                top: 185,
                width: 1100,
                textAlign: "center",
                opacity: 1 - splitP,
                transform: `scale(${interpolate(splitP, [0, 1], [1, 0.9])})`,
              }}
            >
              <Pill tone="rose" size="lg">
                BEFORE · TIGHTLY COUPLED SINGLE CONTAINER
              </Pill>
              {resetsP > 0.01 ? (
                <div
                  style={{
                    marginTop: 14,
                    opacity: resetsP,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    color: CYAN,
                  }}
                >
                  GOAL: DECOUPLED RUNTIME + CLEAN CONTEXT RESETS OVER LOSSY COMPACTION
                </div>
              ) : null}
              <div
                style={{
                  marginTop: 22,
                  height: 360,
                  borderRadius: 24,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `3px solid ${ROSE}`,
                  boxShadow: tanglesP > 0.1 ? `0 0 42px ${TONE_STYLES.rose.glow}` : "none",
                  padding: "36px 48px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 24,
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 40, fontWeight: 800, color: ROSE }}>
                  Monolithic Agent Container
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  {["AGENT MEMORY", "CONTROL LOOP", "SANDBOX FILESYSTEM"].map((part, i) => {
                    const partActive = frame >= monoPartCues[i];
                    return (
                      <React.Fragment key={part}>
                        {i > 0 ? (
                          <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, fontWeight: 900, color: coupleP > 0.2 ? ROSE : AMBER }}>
                            ⇄
                          </span>
                        ) : null}
                        <span
                          style={{
                            padding: "14px 22px",
                            borderRadius: 14,
                            backgroundColor: partActive ? TONE_STYLES.rose.bg : TOKENS.colors.surface,
                            border: `2px solid ${partActive ? ROSE : TONE_STYLES.rose.border}`,
                            boxShadow: partActive ? `0 0 18px ${TONE_STYLES.rose.glow}` : "none",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 20,
                            fontWeight: 800,
                            color: TOKENS.colors.textPrimary,
                          }}
                        >
                          {part}
                        </span>
                      </React.Fragment>
                    );
                  })}
                </div>
                {tanglesP > 0.01 ? (
                  <div
                    style={{
                      opacity: tanglesP,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      color: AMBER,
                    }}
                  >
                    ✕ One crash or context decay tangles everything together
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          {/* Phase B (split -> end): Three Decoupled Layers (starts vertically centered, glides up smoothly on "commits") */}
          {splitP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: splitP,
                transform: `translateY(${p14PhaseBY}px)`,
              }}
            >
              <div style={{ position: "absolute", left: 0, right: 0, top: 28, textAlign: "center" }}>
                <Pill tone="cyan" size="lg">
                  FIX 2 · DECOUPLE BRAIN, HANDS &amp; SESSION (MANAGED AGENTS PATTERN)
                </Pill>
              </div>

              {/* 3 explicit-height architectural layers with separated bidirectional SVG lanes */}
              <div style={{ position: "relative", left: 260, top: 112, width: 1240, height: 540 }}>
                <svg width={1240} height={540} viewBox="0 0 1240 540" style={{ position: "absolute", inset: 0 }}>
                  {/* Layer 1 (y: 0..136) <-> Layer 2 (y: 196..332): separated lanes x=460 down, x=780 up */}
                  <SvgLink x1={460} y1={138} x2={460} y2={192} progress={splitP} tone="cyan" arrow strokeWidth={3} />
                  <SvgLink x1={780} y1={194} x2={780} y2={140} progress={splitP} tone="emerald" arrow strokeWidth={3} />
                  <text x={442} y={171} textAnchor="end" fill={CYAN} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                    dispatch tool call
                  </text>
                  <text x={798} y={171} textAnchor="start" fill={EMERALD} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                    stdout / diff
                  </text>

                  {/* Layer 2 (y: 196..332) <-> Layer 3 (y: 392..528): separated lanes x=460 down, x=780 up */}
                  <SvgLink x1={460} y1={334} x2={460} y2={388} progress={splitP} tone="cyan" arrow strokeWidth={3} />
                  <SvgLink x1={780} y1={390} x2={780} y2={336} progress={splitP} tone="emerald" arrow strokeWidth={3} />
                  <text x={442} y={367} textAnchor="end" fill={CYAN} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                    append event
                  </text>
                  <text x={798} y={367} textAnchor="start" fill={EMERALD} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                    replay durable state
                  </text>
                  {frame >= appendCue ? (
                    <>
                      <SvgPacket x1={460} y1={138} x2={460} y2={192} progress={layerPacket} tone="cyan" radius={6} />
                      <SvgPacket x1={780} y1={194} x2={780} y2={140} progress={(layerPacket + 0.5) % 1} tone="emerald" radius={6} />
                      <SvgPacket x1={460} y1={334} x2={460} y2={388} progress={(layerPacket + 0.25) % 1} tone="cyan" radius={6} />
                      <SvgPacket x1={780} y1={390} x2={780} y2={336} progress={(layerPacket + 0.75) % 1} tone="emerald" radius={6} />
                    </>
                  ) : null}
                </svg>

                {LAYER_DEFS.map((layer, i) => {
                  const enterP = springAt(frame, fps, stagger(splitCue + 4, i, 8));
                  const lit = frame >= layerCues[i];
                  const t = TONE_STYLES[layer.tone];
                  const Icon = layer.Icon;
                  return (
                    <div
                      key={layer.title}
                      style={{
                        position: "absolute",
                        left: 0,
                        top: i * 196,
                        width: 1240,
                        height: 136,
                        opacity: enterP,
                        transform: `translateY(${interpolate(enterP, [0, 1], [18, 0])}px)`,
                        borderRadius: 20,
                        backgroundColor: lit ? t.bg : TOKENS.colors.surface,
                        border: `2.5px solid ${lit ? t.main : TOKENS.colors.borderStrong}`,
                        boxShadow: lit ? `0 0 30px ${t.glow}` : "none",
                        padding: "0 34px",
                        boxSizing: "border-box",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                        <div
                          style={{
                            width: 58,
                            height: 58,
                            borderRadius: 16,
                            backgroundColor: TOKENS.colors.surfaceElevated,
                            border: `2px solid ${t.main}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={28} color={t.main} />
                        </div>
                        <div>
                          <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                            {layer.title}
                          </div>
                          <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                            {layer.sub}
                          </div>
                        </div>
                      </div>
                      <Pill tone={layer.tone} size="sm">
                        LAYER {layer.num}
                      </Pill>
                    </div>
                  );
                })}
              </div>

              {/* Clean Reset Handoff Cycle (enters on "commits") */}
              {commitP > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 160,
                    right: 160,
                    top: 726,
                    opacity: commitP,
                    transform: `translateY(${interpolate(commitP, [0, 1], [16, 0])}px)`,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  {["GIT COMMIT ✓", "UPDATE PROGRESS LOG", "FRESH CONTEXT WINDOW · 0% DRIFT"].map((label, i) => {
                    const p = springAt(frame, fps, handoffCues[i]);
                    return (
                      <React.Fragment key={label}>
                        {i > 0 ? <span style={{ color: EMERALD, fontSize: 28, fontWeight: 800, opacity: p }}>→</span> : null}
                        <span
                          style={{
                            opacity: p,
                            transform: `translateY(${interpolate(p, [0, 1], [12, 0])}px)`,
                            backgroundColor: TONE_STYLES.emerald.bg,
                            border: `2px solid ${EMERALD}`,
                            borderRadius: 999,
                            padding: "13px 24px",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 20,
                            fontWeight: 800,
                            color: EMERALD,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {label}
                        </span>
                      </React.Fragment>
                    );
                  })}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P15: Fix 3 — Separate-Context Independent Verifiers ---- */}
      <SceneBeat window={w15}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Unified vertical-reframing wrapper: centered FIX 3 pill tightly 36px above bridge/cards */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateY(${p15GroupY}px)`,
            }}
          >
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, display: "flex", justifyContent: "center" }}>
              <Pill tone="emerald" size="lg">
                FIX 3 · SEPARATE GENERATION FROM VERIFICATION
              </Pill>
            </div>

            {/* Unified Builder + Firewall + Verifier group (width 1044): starts centered (left=358 via translateX 322), glides cleanly to left=36 on "compact" */}
            <div
              style={{
                position: "absolute",
                left: 36,
                top: 86,
                width: 1044,
                height: 600,
                transform: `translateX(${interpolate(scoutP, [0, 1], [322, 0])}px)`,
              }}
            >
            {/* Flush orthogonal architectural bridge from Builder top-center (225,84) over Firewall into Verifier top-center (811,84) */}
            <svg width={1044} height={92} viewBox="0 0 1044 92" style={{ position: "absolute", left: 0, top: 0 }}>
              {handP > 0.01 ? (
                <g opacity={handP}>
                  <path
                    d="M 225 84 L 225 34 L 811 34 L 811 76"
                    fill="none"
                    stroke={CYAN}
                    strokeWidth={3}
                    strokeDasharray="8 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polygon points="803,72 819,72 811,84" fill={CYAN} />
                  <SvgPacket x1={225} y1={34} x2={811} y2={34} progress={handPacket} tone="cyan" radius={8} label="finished patch" />
                </g>
              ) : null}
            </svg>

            {/* Builder Agent (x: 0..450, y: 84..314) */}
            <div style={{ position: "absolute", left: 0, top: 84, width: 450 }}>
              <NodeBox
                title="Builder Agent"
                subtitle="messy working context · wrote the patch"
                tag="GENERATION"
                tone="cyan"
                glow
                style={{ height: 226, boxSizing: "border-box" }}
              />
              {neverP > 0.01 ? (
                <div style={{ marginTop: 22, opacity: neverP, transform: `translateY(${interpolate(neverP, [0, 1], [12, 0])}px)` }}>
                  <Pill tone="rose" size="md">
                    ✕ NEVER GRADES ITS OWN WORK
                  </Pill>
                </div>
              ) : null}
            </div>

            {/* Context Firewall (x: 486..542, y: 84..496) */}
            {firewallP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 486,
                  top: 84,
                  width: 56,
                  height: 410,
                  borderRadius: 999,
                  background: `linear-gradient(180deg, ${EMERALD}, ${CYAN})`,
                  boxShadow: `0 0 36px ${TONE_STYLES.emerald.glow}`,
                  transform: `scaleY(${firewallP})`,
                  transformOrigin: "top",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    writingMode: "vertical-rl",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 900,
                    letterSpacing: "0.14em",
                    color: TOKENS.colors.background,
                  }}
                >
                  CONTEXT FIREWALL
                </span>
              </div>
            ) : null}

            {/* Independent Verifier (x: 578..1044, y: 84..314) + 3 probes */}
            <div style={{ position: "absolute", left: 578, top: 84, width: 466 }}>
              <NodeBox
                title="Independent Verifier"
                subtitle="clean context window · fresh eyes"
                tag="VERIFICATION"
                tone="emerald"
                glow
                style={{ height: 226, boxSizing: "border-box" }}
              />
              {probesP > 0.01 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 22 }}>
                  {["UNIT & TYPE CHECKS", "REAL ENVIRONMENT PROBES", "AUTOMATED BROWSER TEST"].map((chip, i) => {
                    const p = springAt(frame, fps, probeCues[i]);
                    if (p <= 0.01) {
                      return null;
                    }
                    return (
                      <Pill
                        key={chip}
                        tone="emerald"
                        size="md"
                        style={{
                          opacity: p,
                          transform: `translateX(${interpolate(p, [0, 1], [22, 0])}px)`,
                          alignSelf: "flex-start",
                        }}
                      >
                        ✓ {chip}
                      </Pill>
                    );
                  })}
                </div>
              ) : null}
              {specializedP > 0.01 && scoutP < 0.85 ? (
                <div
                  style={{
                    marginTop: 18,
                    opacity: specializedP * (1 - scoutP),
                    transform: `translateY(${interpolate(specializedP, [0, 1], [10, 0])}px)`,
                  }}
                >
                  <Pill tone="cyan" size="sm">
                    DOESN&apos;T NEED FRONTIER SCALE
                  </Pill>
                </div>
              ) : null}
            </div>
          </div>

          {/* Right: Scout 4B Verifier Benchmark Card (x = 1132..1724, aligned cleanly with Builder/Verifier!) */}
          {scoutP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1132,
                top: 170,
                width: 592,
                opacity: scoutP,
                transform: `translateX(${interpolate(scoutP, [0, 1], [54, 0])}px)`,
              }}
            >
              <Card tone="emerald" glow padding={30}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Scout · 4B Verifier
                  </span>
                  <Pill tone="emerald" size="sm">COMPACT MODEL</Pill>
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                  TERMINAL-BENCH 2.0 · TRAVERSE STUDY
                </div>

                <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 28 }}>
                  <AnimatedNumber from={81.8} to={90.2} progress={scoutBarP} decimals={1} suffix="%" tone="emerald" size={60} />
                  <Pill tone="emerald" size="md">+8.4 PTS</Pill>
                </div>

                {/* Comparison bar showing 81.8% baseline marker + climb to 90.2% */}
                <div style={{ position: "relative", height: 30, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden", marginTop: 18 }}>
                  <div
                    style={{
                      width: `${interpolate(scoutBarP, [0, 1], [81.8, 90.2])}%`,
                      height: "100%",
                      background: `linear-gradient(90deg, ${CYAN}, ${EMERALD})`,
                      borderRadius: 999,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: "81.8%",
                      top: 0,
                      bottom: 0,
                      width: 2.5,
                      backgroundColor: TOKENS.colors.textPrimary,
                      opacity: 0.75,
                    }}
                  />
                </div>

                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 12 }}>
                  81.8% (Opus 4.6 pass@1) → 90.2% (+ Scout 4B)
                </div>

                {spottingP > 0.01 ? (
                  <div
                    style={{
                      marginTop: 18,
                      opacity: spottingP,
                      transform: `translateY(${interpolate(spottingP, [0, 1], [10, 0])}px)`,
                    }}
                  >
                    <Pill tone="emerald" size="sm">
                      ✓ HIDDEN MISTAKES SPOTTED EARLY
                    </Pill>
                  </div>
                ) : null}
              </Card>
            </div>
          ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* ---- P16: Fixes 4 & 5 — Circuit Breakers, Retry Budgets & Idempotency ---- */}
      <SceneBeat window={w16}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Left: Fix 4 (width 816). Starts centered X & Y, smoothly climbs as lower rungs/rail enter and glides left on "keys" */}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 52,
              width: 816,
              transform: `translate(${interpolate(keysP, [0, 1], [432, 0])}px, ${p16LeftY}px)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Pill tone="cyan" size="lg">
                FIX 4 · CIRCUIT BREAKER &amp; ESCALATION
              </Pill>
            </div>

            {/* 3-State Circuit Breaker */}
            {borrowP > 0.01 ? (
              <div style={{ display: "flex", gap: 14, marginTop: 22, opacity: borrowP }}>
                {[
                  { label: "CLOSED", active: !tripped, color: EMERALD },
                  { label: "OPEN", active: tripped, color: AMBER },
                  { label: "HALF-OPEN", active: false, color: CYAN },
                ].map((s) => (
                  <span
                    key={s.label}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      backgroundColor: s.active ? `${s.color}28` : "rgba(255,255,255,0.04)",
                      border: `2.5px solid ${s.active ? s.color : TOKENS.colors.borderStrong}`,
                      boxShadow: s.active ? `0 0 24px ${s.color}44` : "none",
                      borderRadius: 14,
                      padding: "13px 0",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 900,
                      color: s.active ? s.color : TOKENS.colors.textMuted,
                    }}
                  >
                    {s.label}
                  </span>
                ))}
              </div>
            ) : null}

            {/* Hard Attempt Cap strip (enters on "wrap" -> bridges 1.8s..11.9s smoothly!) */}
            {wrapP > 0.01 ? (
              <div
                style={{
                  marginTop: 18,
                  opacity: wrapP,
                  transform: `translateY(${interpolate(wrapP, [0, 1], [12, 0])}px)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "11px 20px",
                  borderRadius: 12,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: CYAN,
                }}
              >
                <span>GUARDED TOOL &amp; BUILD LOOP</span>
                <span style={{ color: tripped ? AMBER : EMERALD }}>
                  {tripped ? "BUDGET EXHAUSTED → TRIPPED" : "ATTEMPT CAP: 2 MAX"}
                </span>
              </div>
            ) : null}

            {/* 4-Rung Progressive Escalation Ladder */}
            {escP > 0.01 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 18 }}>
                {[
                  { label: "Hard retry cap (max 2 attempts)", color: CYAN, active: !tripped },
                  { label: "Pause & switch to fallback strategy", color: CYAN, active: !tripped },
                  { label: "Trip breaker · rollback Git + invalidate plan", color: AMBER, active: tripped },
                  { label: "Hand off cleanly to human engineer", color: ROSE, active: invP > 0.2 },
                ].map((rung, i) => {
                  const p = springAt(frame, fps, stagger(escalationCue, i, 10));
                  return (
                    <div
                      key={rung.label}
                      style={{
                        opacity: p,
                        transform: `translateX(${interpolate(p, [0, 1], [24, 0])}px)`,
                        marginLeft: i * 32,
                        backgroundColor: rung.active ? `${rung.color}18` : TOKENS.colors.surface,
                        border: `2px solid ${rung.active ? rung.color : TOKENS.colors.border}`,
                        borderRadius: 14,
                        padding: "12px 20px",
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 23,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      <span style={{ fontFamily: TOKENS.fonts.mono, color: rung.color, fontWeight: 900, marginRight: 10 }}>
                        R{i + 1}
                      </span>
                      {rung.label}
                    </div>
                  );
                })}
              </div>
            ) : null}

            {/* Derailed Rail Snapping Back to Last Green Commit (clean non-overlapping geometry!) */}
            {tripP > 0.01 ? (
              <div
                style={{
                  marginTop: 20,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  borderRadius: 18,
                  padding: "14px 20px",
                  opacity: Math.min(1, tripP * 3),
                }}
              >
                <svg width={776} height={172} viewBox="0 0 776 172">
                  {/* Main emerald rail */}
                  <line x1={28} y1={52} x2={748} y2={52} stroke={EMERALD} strokeWidth={6} strokeLinecap="round" />
                  {/* Abandoned derailed rose spur */}
                  <path d="M 160 52 C 300 58, 410 100, 620 104" fill="none" stroke={ROSE} strokeWidth={5} strokeDasharray="8 7" opacity={0.6} />
                  {/* Snap-back rollback curve arching cleanly ABOVE main rail from spur back to green commit */}
                  <SvgPathDraw d="M 480 94 C 420 12, 260 10, 178 44" progress={tripP} tone="emerald" strokeWidth={4} />
                  {tripP > 0.85 ? <polygon points="170,47 187,36 186,52" fill={EMERALD} /> : null}
                  {tripP > 0.4 ? (
                    <text x={346} y={24} textAnchor="middle" fill={EMERALD} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={800} opacity={tripP}>
                      GIT ROLLBACK ↺
                    </text>
                  ) : null}

                  <circle cx={160} cy={52} r={14} fill={EMERALD} stroke={TOKENS.colors.textPrimary} strokeWidth={3} />
                  <text x={160} y={96} textAnchor="middle" fill={EMERALD} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
                    LAST GREEN COMMIT
                  </text>

                  {/* Pill seated cleanly BELOW the spur (y=124..162) — zero curve overlap! */}
                  {invP > 0.01 ? (
                    <g opacity={invP}>
                      <rect x={448} y={124} width={300} height={38} rx={10} fill={TOKENS.colors.surfaceElevated} stroke={ROSE} strokeWidth={2} />
                      <text x={598} y={149} textAnchor="middle" fill={ROSE} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
                        ✕ BROKEN PLAN DISCARDED
                      </text>
                    </g>
                  ) : null}
                </svg>
              </div>
            ) : null}
          </div>

          {/* Right: Fix 5 — Idempotent Side Effects (3 target cards synced to "emails", "billing", "services") */}
          {keysP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 904,
                top: 96,
                width: 816,
                opacity: keysP,
                transform: `translateX(${interpolate(keysP, [0, 1], [54, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Pill tone="emerald" size="lg">
                  FIX 5 · IDEMPOTENT SIDE EFFECTS
                </Pill>
              </div>

              <CodePanel
                title="write_ahead_intent.log"
                badge="SAFE REPLAY"
                tone="emerald"
                lines={[
                  { text: "  intent:          send_customer_invoice", tone: "cyan" },
                  { text: "  idempotency_key: req_94a2_inv_0081", tone: "emerald", highlight: true },
                  { text: "  status:          COMMITTED · replay = no-op", tone: "neutral" },
                ]}
                revealProgress={keysP}
                fontSize={20}
                style={{ marginTop: 26 }}
              />

              <div style={{ display: "flex", gap: 16, marginTop: 28 }}>
                {[
                  { label: "Email", Icon: Mail },
                  { label: "Billing", Icon: CreditCard },
                  { label: "External API", Icon: Globe },
                ].map(({ label, Icon }, i) => {
                  const p = springAt(frame, fps, sideEffectCues[i]);
                  return (
                    <div
                      key={label}
                      style={{
                        flex: 1,
                        opacity: p,
                        transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
                        backgroundColor: TOKENS.colors.surface,
                        border: `2px solid ${EMERALD}`,
                        boxShadow: `0 0 22px ${TONE_STYLES.emerald.glow}`,
                        borderRadius: 16,
                        padding: "20px 12px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <Icon size={32} color={EMERALD} />
                      <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 23, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                        {label}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: TOKENS.fonts.mono, fontSize: 16, color: EMERALD, fontWeight: 800 }}>
                        <Check size={16} /> safe replay
                      </span>
                    </div>
                  );
                })}
              </div>

              {replayedP > 0.01 ? (
                <div
                  style={{
                    marginTop: 26,
                    display: "flex",
                    justifyContent: "center",
                    opacity: replayedP,
                    transform: `translateY(${interpolate(replayedP, [0, 1], [12, 0])}px)`,
                  }}
                >
                  <Pill tone="emerald" size="md">
                    ✓ REPLAYED STEPS NEVER DUPLICATE REAL-WORLD DAMAGE
                  </Pill>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
