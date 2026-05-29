import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Bookmark as BookmarkIcon, History, Trash2, Calendar, FileText, BarChart2, BookOpen, Award, CheckCircle } from "lucide-react";
import MainLayout from "../../layouts/MainLayout";
import SastraCard from "../../components/SastraCard";
import api from "../../services/api";
import "../../styles/global.css";

const INITIAL_HISTORY = [
  { id: 4, title: "Lentera Jiwa di Balik Kabut", type: "Cerita Pendek", progress: 65, date: "Hari ini pukul 19:40", timeSpent: "12 mnt" },
  { id: 1, title: "Hujan Bulan Juni", type: "Puisi", progress: 100, date: "Kemarin pukul 14:15", timeSpent: "3 mnt" },
  { id: 6, title: "Misteri Perpustakaan Tua", type: "Cerita Pendek", progress: 20, date: "3 hari lalu pukul 20:30", timeSpent: "5 mnt" },
  { id: 2, title: "Aku", type: "Puisi", progress: 100, date: "5 hari lalu pukul 10:00", timeSpent: "2 mnt" }
];

export default function Bookmark() {
  const [bookmarkedPosts, setBookmarkedPosts] = useState([]);
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch posts to mock bookmark list
    api.get("/posts")
      .then((res) => {
        const allPosts = res.data || [];
        // Take a couple of posts as bookmarked for simulation
        setBookmarkedPosts(allPosts.slice(0, 3));
        setLoading(false);
      })
      .catch((err) => {
        console.warn("Backend unavailable. Serving mock fallbacks.");
        setLoading(false);
      });
  }, []);

  const handleLike = (id) => {
    setBookmarkedPosts(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    }));
  };

  const handleRemoveBookmark = (id) => {
    setBookmarkedPosts(prev => prev.filter(p => p.id !== id));
  };

  const handleClearHistory = () => {
    if (window.confirm("Apakah Anda yakin ingin menghapus seluruh riwayat membaca Anda?")) {
      setHistory([]);
    }
  };

  // Calculate statistics
  const totalReadTime = history.reduce((sum, item) => sum + parseInt(item.timeSpent), 0);
  const completedWorks = history.filter(item => item.progress === 100).length;

  return (
    <MainLayout>
      <section style={{ padding: "60px 0", minHeight: "80vh", background: "var(--bg-primary)" }}>
        <div className="container" style={{ maxWidth: "1100px" }}>
          
          <div className="section-header" style={{ display: "flex", flexDirection: "column", alignItems: "center", borderBottom: "none", paddingBottom: "0", marginBottom: "48px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
              <BookmarkIcon size={28} style={{ color: "var(--accent-gold)" }} />
              <h1 style={{ fontSize: "2.8rem", color: "var(--accent-gold)", fontFamily: "var(--font-serif-title)" }}>
                Arsip & Jejak Membaca
              </h1>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", textAlign: "center", maxWidth: "600px" }}>
              Ruang arsip personal untuk menyimpan karya favorit dan memantau riwayat jejak langkah membaca sastra Anda.
            </p>
          </div>

          {/* LITERARY READ STATS WIDGETS */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px", marginBottom: "48px" }}>
            
            <div className="glass-panel" style={{ padding: "24px", display: "flex", alignItems: "center", gap: "16px", backgroundColor: "#14110e" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "rgba(212, 175, 55, 0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent-gold)" }}>
                <BookmarkIcon size={22} />
              </div>
              <div>
                <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: "500" }}>Karya Tersimpan</span>
                <h3 style={{ fontSize: "1.6rem", color: "var(--text-primary)", marginTop: "2px" }}>{bookmarkedPosts.length} Karya</h3>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: "24px", display: "flex", alignItems: "center", gap: "16px", backgroundColor: "#14110e" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "rgba(212, 175, 55, 0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent-gold)" }}>
                <History size={22} />
              </div>
              <div>
                <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: "500" }}>Waktu Membaca</span>
                <h3 style={{ fontSize: "1.6rem", color: "var(--text-primary)", marginTop: "2px" }}>{totalReadTime} Menit</h3>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: "24px", display: "flex", alignItems: "center", gap: "16px", backgroundColor: "#14110e" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "rgba(212, 175, 55, 0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent-gold)" }}>
                <CheckCircle size={22} />
              </div>
              <div>
                <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: "500" }}>Karya Selesai</span>
                <h3 style={{ fontSize: "1.6rem", color: "var(--text-primary)", marginTop: "2px" }}>{completedWorks} Karya</h3>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: "24px", display: "flex", alignItems: "center", gap: "16px", backgroundColor: "#14110e" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "rgba(212, 175, 55, 0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent-gold)" }}>
                <Award size={22} />
              </div>
              <div>
                <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: "500" }}>Gelar Pembaca</span>
                <h3 style={{ fontSize: "1.2rem", color: "var(--accent-gold)", fontWeight: "700", marginTop: "4px" }}>Penjelajah Rima</h3>
              </div>
            </div>

          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "40px", alignItems: "start" }}>
            
            {/* ARSIP KARYA TERSIMPAN */}
            <div>
              <div className="section-header" style={{ marginBottom: "24px", paddingBottom: "16px" }}>
                <h2>Arsip Karya Tersimpan ({bookmarkedPosts.length})</h2>
              </div>

              {loading ? (
                <div style={{ color: "var(--text-secondary)" }}>Membuka lemari arsip...</div>
              ) : bookmarkedPosts.length === 0 ? (
                <div className="glass-panel" style={{ padding: "48px 24px", textAlign: "center", color: "var(--text-secondary)" }}>
                  <BookmarkIcon size={32} style={{ color: "var(--border-warm)", marginBottom: "12px" }} />
                  <h4>Belum Ada Karya yang Diarsipkan</h4>
                  <p style={{ marginTop: "4px", fontSize: "0.9rem" }}>Klik ikon bookmark saat membaca puisi atau cerpen untuk menyimpannya di sini.</p>
                </div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "24px" }}>
                  {bookmarkedPosts.map(post => (
                    <div key={post.id} style={{ position: "relative" }}>
                      <SastraCard post={post} onLike={handleLike} />
                      <button
                        onClick={() => handleRemoveBookmark(post.id)}
                        style={{
                          position: "absolute",
                          top: "16px",
                          left: "16px",
                          backgroundColor: "rgba(226, 85, 85, 0.9)",
                          border: "none",
                          color: "white",
                          padding: "6px 12px",
                          borderRadius: "20px",
                          fontSize: "0.75rem",
                          fontWeight: "600",
                          cursor: "pointer",
                          zIndex: 10,
                          transition: "var(--transition-smooth)"
                        }}
                      >
                        Hapus Arsip
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* JEJAK LANGKAH MEMBACA (HISTORY TIMELINE) */}
            <div>
              <div className="section-header" style={{ marginBottom: "24px", paddingBottom: "16px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <h2>Jejak Langkah Membaca</h2>
                {history.length > 0 && (
                  <button 
                    onClick={handleClearHistory}
                    style={{ background: "transparent", border: "none", color: "#e25555", fontSize: "0.85rem", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}
                  >
                    <Trash2 size={14} />
                    <span>Hapus Riwayat</span>
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="glass-panel" style={{ padding: "48px 24px", textAlign: "center", color: "var(--text-secondary)" }}>
                  <History size={32} style={{ color: "var(--border-warm)", marginBottom: "12px" }} />
                  <h4>Riwayat Membaca Bersih</h4>
                  <p style={{ marginTop: "4px", fontSize: "0.9rem" }}>Setiap karya yang Anda baca akan tercatat jejaknya secara otomatis di sini.</p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "relative", paddingLeft: "20px", borderLeft: "1px solid var(--border-warm)" }}>
                  {history.map((h, i) => (
                    <div 
                      key={i} 
                      className="glass-panel fade-in-up" 
                      style={{ 
                        padding: "16px 20px", 
                        backgroundColor: "#14110e",
                        position: "relative"
                      }}
                    >
                      {/* TIMELINE POINT */}
                      <div style={{
                        position: "absolute",
                        left: "-27px",
                        top: "22px",
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        backgroundColor: "var(--accent-gold)",
                        border: "3px solid var(--bg-primary)",
                        boxShadow: "0 0 8px var(--accent-gold)"
                      }}></div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "8px" }}>
                        <div>
                          <span style={{ fontSize: "0.7rem", fontWeight: "600", textTransform: "uppercase", color: "var(--accent-gold)", backgroundColor: "rgba(212,175,55,0.08)", padding: "2px 6px", borderRadius: "10px" }}>{h.type}</span>
                          <Link to={h.type === "Puisi" ? `/puisi/${h.id}` : `/cerpen/${h.id}`}>
                            <h4 style={{ fontSize: "1.05rem", color: "var(--text-primary)", marginTop: "4px", fontFamily: "var(--font-sans)", fontWeight: "600" }}>{h.title}</h4>
                          </Link>
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "12px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                          <span>Progres Membaca ({h.timeSpent} dibaca)</span>
                          <span style={{ color: "var(--accent-gold)", fontWeight: "600" }}>{h.progress}%</span>
                        </div>
                        <div style={{ height: "3px", backgroundColor: "rgba(255,255,255,0.05)", borderRadius: "1.5px" }}>
                          <div style={{ height: "100%", width: `${h.progress}%`, backgroundColor: "var(--accent-gold)", borderRadius: "1.5px" }}></div>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-secondary)", fontSize: "0.75rem", marginTop: "10px" }}>
                        <Calendar size={12} />
                        <span>{h.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      </section>
    </MainLayout>
  );
}
