export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero slide-up">
        <div className="hero-content">
          <div className="badge">Excelencia en Seguridad Financiera</div>
          <h1>El futuro de tu patrimonio empieza aquí</h1>
          <p>
            En Banco Patito, fusionamos la elegancia del servicio tradicional 
            con la potencia de la seguridad digital de última generación.
          </p>
          <a href="/login" style={{ 
            display: 'inline-block', 
            marginTop: '2rem', 
            background: 'white', 
            color: '#004a99', 
            padding: '1.25rem 2.5rem', 
            borderRadius: '1rem', 
            fontWeight: 800, 
            textDecoration: 'none',
            boxShadow: '0 10px 15px rgba(0,0,0,0.1)'
          }}>
            Acceso
          </a>
        </div>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <div className="slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 900, color: '#004a99', marginBottom: '1.5rem', letterSpacing: '-0.04em' }}>
            Tu tranquilidad no tiene precio
          </h2>
          <p style={{ fontSize: '1.25rem', color: '#475569', marginBottom: '2rem', lineHeight: 1.8 }}>
            Hemos rediseñado la experiencia bancaria para que sea tan segura como exclusiva. 
            Con Banco Patito, tienes el control absoluto de tus activos desde cualquier lugar del mundo, 
            respaldado por DuckID™ Secure.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {[
              { title: 'DuckID™ Secure', desc: 'Protección biométrica avanzada.' },
              { title: 'Global Concierge', desc: 'Atención personalizada 24/7.' },
              { title: 'Patito Private', desc: 'Gestión de activos de alto nivel.' },
              { title: 'Certificación ISO', desc: 'Estándares internacionales de seguridad.' }
            ].map((item, i) => (
              <div key={i} style={{ padding: '2rem', background: 'white', borderRadius: '2rem', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
                <div style={{ fontWeight: 900, color: '#004a99', marginBottom: '0.5rem', fontSize: '1.1rem' }}>{item.title}</div>
                <div style={{ fontSize: '0.9rem', color: '#64748b' }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="slide-up" style={{ animationDelay: '0.4s', textAlign: 'center' }}>
          <div style={{ padding: '4rem', background: 'white', borderRadius: '3rem', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-premium)' }}>
            <img src="/logo.png" alt="Logo" style={{ width: '120px', marginBottom: '2rem' }} />
            <h3 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>Acceso Exclusivo</h3>
            <p style={{ color: '#64748b', marginBottom: '2.5rem' }}>
              Para garantizar la máxima seguridad, el acceso a la banca en línea 
              se realiza a través de nuestro portal autenticado.
            </p>
            <a href="/login" className="login-btn-header" style={{ display: 'block', padding: '1.5rem', fontSize: '1.125rem' }}>
              Acceso
            </a>
          </div>
        </div>
      </section>

      <section style={{ marginTop: '4rem', textAlign: 'center' }}>
        <div style={{ padding: '5rem', background: 'var(--primary-gradient)', color: 'white', borderRadius: '4rem', boxShadow: 'var(--shadow-premium)' }}>
          <h3 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '1.5rem' }}>Únete a la élite financiera</h3>
          <p style={{ maxWidth: '800px', margin: '0 auto 3rem', fontSize: '1.25rem', opacity: 0.9 }}>
            Más que un banco, somos tu aliado estratégico en el crecimiento y protección de tu patrimonio. 
            Descubre por qué Banco Patito es la elección de quienes no aceptan menos que la excelencia.
          </p>
          <button style={{ background: 'white', color: '#004a99', padding: '1rem 2rem', borderRadius: '1rem', fontWeight: 800, border: 'none', cursor: 'pointer' }}>
            Abrir una Cuenta Premium
          </button>
        </div>
      </section>
    </main>
  );
}
