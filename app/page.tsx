import "./page.css";

export default function HomePage() {
  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-description">Otonom içerik üretim sisteminize hoş geldiniz</p>
        </div>
        <button className="btn btn-primary">
          <span>➕</span>
          Yayıncı Ekle
        </button>
      </header>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card card-glass hover-lift">
          <div className="stat-icon stat-icon-primary">
            🎮
          </div>
          <div className="stat-content">
            <p className="stat-label">Toplam Yayıncı</p>
            <h2 className="stat-value">0</h2>
            <span className="stat-change positive">+0 bu hafta</span>
          </div>
        </div>

        <div className="stat-card card-glass hover-lift">
          <div className="stat-icon stat-icon-success">
            🎬
          </div>
          <div className="stat-content">
            <p className="stat-label">Toplanan Klip</p>
            <h2 className="stat-value">0</h2>
            <span className="stat-change positive">+0 bugün</span>
          </div>
        </div>

        <div className="stat-card card-glass hover-lift">
          <div className="stat-icon stat-icon-secondary">
            ✨
          </div>
          <div className="stat-content">
            <p className="stat-label">İşlenen Video</p>
            <h2 className="stat-value">0</h2>
            <span className="stat-change positive">+0 bu ay</span>
          </div>
        </div>

        <div className="stat-card card-glass hover-lift">
          <div className="stat-icon stat-icon-danger">
            📊
          </div>
          <div className="stat-content">
            <p className="stat-label">Başarı Oranı</p>
            <h2 className="stat-value">-%</h2>
            <span className="stat-change neutral">Veri yok</span>
          </div>
        </div>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="dashboard-grid">
        {/* Quick Actions */}
        <section className="card animate-fadeIn">
          <h3 className="section-title">
            <span>⚡</span>
            Hızlı İşlemler
          </h3>
          <div className="quick-actions">
            <button className="action-btn">
              <div className="action-icon">🎮</div>
              <div className="action-content">
                <h4>Yayıncı Ekle</h4>
                <p>Yeni Kick yayıncısı tanımla</p>
              </div>
            </button>

            <button className="action-btn">
              <div className="action-icon">🔄</div>
              <div className="action-content">
                <h4>Klipleri Topla</h4>
                <p>Tüm yayıncılardan klip çek</p>
              </div>
            </button>

            <button className="action-btn">
              <div className="action-icon">✨</div>
              <div className="action-content">
                <h4>Otomatik İşle</h4>
                <p>En iyi klipleri Reels yap</p>
              </div>
            </button>

            <button className="action-btn">
              <div className="action-icon">⚙️</div>
              <div className="action-content">
                <h4>Otomasyon Ayarla</h4>
                <p>Zamanlayıcı ve kural tanımla</p>
              </div>
            </button>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="card animate-fadeIn" style={{ animationDelay: '0.1s' }}>
          <h3 className="section-title">
            <span>📋</span>
            Son Aktiviteler
          </h3>
          <div className="activity-list">
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h4>Henüz aktivite yok</h4>
              <p>Yayıncı ekleyerek başlayın</p>
              <button className="btn btn-secondary">
                Başlayalım
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* System Status */}
      <section className="card animate-fadeIn" style={{ animationDelay: '0.2s' }}>
        <h3 className="section-title">
          <span>💻</span>
          Sistem Durumu
        </h3>
        <div className="system-status">
          <div className="status-item">
            <div className="status-info">
              <span className="status-name">Klip Toplama Servisi</span>
              <span className="badge badge-success">Aktif</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar-fill" style={{ width: '100%' }}></div>
            </div>
          </div>

          <div className="status-item">
            <div className="status-info">
              <span className="status-name">Video İşleme Motoru</span>
              <span className="badge badge-success">Hazır</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar-fill" style={{ width: '100%' }}></div>
            </div>
          </div>

          <div className="status-item">
            <div className="status-info">
              <span className="status-name">Otomasyon Sistemi</span>
              <span className="badge badge-warning">Beklemede</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar-fill" style={{ width: '0%' }}></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
