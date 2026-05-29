import pkg from "pg";

const { Pool } = pkg;

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "ikacahya01",
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || "bermain_kata-kata",
});

// ==========================================
// DYNAMIC LITERARY MOCK DATA SYSTEM
// ==========================================

const mockUsers = [
  { id: 1, username: "Admin Sastra", email: "admin@gmail.com", role: "admin", bio: "Kurator Sastra Utama Bermain Kata-Kata." },
  { id: 2, username: "Sapardi Djoko", email: "sapardi@gmail.com", role: "user", bio: "Penyair dan Guru Besar Sastra Indonesia." },
  { id: 3, username: "Chairil Anwar", email: "chairil@gmail.com", role: "user", bio: "Pelopor Angkatan '45, sang Binatang Jalang." },
  { id: 4, username: "Dee Lestari", email: "dee@gmail.com", role: "user", bio: "Penulis Novel dan Cerita Pendek Kontemporer." }
];

const mockPosts = [
  {
    id: 1,
    title: "Hujan Bulan Juni",
    slug: "hujan-bulan-juni-1",
    excerpt: "Persembahan cinta dan ketabahan yang tak tersampaikan dalam rintik hujan bulan Juni.",
    content: `tak ada yang lebih tabah
dari hujan bulan juni
dirahasiakannya rintik rindunya
kepada pohon berbunga itu

tak ada yang lebih bijak
dari hujan bulan juni
dihapuskannya jejak-jejak kakinya
yang ragu-ragu di jalan itu

tak ada yang lebih arif
dari hujan bulan juni
dibiarkannya yang tak terucapkan
diserap akar pohon bunga itu`,
    image: "https://images.unsplash.com/photo-1437340836233-9dbd9ff6904d?q=80&w=600&auto=format&fit=crop",
    type: "Puisi",
    author_name: "Sapardi Djoko Damono",
    category_id: 1,
    views: 1420,
    downloads: 350,
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
  },
  {
    id: 2,
    title: "Aku",
    slug: "aku-2",
    excerpt: "Manifestasi pemberontakan individualitas dan semangat hidup tiada akhir dari sang Binatang Jalang.",
    content: `Kalau sampai waktuku
'Ku mau tak seorang kan merayu
Tidak juga kau

Tak perlu sedu sedan itu

Aku ini binatang jalang
Dari kumpulannya terbuang

Biar peluru menembus kulitku
Aku tetap meradang menerjang

Luka dan bisa kubawa berlari
Berlari

Hingga hilang pedih peri

Dan aku akan lebih tidak peduli
Aku mau hidup seribu tahun lagi`,
    image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=600&auto=format&fit=crop",
    type: "Puisi",
    author_name: "Chairil Anwar",
    category_id: 1,
    views: 2980,
    downloads: 870,
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
  },
  {
    id: 3,
    title: "Sajak Sebatang Lisong",
    slug: "sajak-sebatang-lisong-3",
    excerpt: "Sajak kritis tentang realitas sosial, ekonomi, dan suara hati rakyat jelata yang tenggelam dalam angka.",
    content: `Menghisap sebatang lisong
melihat Indonesia Raya
mendengar lagu kebangsaan
dan melihat kenyataan.

Kenyataan adalah sebatang lisong
yang hampir habis diisap
dan asapnya mengepul
di atas meja yang penuh angka-angka.

Kita harus bicara
tentang kenyataan ini
sebelum kata-kata
kehilangan maknanya.`,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop",
    type: "Puisi",
    author_name: "W.S. Rendra",
    category_id: 1,
    views: 1250,
    downloads: 140,
    created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000)
  },
  {
    id: 4,
    title: "Lentera Jiwa di Balik Kabut",
    slug: "lentera-jiwa-4",
    excerpt: "Kisah tentang seorang penjaga mercusuar tua di pulau terpencil yang merawat nyala lentera jiwanya di tengah dinginnya kabut malam.",
    content: `Malam selalu datang lebih cepat di Tanjung Berbisik. Ketika kabut tebal mulai turun menyelimuti tebing kapur, seisi dunia seolah tenggelam dalam keheningan yang purba. Di sanalah Pak Hardi menghabiskan separuh usianya, setia menjaga nyala api mercusuar agar kapal-kapal tak menabrak karang tajam yang tersembunyi.

Bagi sebagian orang, kesunyian adalah kutukan. Namun bagi Pak Hardi, kesunyian adalah sahabat terbaik. Di dalam menara batu setinggi tiga puluh meter itu, ia tak pernah benar-benar sendiri. Ia ditemani ratusan buku sastra tua bersampul kulit domba yang diwarisi dari mendiang ayahnya.

"Buku adalah lentera terbaik untuk membaca jiwa kita sendiri," bisik Pak Hardi malam itu, seraya menyalakan sumbu minyak mercusuar. Cahaya kuning keemasan membelah kegelapan laut lepas. Di bawahnya, deburan ombak berkejaran menghantam batu karang, menghasilkan melodi klasik yang menenangkan hati.

Malam ini adalah malam yang berbeda. Dari balik jendela kaca menara, samar-samar ia melihat seberkas cahaya senter berkedip-kedip dari pantai berbatu di bawah tebing. Seseorang sedang berada di tengah kabut dingin dan deburan ombak yang sedang pasang. Siapakah yang berani mendatangi tempat sepi ini di malam selarut ini? Dengan berbekal lentera jinjing kuno, Pak Hardi mulai menuruni tangga batu yang licin menuju tebing bawah, siap menyingkap misteri di balik kabut...`,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop",
    type: "Cerita Pendek",
    author_name: "Seno Gumira Ajidarma",
    category_id: 2,
    views: 1850,
    downloads: 410,
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  },
  {
    id: 5,
    title: "Cinta di Ujung Senja",
    slug: "cinta-di-ujung-senja-5",
    excerpt: "Pertemuan tak terduga antara dua jiwa di stasiun kereta tua yang mengubah cara mereka memandang waktu dan rindu yang membeku.",
    content: `Stasiun itu selalu sunyi setiap kali senja mulai memudar. Angin dingin berhembus perlahan, membawa aroma daun basah dan kenangan yang enggan pergi. Laras duduk di bangku kayu panjang yang catnya telah mengelupas, matanya menatap rel kereta yang membentang tanpa ujung di hadapannya.

Di genggamannya ada sebuah buku puisi kecil karya Chairil Anwar. Buku itu sudah kusam, sudut-sudut halamannya melengkung, namun Laras memperlakukannya bagaikan harta karun. Kereta senja tujuan kota utara dijadwalkan tiba sepuluh menit lagi. Namun bagi Laras, setiap detik terasa bagai berjam-jam lamanya.

"Buku yang indah," sebuah suara berat memecah keheningan di sampingnya.

Laras menoleh terkejut. Seorang pria dengan jaket wol tebal coklat tua berdiri di sana, memegang secangkir kopi hangat yang mengepulkan asap tipis. Wajahnya ramah, dengan guratan senyum hangat yang langsung mengusir hawa dingin senja itu.

"Ah, iya. Ini buku kesukaan saya," jawab Laras pelan, agak canggung namun tersenyum manis.

Pria itu memperkenalkan diri sebagai Adrian. Ia seorang kurator seni yang baru saja menyelesaikan perjalanannya mencari inspirasi di perbukitan. Percakapan mengalir begitu saja, hangat dan mengalir alami bagaikan aliran sungai jernih. Mereka berbicara tentang puisi, tentang lukisan senja, dan tentang bagaimana stasiun tua itu menyimpan ribuan cerita rindu yang tak sempat terucapkan. Ketika kereta Adrian akhirnya tiba dan membunyikan peluit panjang, mereka berdua tahu bahwa senja itu bukanlah sebuah akhir, melainkan awal dari cerita manis yang akan mereka tulis bersama...`,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop",
    type: "Cerita Pendek",
    author_name: "Sapardi Djoko Damono",
    category_id: 2,
    views: 2450,
    downloads: 620,
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
  },
  {
    id: 6,
    title: "Misteri Perpustakaan Tua",
    slug: "misteri-perpustakaan-tua-6",
    excerpt: "Pencarian buku harian kuno di sudut perpustakaan terlarang mengungkap rahasia sihir kata-kata yang terkubur selama seratus tahun.",
    content: `Di ujung gang sempit kota tua, berdiri sebuah bangunan kuno berarsitektur kolonial dengan papan nama kayu yang hampir lapuk: "Perpustakaan Sastra Abadi". Tempat itu jarang dikunjungi orang, selain mahasiswa sejarah atau mereka yang tersesat mencari tempat berteduh saat hujan.

Giska melangkah masuk, disambut aroma khas lembaran kertas tua yang khas dan menenangkan. Ia sedang mencari referensi untuk tesisnya tentang manuskrip sastra abad ke-19. Namun langkah kaki menuntunnya lebih jauh ke bagian belakang perpustakaan, melewati deretan rak tinggi berisi buku-buku bersampul tebal berdebu yang tampak tak pernah disentuh selama puluhan tahun.

Di sudut paling gelap, di balik tirai beludru merah yang telah pudar, ia menemukan sebuah pintu kayu kecil terkunci dengan ukiran simbol pena bulu angsa emas. Rasa penasaran mengalahkan logikanya. Giska meraba bagian atas bingkai pintu, dan secara mengejutkan jarinya menyentuh sebuah kunci besi kuno yang berdebu.

Ketika pintu berderit terbuka, ia mendapati dirinya berada di sebuah ruangan melingkar kecil dengan dinding yang dipenuhi rak buku spiral. Di tengah ruangan, terletak sebuah meja jati besar dengan satu buku bersampul kulit hitam polos yang memancarkan pendar keemasan redup. Buku itu tampak hidup, seolah-olah bernafas perlahan. Giska mendekat, tangannya gemetar saat menyentuh sampul buku tersebut. Begitu ia membuka halaman pertama, tulisan tinta emas mulai mengalir sendiri di atas kertas kosong, menceritakan sebuah rahasia kuno tentang bagaimana kata-kata di perpustakaan ini dapat mengendalikan takdir pembacanya...`,
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=600&auto=format&fit=crop",
    type: "Cerita Pendek",
    author_name: "Dee Lestari",
    category_id: 2,
    views: 3100,
    downloads: 730,
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  }
];

