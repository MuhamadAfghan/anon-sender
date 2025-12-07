# 🎭 AnonSender - Platform Pesan Anonim

![Next.js](https://img.shields.io/badge/Next.js-14.2.6-black)
![React](https://img.shields.io/badge/React-18-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-38bdf8)
![Firebase](https://img.shields.io/badge/Firebase-10.13.1-orange)

AnonSender adalah platform web yang memungkinkan pengguna untuk mengirim dan menerima pesan anonim dengan aman. Dibangun dengan Next.js dan menggunakan Firebase untuk autentikasi dan penyimpanan data.

## ✨ Fitur Utama

- 📨 **Kirim Pesan Anonim** - Kirim pesan tanpa mengungkapkan identitas Anda
- 👤 **Profil Personal** - Setiap user memiliki link unik untuk menerima pesan
- 🔐 **Autentikasi Aman** - Login/Register dengan NextAuth & Firebase
- 💾 **Simpan Pesan** - Simpan pesan favorit ke koleksi pribadi
- 📱 **Responsive Design** - Tampilan optimal di berbagai perangkat
- 🎨 **UI Modern** - Interface cantik dengan animasi dan efek visual
- 🔔 **Notifikasi Real-time** - Dapatkan notifikasi ketika ada pesan baru
- 🌙 **Dark Mode Ready** - Dukungan tema gelap/terang

## 🛠️ Tech Stack

### Frontend
- **Next.js 14.2.6** - React Framework untuk production
- **React 18** - Library UI
- **TailwindCSS** - Styling utility-first
- **Framer Motion** - Animasi smooth
- **Radix UI** - Component library untuk accessibility

### Backend & Database
- **Firebase** - Authentication & Database
- **NextAuth** - Authentication framework
- **API Routes** - Next.js built-in API

### UI Components & Libraries
- **shadcn/ui** - Reusable components
- **MagicUI** - Komponen animasi modern
- **Lucide React** - Icon library
- **Sonner** - Toast notifications
- **React Hook Form** - Form management
- **Axios** - HTTP client

## 📁 Struktur Proyek

```
ngl/
├── public/                 # Asset statis (gambar, GIF, dll)
├── src/
│   ├── components/        # Komponen React reusable
│   │   ├── ui/           # UI components (button, input, card, dll)
│   │   ├── dashboard/    # Komponen khusus dashboard
│   │   ├── magicui/      # Komponen animasi
│   │   └── animata/      # Komponen background & button
│   ├── pages/            # Routing Next.js
│   │   ├── api/         # API endpoints
│   │   ├── auth/        # Halaman autentikasi
│   │   └── dashboard/   # Halaman dashboard user
│   ├── view/            # Page components/layouts
│   ├── lib/             # Utility functions
│   ├── utils/           # Helper functions
│   └── styles/          # Global styles & CSS modules
├── components.json       # Konfigurasi shadcn/ui
├── tailwind.config.js   # Konfigurasi TailwindCSS
└── next.config.mjs      # Konfigurasi Next.js
```

## 🚀 Getting Started

### Prerequisites

Pastikan Anda telah menginstal:
- Node.js 16.x atau lebih tinggi
- npm, yarn, pnpm, atau bun

### Instalasi

1. Clone repository
```bash
git clone <repository-url>
cd ngl
```

2. Install dependencies
```bash
npm install
# atau
yarn install
# atau
pnpm install
```

3. Setup environment variables

Buat file `.env.local` di root directory dan tambahkan:
```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret
```

4. Jalankan development server
```bash
npm run dev
# atau
yarn dev
# atau
pnpm dev
```

5. Buka browser di [http://localhost:3000](http://localhost:3000)

## 📖 Cara Penggunaan

### Untuk Pengirim Pesan
1. Kunjungi link profil user (misalnya: `localhost:3000/username`)
2. Tulis pesan anonim di form yang tersedia
3. Klik kirim - pesan akan dikirim tanpa menampilkan identitas Anda

### Untuk Penerima Pesan
1. Register/Login ke akun Anda
2. Bagikan link profil Anda ke teman-teman
3. Buka dashboard untuk melihat pesan yang masuk
4. Simpan pesan favorit atau hapus pesan yang tidak diinginkan

## 🎯 Fitur Dashboard

- **Messages** - Lihat semua pesan masuk dengan pagination
- **Saved Messages** - Koleksi pesan yang telah disimpan
- **Profile** - Kelola profil dan link personal
- **Settings** - Pengaturan akun dan preferensi

## 🎨 Komponen UI Custom

Proyek ini menggunakan berbagai komponen UI custom:
- Wobble Cards - Kartu dengan efek hover menarik
- Shiny Button - Tombol dengan efek kilau
- Pulsating Button - Tombol dengan animasi pulse
- Background Beams - Efek background dengan sinar
- Shooting Stars - Animasi bintang jatuh
- Blurry Blob - Background dengan efek blur

## 📜 API Endpoints

### Messages API
- `GET /api/messages` - Ambil daftar pesan
- `POST /api/messages` - Kirim pesan baru
- `DELETE /api/messages/:id` - Hapus pesan
- `PUT /api/messages/:id` - Update status pesan (save/unsave)

### Users API
- `GET /api/users` - Ambil data user
- `POST /api/users` - Buat user baru
- `PUT /api/users/:id` - Update data user

## 🔧 Scripts Available

```bash
npm run dev      # Jalankan development server
npm run build    # Build untuk production
npm run start    # Jalankan production server
npm run lint     # Jalankan ESLint
```

## 🌐 Deployment

### Deploy ke Vercel (Recommended)

1. Push code ke GitHub repository
2. Import project di [Vercel](https://vercel.com)
3. Tambahkan environment variables
4. Deploy!

### Deploy Manual

```bash
npm run build
npm run start
```

## 🤝 Contributing

Kontribusi selalu diterima! Silakan:
1. Fork repository
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 License

Project ini dibuat untuk tujuan pembelajaran dan pengembangan.

## 📧 Kontak

Untuk pertanyaan atau saran, silakan buat issue di repository ini.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - Framework React
- [Tailwind CSS](https://tailwindcss.com/) - CSS Framework
- [shadcn/ui](https://ui.shadcn.com/) - UI Components
- [Firebase](https://firebase.google.com/) - Backend Services
- [Vercel](https://vercel.com/) - Hosting Platform

---

Dibuat dengan ❤️ menggunakan Next.js
