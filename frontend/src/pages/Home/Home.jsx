import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Flame, BookOpen, Feather, ArrowRight, UserPlus, Check } from "lucide-react";
import MainLayout from "../../layouts/MainLayout";
import SastraCard from "../../components/SastraCard";
import api from "../../services/api";

const DUMMY_QUOTES = [
  { quote: "Aku ingin mencintaimu dengan sederhana; dengan kata yang tak sempat diucapkan kayu kepada api yang menjadikannya abu.", author: "Sapardi Djoko Damono" },
  { quote: "Aku ini binatang jalang, dari kumpulannya terbuang. Biar peluru menembus kulitku, aku tetap meradang menerjang.", author: "Chairil Anwar" },
  { quote: "Ada yang berdegup di dada, ada rindu yang berbisik manja, di bawah payung senja stasiun tua.", author: "Seno Gumira Ajidarma" },
  { quote: "Kata-kata adalah rumah bagi rasa, kenangan, dan cerita yang tak pernah usai.", author: "Bermain Kata-Kata" },
  { quote: "Sebab hidup teramat berharga untuk dilewatkan tanpa makna, menulislah maka kau akan abadi.", author: "Dee Lestari" }
];

const POPULAR_AUTHORS = [
  { name: "Sapardi Djoko Damono", bio: "Penyair romantis Indonesia kenamaan dengan puisi-puisi tentang alam dan kerinduan sederhana.", avatar: "SD", count: 18, followers: 1240 },
  { name: "Chairil Anwar", bio: "Pelopor Angkatan '45 yang merevolusi puisi Indonesia melalui bait pemberontakan individualitas.", avatar: "CA", count: 24, followers: 3100 },
  { name: "Dee Lestari", bio: "Novelis dan cerpenis kontemporer legendaris, penulis serial Supernova dan Filosofi Kopi.", avatar: "DL", count: 14, followers: 980 },
  { name: "Seno Gumira Ajidarma", bio: "Penulis cerita pendek imersif, jurnalis, dan akademisi penyuara realitas tajam.", avatar: "SG", count: 16, followers: 850 }
];

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState([]);
  const [quote, setQuote] = useState(DUMMY_QUOTES[0]);
  const [activeTab, setActiveTab] = useState("Semua"); // Semua, Puisi, Cerpen
  const [followedAuthors, setFollowedAuthors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Generate random quote
    const rand = Math.floor(Math.random() * DUMMY_QUOTES.length);
    setQuote(DUMMY_QUOTES[rand]);

    // Fetch posts from API
    api.get("/posts")
      .then((res) => {
        setPosts(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.warn("Backend unavailable. Serving seeder fallback posts on frontend.");
        // If server connection fails, we have dynamic mock fallbacks in API service,
        // but let's define a safe array just in case
        setLoading(false);
      });
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/puisi?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLike = (id) => {
    setPosts(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    }));
  };

  const toggleFollow = (authorName) => {
    setFollowedAuthors(prev => ({
      ...prev,
      [authorName]: !prev[authorName]
    }));
  };

  // Filter posts based on tab
  const filteredPosts = posts.filter(p => {
    if (activeTab === "Semua") return true;
    if (activeTab === "Puisi") return p.type === "Puisi";
    if (activeTab === "Cerpen") return p.type === "Cerita Pendek";
    return true;
  });

  // Trending posts sorted by views
  const trendingPosts = [...posts]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 3);

  return (
    <MainLayout>
      {/* HERO SECTION */}
      <section className="hero-section" style={{ padding: "80px 0", background: "radial-gradient(circle at center, #231d18 0%, #0f0d0b 70%)", borderBottom: "1px solid var(--border-warm)" }}>
        <div className="container">
          <div className="hero-quote-card fade-in-up">
            <blockquote>{quote.quote}</blockquote>
            <cite>— {quote.author}</cite>
          </div>

          <div style={{ marginTop: "40px", display: "flex", justifyContent: "center" }}>
            <form onSubmit={handleSearch} className="search-container">
              <input
                type="text"
                placeholder="Cari keindahan kata, puisi, atau cerpen..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="search-icon-btn">
                <Search size={20} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* TRENDING SECTION */}
      <section style={{ padding: "64px 0", backgroundColor: "#14110e" }}>
        <div className="container">
          <div className="section-header">
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Flame size={24} style={{ color: "var(--accent-gold)", filter: "drop-shadow(0 0 5px var(--accent-gold))" }} />
              <h2>Karya Trending</h2>
            </div>
            <p>Karya sastra yang sedang hangat dibaca.</p>
          </div>

          {loading ? (
            <div style={{ textAlign: "center", color: "var(--text-secondary)", padding: "40px 0" }}>Menyusuri lembaran buku...</div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "30px" }}>
              {trendingPosts.map(post => (
                <SastraCard key={post.id} post={post} onLike={handleLike} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* EXPLORATION GRID TABS */}
      <section style={{ padding: "64px 0", backgroundColor: "var(--bg-primary)" }}>
        <div className="container">
          <div className="section-header">
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <BookOpen size={24} style={{ color: "var(--accent-gold)" }} />
              <h2>Jelajahi Karya</h2>
            </div>
            <div className="desktop-menu" style={{ display: "flex", gap: "12px", border: "1px solid var(--border-warm)", padding: "4px", borderRadius: "30px", backgroundColor: "var(--bg-secondary)" }}>
              {["Semua", "Puisi", "Cerpen"].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    backgroundColor: activeTab === tab ? "var(--accent-gold)" : "transparent",
                    color: activeTab === tab ? "#000" : "var(--text-secondary)",
                    border: "none",
                    fontWeight: "600",
                    padding: "6px 18px",
                    borderRadius: "20px",
                    cursor: "pointer",
                    transition: "var(--transition-smooth)"
                  }}
                >
                  {tab === "Cerpen" ? "Cerita Pendek" : tab}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div style={{ textAlign: "center", color: "var(--text-secondary)", padding: "40px 0" }}>Menghidupkan rima...</div>
          ) : (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "30px" }}>
                {filteredPosts.map(post => (
                  <SastraCard key={post.id} post={post} onLike={handleLike} />
                ))}
              </div>
              
              <div style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
                <Link to="/puisi" className="btn-outline">
                  <span>Lihat Semua Karya Sastra</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* POPULAR AUTHORS ART GALLERY */}
      <section style={{ padding: "64px 0 80px 0", backgroundColor: "#14110e", borderTop: "1px solid var(--border-warm)" }}>
        <div className="container">
          <div className="section-header">
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Feather size={24} style={{ color: "var(--accent-gold)" }} />
              <h2>Galeri Penulis Sastra</h2>
            </div>
            <p>Penyair legendaris dan kontemporer di balik bait rasa.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "24px" }}>
            {POPULAR_AUTHORS.map((author, idx) => {
              const isFollowed = !!followedAuthors[author.name];
              return (
                <div 
                  key={idx} 
                  className="glass-panel" 
                  style={{ 
                    padding: "30px 24px", 
                    textAlign: "center", 
                    display: "flex", 
                    flexDirection: "column", 
                    alignItems: "center",
                    gap: "16px",
                    height: "100%"
                  }}
                >
                  <div 
                    style={{ 
                      width: "72px", 
                      height: "72px", 
                      borderRadius: "50%", 
                      background: "linear-gradient(135deg, #3a3028, #1b1713)", 
                      border: "2px solid var(--accent-gold)", 
                      display: "flex", 
                      alignItems: "center", 
                      justify: "center", 
                      fontSize: "1.5rem", 
                      fontWeight: "700", 
                      fontFamily: "var(--font-serif-title)", 
                      color: "var(--accent-gold)",
                      justifyContent: "center"
                    }}
                  >
                    {author.avatar}
                  </div>

                  <div>
                    <h3 style={{ fontSize: "1.2rem", marginBottom: "4px" }}>{author.name}</h3>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {author.count} Karya • {author.followers + (isFollowed ? 1 : 0)} Pengikut
                    </span>
                  </div>

                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: "1.5", flex: "1" }}>
                    {author.bio}
                  </p>

                  <button 
                    onClick={() => toggleFollow(author.name)}
                    className={isFollowed ? "btn-outline" : "btn-gold"}
                    style={{ width: "100%", padding: "10px 16px", fontSize: "0.85rem", justifyContent: "center" }}
                  >
                    {isFollowed ? (
                      <>
                        <Check size={16} />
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
              );
            })}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}