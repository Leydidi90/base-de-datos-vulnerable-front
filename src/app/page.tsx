import { LoginLab } from "@/components/LoginLab";

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero card glow">
        <p className="badge">BANCO PATITO S.A. DE C.V.</p>
        <h1>Banca digital para personas y empresas</h1>
        <p>
          Administra tus cuentas, pagos, tarjetas y créditos desde una sola
          plataforma con experiencia moderna, rápida y segura.
        </p>
      </section>
      <section className="grid-two">
        <LoginLab />
      </section>
    </main>
  );
}
