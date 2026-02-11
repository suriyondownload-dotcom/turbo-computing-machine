export default function Home() {
  return (
    <main style={{ 
      display: 'flex', 
      minHeight: '100vh', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '2rem' 
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        width: '100%', 
        textAlign: 'center' 
      }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          fontWeight: 'bold', 
          marginBottom: '1rem' 
        }}>
          Welcome to Prime Tech Enterprise
        </h1>
        <p style={{ fontSize: '1.125rem', color: '#666' }}>
          A modern Next.js application with Vercel Speed Insights integration.
        </p>
      </div>
    </main>
  );
}
