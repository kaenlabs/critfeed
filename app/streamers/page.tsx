'use client';

import { useState, useEffect } from 'react';
import { streamersApi, type Streamer } from '@/lib/supabase';
import './streamers.css';

export default function StreamersPage() {
    const [streamers, setStreamers] = useState<Streamer[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        display_name: '',
        profile_url: '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Load streamers
    useEffect(() => {
        loadStreamers();
    }, []);

    const loadStreamers = async () => {
        try {
            setLoading(true);
            const data = await streamersApi.getAll();
            setStreamers(data);
        } catch (err: any) {
            console.error('Error loading streamers:', err);
            setError('Yayıncılar yüklenirken hata oluştu');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            // Auto-generate profile URL if not provided
            const profileUrl = formData.profile_url || `https://kick.com/${formData.username}`;

            await streamersApi.create({
                username: formData.username,
                display_name: formData.display_name || formData.username,
                profile_url: profileUrl,
                platform: 'kick',
            });

            setSuccess('Yayıncı başarıyla eklendi!');
            setFormData({ username: '', display_name: '', profile_url: '' });
            setShowModal(false);
            loadStreamers();
        } catch (err: any) {
            console.error('Error creating streamer:', err);
            setError(err.message || 'Yayıncı eklenirken hata oluştu');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Bu yayıncıyı silmek istediğinizden emin misiniz?')) return;

        try {
            await streamersApi.delete(id);
            setSuccess('Yayıncı silindi');
            loadStreamers();
        } catch (err: any) {
            console.error('Error deleting streamer:', err);
            setError('Yayıncı silinirken hata oluştu');
        }
    };

    return (
        <div className="streamers-page">
            {/* Header */}
            <header className="page-header">
                <div>
                    <h1 className="page-title">Yayıncılar</h1>
                    <p className="page-description">
                        Kick platformundaki yayıncıları yönetin
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowModal(true)}
                >
                    <span>➕</span>
                    Yayıncı Ekle
                </button>
            </header>

            {/* Alerts */}
            {error && (
                <div className="alert alert-error">
                    <span>❌</span>
                    {error}
                </div>
            )}
            {success && (
                <div className="alert alert-success">
                    <span>✅</span>
                    {success}
                </div>
            )}

            {/* Streamers Grid */}
            {loading ? (
                <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Yayıncılar yükleniyor...</p>
                </div>
            ) : streamers.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">🎮</div>
                    <h3>Henüz yayıncı eklenmemiş</h3>
                    <p>Kick platformundan yayıncı ekleyerek başlayın</p>
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowModal(true)}
                    >
                        İlk Yayıncıyı Ekle
                    </button>
                </div>
            ) : (
                <div className="streamers-grid">
                    {streamers.map((streamer) => (
                        <div key={streamer.id} className="streamer-card card hover-lift">
                            <div className="streamer-header">
                                <div className="streamer-avatar">
                                    {streamer.avatar_url ? (
                                        <img src={streamer.avatar_url} alt={streamer.username} />
                                    ) : (
                                        <div className="avatar-placeholder">
                                            {streamer.username[0].toUpperCase()}
                                        </div>
                                    )}
                                </div>
                                <div className="streamer-status">
                                    {streamer.is_active ? (
                                        <span className="badge badge-success">Aktif</span>
                                    ) : (
                                        <span className="badge">Pasif</span>
                                    )}
                                </div>
                            </div>

                            <div className="streamer-info">
                                <h3>{streamer.display_name || streamer.username}</h3>
                                <p className="username">@{streamer.username}</p>
                                {streamer.description && (
                                    <p className="description">{streamer.description}</p>
                                )}
                            </div>

                            <div className="streamer-stats">
                                <div className="stat">
                                    <span className="stat-icon">👥</span>
                                    <span className="stat-value">
                                        {streamer.follower_count.toLocaleString()}
                                    </span>
                                    <span className="stat-label">Takipçi</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-icon">🎬</span>
                                    <span className="stat-value">0</span>
                                    <span className="stat-label">Klip</span>
                                </div>
                            </div>

                            <div className="streamer-actions">
                                <a
                                    href={streamer.profile_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-secondary"
                                >
                                    Profili Aç
                                </a>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => handleDelete(streamer.id)}
                                >
                                    Sil
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add Streamer Modal */}
            {showModal && (
                <div className="modal-backdrop" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Yeni Yayıncı Ekle</h2>
                            <button
                                className="modal-close"
                                onClick={() => setShowModal(false)}
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="modal-body">
                            <div className="form-group">
                                <label htmlFor="username">
                                    Kullanıcı Adı <span className="required">*</span>
                                </label>
                                <input
                                    id="username"
                                    type="text"
                                    className="input"
                                    placeholder="xqc"
                                    value={formData.username}
                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                    required
                                />
                                <small>Kick kullanıcı adını girin (@ olmadan)</small>
                            </div>

                            <div className="form-group">
                                <label htmlFor="display_name">Görünen İsim</label>
                                <input
                                    id="display_name"
                                    type="text"
                                    className="input"
                                    placeholder="xQc (opsiyonel)"
                                    value={formData.display_name}
                                    onChange={(e) => setFormData({ ...formData, display_name: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="profile_url">Profil URL</label>
                                <input
                                    id="profile_url"
                                    type="url"
                                    className="input"
                                    placeholder="https://kick.com/xqc (opsiyonel)"
                                    value={formData.profile_url}
                                    onChange={(e) => setFormData({ ...formData, profile_url: e.target.value })}
                                />
                                <small>Boş bırakılırsa otomatik oluşturulur</small>
                            </div>

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    İptal
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Yayıncıyı Ekle
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
