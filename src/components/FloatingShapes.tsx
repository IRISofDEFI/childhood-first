export default function FloatingShapes() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div
        style={{
          position: 'absolute',
          top: '8%',
          right: '6%',
          width: 200,
          height: 200,
          background: '#E91E8C',
          opacity: 0.15,
          transform: 'rotate(45deg)',
          filter: 'blur(60px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '12%',
          left: '4%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: '#5BB8F5',
          opacity: 0.12,
          filter: 'blur(60px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '55%',
          right: '18%',
          width: 180,
          height: 180,
          borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
          background: '#F5A623',
          opacity: 0.10,
          filter: 'blur(60px)',
        }}
      />
    </div>
  );
}
