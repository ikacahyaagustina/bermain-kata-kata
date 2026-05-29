import React, { useState, useEffect } from "react";
import { User, Bookmark, History, Save, Edit, Award, Settings } from "lucide-react";
import MainLayout from "../../layouts/MainLayout";
import SastraCard from "../../components/SastraCard";
import api from "../../services/api";
import "../../styles/global.css";

const MOCK_PROFILE = {
  username: "Pecinta Sastra Sejati",
  email: "pembaca.sastra@gmail.com",
  bio: "Penikmat baris rima sunyi dan petualang cerita pendek imersif. Menulis rasa di saat hening.",
  role: "Pembaca Tingkat Lanjut",
  points: 450,
  joined: "Mei 2026"
};

const MOCK_HISTORY = [
  { id: 4, title: "Lentera Jiwa di Balik Kabut", type: "Cerita Pendek", progress: 65, date: "Hari ini" },
  { id: 1, title: "Hujan Bulan Juni", type: "Puisi", progress: 100, date: "Kemarin" },
  { id: 6, title: "Misteri Perpustakaan Tua", type: "Cerita Pendek", progress: 20, date: "3 hari lalu" }
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState("profile"); // profile, bookmark, history
  const [profile, setProfile] = useState(MOCK_PROFILE);
  const [bookmarkedPosts, setBookmarkedPosts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editUsername, setEditUsername] = useState(MOCK_PROFILE.username);
  const [editBio, setEditBio] = useState(MOCK_PROFILE.bio);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch posts to populate bookmarks
    api.get("/posts")
      .then((res) => {
        const allPosts = res.data || [];
        // Take a couple of posts as bookmarked for simulation
        setBookmarkedPosts(allPosts.slice(0, 2));
        setLoading(false);
      })
      .catch((err) => {
        console.warn("Backend unavailable. Serving mock fallbacks.");
        setLoading(false);
      });
  }, []);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfile(prev => ({
      ...prev,
      username: editUsername,
      bio: editBio
    }));
    setIsEditing(false);
  };

  const handleLike = (id) => {
    setBookmarkedPosts(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    }));
  };

  return (
    <MainLayout>
      <section style={{ padding: "60px 0", minHeight: "80vh", background: "var(--bg-primary)" }}>
        <div className="container" style={{ maxWidth: "1000px" }}>
          
          <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: "40px", alignItems: "start" }}>
            
            {/* LEFT SIDEBAR: PROFILE INFO SUMMARY */}
            <div className="glass-panel" style={{ padding: "30px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", textAlign: "center" }}>
              <div 
                style={{ 
                  width: "100px", 
                  height: "100px", 
                  borderRadius: "50%", 
                  background: "linear-gradient(135deg, #3a3028 0%, var(--bg-primary) 100%)", 
                  border: "3px solid var(--accent-gold)", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  fontSize: "2rem",
                  fontWeight: "700",
                  color: "var(--accent-gold)"
                }}
              >
                {profile.username.charAt(0)}
              </div>

              <div>
                <h3 style={{ fontSize: "1.3rem", color: "var(--text-primary)" }}>{profile.username}</h3>
                <span style={{ fontSize: "0.8rem", color: "var(--accent-gold)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {profile.role}
                </span>
              </div>

              <div style={{ width: "100%", height: "1px", backgroundColor: "var(--border-warm)" }}></div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px", width: "100%", textAlign: "left", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Poin Sastra:</span>
                  <span style={{ color: "var(--accent-gold)", fontWeight: "700" }}>{profile.points} <Award size={13} style={{ display: "inline", transform: "translateY(-1px)" }} /></span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Bergabung:</span>
                  <span>{profile.joined}</span>
                </div>
              </div>

              {/* VERTICAL NAV TABS */}
              <div style={{ display: "flex", flexDirection: "column", width: "100%", gap: "10px", marginTop: "10px" }}>
                <button 
                  onClick={() => setActiveTab("profile")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    backgroundColor: activeTab === "profile" ? "rgba(212,175,55,0.08)" : "transparent",
                    color: activeTab === "profile" ? "var(--accent-gold)" : "var(--text-secondary)",
                    border: "none",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "var(--transition-smooth)"
                  }}
                >
                  <User size={16} />
                  <span>Profil Saya</span>
                </button>
                <button 
                  onClick={() => setActiveTab("bookmark")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    backgroundColor: activeTab === "bookmark" ? "rgba(212,175,55,0.08)" : "transparent",
                    color: activeTab === "bookmark" ? "var(--accent-gold)" : "var(--text-secondary)",
                    border: "none",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "var(--transition-smooth)"
                  }}
                >
                  <Bookmark size={16} />
                  <span>Karya Disimpan</span>
                </button>
                <button 
                  onClick={() => setActiveTab("history")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    backgroundColor: activeTab === "history" ? "rgba(212,175,55,0.08)" : "transparent",
                    color: activeTab === "history" ? "var(--accent-gold)" : "var(--text-secondary)",
                    border: "none",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "var(--transition-smooth)"
                  }}
                >
                  <History size={16} />
                  <span>Riwayat Membaca</span>
                </button>
              </div>

            </div>

            {/* RIGHT SIDEBAR: DETAILED VIEW AREA */}
            <div className="glass-panel" style={{ padding: "40px", minHeight: "500px" }}>
              
              {/* TAB 1: USER PROFILE FORM */}
              {activeTab === "profile" && (
                <div>
                  <div className="section-header" style={{ marginBottom: "32px", paddingBottom: "16px" }}>
                    <h2>Pengaturan Akun</h2>
                  </div>

                  {!isEditing ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600" }}>Nama Pengguna</span>
                        <span style={{ fontSize: "1.1rem", color: "var(--text-primary)", fontWeight: "500" }}>{profile.username}</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600" }}>Surel (Email)</span>
                        <span style={{ fontSize: "1.1rem", color: "var(--text-primary)", fontWeight: "500" }}>{profile.email}</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600" }}>Bio Singkat</span>
                        <span style={{ fontSize: "1.05rem", color: "var(--text-primary)", lineHeight: "1.6" }}>{profile.bio}</span>
                      </div>

                      <button 
                        onClick={() => setIsEditing(true)}
                        className="btn-gold" 
                        style={{ marginTop: "10px", width: "fit-content" }}
                      >
                        <Edit size={16} />
                        <span>Edit Profil</span>
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSaveProfile} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600" }}>Nama Pengguna</label>
                        <input
                          type="text"
                          className="input-field"
                          value={editUsername}
                          onChange={(e) => setEditUsername(e.target.value)}
                          required
                        />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600" }}>Bio Singkat</label>
                        <textarea
                          className="input-field"
                          rows="4"
                          style={{ resize: "none" }}
                          value={editBio}
                          onChange={(e) => setEditBio(e.target.value)}
                        />
                      </div>

                      <div style={{ display: "flex", gap: "12px" }}>
                        <button type="submit" className="btn-gold">
                          <Save size={16} />
                          <span>Simpan</span>
                        </button>
                        <button 
                          type="button" 
                          onClick={() => {
                            setEditUsername(profile.username);
                            setEditBio(profile.bio);
                            setIsEditing(false);
                          }} 
                          className="btn-outline"
                        >
                          Batal
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 2: BOOKMARKS GRID */}
              {activeTab === "bookmark" && (
                <div>
                  <div className="section-header" style={{ marginBottom: "32px", paddingBottom: "16px" }}>
                    <h2>Karya Disimpan ({bookmarkedPosts.length})</h2>
                  </div>

                  {loading ? (
                    <div>Mencari berkas simpanan...</div>
                  ) : bookmarkedPosts.length === 0 ? (
                    <div style={{ textAlign: "center", color: "var(--text-secondary)", padding: "40px 0" }}>Belum ada puisi atau cerpen yang disimpan.</div>
                  ) : (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "30px" }}>
                      {bookmarkedPosts.map(post => (
                        <SastraCard key={post.id} post={post} onLike={handleLike} />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: READING HISTORY */}
              {activeTab === "history" && (
                <div>
                  <div className="section-header" style={{ marginBottom: "32px", paddingBottom: "16px" }}>
                    <h2>Riwayat Membaca</h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {MOCK_HISTORY.map((h, i) => (
                      <div 
                        key={i} 
                        className="glass-panel" 
                        style={{ 
                          padding: "20px 24px", 
                          backgroundColor: "#181512",
                          display: "flex",
                          flexDirection: "column",
                          gap: "12px"
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div>
                            <span style={{ fontSize: "0.75rem", fontWeight: "600", textTransform: "uppercase", color: "var(--accent-gold)" }}>{h.type}</span>
                            <h4 style={{ fontSize: "1.15rem", color: "var(--text-primary)", marginTop: "4px" }}>{h.title}</h4>
                          </div>
                          <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Dibaca: {h.date}</span>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                            <span>Progress Baca</span>
                            <span style={{ color: "var(--accent-gold)", fontWeight: "600" }}>{h.progress}% Selesai</span>
                          </div>
                          <div style={{ height: "4px", backgroundColor: "rgba(255,255,255,0.05)", borderRadius: "2px" }}>
                            <div style={{ height: "100%", width: `${h.progress}%`, backgroundColor: "var(--accent-gold)", borderRadius: "2px" }}></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      </section>
    </MainLayout>
  );
}
