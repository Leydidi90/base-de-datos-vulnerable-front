import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Banco Patito - Seguridad Financiera Elite",
  description: "Accede a la banca digital más segura del mercado con Banco Patito.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <header className="bank-header">
          <div className="bank-logo">
            <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'inherit' }}>
              <img src="/logo.png" alt="Banco Patito Logo" className="logo-img" />
              BANCO PATITO
            </a>
          </div>
          <nav className="header-nav">
            <span>Banca Personal</span>
            <span>Empresarial</span>
            <span>Inversiones</span>
          </nav>
          <a href="/login" className="login-btn-header">
            Acceso
          </a>
        </header>

        {children}

        <footer className="bank-footer">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">
                <img src="/logo.png" alt="Logo" style={{ width: '40px', filter: 'brightness(0) invert(1)' }} />
                BANCO PATITO
              </div>
              <p>Líderes en servicios financieros exclusivos y ciberseguridad avanzada.</p>
            </div>
            <div>
              <h4>Productos</h4>
              <ul>
                <li>Cuentas Patito</li>
                <li>Créditos</li>
              </ul>
            </div>
            <div>
              <h4>Seguridad</h4>
              <ul>
                <li>Privacidad</li>
                <li>Ciberseguridad</li>
              </ul>
            </div>
            <div>
              <h4>Atención</h4>
              <ul>
                <li>800-PATITO</li>
                <li>Sucursales</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; 2026 Banco Patito S.A. de C.V. - Cuidando cada detalle de tu futuro.
          </div>
        </footer>
      </body>
    </html>
  );
}
