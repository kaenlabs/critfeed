import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import "./layout.css";

export const metadata: Metadata = {
  title: "CritFeed - Otonom Instagram Reels Üretim Sistemi",
  description: "Kick kliplerini otomatik olarak toplayan, işleyen ve Instagram Reels'e dönüştüren otonom içerik üretim sistemi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <div className="app-layout">
          {/* Navigation Sidebar */}
          <nav className="sidebar">
            <div className="sidebar-header">
              <h1 className="logo gradient-text">CritFeed</h1>
              <p className="tagline">Otonom Reels Üretimi</p>
            </div>

            <ul className="nav-menu">
              <li>
                <Link href="/" className="nav-item active">
                  <span className="nav-icon">📊</span>
                  <span>Dashboard</span>
                </Link>
              </li>
              <li>
                <Link href="/streamers" className="nav-item">
                  <span className="nav-icon">🎮</span>
                  <span>Yayıncılar</span>
                </Link>
              </li>
              <li>
                <Link href="/clips" className="nav-item">
                  <span className="nav-icon">🎬</span>
                  <span>Klipler</span>
                </Link>
              </li>
              <li>
                <Link href="/automation" className="nav-item">
                  <span className="nav-icon">⚡</span>
                  <span>Otomasyon</span>
                </Link>
              </li>
              <li>
                <Link href="/settings" className="nav-item">
                  <span className="nav-icon">⚙️</span>
                  <span>Ayarlar</span>
                </Link>
              </li>
            </ul>

            <div className="sidebar-footer">
              <div className="status-indicator">
                <span className="status-dot animate-pulse"></span>
                <span className="status-text">Sistem Aktif</span>
              </div>
            </div>
          </nav>

          {/* Main Content Area */}
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
