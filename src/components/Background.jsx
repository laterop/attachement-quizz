export function Background() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" style={{ background: '#0d0a1a' }}>
      <div className="blob-1 absolute top-[10%] left-[15%] w-[500px] h-[500px] rounded-full"
        style={{ background: 'radial-gradient(circle,rgba(139,92,246,.25),transparent 70%)', filter: 'blur(40px)' }} />
      <div className="blob-2 absolute top-[50%] right-[10%] w-[420px] h-[420px] rounded-full"
        style={{ background: 'radial-gradient(circle,rgba(236,72,153,.2),transparent 70%)', filter: 'blur(40px)' }} />
      <div className="blob-3 absolute bottom-[5%] left-[30%] w-[380px] h-[380px] rounded-full"
        style={{ background: 'radial-gradient(circle,rgba(59,130,246,.18),transparent 70%)', filter: 'blur(40px)' }} />
      {Array.from({ length: 60 }, (_, i) => (
        <div key={i} className="star absolute rounded-full bg-white"
          style={{
            left: `${(i * 37 + 13) % 100}%`,
            top:  `${(i * 53 + 7)  % 100}%`,
            width:  i % 3 === 0 ? 2 : 1,
            height: i % 3 === 0 ? 2 : 1,
            '--dur': `${2 + (i % 4)}s`,
            animationDelay: `${(i * 0.3) % 4}s`,
            opacity: 0.4,
          }} />
      ))}
    </div>
  )
}
