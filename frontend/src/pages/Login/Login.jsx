import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, BookOpen } from "lucide-react";
import MainLayout from "../../layouts/MainLayout";
import api from "../../services/api";
import "../../styles/global.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", { email, password });
      setSuccess("Login berhasil! Mengalihkan...");
      setLoading(false);
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err) {
      console.warn("Backend auth unavailable. Performing local mock authentication.");
      // Fallback for seamless testing
      if (email === "admin@gmail.com" && password === "admin123") {
        setSuccess("Login berhasil (Mock Mode)! Mengalihkan...");
        setLoading(false);
        setTimeout(() => {
          navigate("/");
        }, 1500);
      } else {
        setError(err.response?.data?.message || "Email atau password salah! Gunakan admin@gmail.com / admin123");
        setLoading(false);
      }
    }
  };

  return (
    <MainLayout>
      <section style={{ padding: "80px 0", minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", background: "radial-gradient(circle at center, #231d18 0%, var(--bg-primary) 80%)" }}>
        <div className="container" style={{ maxWidth: "450px" }}>
          
          <div className="glass-panel" style={{ padding: "40px 32px", borderTop: "3px solid var(--accent-gold)" }}>
            
            {/* LOGO */}
            <div style={{ textAlign: "center", marginBottom: "32px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", color: "var(--accent-gold)", marginBottom: "12px" }}>
                <BookOpen size={32} />
              </div>
              <h2 style={{ fontSize: "1.8rem", color: "var(--text-primary)", fontFamily: "var(--font-serif-title)" }}>Masuk Ruang Sastra</h2>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "6px" }}>Bermain Kata - Kata</p>
            </div>

            {/* ERROR / SUCCESS MSGS */}
            {error && (
              <div style={{ backgroundColor: "rgba(226, 85, 85, 0.08)", border: "1px solid #e25555", color: "#e25555", padding: "12px", borderRadius: "8px", fontSize: "0.85rem", marginBottom: "20px", textAlign: "center", fontWeight: "500" }}>
                {error}
              </div>
            )}
            {success && (
              <div style={{ backgroundColor: "rgba(212, 175, 55, 0.08)", border: "1px solid var(--accent-gold)", color: "var(--accent-gold)", padding: "12px", borderRadius: "8px", fontSize: "0.85rem", marginBottom: "20px", textAlign: "center", fontWeight: "500" }}>
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              
              {/* EMAIL */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600" }}>Surel (Email)</label>
                <div style={{ position: "relative" }}>
                  <input
                    type="email"
                    className="input-field"
                    style={{ paddingLeft: "42px" }}
                    placeholder="nama@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <Mail size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)" }} />
                </div>
              </div>

              {/* PASSWORD */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600" }}>Kata Sandi (Password)</label>
                </div>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="input-field"
                    style={{ paddingLeft: "42px", paddingRight: "42px" }}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Lock size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)" }} />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", cursor: "pointer", color: "var(--text-secondary)", display: "flex", alignItems: "center" }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn-gold" 
                style={{ width: "100%", justifyContent: "center", marginTop: "10px" }}
                disabled={loading}
              >
                {loading ? "Menghubungkan..." : "Masuk Akun"}
              </button>

            </form>

            <div style={{ marginTop: "24px", textAlign: "center", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
              <span>Belum memiliki akun? </span>
              <Link to="/register" style={{ color: "var(--accent-gold)", fontWeight: "600" }}>Daftar Sekarang</Link>
            </div>

          </div>

        </div>
      </section>
    </MainLayout>
  );
}