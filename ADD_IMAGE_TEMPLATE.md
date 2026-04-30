# Template: Menambahkan Foto ke Scene

## 1. STRUKTUR DATA SCENE DENGAN GAMBAR

### Opsi A: Gambar sebagai Background Scene
```javascript
'bab1_start': {
    chapter: 1,
    scene: 'Ruang keluarga rumah malam hari',
    narration: `...`,
    scene_description: 'Ruang tamu yang gelap dengan cahaya hujan',
    
    // TAMBAHAN: Gambar background
    backgroundImage: 'images/bab1-ruang-keluarga.jpg',
    backgroundPosition: 'center',  // atau: 'top', 'bottom', 'left', 'right'
    backgroundSize: 'cover',       // atau: 'contain', '100% 100%'
    
    choices: [...]
}
```

### Opsi B: Gambar Character
```javascript
'bab1_walk_rain': {
    chapter: 1,
    scene: 'Jalan di sekitar perumahan',
    narration: `...`,
    
    // TAMBAHAN: Gambar character
    characters: [
        {
            name: 'Nenek Tetangga',
            description: 'Seorang nenek tua',
            image: 'images/character-nenek.png',  // Gambar character
            position: 'right'                      // Posisi: left, right, center
        }
    ],
    
    dialog: {...},
    choices: [...]
}
```

### Opsi C: Gallery/Multiple Images di Tengah Scene
```javascript
'bab2_memories': {
    chapter: 2,
    scene: 'Mengingat momen bersama Ayah',
    narration: `...`,
    
    // TAMBAHAN: Multiple images
    images: [
        {
            src: 'images/memory-1-keluarga.jpg',
            alt: 'Keluarga sedang bercengkrama',
            caption: 'Hari Minggu pagi sebelum segalanya berubah'
        },
        {
            src: 'images/memory-2-ayah.jpg',
            alt: 'Ayah sedang tersenyum',
            caption: 'Senyum terakhir yang aku ingat'
        }
    ],
    
    choices: [...]
}
```

---

## 2. CODE DI story.js - Tambahkan Properti Gambar

```javascript
// Contoh lengkap dengan semua opsi gambar
'bab1_start': {
    chapter: 1,
    scene: 'Ruang keluarga rumah malam hari. Hujan deras. Gelap.',
    narration: `Sudah tiga bulan...`,
    scene_description: 'Ruang tamu yang gelap dengan cahaya hujan melalui jendela',
    
    // GAMBAR - Pilih sesuai kebutuhan
    backgroundImage: 'images/ruang-keluarga-malam.jpg',
    backgroundOpacity: 0.6,  // 0-1, untuk fading effect
    
    characters: [
        {
            name: 'Ibu',
            description: 'Ibu yang sedih dan kehilangan',
            image: 'images/char-ibu-sedih.png'
        }
    ],
    
    choices: [...]
}
```

---

## 3. CODE DI main.js - Untuk Display Gambar

### A. Function untuk Set Background Image
```javascript
setSceneBackgroundImage(scene) {
    const container = document.getElementById('scene-container');
    
    if (scene.backgroundImage) {
        container.style.backgroundImage = `url('${scene.backgroundImage}')`;
        container.style.backgroundPosition = scene.backgroundPosition || 'center';
        container.style.backgroundSize = scene.backgroundSize || 'cover';
        container.style.backgroundRepeat = 'no-repeat';
        
        // Opacity effect
        if (scene.backgroundOpacity) {
            container.style.opacity = scene.backgroundOpacity;
        }
    }
}
```

### B. Function untuk Display Character Image
```javascript
displayCharacterImage(character) {
    if (!character.image) return;
    
    const characterImg = document.createElement('img');
    characterImg.src = character.image;
    characterImg.alt = character.name;
    characterImg.className = `character-image character-${character.position || 'right'}`;
    
    const container = document.getElementById('character-images-container');
    if (!container) {
        // Buat container jika belum ada
        const newContainer = document.createElement('div');
        newContainer.id = 'character-images-container';
        newContainer.className = 'character-images-container';
        document.getElementById('game-container').insertBefore(newContainer, 
            document.getElementById('narration-container'));
    }
    
    document.getElementById('character-images-container').appendChild(characterImg);
}
```

### C. Function untuk Display Multiple Images/Gallery
```javascript
displaySceneImages(scene) {
    if (!scene.images || scene.images.length === 0) return;
    
    const imagesContainer = document.createElement('div');
    imagesContainer.className = 'scene-images-gallery';
    
    scene.images.forEach(img => {
        const imgWrapper = document.createElement('div');
        imgWrapper.className = 'image-item';
        
        imgWrapper.innerHTML = `
            <img src="${img.src}" alt="${img.alt}" class="gallery-img">
            ${img.caption ? `<p class="image-caption">${img.caption}</p>` : ''}
        `;
        
        imagesContainer.appendChild(imgWrapper);
    });
    
    document.getElementById('narration-container').appendChild(imagesContainer);
}
```

