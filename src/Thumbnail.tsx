import React from "react";
import { AbsoluteFill } from "remotion";
import { TOKENS, TONE_STYLES } from "./theme/tokens";
import { BrandLogo } from "./ui/logos";

export type ThumbnailVariant = {
  /** Unique Remotion <Still id="..." /> (must not be "Thumbnail"). */
  id: string;
  /** Optional output slug (e.g. "b" or "thumbnail-b" -> out/thumbnail-b.png). Defaults to kebab-case of id. */
  slug?: string;
  /** 1280x720 thumbnail component. */
  component: React.FC;
};

const Backdrop: React.FC<{
  glowLeft?: string;
  glowRight?: string;
}> = ({
  glowLeft = "rgba(56, 189, 248, 0.28)",
  glowRight = "rgba(52, 211, 153, 0.24)",
}) => (
  <AbsoluteFill
    style={{
      backgroundImage: `
        radial-gradient(circle at 16% 22%, ${glowLeft}, transparent 48%),
        radial-gradient(circle at 84% 38%, ${glowRight}, transparent 48%),
        radial-gradient(circle at 52% 92%, rgba(245, 158, 11, 0.16), transparent 44%),
        linear-gradient(rgba(255, 255, 255, 0.048) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.048) 1px, transparent 1px),
        ${TOKENS.colors.backgroundGradient}
      `,
      backgroundSize: "100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px, 100% 100%",
    }}
  />
);

/**
 * Primary Thumbnail (`out/thumbnail.png`) — Signature 2-column channel style:
 * Left: giant 3-line high-contrast title keywords + subtle lab badges.
 * Right: bespoke SVG Context Compaction Press diagram (bloated 84% noise strip -> lean anchored core).
 * Bottom-right duration badge safe zone (x: 1030..1280, y: 610..720) kept completely clear.
 */
export const Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.sans,
        overflow: "hidden",
      }}
    >
      <Backdrop
        glowLeft="rgba(56, 189, 248, 0.30)"
        glowRight="rgba(52, 211, 153, 0.26)"
      />

      <AbsoluteFill
        style={{
          padding: "52px 58px 56px 64px",
          display: "grid",
          gridTemplateColumns: "0.96fr 1.04fr",
          gap: 36,
          alignItems: "center",
        }}
      >
        {/* Left column: Giant 3-line Title Keywords */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              color: TOKENS.colors.accent,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.08em",
              marginBottom: 22,
            }}
          >
            AGENT ARCHITECTURE
          </div>

          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 94,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
              textShadow: "0 14px 36px rgba(0, 0, 0, 0.55)",
            }}
          >
            <div style={{ color: TOKENS.colors.textPrimary }}>CONTEXT</div>
            <div style={{ color: TOKENS.colors.accent }}>COMPACTION</div>
            <div style={{ color: TOKENS.colors.accentEmerald }}>EXPLAINED</div>
          </div>

          <div
            style={{
              marginTop: 28,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <BrandLogo name="claude" size={32} badge tone="cyan" />
            <BrandLogo name="openai" size={32} badge tone="emerald" />
            <BrandLogo name="gemini" size={32} badge tone="amber" />
            <span
              style={{
                marginLeft: 6,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              ROT · MASKING · KV CACHE
            </span>
          </div>
        </div>

        {/* Right column: Bespoke SVG Context Compaction Funnel (kept well above y=610 safe zone) */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            height: "100%",
            paddingTop: 10,
          }}
        >
          <svg width={590} height={540} viewBox="0 0 590 540">
            {/* Top Bloated Context Window Strip */}
            <text
              x={16}
              y={26}
              fill={TOKENS.colors.accentRose}
              fontFamily={TOKENS.fonts.mono}
              fontSize={19}
              fontWeight={800}
            >
              BLOATED WINDOW · 84% NOISE
            </text>
            <rect
              x={12}
              y={40}
              width={566}
              height={94}
              rx={18}
              fill={TOKENS.colors.surfaceMuted}
              stroke={TOKENS.colors.accentRose}
              strokeWidth={3}
            />
            <rect x={24} y={54} width={84} height={66} rx={10} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2} />
            <text x={66} y={94} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>SYS</text>

            <rect x={118} y={54} width={144} height={66} rx={10} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2} />
            <text x={190} y={94} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>FILE DUMPS</text>

            <rect x={272} y={54} width={154} height={66} rx={10} fill={TONE_STYLES.rose.bg} stroke={TOKENS.colors.accentRose} strokeWidth={2} />
            <text x={349} y={94} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>RAW LOGS</text>

            <rect x={436} y={54} width={130} height={66} rx={10} fill={TONE_STYLES.rose.bg} stroke={TOKENS.colors.accentRose} strokeWidth={2} />
            <text x={501} y={94} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>TRACES</text>

            {/* Compaction Press / Funnel Geometry */}
            <path
              d="M 48 152 L 542 152 L 408 320 L 182 320 Z"
              fill="rgba(56, 189, 248, 0.12)"
              stroke={TOKENS.colors.accent}
              strokeWidth={3}
              strokeLinejoin="round"
            />
            {/* Glowing Compression Arrows inside funnel */}
            <path
              d="M 120 184 L 220 278 M 470 184 L 370 278 M 295 174 L 295 296"
              stroke={TOKENS.colors.accent}
              strokeWidth={4}
              strokeLinecap="round"
              strokeDasharray="8 8"
            />
            <polygon points="295,308 282,286 308,286" fill={TOKENS.colors.accent} />

            {/* Funnel center badge */}
            <rect
              x={172}
              y={212}
              width={246}
              height={48}
              rx={12}
              fill={TOKENS.colors.background}
              stroke={TOKENS.colors.accent}
              strokeWidth={2.5}
            />
            <text
              x={295}
              y={243}
              textAnchor="middle"
              fill={TOKENS.colors.textPrimary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={20}
              fontWeight={900}
            >
              MASK + ANCHOR
            </text>

            {/* Output Compact Clean Strip (above bottom-right safe zone!) */}
            <rect
              x={94}
              y={346}
              width={402}
              height={96}
              rx={18}
              fill={TOKENS.colors.surface}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={3.5}
            />
            <rect x={108} y={360} width={114} height={68} rx={10} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2} />
            <text x={165} y={401} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>PREFIX</text>

            <rect x={232} y={360} width={136} height={68} rx={10} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={2} />
            <text x={300} y={401} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>SCHEMA</text>

            <rect x={378} y={360} width={104} height={68} rx={10} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={2} strokeDasharray="6 4" />
            <text x={430} y={401} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>DISK</text>

            {/* Bottom-left metric pill under output (x=94..360, well left of x=1030 badge zone!) */}
            <rect x={94} y={462} width={186} height={48} rx={24} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={2} />
            <text x={187} y={493} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={900}>
              -84% TOKENS
            </text>
            <rect x={294} y={462} width={188} height={48} rx={24} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2} />
            <text x={388} y={493} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={900}>
              10× CHEAPER
            </text>
          </svg>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Variant B (`out/thumbnail-b.png`) — Myth-Busting Clash Layout:
 * Bold top headline over dramatic Before (Rose) vs. After (Emerald) architectural split.
 * Bottom-right duration badge safe zone (x: 1030..1280, y: 610..720) kept completely clear.
 */
