import React, { useState, useEffect } from "react";
import { Search, Library, SlidersHorizontal } from "lucide-react";
import MainLayout from "../../layouts/MainLayout";
import SastraCard from "../../components/SastraCard";
import api from "../../services/api";

const GENRES = ["Semua", "Horor", "Romantis", "Drama", "Misteri", "Fantasi"];

// Reading progress mock database based on post ID
const MOCK_PROGRESS = {
  4: 65,  // Lentera Jiwa di Balik Kabut -> 65% read
  5: 100, // Cinta di Ujung Senja -> Completed
  6: 20   // Misteri Perpustakaan Tua -> 20% read
};

export default function Cerpen() {
  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Semua");
  const [sortBy, setSortBy] = useState("Terbaru"); // Terbaru, Terpopuler
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/posts")
      .then((res) => {
        // Filter specifically for Cerita Pendek type on this page
        const allPosts = res.data || [];
        setPosts(allPosts.filter(p => p.type === "Cerita Pendek"));
        setLoading(false);
      })
      .catch((err) => {
        console.warn("Backend unavailable. Serving mock data fallbacks.");
        setLoading(false);
      });
  }, []);

  const handleLike = (id) => {
    setPosts(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    }));
  };

  // Perform search and genre filtering
  const filteredPosts = posts
    .filter(post => {
      const matchesSearch = 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.author_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesGenre = 
        selectedGenre === "Semua" || 
        (post.excerpt.toLowerCase().includes(selectedGenre.toLowerCase()) || 
         post.content.toLowerCase().includes(selectedGenre.toLowerCase()));
      
      return matchesSearch && matchesGenre;
    })
    .sort((a, b) => {
      if (sortBy === "Terpopuler") {
        return (b.views || 0) - (a.views || 0);
      }
      return new Date(b.created_at) - new Date(a.created_at);
    });

  return (
    <MainLayout>
      <section style={{ padding: "60px 0", minHeight: "80vh", background: "linear-gradient(180deg, var(--bg-primary) 0%, #14110e 100%)" }}>
        <div className="container">
          <div className="section-header" style={{ display: "flex", flexDirection: "column", alignItems: "center", borderBottom: "none", paddingBottom: "0", marginBottom: "40px" }}>
            <h1 style={{ fontSize: "2.8rem", color: "var(--accent-gold)", marginBottom: "12px", fontFamily: "var(--font-serif-title)" }}>
              Perpustakaan Cerpen
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", textAlign: "center", maxWidth: "600px" }}>
              Masuki petualangan imersif membaca berbagai cerita pendek terpilih berbagai genre layaknya membaca novel digital.
            </p>
          </div>

          {/* SEARCH & FILTERS BAR */}
          <div className="glass-panel" style={{ padding: "24px", marginBottom: "40px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between", alignItems: "center" }}>
              <div className="search-container" style={{ margin: "0", maxWidth: "420px" }}>
                <input
                  type="text"
                  placeholder="Cari cerita pendek menarik..."
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="search-icon-btn">
                  <Search size={18} />
                </div>
              </div>

              {/* SORT OPTIONS */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <SlidersHorizontal size={18} style={{ color: "var(--accent-gold)" }} />
                <span style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: "500" }}>Urutkan:</span>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{
                    backgroundColor: "var(--bg-primary)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border-warm)",
                    borderRadius: "6px",
                    padding: "8px 12px",
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    outline: "none"
                  }}
                >
                  <option value="Terbaru">Terbaru</option>
                  <option value="Terpopuler">Terpopuler</option>
                </select>
              </div>
            </div>

            {/* GENRES FILTER CHIPS */}
            <div style={{ borderTop: "1px solid var(--border-warm)", paddingTop: "16px" }}>
              <div className="chips-container" style={{ margin: "0", justifyContent: "flex-start" }}>
                {GENRES.map(genre => (
                  <button
                    key={genre}
                    onClick={() => setSelectedGenre(genre)}
                    className={`chip ${selectedGenre === genre ? "active" : ""}`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* BOOKSHELF DISPLAY GRID */}
          {loading ? (
            <div style={{ textAlign: "center", color: "var(--text-secondary)", padding: "80px 0" }}>Membuka rak buku cerpen...</div>
          ) : filteredPosts.length === 0 ? (
            <div className="glass-panel" style={{ padding: "64px 24px", textAlign: "center", color: "var(--text-secondary)" }}>
              <Library size={48} style={{ color: "var(--border-warm)", marginBottom: "16px" }} />
              <h3>Koleksi Cerpen Tidak Ditemukan</h3>
              <p style={{ marginTop: "8px", fontSize: "0.95rem" }}>Coba masukkan kata kunci pencarian lain atau pilih genre yang berbeda.</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "40px" }}>
              {filteredPosts.map(post => {
                const progress = MOCK_PROGRESS[post.id] || 0;
                return (
                  <div key={post.id} style={{ display: "flex", flexDirection: "column" }}>
                    <SastraCard post={post} onLike={handleLike} />
                    
                    {/* NOVEL READING PROGRESS BAR */}
                    {progress > 0 && (
                      <div className="glass-panel" style={{ 
                        padding: "12px 18px", 
                        borderTop: "none", 
                        borderRadius: "0 0 16px 16px",
                        marginTop: "-16px",
                        backgroundColor: "#181512",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px"
                      }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", fontWeight: "600", color: "var(--text-secondary)" }}>
                          <span>Aktivitas Membaca</span>
                          <span style={{ color: "var(--accent-gold)" }}>{progress}% Selesai</span>
                        </div>
                        <div style={{ height: "4px", backgroundColor: "rgba(255,255,255,0.05)", borderRadius: "2px" }}>
                          <div style={{ height: "100%", width: `${progress}%`, backgroundColor: "var(--accent-gold)", borderRadius: "2px" }}></div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}
