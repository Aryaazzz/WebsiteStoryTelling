# Kalau Ga Ada Ayah, Arahnya Kemana?

Sebuah website interactive storytelling yang emosional dan realistis tentang perjalanan seorang remaja mencari arah hidupnya setelah kehilangan ayahnya.

## 📖 Tentang Cerita

Website ini menceritakan kisah seorang remaja yang kehilangan ayahnya dan sedang berusaha menemukan arah dalam hidupnya. Cerita ini mencakup:

- **Kesedihan awal** - Reaksi langsung terhadap kehilangan
- **Konflik internal** - Kebingungan, kemarahan, keputusasaan
- **Pengaruh lingkungan** - Dukungan dari keluarga, teman, dan mentor
- **Titik terendah** - Momen paling gelap dalam perjalanan
- **Titik bangkit** - Penemuan harapan dan arah baru
- **Resolusi** - Multiple ending berdasarkan pilihan pemain

## 🎮 Cara Bermain

1. **Buka website** - Buka `index.html` di browser Anda
2. **Baca cerita** - Ikuti narasi dengan efek typewriter yang smooth
3. **Buat pilihan** - Setiap scene menawarkan 2-3 pilihan yang mempengaruhi jalan cerita
4. **Capai ending** - Mainkan hingga akhir untuk melihat ending yang Anda dapatkan
5. **Ulangi** - Mainkan lagi dengan pilihan berbeda untuk melihat ending lain

### Kontrol

- **Klik tombol pilihan** untuk membuat keputusan
- **Tekan angka 1-3** untuk quick select pilihan
- **Tombol Kembali** untuk kembali ke halaman awal
- **Tombol Suara** untuk toggle ambient sound (jika tersedia)

## 🎨 Desain & Fitur

### Visual Design
- **Dark, moody, cinematic** - Tema gelap yang mencerminkan mood emosional
- **Minimalis** - Fokus pada narasi tanpa distraksi visual yang berlebihan
- **Smooth transitions** - Fade, blur, dan parallax effects
- **Scene descriptions** - Ilustrasi tekstual yang realistis dan immersive

### Warna Palette
- **Background utama**: #0D1B2A (Dark Blue)
- **Secondary**: #E0E1DD (Soft Gray)
- **Accent**: #778DA9 (Pale Blue)
- **Highlight**: #F4D35E (Dull Yellow)

### Font
- **Heading**: Playfair Display (emotional, elegant)
- **Body**: Poppins (clean, readable)

## 📱 Fitur

✓ **Branching Storyline** - Pilihan mempengaruhi arah cerita  
✓ **Multiple Endings** - Minimal 7 good endings dengan ending types berbeda  
✓ **Progress Tracking** - Progress bar dan chapter display  
✓ **Auto-save** - Cerita tersimpan otomatis  
✓ **Emotional Checkpoints** - Pertanyaan reflektif untuk pemain  
✓ **Typewriter Effect** - Teks muncul dengan efek yang smooth  
✓ **Responsive Design** - Bekerja di desktop dan mobile  
✓ **Keyboard Navigation** - Support navigasi dengan keyboard

## 📊 Struktur Cerita

Cerita dibagi menjadi beberapa chapter/bab:

### Bab 1: Kehilangan & Kebingungan (bab1_start)
- Titik awal cerita - malam setelah Ayah pergi
- 3 pilihan utama yang menentukan arah awal

### Bab 2: Pilihan & Pengaruh Lingkungan (bab2_*)
- Interaksi dengan orang-orang di sekitar
- Memilih untuk membuka diri atau menyimpan dalam diri
- Pertama kali mencari dukungan atau menghindarinya

### Bab 3: Titik Terendah & Bangkit (bab3_*)
- Momen-momen kritis dalam perjalanan
- Penerimaan atau penolakan bantuan
- Awal dari recovery atau descent lebih dalam

### Bab 4: Resolusi & Menemukan Arah (bab4_*)
- Membuat keputusan yang lebih matang
- Menemukan passion atau purpose
- Persiapan menuju ending

### Bab 5: Ending Page (ending_*)
- Multiple ending berdasarkan pilihan selama permainan
- Statistik permainan (pilihan, durasi, ending type)
- Opsi untuk ulangi atau kembali

## 🎯 Ending Types

Semua ending adalah **GOOD ENDING** karena semua fokus pada pertumbuhan dan pencarian makna:

1. **ending_good** - "Arah Baru Dimulai" - Ending yang seimbang dan positif
2. **ending_healer** - "Pendamping Dalam Kegelapan" - Menjadi konselor/mentor
3. **ending_closure** - "Menutup Bab, Membuka Halaman Baru" - Mencapai kedamaian
4. **ending_family_unity** - "Keluarga yang Utuh Dalam Ketidakutuhan" - Kesatuan keluarga
5. **ending_healing** - "Dari Gelap Menuju Terang" - Pemulihan dari depresi
6. **ending_storyteller** - "Kisah Sebagai Obat" - Menjadi penulis/content creator
7. **ending_acceptance** - "Hidup Dalam Ketidakpastian" - Menerima ketidakpastian

## 🛠️ Fitur Technical

### JavaScript Features
- **StoryGame class** - Mengelola state cerita dan game logic
- **Scene management** - Navigasi antar scene dengan branching logic
- **Local Storage** - Auto-save progress permainan
- **Typewriter effect** - Animasi teks yang smooth
- **Progress tracking** - Visual progress bar dan chapter display

### CSS Features
- **Responsive grid layouts** - Bekerja di berbagai ukuran layar
- **Smooth transitions** - Fade, slide, dan scale animations
- **Dark theme optimization** - Warna-warna yang comfortable untuk mata
- **Interactive elements** - Hover effects dan visual feedback

## 📝 Catatan untuk Pengguna

- **Tema sensitif**: Cerita ini mengandung tema kehilangan, depresi, dan mental health
- **Durasi**: Setiap playthrough membutuhkan ~15-20 menit
- **Multiple playthrough**: Ada 7+ ending berbeda, coba pilihan berbeda untuk melihat semua
- **Refleksi**: Ambil waktu untuk merenungkan pertanyaan reflektif di emotional checkpoints

## 💾 Menyimpan Progress

Progres permainan Anda disimpan otomatis di Local Storage browser. Untuk membersihkan progress dan memulai dari awal, klik "Kembali" dari halaman ending atau landing page.

## 🚀 Cara Menggunakan

1. Ekstrak semua file ke satu folder
2. Buka `index.html` di browser web favorit Anda (Chrome, Firefox, Safari, Edge)
3. Klik "Mulai Cerita" untuk memulai
4. Ikuti alur cerita dan buat pilihan Anda
5. Mainkan kembali untuk melihat ending yang berbeda

## 📂 File Structure

```
web-denary/
├── index.html          # File HTML utama
├── styles.css          # Styling CSS
├── main.js             # Game logic utama
├── story.js            # Data cerita dan branching
└── README.md           # File dokumentasi ini
```

## 🎬 Browser Compatibility

- Chrome/Chromium ✓
- Firefox ✓
- Safari ✓
- Edge ✓
- Mobile browsers (iOS Safari, Chrome Mobile) ✓

---

**Dibuat dengan ❤️ untuk mereka yang pernah bertanya: "Arahnya kemana?"**

*Ingat: Jika kamu atau orang yang kamu kenal sedang menghadapi depresi atau pikiran untuk menyakiti diri sendiri, hubungi profesional mental health atau crisis hotline di negara kamu.*
