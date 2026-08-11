export default function Box() {
  return (
    <section id="home" style={styles.heroSection}>
      <div style={styles.heroOverlay}>
        <h1 style={styles.heroTitle}>QOOfe</h1>
        <p style={styles.heroSubtitle}>คาเฟ่เล็ก ๆ บรรยากาศดี กาแฟอร่อย</p>
      </div>
    </section>
  );
}

const styles = {
  heroSection: {
    height: '60vh',
    backgroundImage: 'url("https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  heroOverlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: '2rem 3rem',
    borderRadius: '8px',
    textAlign: 'center',
    color: '#ffffff'
  },
  heroTitle: { margin: 0, fontSize: '2.5rem' },
  heroSubtitle: { margin: '0.5rem 0 0', fontSize: '1.2rem', fontWeight: '300' }
};