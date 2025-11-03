import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link'; // 👈 agregado

export const metadata: Metadata = {
  title: 'Mi Blog UNIR',
  description: 'Proyecto de Desarrollo de Aplicaciones en Red',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-light">
        <nav className="navbar navbar-expand-lg bg-white border-bottom mb-4">
          <div className="container">
            <Link className="navbar-brand fw-bold" href="/">Mi Blog UNIR</Link> 
            <Link className="nav-link" href="/about">Acerca de</Link>
          </div>
        </nav>

        <main className="container">{children}</main>
        <footer className="border-top mt-5 py-3 text-center text-muted">
          © {new Date().getFullYear()} | Por Valeria
        </footer>
      </body>
    </html>
  );
}
