import React, { useState } from "react";
import { UserCheck, UserPlus, Heart, Bookmark, Eye, Feather, MessageSquare } from "lucide-react";
import MainLayout from "../../layouts/MainLayout";
import "../../styles/global.css";

const AUTHORS_DATA = [
  {
    name: "Sapardi Djoko Damono",
    avatar: "SD",
    bio: "Lahir di Surakarta pada 20 Maret 1940, Sapardi Djoko Damono dikenal sebagai maestro puisi liris Indonesia. Karyanya yang bersahaja namun sarat akan perenungan eksistensial dan alam telah menginspirasi jutaan pecinta sastra.",
    role: "Penyair Legendaris",
    genres: ["Romantis", "Kehidupan", "Melankolis"],
    stats: { works: 18, followers: 1240, likes: 5800 },
    famousWorks: ["Hujan Bulan Juni", "Aku Ingin", "Pada Suatu Hari Nanti"]
  },
  {
    name: "Chairil Anwar",
    avatar: "CA",
    bio: "Pelopor Angkatan '45 dan dinobatkan sebagai 'Si Binatang Jalang'. Chairil mendobrak batasan puisi tradisional Indonesia dengan diksi yang tajam, lugas, dan bertemakan pemberontakan individu serta kemerdekaan.",
    role: "Pelopor Angkatan '45",
    genres: ["Pemberontakan", "Eksistensialisme", "Nasionalisme"],
    stats: { works: 24, followers: 3100, likes: 9800 },
    famousWorks: ["Aku", "Karawang Bekasi", "Deru Campur Debu"]
  },
  {
    name: "Dee Lestari",
    avatar: "DL",
    bio: "Dewi Lestari Simangunsong merupakan novelis dan cerpenis kontemporer yang sukses menggabungkan sains, spiritualitas, dan sastra populer. Karyanya selalu dinantikan oleh pembaca dari berbagai kalangan generasi.",
    role: "Novelis Kontemporer",
    genres: ["Fiksi Ilmiah", "Drama", "Filosofis"],
    stats: { works: 14, followers: 980, likes: 4500 },
    famousWorks: ["Filosofi Kopi", "Supernova", "Madre"]
  },
  {
    name: "Seno Gumira Ajidarma",
    avatar: "SG",
    bio: "Seno Gumira Ajidarma terkenal dengan slogannya 'Ketika jurnalisme dibungkam, sastra harus bicara'. Cerpen-cerpennya sangat kuat dalam menggambarkan suasana magis realisme, ironi sosial, dan misteri.",
    role: "Sastrawan Kontemporer",
    genres: ["Realisme Magis", "Sosial", "Misteri"],
    stats: { works: 16, followers: 850, likes: 3200 },
    famousWorks: ["Lentera Jiwa di Balik Kabut", "Sepotong Senja untuk Pacarku", "Penembak Misterius"]
  }
];

