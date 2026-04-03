export default function DynamicBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid opacity-100" />

      {/* Orb 1 — large orange, top center */}
      <div
        className="orb orb-1"
        style={{
          width: '900px',
          height: '600px',
          background: 'radial-gradient(ellipse, rgba(232,104,42,0.18) 0%, transparent 70%)',
          top: '-200px',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      />

      {/* Orb 2 — amber, bottom left */}
      <div
        className="orb orb-2"
        style={{
          width: '700px',
          height: '500px',
          background: 'radial-gradient(ellipse, rgba(255,140,60,0.10) 0%, transparent 70%)',
          bottom: '100px',
          left: '-200px',
        }}
      />

      {/* Orb 3 — purple hint, top right */}
      <div
        className="orb orb-3"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(ellipse, rgba(140,60,220,0.07) 0%, transparent 70%)',
          top: '10%',
          right: '-100px',
        }}
      />

      {/* Orb 4 — deep orange, center */}
      <div
        className="orb orb-4"
        style={{
          width: '600px',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(200,70,20,0.09) 0%, transparent 70%)',
          top: '50%',
          right: '10%',
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 40%, rgba(0,0,0,0.7) 100%)',
        }}
      />
    </div>
  )
}
