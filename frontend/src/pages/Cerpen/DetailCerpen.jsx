import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, Bookmark, Share2, Play, Pause, Volume2, MessageSquare, ArrowLeft, Send, Type, EyeOff, Eye } from "lucide-react";
import MainLayout from "../../layouts/MainLayout";
import api from "../../services/api";
import "../../styles/global.css";

export default function DetailCerpen() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioCurrentTime, setAudioCurrentTime] = useState("0:00");
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [fontSize, setFontSize] = useState(1.15); // Font size in rem
  const [distractionFree, setDistractionFree] = useState(false);
  const [loading, setLoading] = useState(true);

  const handleDownload = () => {
    if (!post) return;

    // Create a temporary canvas
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    // Split content by paragraphs
    const paragraphs = post.content.split("\n\n");
    const padding = 80;
    const lineSpacing = 28;
    const paraSpacing = 16;
    const contentWidth = 640;

    // We need to pre-calculate the text wrapping to know the final height of the canvas
    canvas.width = 800;
    
    // Set temp font for measuring
    ctx.font = "18px Georgia";
    
    let currentY = padding + 120; // Start after headers
    
    paragraphs.forEach((para) => {
      const words = para.split(" ");
      let line = "";
      for (let n = 0; n < words.length; n++) {
        let testLine = line + words[n] + " ";
        let metrics = ctx.measureText(testLine);
        if (metrics.width > contentWidth && n > 0) {
          line = words[n] + " ";
          currentY += lineSpacing;
        } else {
          line = testLine;
        }
      }
      currentY += lineSpacing + paraSpacing;
    });

    // Set height based on wrapping calculation
    canvas.height = currentY + 120;

    // 1. Draw Background Gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "#1b1713");
    gradient.addColorStop(1, "#0f0d0b");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Draw Golden Border
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 2;
    ctx.strokeRect(15, 15, canvas.width - 30, canvas.height - 30);

    // 3. Draw Watermark in Background (Rotated, Large, Semi-transparent)
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-25 * Math.PI / 180);
    ctx.fillStyle = "rgba(212, 175, 55, 0.04)";
    ctx.font = "italic 44px Georgia";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    const watermarkText = `${post.author_name} • Bermain Kata-Kata • ${new Date().toLocaleDateString("id-ID")}`;
    for (let y = -canvas.height; y < canvas.height; y += 180) {
      ctx.fillText(watermarkText, 0, y);
    }
    ctx.restore();

    // 4. Draw Header/Logo
    ctx.fillStyle = "rgba(212, 175, 55, 0.4)";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("BERMAIN KATA - KATA", canvas.width / 2, padding - 30);

    // 5. Draw Title
    ctx.fillStyle = "#d4af37";
    ctx.font = "bold 36px Georgia";
    ctx.fillText(post.title, canvas.width / 2, padding + 15);

    // 6. Draw Subtitle
    ctx.fillStyle = "rgba(245, 240, 235, 0.6)";
    ctx.font = "italic 16px Georgia";
    const dateStr = new Date(post.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    ctx.fillText(`Karya Sastra oleh ${post.author_name} • ${dateStr}`, canvas.width / 2, padding + 52);

    // Divider Line
    ctx.strokeStyle = "rgba(212, 175, 55, 0.2)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(150, padding + 75);
    ctx.lineTo(canvas.width - 150, padding + 75);
    ctx.stroke();

    // 7. Draw Story Text (Wrapped)
    ctx.fillStyle = "#f5f0eb";
    ctx.font = "18px Georgia";
    ctx.textAlign = "left";
    
    let drawY = padding + 120;
    paragraphs.forEach((para) => {
      const words = para.split(" ");
      let line = "";
      const startX = (canvas.width - contentWidth) / 2;

      for (let n = 0; n < words.length; n++) {
        let testLine = line + words[n] + " ";
        let metrics = ctx.measureText(testLine);
        if (metrics.width > contentWidth && n > 0) {
          ctx.fillText(line, startX, drawY);
          line = words[n] + " ";
          drawY += lineSpacing;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, startX, drawY);
      drawY += lineSpacing + paraSpacing;
    });

    // 8. Draw Copyright Footer
    ctx.fillStyle = "rgba(245, 240, 235, 0.3)";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("© 2026 Bermain Kata-Kata. Semua Hak Cipta Dilindungi.", canvas.width / 2, canvas.height - 40);

    // 9. Download PNG image
    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `${post.title.toLowerCase().replace(/\s+/g, "-")}-watermarked.png`;
    link.href = dataUrl;
    link.click();
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    api.get(`/posts/${id}`)
      .then((res) => {
        setPost(res.data);
        setComments([
          { id: 1, username: "Dee Lestari", comment: "Alur ceritanya mengalir dengan sangat lembut namun sarat makna emosional.", date: "5 jam lalu" },
          { id: 2, username: "Seno Gumira", comment: "Penulisan suasana yang sangat kuat di bagian awal. Teruskan berkarya!", date: "2 hari lalu" }
        ]);
        setLoading(false);
      })
      .catch((err) => {
        console.warn("Error fetching post data.");
        setLoading(false);
      });
  }, [id]);

  const handleLike = () => {
    if (post) {
      setIsLiked(!isLiked);
      setPost(prev => ({
        ...prev,
        likes: isLiked ? prev.likes - 1 : prev.likes + 1
      }));
    }
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      const newCommentObj = {
        id: Date.now(),
        username: "Pecinta Prosa",
        comment: newComment,
        date: "Baru saja"
      };
      setComments([newCommentObj, ...comments]);
      setNewComment("");
    }
  };

  // Custom Narration Player simulation
  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setAudioProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            setAudioCurrentTime("0:00");
            return 0;
          }
          const nextVal = prev + 1;
          const currentSeconds = Math.floor((nextVal / 100) * 120); // 2 mins duration
          const minutes = Math.floor(currentSeconds / 60);
          const seconds = currentSeconds % 60;
          setAudioCurrentTime(`${minutes}:${seconds < 10 ? '0' : ''}${seconds}`);
          return nextVal;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  if (loading) {
    return (
      <MainLayout>
        <div style={{ padding: "80px 0", textAlign: "center", color: "var(--text-secondary)" }}>Membuka lembaran cerita...</div>
      </MainLayout>
    );
  }

  if (!post) {
    return (
      <MainLayout>
        <div className="container" style={{ padding: "80px 0", textAlign: "center" }}>
          <h2>Karya Sastra Tidak Ditemukan</h2>
          <Link to="/cerpen" className="btn-outline" style={{ marginTop: "20px" }}>Kembali ke Daftar Cerpen</Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <section style={{ padding: distractionFree ? "10px 0 80px 0" : "40px 0 80px 0", background: "linear-gradient(180deg, #1b1713 0%, var(--bg-primary) 100%)" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          
          {/* NAVIGATION BAR - HIDE IN DISTRACTION FREE MODE */}
          {!distractionFree && (
            <Link to="/cerpen" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--text-secondary)", marginBottom: "32px", fontSize: "0.95rem", fontWeight: "500" }}>
              <ArrowLeft size={16} />
              <span>Kembali ke Halaman Cerpen</span>
            </Link>
          )}

          {/* READER LAYOUT CONTAINER */}
          <article className="glass-panel" style={{ padding: distractionFree ? "30px" : "48px", borderTop: "3px solid var(--accent-gold)", position: "relative" }}>
            
            {/* READER CONTROLS PANEL */}
            <div style={{ 
              display: "flex", 
              justifyContent: "flex-end", 
              gap: "12px", 
              marginBottom: "32px", 
              paddingBottom: "16px", 
              borderBottom: "1px solid var(--border-warm)" 
            }}>
              
              {/* FONT SCALE CONTROL */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", border: "1px solid var(--border-warm)", padding: "4px 8px", borderRadius: "20px", backgroundColor: "var(--bg-primary)" }}>
                <Type size={16} style={{ color: "var(--accent-gold)" }} />
                <button 
                  onClick={() => setFontSize(prev => Math.max(0.9, prev - 0.05))} 
                  style={{ background: "transparent", border: "none", color: "var(--text-primary)", fontSize: "0.75rem", cursor: "pointer", fontWeight: "700" }}
                >
                  A-
                </button>
                <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{Math.round(fontSize * 100)}%</span>
                <button 
                  onClick={() => setFontSize(prev => Math.min(1.5, prev + 0.05))} 
                  style={{ background: "transparent", border: "none", color: "var(--text-primary)", fontSize: "0.75rem", cursor: "pointer", fontWeight: "700" }}
                >
                  A+
                </button>
              </div>

              {/* DISTRACTION FREE VIEW */}
              <button 
                onClick={() => setDistractionFree(!distractionFree)}
                style={{ 
                  backgroundColor: distractionFree ? "rgba(212,175,55,0.1)" : "var(--bg-primary)",
                  border: "1px solid var(--border-warm)",
                  color: distractionFree ? "var(--accent-gold)" : "var(--text-secondary)",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "0.8rem",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontWeight: "600"
                }}
              >
                {distractionFree ? <Eye size={14} /> : <EyeOff size={14} />}
                <span>{distractionFree ? "Kembali" : "Mode Membaca"}</span>
              </button>
            </div>

            {/* HEADER METADATA */}
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "12px" }}>
                <span style={{ fontSize: "0.75rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent-gold)", backgroundColor: "rgba(212, 175, 55, 0.08)", border: "1px solid rgba(212, 175, 55, 0.15)", padding: "4px 10px", borderRadius: "20px" }}>
                  {post.type}
                </span>
              </div>
              <h1 style={{ fontSize: "2.6rem", color: "var(--text-primary)", fontFamily: "var(--font-serif-title)", marginBottom: "8px" }}>
                {post.title}
              </h1>
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                <span>Karya</span>
                <span style={{ color: "var(--accent-gold)", fontWeight: "600" }}>{post.author_name}</span>
                <span>•</span>
                <span>{new Date(post.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
              </div>
            </div>

            {/* AUDIO STORY NARRATOR */}
            <div className="audio-player-container" style={{ 
              backgroundColor: "rgba(15, 13, 11, 0.6)", 
              border: "1px solid var(--border-warm)", 
              borderRadius: "40px", 
              padding: "16px 24px", 
              marginBottom: "40px", 
              display: "flex", 
              alignItems: "center",
              gap: "20px"
            }}>
              <button 
                onClick={togglePlay}
                style={{ 
                  width: "48px", 
                  height: "48px", 
                  borderRadius: "50%", 
                  backgroundColor: "var(--accent-gold)", 
                  color: "#000", 
                  border: "none", 
                  cursor: "pointer", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  transition: "var(--transition-smooth)",
                  boxShadow: isPlaying ? "0 0 15px var(--accent-gold)" : "none"
                }}
              >
                {isPlaying ? <Pause size={20} fill="#000" /> : <Play size={20} fill="#000" style={{ marginLeft: "3px" }} />}
              </button>

              <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: "600" }}>
                  <span>Audio Narrasi Cerpen</span>
                  <span>{audioCurrentTime} / 2:00</span>
                </div>
                <div style={{ height: "4px", backgroundColor: "var(--border-warm)", borderRadius: "2px", position: "relative", cursor: "pointer" }}>
                  <div style={{ height: "100%", width: `${audioProgress}%`, backgroundColor: "var(--accent-gold)", borderRadius: "2px", transition: "width 0.3s ease" }}></div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-secondary)" }}>
                <Volume2 size={18} />
              </div>
            </div>

            {/* COVER PORTRAIT */}
            {post.image && (
              <div style={{ width: "100%", height: "350px", borderRadius: "12px", overflow: "hidden", marginBottom: "40px", border: "1px solid var(--border-warm)" }}>
                <img src={post.image} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            )}

            {/* STORY TEXT SECTION */}
            <div className="reading-pane" style={{ fontSize: `${fontSize}rem`, textAlign: "justify" }}>
              {post.content.split("\n\n").map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>

            <div className="gold-divider">
              <span className="star">✦</span>
              <span className="star">✦</span>
              <span className="star">✦</span>
            </div>

            {/* FOOTER ACTIONS BAR */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-warm)", paddingTop: "24px", marginTop: "40px" }}>
              <div style={{ display: "flex", gap: "16px" }}>
                <button 
                  onClick={handleLike}
                  style={{ 
                    background: isLiked ? "rgba(226, 85, 85, 0.08)" : "transparent", 
                    border: "1px solid", 
                    borderColor: isLiked ? "#e25555" : "var(--border-warm)", 
                    color: isLiked ? "#e25555" : "var(--text-secondary)", 
                    padding: "8px 18px", 
                    borderRadius: "30px", 
                    cursor: "pointer", 
                    display: "inline-flex", 
                    alignItems: "center", 
                    gap: "8px",
                    fontWeight: "500",
                    transition: "var(--transition-smooth)"
                  }}
                >
                  <Heart size={16} fill={isLiked ? "#e25555" : "none"} />
                  <span>{post.likes} Suka</span>
                </button>

                <button 
                  onClick={handleBookmark}
                  style={{ 
                    background: isBookmarked ? "rgba(212, 175, 55, 0.08)" : "transparent", 
                    border: "1px solid", 
                    borderColor: isBookmarked ? "var(--accent-gold)" : "var(--border-warm)", 
                    color: isBookmarked ? "var(--accent-gold)" : "var(--text-secondary)", 
                    padding: "8px 18px", 
                    borderRadius: "30px", 
                    cursor: "pointer", 
                    display: "inline-flex", 
                    alignItems: "center", 
                    gap: "8px",
                    fontWeight: "500",
                    transition: "var(--transition-smooth)"
                  }}
                >
                  <Bookmark size={16} fill={isBookmarked ? "var(--accent-gold)" : "none"} />
                  <span>{isBookmarked ? "Disimpan" : "Bookmark"}</span>
                </button>
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <button
                  onClick={handleDownload}
                  className="btn-gold"
                  style={{
                    padding: "8px 18px",
                    borderRadius: "30px",
                    fontSize: "0.85rem",
                    fontWeight: "600",
                    boxShadow: "none"
                  }}
                >
                  Unduh Karya
                </button>

                <button 
                  onClick={() => alert("Tautan cerpen berhasil disalin!")}
                  style={{ 
                    background: "transparent", 
                    border: "1px solid var(--border-warm)", 
                    color: "var(--text-secondary)", 
                    padding: "8px 18px", 
                    borderRadius: "30px", 
                    cursor: "pointer", 
                    display: "inline-flex", 
                    alignItems: "center", 
                    gap: "8px",
                    fontWeight: "500",
                    transition: "var(--transition-smooth)"
                  }}
                >
                  <Share2 size={16} />
                  <span>Bagikan</span>
                </button>
              </div>
            </div>

          </article>

          {/* COMMENTS REGION */}
          {!distractionFree && (
            <section style={{ marginTop: "40px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" }}>
                <MessageSquare size={20} style={{ color: "var(--accent-gold)" }} />
                <h3 style={{ fontSize: "1.4rem", fontFamily: "var(--font-sans)" }}>Kolom Komentar ({comments.length})</h3>
              </div>

              {/* COMMENT INPUT */}
              <form onSubmit={handleCommentSubmit} className="glass-panel" style={{ padding: "20px", display: "flex", gap: "16px", alignItems: "center", marginBottom: "24px" }}>
                <input
                  type="text"
                  placeholder="Ketik tanggapan atau analisis cerita Anda..."
                  className="input-field"
                  style={{ borderRadius: "24px", padding: "12px 20px" }}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <button 
                  type="submit" 
                  className="btn-gold" 
                  style={{ 
                    width: "44px", 
                    height: "44px", 
                    padding: "0", 
                    borderRadius: "50%", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center" 
                  }}
                >
                  <Send size={16} fill="#000" style={{ marginLeft: "2px" }} />
                </button>
              </form>

              {/* LISTING COMMENTS */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {comments.map(c => (
                  <div key={c.id} className="glass-panel" style={{ padding: "20px 24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <span style={{ fontWeight: "600", color: "var(--accent-gold)", fontSize: "0.95rem" }}>{c.username}</span>
                      <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{c.date}</span>
                    </div>
                    <p style={{ fontSize: "0.95rem", color: "var(--text-primary)", lineHeight: "1.5" }}>{c.comment}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>
      </section>
    </MainLayout>
  );
}
