// app/page.tsx
export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: '16px',
    }}>
      <h1 style={{ fontSize: '48px', color: 'var(--pure-signal)' }}>
        Black Quantum Labs
      </h1>
      <p style={{ color: 'var(--plasma-cyan)', fontFamily: 'var(--font-mono)', fontSize: '14px' }}>
        Foundation layer — active
      </p>
    </div>
  )
}