const ThumbnailB: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.sans,
        overflow: "hidden",
      }}
    >
      <Backdrop
        glowLeft="rgba(251, 113, 133, 0.30)"
        glowRight="rgba(52, 211, 153, 0.30)"
      />

      <AbsoluteFill style={{ padding: "44px 60px 116px 60px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        {/* Giant Top Myth-Busting Headline */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.04em",
              textShadow: "0 12px 32px rgba(0, 0, 0, 0.55)",
            }}
          >
            STOP <span style={{ color: TOKENS.colors.accentRose }}>SUMMARIZING</span> YOUR CONTEXT
          </div>
        </div>

        {/* Dramatic Left vs. Right Comparison Cards (ends at y=604, 100% clear of y=610..720 duration badge!) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            gap: 28,
          }}
        >
          {/* Left: Naive Summary Trap */}
          <div
            style={{
              height: 410,
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `3.5px solid ${TOKENS.colors.accentRose}`,
              boxShadow: `0 0 46px ${TOKENS.colors.accentRoseGlow}`,
              padding: "30px 34px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 900, color: TOKENS.colors.accentRose }}>
                NAIVE SUMMARY
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 30, fontWeight: 900, color: TOKENS.colors.accentRose }}>
                ✕
              </span>
            </div>

            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 78, fontWeight: 900, color: TOKENS.colors.accentRose, lineHeight: 1 }}>
              10× COST
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: TONE_STYLES.rose.bg, fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                ✕ Shatters KV-Cache Prefix
              </div>
              <div style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: TONE_STYLES.rose.bg, fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                ✕ Erases Error Traces → Loops
              </div>
            </div>
          </div>

          {/* Center VS badge */}
          <div
            style={{
              width: 74,
              height: 74,
              borderRadius: 999,
              backgroundColor: TOKENS.colors.surfaceElevated,
              border: `2.5px solid ${TOKENS.colors.borderStrong}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: TOKENS.fonts.display,
              fontSize: 30,
              fontWeight: 900,
              color: TOKENS.colors.accentWarm,
            }}
          >
            VS
          </div>

          {/* Right: Mask + Anchor Hierarchy */}
          <div
            style={{
              height: 410,
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `3.5px solid ${TOKENS.colors.accentEmerald}`,
              boxShadow: `0 0 46px ${TOKENS.colors.accentEmeraldGlow}`,
              padding: "30px 34px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 900, color: TOKENS.colors.accentEmerald }}>
                MASK + ANCHOR
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 30, fontWeight: 900, color: TOKENS.colors.accentEmerald }}>
                ✓
              </span>
            </div>

            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 78, fontWeight: 900, color: TOKENS.colors.accentEmerald, lineHeight: 1 }}>
              -84% TOK
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: TONE_STYLES.emerald.bg, fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                ✓ ~90% Warm Cache Hits
              </div>
              <div style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: TONE_STYLES.emerald.bg, fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                ✓ +39% Agent Accuracy
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Variant C (`out/thumbnail-c.png`) — Curiosity-Gap / Context Rot Curve Hero:
 * Bold paradox headline + giant Context Rot accuracy crash curve & compaction rebound.
 * Bottom-right duration badge safe zone (x: 1030..1280, y: 610..720) kept completely clear.
 */
const ThumbnailC: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.sans,
        overflow: "hidden",
      }}
    >
      <Backdrop
        glowLeft="rgba(245, 158, 11, 0.30)"
        glowRight="rgba(251, 113, 133, 0.30)"
      />

      <AbsoluteFill style={{ padding: "46px 60px 60px 60px" }}>
        {/* Giant Curiosity-Gap Headline across Top-Left */}
        <div style={{ maxWidth: 820 }}>
          <div
            style={{
              display: "inline-flex",
              padding: "7px 18px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.rose.bg,
              border: `2px solid ${TOKENS.colors.accentRose}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              fontWeight: 900,
              color: TOKENS.colors.accentRose,
              marginBottom: 16,
            }}
          >
            CONTEXT ROT EXPLAINED
          </div>
          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              textShadow: "0 12px 34px rgba(0, 0, 0, 0.55)",
            }}
          >
            WHY <span style={{ color: TOKENS.colors.accentWarm }}>1M TOKENS</span>{" "}
            <span style={{ color: TOKENS.colors.accentRose }}>STILL FAILS</span>
          </div>
        </div>

        {/* Dramatic Full-Width Accuracy Crash + Compaction Recovery SVG (kept clear of bottom-right x>1030, y>610) */}
        <svg
          width={1160}
          height={370}
          viewBox="0 0 1160 370"
          style={{ position: "absolute", left: 60, top: 280 }}
        >
          {/* Chart frame */}
          <rect
            x={0}
            y={12}
            width={940}
            height={338}
            rx={24}
            fill="rgba(28, 40, 66, 0.88)"
            stroke={TOKENS.colors.borderStrong}
            strokeWidth={2}
          />

          {/* Gridlines */}
          {[82, 162, 242, 312].map((y) => (
            <line key={y} x1={32} y1={y} x2={908} y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth={1.5} />
          ))}

          {/* Context Rot Crash Curve (Rose) */}
          <path
            d="M 48 76 C 180 80, 290 135, 420 228 C 540 288, 700 310, 880 318"
            fill="none"
            stroke={TOKENS.colors.accentRose}
            strokeWidth={9}
            strokeLinecap="round"
          />

          {/* Compaction Rebound Sawtooth Curve (Emerald) */}
          <path
            d="M 48 76 C 170 80, 260 115, 340 165 L 368 82 C 480 86, 560 112, 645 152 L 672 82 L 880 96"
            fill="none"
            stroke={TOKENS.colors.accentEmerald}
            strokeWidth={9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Labels inside chart (strictly within x=0..940, so x+60 <= 1000 — ZERO overlap with x=1030 duration badge!) */}
          <rect x={368} y={248} width={274} height={54} rx={14} fill={TONE_STYLES.rose.bg} stroke={TOKENS.colors.accentRose} strokeWidth={2.5} />
          <text x={505} y={283} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={23} fontWeight={900}>
            CONTEXT ROT ↓
          </text>

          <rect x={548} y={26} width={334} height={52} rx={14} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} />
          <text x={715} y={59} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={900}>
            COMPACTION FIX ↑
          </text>

          {/* Right-side floating vertical stat badge above safe zone (y=12..250 -> screen y=292..530, well above y=610!) */}
          <rect
            x={968}
            y={12}
            width={192}
            height={230}
            rx={22}
            fill={TOKENS.colors.surface}
            stroke={TOKENS.colors.accentWarm}
            strokeWidth={3}
          />
          <text x={1064} y={84} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={62} fontWeight={900}>
            84%
          </text>
          <text x={1064} y={134} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
            AGENT CONTEXT
          </text>
          <text x={1064} y={166} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
            IS RAW LOGS
          </text>
          <text x={1064} y={214} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700}>
            JETBRAINS STUDY
          </text>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
