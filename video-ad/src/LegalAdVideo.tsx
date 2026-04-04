import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";

// ============================================================
// DESIGN TOKENS
// ============================================================

const FONT =
  'system-ui, -apple-system, "SF Pro Display", "Segoe UI", "Helvetica Neue", Arial, sans-serif';

const C = {
  bg: "#000000",
  white: "#FFFFFF",
  purple: "#A78BFA",
  purpleDeep: "#7C3AED",
  amber: "#F59E0B",
  blue: "#2563EB",
  chatBg: "#0F0F0F",
  sidebarBg: "#090909",
  surface: "rgba(255,255,255,0.05)",
  border: "rgba(255,255,255,0.09)",
  muted: "rgba(255,255,255,0.48)",
};

// ============================================================
// SCENE CONTENT
// ============================================================

const USER_MESSAGE =
  "Preciso criar uma petição inicial. Cliente: Maria Santos vs. Empresa XYZ Ltda. Causa: dano moral por demissão injusta.";

const CLAUDE_RESPONSE = `EXCELENTÍSSIMA DOUTORA JUÍZA

PETIÇÃO INICIAL

MARIA SANTOS, brasileira, por meio de seu advogado, vem respeitosamente propor

AÇÃO DE INDENIZAÇÃO POR DANOS MORAIS

em face de EMPRESA XYZ LTDA.`;

// ============================================================
// BACKGROUND — subtle animated radial gradient
// ============================================================

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const gx = interpolate(frame, [0, 660], [32, 68]);
  const gy = interpolate(frame, [0, 660], [36, 50]);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at ${gx}% ${gy}%, rgba(139,92,246,0.09) 0%, transparent 58%), #000000`,
      }}
    />
  );
};

// ============================================================
// SHARED COMPONENTS
// ============================================================

const ClaudeAvatar: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: "linear-gradient(140deg, #A78BFA 0%, #C4B5FD 55%, #93C5FD 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: size * 0.42,
      fontWeight: 900,
      color: "#fff",
      fontFamily: FONT,
      flexShrink: 0,
    }}
  >
    C
  </div>
);

const TypingDots: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const dot = (offset: number) =>
    Math.max(0.15, Math.min(1, Math.sin((localFrame - offset) * 0.3) * 0.45 + 0.55));

  const dotStyle = (opacity: number): React.CSSProperties => ({
    width: 9,
    height: 9,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.9)",
    opacity,
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 7,
        padding: "13px 19px",
        background: C.surface,
        borderRadius: "4px 18px 18px 18px",
        border: `1px solid ${C.border}`,
        width: "fit-content",
      }}
    >
      <div style={dotStyle(dot(0))} />
      <div style={dotStyle(dot(5))} />
      <div style={dotStyle(dot(10))} />
    </div>
  );
};

// ============================================================
// SCENE 1 — HOOK
// Sequence from=0, duration=80 (2.67 s)
// Local: fade-in 0→20, hold 20→60, fade-out 60→80
// ============================================================

