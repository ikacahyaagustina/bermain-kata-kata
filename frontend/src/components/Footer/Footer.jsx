// src/components/Footer/Footer.jsx

import {
  Globe,
  Video,
  Mail,
  Heart,
  BookOpen,
} from "lucide-react";

import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      {/* TOP */}
      <div className="footer-top">

        {/* BRAND */}
        <div className="footer-brand">

          <div className="footer-logo">

            <BookOpen size={28} />

            <h1>Berwai Kata - Kata</h1>

          </div>

          <p className="footer-description">
            Tempat dimana kata menjadi rumah
            bagi rasa, kenangan, dan cerita
            yang tak pernah usai.
          </p>

        </div>

        {/* NAVIGATION */}
        <div className="footer-links">

          <h3>Navigasi</h3>

          <a href="/">Beranda</a>
          <a href="/karya">Karya</a>
          <a href="/puisi">Puisi</a>
          <a href="/cerpen">Cerita Pendek</a>
          <a href="/biografi">Biografi</a>

        </div>

        {/* CONTACT */}
        <div className="footer-contact">

          <h3>Hubungi Kami</h3>

          {/* EMAIL */}
          <a
            href="mailto:berwaikatakata@gmail.com"
            className="contact-item"
          >
            <Mail size={18} />

            <span>
              berwaikatakata@gmail.com
            </span>
          </a>

          {/* INSTAGRAM */}
          <a
            href="https://instagram.com/"
            target="_blank"
            className="contact-item"
          >
            <Globe size={18} />

            <span>
              Instagram
            </span>
          </a>

          {/* YOUTUBE */}
          <a
            href="https://youtube.com/"
            target="_blank"
            className="contact-item"
          >
            <Video size={18} />

            <span>
              Youtube
            </span>
          </a>

        </div>

      </div>

      {/* LINE */}
      <div className="footer-line"></div>

      {/* BOTTOM */}
      <div className="footer-bottom">

        <p>
          © 2026 Berwai Kata - Kata.
          Semua karya dilindungi hak cipta.
        </p>

        <div className="footer-love">

          <span>Dibuat dengan</span>

          <Heart
            size={16}
            className="heart-icon"
          />

          <span>untuk pecinta sastra</span>

        </div>

      </div>

    </footer>
  );
}