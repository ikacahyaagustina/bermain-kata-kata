-- =========================================
-- DATABASE SCHEMA
-- WEBSITE BERWAI KATA - KATA
-- PostgreSQL
-- =========================================

-- =========================================
-- DROP TABLE IF EXISTS
-- =========================================

DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS downloads CASCADE;
DROP TABLE IF EXISTS comments CASCADE;
DROP TABLE IF EXISTS posts CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- =========================================
-- USERS
-- =========================================

CREATE TABLE users (

    id SERIAL PRIMARY KEY,

    username VARCHAR(100) NOT NULL,

    email VARCHAR(150) UNIQUE NOT NULL,

    password TEXT NOT NULL,

    profile_image TEXT,

    bio TEXT,

    role VARCHAR(20) DEFAULT 'user',

    created_at TIMESTAMP DEFAULT NOW(),

    updated_at TIMESTAMP DEFAULT NOW()

);

-- =========================================
-- CATEGORIES
-- =========================================

CREATE TABLE categories (

    id SERIAL PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    created_at TIMESTAMP DEFAULT NOW()

);

-- =========================================
-- POSTS
-- =========================================

CREATE TABLE posts (

    id SERIAL PRIMARY KEY,

    title VARCHAR(255) NOT NULL,

    slug VARCHAR(255) UNIQUE NOT NULL,

    excerpt TEXT,

    content TEXT NOT NULL,

    image TEXT,

    watermark_file TEXT,

    type VARCHAR(20) NOT NULL,

    author_name VARCHAR(100),

    category_id INTEGER REFERENCES categories(id)
    ON DELETE SET NULL,

    created_by INTEGER REFERENCES users(id)
    ON DELETE CASCADE,

    views INTEGER DEFAULT 0,

    downloads INTEGER DEFAULT 0,

    is_published BOOLEAN DEFAULT true,

    created_at TIMESTAMP DEFAULT NOW(),

    updated_at TIMESTAMP DEFAULT NOW()

);

-- =========================================
-- COMMENTS
-- =========================================

CREATE TABLE comments (

    id SERIAL PRIMARY KEY,

    user_id INTEGER REFERENCES users(id)
    ON DELETE CASCADE,

    post_id INTEGER REFERENCES posts(id)
    ON DELETE CASCADE,

    comment TEXT NOT NULL,

    created_at TIMESTAMP DEFAULT NOW(),

    updated_at TIMESTAMP DEFAULT NOW()

);

-- =========================================
-- DOWNLOAD HISTORY
-- =========================================

CREATE TABLE downloads (

    id SERIAL PRIMARY KEY,

    user_id INTEGER REFERENCES users(id)
    ON DELETE CASCADE,

    post_id INTEGER REFERENCES posts(id)
    ON DELETE CASCADE,

    downloaded_at TIMESTAMP DEFAULT NOW()

);

-- =========================================
-- NOTIFICATIONS
-- =========================================

CREATE TABLE notifications (

    id SERIAL PRIMARY KEY,

    user_id INTEGER REFERENCES users(id)
    ON DELETE CASCADE,

    title VARCHAR(255) NOT NULL,

    message TEXT NOT NULL,

    is_read BOOLEAN DEFAULT false,

    created_at TIMESTAMP DEFAULT NOW()

);

-- =========================================
-- INDEXING
-- =========================================

CREATE INDEX idx_posts_title
ON posts(title);

CREATE INDEX idx_posts_slug
ON posts(slug);

CREATE INDEX idx_comments_post
ON comments(post_id);

CREATE INDEX idx_notifications_user
ON notifications(user_id);

-- =========================================
-- DEFAULT CATEGORY
-- =========================================

INSERT INTO categories (name)
VALUES
('Puisi'),
('Cerita Pendek'),
('Romantis'),
('Kesedihan'),
('Kehidupan'),
('Persahabatan');

-- =========================================
-- DEFAULT ADMIN
-- PASSWORD : admin123
-- HASH HARUS DIGANTI DENGAN BCRYPT
-- =========================================

INSERT INTO users (

    username,
    email,
    password,
    role

)

VALUES (

    'Admin',
    'admin@gmail.com',

    '$2b$10$abcdefghijklmnopqrstuv',

    'admin'

);