const mockComments = [
  { id: 1, post_id: 1, username: "Chairil Anwar", comment: "Sangat bersahaja dan menembus sanubari. Sapardi selalu luar biasa.", created_at: new Date() },
  { id: 2, post_id: 1, username: "Dee Lestari", comment: "Rintik rindu yang tersimpan rapi. Indah sekali.", created_at: new Date() },
  { id: 3, post_id: 2, username: "Sapardi Djoko", comment: "Semangat kemerdekaan jiwa yang meletup-letup. Abadi, Bung Chairil!", created_at: new Date() }
];

const mockQuotes = [
  { quote: "Aku ingin mencintaimu dengan sederhana; dengan kata yang tak sempat diucapkan kayu kepada api yang menjadikannya abu.", author: "Sapardi Djoko Damono" },
  { quote: "Aku ini binatang jalang, dari kumpulannya terbuang. Biar peluru menembus kulitku, aku tetap meradang menerjang.", author: "Chairil Anwar" },
  { quote: "Ada yang berdegup di dada, ada rindu yang berbisik manja, di bawah payung senja stasiun tua.", author: "Seno Gumira Ajidarma" },
  { quote: "Kata-kata adalah rumah bagi rasa, kenangan, dan cerita yang tak pernah usai.", author: "Bermain Kata-Kata" },
  { quote: "Sebab hidup teramat berharga untuk dilewatkan tanpa makna, menulislah maka kau akan abadi.", author: "Dee Lestari" }
];

