export default function Layout({ children }) {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ borderBottom: '2px solid #2563eb', paddingBottom: '10px', marginBottom: '20px' }}>
        <h1 style={{margin: 0 }}>Bursary & Scholarship Hub</h1>
        <p style={{ margin: '5px 0 0', color: '#555' }}>Find bursaries & scholarships in one place</p>
      </header>
      <main>{children}</main>
      <footer style={{ borderTop: '1px solid #ddd', marginTop: '30px', paddingTop: '10px', fontSize: '13px', color: '#666', textAlign: 'center' }}>
        <p>IYF Season 12 - Team Precious</p>
        <p>EMINENCE LEAGUE - Precious Ndegwa (Lead) | Purity Wanjiku | Clement Wahome | Milkias Zeresenay | Kelvin Kiarie | Victor Moses | Atem Kuir</p>
      </footer>
    </div>
    );
}