### D. Update showScene() untuk Panggil Fungsi Gambar
```javascript
showScene(scene) {
    // Chapter display
    document.getElementById('chapter-display').textContent = `Bab ${scene.chapter}`;

    // TAMBAHAN: Set background image
    this.setSceneBackgroundImage(scene);

    // TAMBAHAN: Display character images
    if (scene.characters) {
        scene.characters.forEach(char => this.displayCharacterImage(char));
    }

    // Display narration
    const narrationText = document.getElementById('narration-text');
    this.typewriterEffect(narrationText, scene.narration);

    // TAMBAHAN: Display gallery images
    if (scene.images) {
        setTimeout(() => {
            this.displaySceneImages(scene);
        }, 1000);
    }

    // Dialog, choices, dll...
}
```

---

## 4. CSS DI styles.css - Styling Gambar

```css
/* Background Image Container */
#scene-container {
    transition: background 0.5s ease-in-out;
    position: relative;
}

/* Character Images */
.character-images-container {
    display: flex;
    justify-content: space-around;
    align-items: center;
    margin: 20px 0;
    gap: 20px;
    position: relative;
    z-index: 5;
}

.character-image {
    max-height: 400px;
    max-width: 300px;
    object-fit: contain;
    border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    animation: slideIn 0.8s ease-out;
}

.character-image.character-left {
    animation: slideInLeft 0.8s ease-out;
}

.character-image.character-right {
    animation: slideInRight 0.8s ease-out;
}

/* Gallery Images */
.scene-images-gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin: 30px 0;
    padding: 20px;
    background: rgba(30, 41, 59, 0.5);
    border-radius: 12px;
}

.image-item {
    text-align: center;
}

.gallery-img {
    width: 100%;
    height: 250px;
    object-fit: cover;
    border-radius: 8px;
    transition: transform 0.3s ease;
    cursor: pointer;
}

.gallery-img:hover {
    transform: scale(1.05);
}

.image-caption {
    margin-top: 10px;
    font-size: 0.9rem;
    color: #cbd5e1;
    font-style: italic;
}

/* Animations */
@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes slideInLeft {
    from {
        opacity: 0;
        transform: translateX(-50px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(50px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}
```

---

## 5. STRUKTUR FOLDER IMAGES

```
images/
├── backgrounds/
│   ├── bab1-ruang-keluarga.jpg
│   ├── bab1-taman-hujan.jpg
│   └── bab2-halaman-sekolah.jpg
├── characters/
│   ├── char-ibu.png
│   ├── char-nenek.png
│   └── char-raka.png
└── memories/
    ├── memory-1-keluarga.jpg
    ├── memory-2-ayah.jpg
    └── memory-3-taman.jpg
```

---

## 6. CONTOH IMPLEMENTASI LENGKAP

```javascript
'bab1_start': {
    chapter: 1,
    scene: 'Ruang keluarga rumah malam hari. Hujan deras. Gelap.',
    narration: `Sudah tiga bulan...`,
    scene_description: 'Ruang tamu yang gelap dengan cahaya hujan melalui jendela',
    
    // GAMBAR BACKGROUND
    backgroundImage: 'images/backgrounds/bab1-ruang-keluarga.jpg',
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    backgroundOpacity: 0.7,
    
    // KARAKTER DENGAN GAMBAR
    characters: [
        {
            name: 'Ibu',
            description: 'Ibu yang sedih dan kehilangan',
            image: 'images/characters/char-ibu.png',
            position: 'left'
        }
    ],
    
    // MULTIPLE IMAGES/MEMORIES
    images: [
        {
            src: 'images/memories/memory-1-keluarga.jpg',
            alt: 'Keluarga berkumpul',
            caption: 'Dulu kita semua berkumpul seperti ini'
        }
    ],
    
    dialog: {
        character: 'Ibu',
        text: '"Ibu tahu, Nak..."'
    },
    
    choices: [...]
}
```

---

## 7. TIPS PENTING

✅ **GUNAKAN:**
- Format JPG untuk background (lebih ringan)
- Format PNG untuk character (transparan)
- Ukuran file < 500KB per gambar
- Resolusi minimal 1200x800 untuk background
- Lokasi file: relatif dari index.html

⚠️ **HINDARI:**
- Gambar dengan ukuran terlalu besar (loading lambat)
- Terlalu banyak gambar di satu scene
- Format GIF berat (gunakan MP4 kalau mau animasi)
- Path absolut ke file

---

Silakan copy template yang sesuai ke `story.js` dan `main.js` kamu! 🎨
