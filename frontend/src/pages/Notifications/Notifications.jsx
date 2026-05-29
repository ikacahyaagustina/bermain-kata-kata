import React, { useState } from "react";
import { Bell, Heart, MessageSquare, BookOpen, Trash2, CheckCheck } from "lucide-react";
import MainLayout from "../../layouts/MainLayout";
import "../../styles/global.css";

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    type: "like",
    user: "Chairil Anwar",
    target: "Sajak Senja",
    message: "menyukai puisi Anda 'Sajak Senja'.",
    date: "10 menit lalu",
    isRead: false
  },
  {
    id: 2,
    type: "comment",
    user: "Dee Lestari",
    target: "Lentera Jiwa di Balik Kabut",
    message: "mengomentari cerpen Anda: 'Alur ceritanya mengalir dengan sangat lembut...'",
    date: "2 jam lalu",
    isRead: false
  },
  {
    id: 3,
    type: "publish",
    user: "Sapardi Djoko Damono",
    target: "Hujan Bulan Juni",
    message: "baru saja mempublikasikan puisi baru: 'Hujan Bulan Juni'.",
    date: "1 hari lalu",
    isRead: true
  },
  {
    id: 4,
    type: "like",
    user: "Seno Gumira",
    target: "Misteri Perpustakaan Tua",
    message: "menyukai ulasan cerita Anda.",
    date: "3 hari lalu",
    isRead: true
  }
];

export default function Notifications() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (type) => {
    switch (type) {
      case "like":
        return <Heart size={16} style={{ color: "#e25555" }} fill="#e25555" />;
      case "comment":
        return <MessageSquare size={16} style={{ color: "var(--accent-gold)" }} />;
      case "publish":
        return <BookOpen size={16} style={{ color: "#4a90e2" }} />;
      default:
        return <Bell size={16} />;
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <MainLayout>
      <section style={{ padding: "60px 0", minHeight: "80vh", background: "var(--bg-primary)" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          
          <div className="section-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Bell size={24} style={{ color: "var(--accent-gold)" }} />
              <h2>Notifikasi {unreadCount > 0 && `(${unreadCount})`}</h2>
            </div>
            {notifications.length > 0 && (
              <button 
                onClick={markAllRead} 
                style={{ 
                  background: "transparent", 
                  border: "none", 
                  color: "var(--accent-gold)", 
                  fontSize: "0.85rem", 
                  fontWeight: "600", 
                  cursor: "pointer", 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "6px" 
                }}
              >
                <CheckCheck size={16} />
                <span>Tandai Semua Dibaca</span>
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <div className="glass-panel" style={{ padding: "64px 24px", textAlign: "center", color: "var(--text-secondary)" }}>
              <Bell size={48} style={{ color: "var(--border-warm)", marginBottom: "16px" }} />
              <h3>Belum Ada Notifikasi</h3>
              <p style={{ marginTop: "8px", fontSize: "0.95rem" }}>Kami akan memberi tahu Anda ketika ada komentar baru, suka, atau karya terbaru dari penulis yang diikuti.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {notifications.map(n => (
                <div 
                  key={n.id} 
                  className="glass-panel fade-in-up" 
                  style={{ 
                    padding: "20px 24px", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "space-between", 
                    gap: "16px",
                    borderColor: !n.isRead ? "var(--accent-gold)" : "var(--border-warm)",
                    backgroundColor: !n.isRead ? "rgba(212, 175, 55, 0.02)" : "var(--bg-secondary)"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "start", gap: "16px", flex: "1" }}>
                    
                    {/* ICON INDICATOR */}
                    <div style={{ 
                      width: "36px", 
                      height: "36px", 
                      borderRadius: "50%", 
                      backgroundColor: "var(--bg-primary)", 
                      border: "1px solid var(--border-warm)", 
                      display: "flex", 
                      alignItems: "center", 
                      justifyContent: "center",
                      marginTop: "2px"
                    }}>
                      {getIcon(n.type)}
                    </div>

                    {/* CONTENT */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                      <p style={{ fontSize: "0.95rem", color: "var(--text-primary)" }}>
                        <strong style={{ color: "var(--accent-gold)" }}>{n.user}</strong> {n.message}
                      </p>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                        <span>{n.date}</span>
                        {!n.isRead && (
                          <>
                            <span>•</span>
                            <span style={{ color: "var(--accent-gold)", fontWeight: "700" }}>Baru</span>
                          </>
                        )}
                      </div>
                    </div>

                  </div>

                  {/* ACTIONS */}
                  <button 
                    onClick={() => deleteNotification(n.id)}
                    style={{ 
                      background: "transparent", 
                      border: "none", 
                      color: "var(--text-secondary)", 
                      cursor: "pointer", 
                      padding: "8px", 
                      borderRadius: "50%", 
                      display: "flex", 
                      alignItems: "center", 
                      justifyContent: "center",
                      transition: "var(--transition-smooth)"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = "#e25555"}
                    onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-secondary)"}
                    title="Hapus"
                  >
                    <Trash2 size={16} />
                  </button>

                </div>
              ))}
            </div>
          )}

        </div>
      </section>
    </MainLayout>
  );
}