export default function Biografi() {
  const [followedAuthors, setFollowedAuthors] = useState({});

  const toggleFollow = (name) => {
    setFollowedAuthors(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  return (
    <MainLayout>
      <section style={{ padding: "60px 0", minHeight: "80vh", background: "var(--bg-primary)" }}>
        <div className="container">
          
          <div className="section-header" style={{ display: "flex", flexDirection: "column", alignItems: "center", borderBottom: "none", paddingBottom: "0", marginBottom: "48px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
              <Feather size={28} style={{ color: "var(--accent-gold)" }} />
              <h1 style={{ fontSize: "2.8rem", color: "var(--accent-gold)", fontFamily: "var(--font-serif-title)" }}>
                Galeri Biografi Penulis
              </h1>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", textAlign: "center", maxWidth: "600px" }}>
              Kenali lebih dekat tokoh-tokoh sastra legendaris dan kontemporer yang menghidupkan dunia imajinasi melalui kata.
            </p>
          </div>

          {/* GALLERY GRID */}
          <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            {AUTHORS_DATA.map((author, index) => {
              const isFollowed = !!followedAuthors[author.name];
              return (
                <div 
                  key={index} 
                  className="glass-panel" 
                  style={{ 
                    padding: "40px", 
                    display: "grid", 
                    gridTemplateColumns: "200px 1fr", 
                    gap: "40px",
                    alignItems: "start",
                    borderColor: isFollowed ? "var(--accent-gold)" : "var(--border-warm)"
                  }}
                >
                  
                  {/* LEFT PROFILE PANEL */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "16px" }}>
                    <div 
                      style={{ 
                        width: "120px", 
                        height: "120px", 
                        borderRadius: "50%", 
                        background: "linear-gradient(135deg, #3a3028 0%, var(--bg-primary) 100%)", 
                        border: "3px solid var(--accent-gold)", 
                        display: "flex", 
                        alignItems: "center", 
                        justifyContent: "center",
                        fontSize: "2.5rem",
                        fontFamily: "var(--font-serif-title)",
                        fontWeight: "700",
                        color: "var(--accent-gold)",
                        boxShadow: "0 8px 24px rgba(0,0,0,0.4)"
                      }}
                    >
                      {author.avatar}
                    </div>

                    <div>
                      <h3 style={{ fontSize: "1.35rem", color: "var(--text-primary)", fontFamily: "var(--font-sans)", fontWeight: "700", marginBottom: "4px" }}>
                        {author.name}
                      </h3>
                      <span style={{ fontSize: "0.8rem", color: "var(--accent-gold)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                        {author.role}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleFollow(author.name)}
                      className={isFollowed ? "btn-outline" : "btn-gold"}
                      style={{ width: "100%", padding: "10px 16px", fontSize: "0.85rem", justifyContent: "center" }}
                    >
                      {isFollowed ? (
                        <>
                          <UserCheck size={16} />
                          <span>Diikuti</span>
                        </>
                      ) : (
                        <>
                          <UserPlus size={16} />
                          <span>Ikuti Penulis</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* RIGHT DESCRIPTION PANEL */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    
                    {/* STATS */}
                    <div style={{ display: "flex", gap: "24px", paddingBottom: "16px", borderBottom: "1px solid var(--border-warm)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                        <Feather size={16} style={{ color: "var(--accent-gold)" }} />
                        <span><strong>{author.stats.works}</strong> Karya</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                        <UserPlus size={16} style={{ color: "var(--accent-gold)" }} />
                        <span><strong>{author.stats.followers + (isFollowed ? 1 : 0)}</strong> Pengikut</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                        <Heart size={16} style={{ color: "var(--accent-gold)" }} />
                        <span><strong>{author.stats.likes}</strong> Suka</span>
                      </div>
                    </div>

                    {/* BIO */}
                    <div>
                      <h4 style={{ fontSize: "1rem", color: "var(--text-primary)", fontWeight: "600", marginBottom: "8px", fontFamily: "var(--font-sans)" }}>Biografi Singkat</h4>
                      <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: "1.6" }}>{author.bio}</p>
                    </div>

                    {/* GENRES */}
                    <div>
                      <h4 style={{ fontSize: "1rem", color: "var(--text-primary)", fontWeight: "600", marginBottom: "8px", fontFamily: "var(--font-sans)" }}>Genre Favorit</h4>
                      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        {author.genres.map((g, i) => (
                          <span 
                            key={i} 
                            style={{ 
                              fontSize: "0.75rem", 
                              fontWeight: "600", 
                              color: "var(--text-primary)", 
                              backgroundColor: "rgba(255, 255, 255, 0.03)", 
                              border: "1px solid var(--border-warm)",
                              padding: "4px 10px", 
                              borderRadius: "20px" 
                            }}
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* FAMOUS WORKS */}
                    <div>
                      <h4 style={{ fontSize: "1rem", color: "var(--text-primary)", fontWeight: "600", marginBottom: "8px", fontFamily: "var(--font-sans)" }}>Karya Populer</h4>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        {author.famousWorks.map((work, wIdx) => (
                          <div key={wIdx} style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                            <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "var(--accent-gold)" }}></div>
                            <span>{work}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </MainLayout>
  );
}
