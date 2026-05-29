import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Search, SlidersHorizontal, BookOpen } from "lucide-react";
import MainLayout from "../../layouts/MainLayout";
import SastraCard from "../../components/SastraCard";
import api from "../../services/api";

const CATEGORIES = ["Semua", "Romantis", "Kehidupan", "Kesedihan", "Motivasi", "Alam"];

export default function Puisi() {
  const location = useLocation();
  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [sortBy, setSortBy] = useState("Terbaru"); // Terbaru, Terpopuler
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if search query was passed in URL from Home Page search
    const params = new URLSearchParams(location.search);
    const q = params.get("q");
    if (q) {
      setSearchQuery(q);
    }

    api.get("/posts")
      .then((res) => {
        // Filter specifically for Puisi type on this page
        const allPosts = res.data || [];
        setPosts(allPosts.filter(p => p.type === "Puisi"));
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

  // Perform search and category filtering
  const filteredPosts = posts
    .filter(post => {
      const matchesSearch = 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.author_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = 
        selectedCategory === "Semua" || 
        (post.excerpt.toLowerCase().includes(selectedCategory.toLowerCase()) || 
         post.content.toLowerCase().includes(selectedCategory.toLowerCase()));
      
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "Terpopuler") {
        return (b.views || 0) - (a.views || 0);
      }
      // Default: Terbaru
      return new Date(b.created_at) - new Date(a.created_at);
    });

  return (
    <MainLayout>
      <section style={{ padding: "60px 0", minHeight: "80vh" }}>
        <div className="container">
          <div className="section-header" style={{ display: "flex", flexDirection: "column", alignItems: "center", borderBottom: "none", paddingBottom: "0", marginBottom: "40px" }}>
            <h1 style={{ fontSize: "2.8rem", color: "var(--accent-gold)", marginBottom: "12px", fontFamily: "var(--font-serif-title)" }}>
              Ruang Sastra Puisi
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", textAlign: "center", maxWidth: "600px" }}>
              Jelajahi bait-bait puisi estetis, romantis, kehidupan, dan ekspresi rasa mendalam.
            </p>
          </div>

          {/* SEARCH & FILTERS BAR */}
          <div className="glass-panel" style={{ padding: "24px", marginBottom: "40px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between", alignItems: "center" }}>
              <div className="search-container" style={{ margin: "0", maxWidth: "420px" }}>
                <input
                  type="text"
                  placeholder="Cari puisi, baris kata, atau penulis..."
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

            {/* CATEGORY CHIPS */}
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

          {/* LISTINGS GRID */}
          {loading ? (
            <div style={{ textAlign: "center", color: "var(--text-secondary)", padding: "80px 0" }}>Menuliskan bait rima...</div>
          ) : filteredPosts.length === 0 ? (
            <div className="glass-panel" style={{ padding: "64px 24px", textAlign: "center", color: "var(--text-secondary)" }}>
              <BookOpen size={48} style={{ color: "var(--border-warm)", marginBottom: "16px" }} />
              <h3>Bait Puisi Tidak Ditemukan</h3>
              <p style={{ marginTop: "8px", fontSize: "0.95rem" }}>Coba masukkan kata kunci pencarian lain atau pilih tema yang berbeda.</p>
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