const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 20, 60, 80], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [0, 20], [55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "0 100px",
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 108,
            fontWeight: 800,
            color: C.white,
            lineHeight: 1.05,
            letterSpacing: "-3px",
            fontFamily: FONT,
            marginBottom: 10,
          }}
        >
          Você conhece o
        </div>
        <div
          style={{
            fontSize: 116,
            fontWeight: 900,
            lineHeight: 1.0,
            letterSpacing: "-3px",
            fontFamily: FONT,
            background: `linear-gradient(125deg, ${C.purple} 0%, #C4B5FD 40%, ${C.amber} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Claude?
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// SCENE 2 — CHAT INTERFACE + CONVERSATION
// Sequence from=100, duration=330 (11 s)
// Local frame timeline:
//   0–30   window slides up
//   45–62  user message fades in
//   80–95  skill badge springs in
//   95–115 typing dots
//   115–300 Claude types response
//   300–310 hold
//   310–330 fade out
// ============================================================

const SceneChatInterface: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Window slide-in
  const windowSpring = spring({ frame, fps, config: { damping: 30, stiffness: 155, mass: 1.1 } });
  const windowY = interpolate(windowSpring, [0, 1], [110, 0]);

  // Fade-out at local end
  const fadeOut = interpolate(frame, [310, 330], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // User message
  const userOpacity = interpolate(frame, [45, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const userY = interpolate(frame, [45, 62], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Skill badge
  const skillSpring = spring({
    frame: frame - 80,
    fps,
    config: { damping: 22, stiffness: 290, mass: 0.5 },
  });
  const showSkill = frame >= 80;

  // Typing dots
  const showDots = frame >= 95 && frame < 115;

  // Claude response typing
  const showClaude = frame >= 115;
  const claudeOpacity = interpolate(frame, [115, 127], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const charsToShow = showClaude
    ? Math.floor(
        interpolate(frame, [115, 300], [0, CLAUDE_RESPONSE.length], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      )
    : 0;
  const claudeText = CLAUDE_RESPONSE.substring(0, charsToShow);
  const typingDone = charsToShow >= CLAUDE_RESPONSE.length;
  const cursorOn = !typingDone && frame % 22 < 11;

  return (
    <AbsoluteFill
      style={{ display: "flex", alignItems: "center", justifyContent: "center", opacity: fadeOut }}
    >
      {/* ── Browser + Chat Window ── */}
      <div
        style={{
          width: 1100,
          height: 720,
          borderRadius: 22,
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.13)",
          boxShadow:
            "0 0 0 1px rgba(139,92,246,0.1), 0 50px 120px rgba(0,0,0,0.88), 0 10px 30px rgba(0,0,0,0.6)",
          display: "flex",
          flexDirection: "column",
          transform: `translateY(${windowY}px)`,
          opacity: windowSpring,
          background: C.chatBg,
        }}
      >
        {/* Browser title bar */}
        <div
          style={{
            height: 52,
            background: "rgba(0,0,0,0.65)",
            borderBottom: `1px solid ${C.border}`,
            display: "flex",
            alignItems: "center",
            padding: "0 22px",
            gap: 18,
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            {["#FF5F57", "#FFBD2E", "#28C840"].map((color, i) => (
              <div
                key={i}
                style={{ width: 13, height: 13, borderRadius: "50%", background: color, opacity: 0.88 }}
              />
            ))}
          </div>
          <div
            style={{
              flex: 1,
              height: 30,
              background: "rgba(255,255,255,0.07)",
              borderRadius: 7,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: `1px solid ${C.border}`,
            }}
          >
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.48)", fontFamily: FONT }}>
              🔒 claude.ai
            </span>
          </div>
          <div style={{ width: 80 }} />
        </div>

        {/* App layout */}
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
          {/* Sidebar */}
          <div
            style={{
              width: 250,
              background: C.sidebarBg,
              borderRight: `1px solid ${C.border}`,
              padding: "20px 14px",
              display: "flex",
              flexDirection: "column",
              gap: 18,
              flexShrink: 0,
            }}
          >
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 8px" }}>
              <ClaudeAvatar size={30} />
              <span style={{ fontSize: 18, fontWeight: 700, color: C.white, fontFamily: FONT }}>
                Claude
              </span>
            </div>

            <div style={{ height: 1, background: C.border }} />

            {/* Skill badge */}
            {showSkill && (
              <div
                style={{
                  padding: "14px 14px",
                  borderRadius: 12,
                  background: "rgba(245,158,11,0.09)",
                  border: "1px solid rgba(245,158,11,0.28)",
                  opacity: interpolate(skillSpring, [0, 1], [0, 1]),
                  transform: `scale(${interpolate(
                    skillSpring,
                    [0, 1],
                    [0.82, 1]
                  )}) translateY(${interpolate(skillSpring, [0, 1], [14, 0])}px)`,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "rgba(245,158,11,0.6)",
                    fontFamily: FONT,
                    textTransform: "uppercase",
                    letterSpacing: "0.9px",
                    marginBottom: 7,
                  }}
                >
                  Habilidade Ativa
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <span style={{ fontSize: 17 }}>⚡</span>
                  <span
                    style={{ fontSize: 16, fontWeight: 800, color: C.amber, fontFamily: FONT }}
                  >
                    Petição Inicial
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Main chat area */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {/* Chat header */}
            <div
              style={{
                height: 50,
                borderBottom: `1px solid ${C.border}`,
                display: "flex",
                alignItems: "center",
                padding: "0 28px",
              }}
            >
              <span
                style={{ fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,0.65)", fontFamily: FONT }}
              >
                Nova conversa
              </span>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                padding: "22px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                gap: 16,
                overflow: "hidden",
              }}
            >
              {/* User message */}
              {frame >= 45 && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    opacity: userOpacity,
                    transform: `translateY(${userY}px)`,
                  }}
                >
                  <div
                    style={{
                      maxWidth: "78%",
                      padding: "13px 20px",
                      borderRadius: "18px 18px 4px 18px",
                      background: C.blue,
                      fontSize: 16,
                      fontWeight: 600,
                      color: C.white,
                      lineHeight: 1.55,
                      fontFamily: FONT,
                    }}
                  >
                    {USER_MESSAGE}
                  </div>
                </div>
              )}

              {/* Typing dots */}
              {showDots && (
                <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                  <ClaudeAvatar />
                  <TypingDots localFrame={frame} />
                </div>
              )}

              {/* Claude response */}
              {showClaude && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 11,
                    opacity: claudeOpacity,
                  }}
                >
                  <ClaudeAvatar />
                  <div
                    style={{
                      maxWidth: "85%",
                      padding: "15px 20px",
                      borderRadius: "4px 18px 18px 18px",
                      background: C.surface,
                      border: `1px solid ${C.border}`,
                      fontSize: 15,
                      fontWeight: 500,
                      color: "rgba(255,255,255,0.88)",
                      lineHeight: 1.65,
                      fontFamily: FONT,
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {claudeText}
                    {cursorOn && (
                      <span
                        style={{
                          display: "inline-block",
                          width: 2,
                          height: "1em",
                          background: "rgba(255,255,255,0.75)",
                          marginLeft: 1,
                          verticalAlign: "text-bottom",
                        }}
                      />
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Input bar */}
            <div style={{ padding: "12px 28px 18px", borderTop: `1px solid ${C.border}` }}>
              <div
                style={{
                  height: 44,
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: 11,
                  border: `1px solid ${C.border}`,
                  display: "flex",
                  alignItems: "center",
                  padding: "0 18px",
                }}
              >
                <span
                  style={{ fontSize: 14, color: "rgba(255,255,255,0.22)", fontFamily: FONT }}
                >
                  Enviar uma mensagem a Claude...
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// SCENE 3 — VALUE PROPOSITION
// Sequence from=455, duration=90 (3 s)
// Local: fade-in 0→20, hold 20→70, fade-out 70→90
// ============================================================

const SceneValueProp: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 20, 70, 90], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [0, 20], [48, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "0 130px",
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            color: C.white,
            lineHeight: 1.18,
            letterSpacing: "-1.5px",
            fontFamily: FONT,
            marginBottom: 4,
          }}
        >
          Uma única habilidade inserida nele
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1.18,
            letterSpacing: "-1.5px",
            fontFamily: FONT,
            marginBottom: 4,
            background: `linear-gradient(125deg, ${C.purple} 0%, #C4B5FD 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          deixa o trabalho de qualquer advogado
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            color: C.white,
            lineHeight: 1.18,
            letterSpacing: "-1.5px",
            fontFamily: FONT,
          }}
        >
          mais fácil.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// SCENE 4 — CTA
// Sequence from=570, duration=90 (3 s)
// Local: title fades in 0→20, button fades in 28→48, hold
// ============================================================

const SceneCTA: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [0, 20], [42, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaOpacity = interpolate(frame, [28, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaY = interpolate(frame, [28, 48], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle heartbeat pulse on button
  const pulse = 1 + Math.sin(frame * 0.2) * 0.016;

  return (
    <AbsoluteFill
      style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div style={{ textAlign: "center", padding: "0 100px" }}>
        {/* Title */}
        <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              color: C.white,
              lineHeight: 1.1,
              letterSpacing: "-1.5px",
              fontFamily: FONT,
              marginBottom: 6,
            }}
          >
            Conheça a Habilidade de
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-2px",
              fontFamily: FONT,
              background: `linear-gradient(125deg, ${C.amber} 0%, #F97316 55%, #EF4444 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              marginBottom: 56,
            }}
          >
            Petição Inicial
          </div>
        </div>

        {/* CTA Button */}
        <div
          style={{
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px) scale(${pulse})`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 18,
              padding: "26px 68px",
              borderRadius: 100,
              background: `linear-gradient(135deg, ${C.purpleDeep} 0%, #6366F1 100%)`,
              boxShadow: `0 12px 55px rgba(124,58,237,0.58), 0 2px 12px rgba(0,0,0,0.5)`,
            }}
          >
            <span
              style={{
                fontSize: 38,
                fontWeight: 800,
                color: C.white,
                fontFamily: FONT,
                letterSpacing: "-0.5px",
              }}
            >
              Clique em saber mais
            </span>
            <span style={{ fontSize: 34, color: C.white, lineHeight: 1 }}>→</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// ROOT COMPOSITION
// Total: 660 frames = 22 s at 30 fps
//
// Timeline:
//   0–80    S1: Hook
//   80–100  [black gap]
//   100–430 S2: Chat interface + conversation
//   430–455 [black gap]
//   455–545 S3: Value prop
//   545–570 [black gap]
//   570–660 S4: CTA
// ============================================================

export const LegalAdVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: FONT }}>
      <Background />

      <Sequence from={0} durationInFrames={80}>
        <SceneHook />
      </Sequence>

      <Sequence from={100} durationInFrames={330}>
        <SceneChatInterface />
      </Sequence>

      <Sequence from={455} durationInFrames={90}>
        <SceneValueProp />
      </Sequence>

      <Sequence from={570} durationInFrames={90}>
        <SceneCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
