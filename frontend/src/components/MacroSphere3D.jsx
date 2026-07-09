// CSS-based 3D-style macro visualization — no Three.js needed
const MacroSphere3D = ({ protein, carbs, fat }) => {
  const macros = [
    { label: 'Protein', value: protein, color: '#3b82f6', glow: 'rgba(59,130,246,0.5)', icon: '💪' },
    { label: 'Carbs', value: carbs, color: '#f97316', glow: 'rgba(249,115,22,0.5)', icon: '🌾' },
    { label: 'Fat', value: fat, color: '#eab308', glow: 'rgba(234,179,8,0.5)', icon: '🧈' },
  ];

  return (
    <div className="flex items-center justify-around h-full py-4">
      {macros.map((macro, i) => (
        <div
          key={macro.label}
          style={{ animationDelay: `${i * 0.3}s` }}
          className="flex flex-col items-center gap-3"
        >
          <div
            style={{
              width: '110px',
              height: '110px',
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, ${macro.color}cc, ${macro.color}44)`,
              boxShadow: `0 0 30px ${macro.glow}, inset 0 0 20px rgba(255,255,255,0.1)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              animation: `sphereFloat ${3 + i * 0.5}s ease-in-out infinite`,
              border: `2px solid ${macro.color}66`,
            }}
          >
            <span style={{ fontSize: '28px' }}>{macro.icon}</span>
            <span style={{ color: 'white', fontWeight: 'bold', fontSize: '16px' }}>
              {macro.value}g
            </span>
          </div>
          <span style={{ color: 'rgba(255,255,255,0.8)', fontWeight: '600' }}>{macro.label}</span>
        </div>
      ))}
      <style>{`
        @keyframes sphereFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
      `}</style>
    </div>
  );
};

export default MacroSphere3D;