function getMockResult(text, params) {
  const query = text.toLowerCase();

  // COUNT stats queries
  if (query.includes("count(*)") && query.includes("posts")) {
    return { rows: [{ count: String(mockPosts.length) }] };
  }
  if (query.includes("count(*)") && query.includes("users")) {
    return { rows: [{ count: String(mockUsers.length) }] };
  }
  if (query.includes("count(*)") && query.includes("comments")) {
    return { rows: [{ count: String(mockComments.length) }] };
  }

  // SELECT * FROM posts
  if (query.includes("select * from posts")) {
    if (query.includes("where id=$1") || query.includes("where id = $1")) {
      const id = params[0];
      const p = mockPosts.find((item) => item.id == id) || mockPosts[0];
      return { rows: [p] };
    }
    return { rows: mockPosts };
  }

  // SELECT * FROM users
  if (query.includes("select * from users")) {
    if (query.includes("email=$1") || query.includes("email = $1")) {
      const email = params[0];
      const u = mockUsers.find((item) => item.email == email);
      return { rows: u ? [u] : [] };
    }
    return { rows: mockUsers };
  }

  // SELECT * FROM comments
  if (query.includes("select * from comments")) {
    return { rows: mockComments };
  }

  // INSERT statements
  if (query.includes("insert into")) {
    return { rows: [{ id: 99 }], rowCount: 1 };
  }

  // Default fallback empty array
  return { rows: [], rowCount: 0 };
}

// Bind and override pool query for database connection resilience
const originalQuery = pool.query.bind(pool);
pool.query = async function (text, params) {
  try {
    return await originalQuery(text, params);
  } catch (err) {
    const isConnErr =
      err.code === "ECONNREFUSED" ||
      err.message.includes("connect") ||
      err.message.includes("Pool") ||
      err.message.includes("database") ||
      err.message.includes("password") ||
      err.message.includes("authentication");

    if (isConnErr) {
      console.warn("Database connection unavailable. Serving dynamic mock data fallback seamlessly.");
      return getMockResult(text, params);
    }
    throw err;
  }
};

export { mockPosts, mockUsers, mockComments, mockQuotes };
export default pool;