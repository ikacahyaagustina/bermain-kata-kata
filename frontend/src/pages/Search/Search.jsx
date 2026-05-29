import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Search as SearchIcon, SlidersHorizontal, BookOpen, Layers } from "lucide-react";
import MainLayout from "../../layouts/MainLayout";
import SastraCard from "../../components/SastraCard";
import api from "../../services/api";

const CATEGORIES = ["Semua", "Romantis", "Kehidupan", "Kesedihan", "Motivasi", "Alam", "Horor", "Misteri"];

export default function Search() {
  const location = useLocation();
  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedType, setSelectedType] = useState("Semua"); // Semua, Puisi, Cerita Pendek
  const [sortBy, setSortBy] = useState("Terbaru"); // Terbaru, Terpopuler
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Read search parameter from home page if present
    const params = new URLSearchParams(location.search);
    const q = params.get("q");
    if (q) {
      setSearchQuery(q);
    }

    api.get("/posts")
      .then((res) => {
        setPosts(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.warn("Backend unavailable. Serving mock data fallbacks.");
        setLoading(false);
      });
  }, [location.search]);

  const handleLike = (id) => {
    setPosts(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    }));
  };

  // Perform search and filter logic
  const filteredPosts = posts
    .filter(post => {
      const matchesSearch = 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.author_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = 
        selectedType === "Semua" || 
        post.type === selectedType;

      const matchesCategory = 
        selectedCategory === "Semua" || 
        (post.excerpt.toLowerCase().includes(selectedCategory.toLowerCase()) || 
         post.content.toLowerCase().includes(selectedCategory.toLowerCase()) ||
         (post.type === "Puisi" && selectedCategory === "Romantis" && post.title.includes("Hujan")) // custom category mapping
        );
      
      return matchesSearch && matchesType && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "Terpopuler") {
        return (b.views || 0) - (a.views || 0);
      }
      return new Date(b.created_at) - new Date(a.created_at);
    });

  return (
    <MainLayout>
      <section style={{ padding: "60px 0", minHeight: "80vh", background: "var(--bg-primary)" }}>
        <div className="container">
          
          <div className="section-header" style={{ display: "flex", flexDirection: "column", alignItems: "center", borderBottom: "none", paddingBottom: "0", marginBottom: "40px" }}>
            <h1 style={{ fontSize: "2.8rem", color: "var(--accent-gold)", marginBottom: "12px", fontFamily: "var(--font-serif-title)" }}>
              Pencarian Sastra
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", textAlign: "center", maxWidth: "600px" }}>
              Cari puisi, cerpen, atau baris kata terindah di seluruh koleksi digital Bermain Kata - Kata.
            </p>
          </div>

          {/* SEARCH & FILTERS CONTROLS BAR */}
          <div className="glass-panel" style={{ padding: "24px", marginBottom: "40px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between", alignItems: "center" }}>
              <div className="search-container" style={{ margin: "0", maxWidth: "420px" }}>
                <input
                  type="text"
                  placeholder="Ketik kata kunci pencarian..."
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="search-icon-btn">
                  <SearchIcon size={18} />
                </div>
              </div>

              {/* TABS FOR TYPE FILTER */}
              <div style={{ display: "flex", gap: "8px", border: "1px solid var(--border-warm)", padding: "3px", borderRadius: "20px", backgroundColor: "var(--bg-primary)" }}>
                {["Semua", "Puisi", "Cerita Pendek"].map(t => (
                  <button
                    key={t}
                    onClick={() => setSelectedType(t)}
                    style={{
                      backgroundColor: selectedType === t ? "var(--accent-gold)" : "transparent",
                      color: selectedType === t ? "#000" : "var(--text-secondary)",
                      border: "none",
                      fontWeight: "600",
                      padding: "6px 14px",
                      borderRadius: "16px",
                      fontSize: "0.85rem",
                      cursor: "pointer",
                      transition: "var(--transition-smooth)"
                    }}
                  >
                    {t === "Cerita Pendek" ? "Cerpen" : t}
                  </button>
                ))}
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

            {/* CATEGORIES / THEME CHIPS */}
            <div style={{ borderTop: "1px solid var(--border-warm)", paddingTop: "16px" }}>
              <div className="chips-container" style={{ margin: "0", justifyContent: "flex-start" }}>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`chip ${selectedCategory === cat ? "active" : ""}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RESULTS DISPLAY GRID */}
          {loading ? (
            <div style={{ textAlign: "center", color: "var(--text-secondary)", padding: "80px 0" }}>Menelusuri pustaka sastra...</div>
          ) : filteredPosts.length === 0 ? (
            <div className="glass-panel" style={{ padding: "64px 24px", textAlign: "center", color: "var(--text-secondary)" }}>
              <BookOpen size={48} style={{ color: "var(--border-warm)", marginBottom: "16px" }} />
              <h3>Hasil Pencarian Kosong</h3>
              <p style={{ marginTop: "8px", fontSize: "0.95rem" }}>Maaf, tidak ada puisi atau cerpen yang cocok dengan kriteria pencarian Anda.</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "30px" }}>
              {filteredPosts.map(post => (
                <SastraCard key={post.id} post={post} onLike={handleLike} />
              ))}
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}
