import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="game-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '16px' }}>
        404
      </p>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '64px', fontWeight: 400, lineHeight: 1.1, marginBottom: '24px' }}>
        Lost in the chain
      </h1>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--muted)', marginBottom: '32px', maxWidth: '320px', textAlign: 'center', lineHeight: 1.6 }}>
        This page doesn&apos;t connect to anything. Try going back to the start.
      </p>
      <Link
        href="/play"
        className="game-btn"
        style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '12px 28px', textDecoration: 'none' }}
      >
        Back to game
      </Link>
    </main>
  );
}
