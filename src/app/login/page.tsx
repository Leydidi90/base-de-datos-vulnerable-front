import { LoginLab } from "@/components/LoginLab";

export default function LoginPage() {
  return (
    <main className="page-shell" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div style={{ maxWidth: '800px', width: '100%' }}>
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <a href="/" style={{ color: '#004a99', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            ← Volver al Inicio
          </a>
        </div>
        <LoginLab />
      </div>
    </main>
  );
}
