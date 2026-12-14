import React from "react";
import { Lock } from "lucide-react";
import { TOKENS, TONE_STYLES } from "../theme/tokens";
import type { SemanticTone } from "../theme/tokens";

export type StripSegment = {
  id: string;
  label: string;
  sublabel?: string;
  widthPct: number;
  tone: SemanticTone;
  dashed?: boolean;
  locked?: boolean;
  strikethrough?: boolean;
};

/**
 * Signature recurring "Context Window Strip" motif across the video.
 * Renders a crisp horizontal token-capacity bar with animated segment widths,
 * optional prefix lock icon, and top header readouts.
 */
export const ContextStrip: React.FC<{
  segments: StripSegment[];
  headerLeft?: string;
  headerRight?: string;
  headerRightTone?: SemanticTone;
  borderTone?: SemanticTone;
  height?: number;
  width?: number | string;
  style?: React.CSSProperties;
}> = ({
  segments,
  headerLeft,
  headerRight,
  headerRightTone = "cyan",
  borderTone = "neutral",
  height = 104,
  width = "100%",
  style,
}) => {
  const outerBorder =
    borderTone === "neutral"
      ? TOKENS.colors.borderStrong
      : TONE_STYLES[borderTone].main;
  const outerGlow =
    borderTone === "neutral" ? "none" : `0 0 32px ${TONE_STYLES[borderTone].glow}`;

  return (
    <div style={{ width, display: "flex", flexDirection: "column", gap: 10, ...style }}>
      {headerLeft || headerRight ? (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.04em",
          }}
        >
          <span style={{ color: TOKENS.colors.textSecondary }}>{headerLeft}</span>
          <span style={{ color: TONE_STYLES[headerRightTone].main }}>
            {headerRight}
          </span>
        </div>
      ) : null}

      <div
        style={{
          width: "100%",
          height,
          borderRadius: 20,
          backgroundColor: TOKENS.colors.surfaceMuted,
          border: `2px solid ${outerBorder}`,
          boxShadow: outerGlow,
          padding: 9,
          display: "flex",
          gap: 8,
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {segments.map((seg) => {
          const w = Math.max(0, Math.min(100, seg.widthPct));
          if (w < 0.8) {
            return null;
          }
          const t = TONE_STYLES[seg.tone];
          const showSublabel = Boolean(seg.sublabel) && w >= 9;
          const showLabel = w >= 4.2;

          return (
            <div
              key={seg.id}
              style={{
                width: `${w}%`,
                height: "100%",
                borderRadius: 12,
                backgroundColor: seg.dashed ? "rgba(255, 255, 255, 0.03)" : t.bg,
                border: `2px ${seg.dashed ? "dashed" : "solid"} ${
                  seg.dashed ? t.border : t.main
                }`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
                padding: "0 8px",
                overflow: "hidden",
                position: "relative",
                boxSizing: "border-box",
                flexShrink: 0,
              }}
            >
              {showLabel ? (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: w < 10 ? 14 : 18,
                    fontWeight: 800,
                    color: t.main,
                    whiteSpace: "nowrap",
                    textDecoration: seg.strikethrough ? "line-through" : "none",
                  }}
                >
                  {seg.locked ? <Lock size={15} strokeWidth={2.6} color={t.main} /> : null}
                  <span>{seg.label}</span>
                </div>
              ) : null}
              {showSublabel ? (
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 600,
                    color: TOKENS.colors.textSecondary,
                    whiteSpace: "nowrap",
                  }}
                >
                  {seg.sublabel}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};
