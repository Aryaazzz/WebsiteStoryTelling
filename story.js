// Story Data Structure
const STORY_DATA = {
    // BAB 1: KEHILANGAN & KEBINGUNGAN
    'bab1_start': {
        chapter: 1,
        scene: 'Ruang keluarga rumah malam hari. Hujan deras. Gelap.',
        narration: `Sudah tiga bulan. Tiga bulan sejak Ayah pergi. Bukan pergi ke kantor, bukan pergi untuk bisnis seperti biasanya. Kali ini... untuk selamanya.

Aku masih inget hari itu. Hari Minggu pagi, cuaca cerah, semua normal. Tapi sekarang ruang keluarga ini terasa seperti museum—penuh dengan kenangan yang sakit untuk disentuh.

Ibu duduk di kursi favoritnya, matanya hilang entah kemana. Kakakku di rumah orang tua nenek. Dan aku... aku duduk sendirian, mencoba memahami apa yang harus aku lakukan sekarang.

Arahnya kemana? Tanya yang terus berputar di kepala aku.`,
        scene_description: 'Ruang tamu yang gelap dengan cahaya hujan melalui jendela',
        choices: [
            { id: 1, text: 'Keluar rumah dan jalan di hujan untuk menenangkan diri', nextScene: 'bab1_walk_rain' },
            { id: 2, text: 'Tetap di rumah dan coba bicarakan dengan Ibu', nextScene: 'bab1_talk_mom' },
            { id: 3, text: 'Buka laptop dan coba mengalihkan pikiran dengan game', nextScene: 'bab1_distraction' }
        ]
    },

    'bab1_walk_rain': {
        chapter: 1,
        scene: 'Jalan di sekitar perumahan, gelap, hujan deras',
        narration: `Aku keluar rumah tanpa memberitahu siapa-siapa. Hujan menyerang tubuhku seketika, tapi aku tidak peduli. Entah kenapa, rasanya tubuh perlu menyerap sesuatu yang dingin dan nyata.

Kaki kami berjalan membawa aku ke taman kecil yang biasa Ayah dan aku datangi. Tempat itu sepi. Tidak ada siapa-siapa—hanya aku dan kesepian.

Aku duduk di bangku yang sudah basah, membiarkan hujan membasahi wajahku. Terasa seperti air mata dunia untuk aku.

Tiba-tiba, ada suara.`,
        scene_description: 'Taman malam hari dengan hujan deras',
        backgroundImage: 'images/download (2).jpg',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        characters: [
            { name: 'Nenek Tetangga', description: 'Seorang nenek tua yang melewati taman sambil memegang payung' }
        ],
        dialog: {
            character: 'Nenek Tetangga',
            text: '"Anak muda, kenapa duduk di sini? Malam begini, hujan begini? Ibumu pasti khawatir..." Dia membuka payungnya untukku.'
        },
        choices: [
            { id: 1, text: 'Ceritakan tentang Ayah yang pergi', nextScene: 'bab2_confess_nenek' },
            { id: 2, text: 'Terima payungnya tapi tidak mau cerita', nextScene: 'bab2_silent' },
            { id: 3, text: 'Berterima kasih tapi lebih suka sendiri', nextScene: 'bab2_refuse_help' }
        ]
    },

    'bab1_talk_mom': {
        chapter: 1,
        scene: 'Ruang tamu, terang sedikit dari cahaya lampu remang',
        narration: `Aku mendekat ke Ibu. Dia tidak bergerak, matanya masih hilang.

"Bu..." suaraku lemah.

Ibu baru menoleh setelah beberapa detik. Matanya merah. Pasti sudah menangis sebelum aku lihat.

"Nak, ada apa?" Dia mencoba tersenyum tapi gagal. Senyum itu lebih terlihat seperti kerutan di wajahnya.

Aku tidak tahu harus mulai dari mana. Pertanyaan besar di kepalaku—"Arahnya kemana sekarang, Bu?"—terasa terlalu berat untuk diucapkan.`,
        scene_description: 'Ruang tamu dengan cahaya remang, Ibu duduk di kursi',
        characters: [
            { name: 'Ibu', description: 'Ibu yang sedih dan kehilangan' }
        ],
        dialog: {
            character: 'Ibu',
            text: '"Ibu tahu, Nak... Ibu juga tidak tahu. Sekarang kita harus mencari jalannya bersama. Tapi Ibu butuh kamu kuat untuk kami..."'
        },
        choices: [
            { id: 1, text: 'Peluk Ibu dan menangis', nextScene: 'bab2_emotional_break' },
            { id: 2, text: 'Bilang akan membantu keluarga dan bertanggung jawab', nextScene: 'bab2_responsibility' },
            { id: 3, text: 'Berkata marah bahwa Ayah meninggalkan kami', nextScene: 'bab2_anger' }
        ]
    },

    'bab1_distraction': {
        chapter: 1,
        scene: 'Kamarku, cahaya biru dari layar laptop',
        narration: `Aku naik ke kamar dan membuka laptop. Game favorit aku ada di sana—dungeon lama yang belum aku selesaikan. Mungkin bisa mengalihkan pikiran.

Tapi saat aku main, semua terasa hampa. Karakter aku mati berkali-kali. Quest tidak bermakna. Musik game terdengar seperti melodi sedih untuk aku.

Aku coba fokus, coba mengabaikan kenyataan. Tapi layar komputer malah jadi cermin—mencerminkan ketakutan dan kebingungan dalam mataku sendiri.

Ponselku berdering. Pesan dari teman sekolah, Raka.`,
        scene_description: 'Kamar gelap dengan cahaya biru laptop',
        characters: [
            { name: 'Raka (teman sekolah)', description: 'Teman baik yang tidak tahu situasi aku' }
        ],
        dialog: {
            character: 'Raka (SMS)',
            text: '"Yo, mau main bareng nanti? Atau kamu sibuk?" Pesan itu terasa aneh. Dia tidak tahu, tidak mungkin tahu.'
        },
        choices: [
            { id: 1, text: 'Balas bahwa akan cerita sesuatu penting', nextScene: 'bab2_confess_raka' },
            { id: 2, text: 'Bilang sedang sibuk dan minta waktu', nextScene: 'bab2_distance_raka' },
            { id: 3, text: 'Coba pura-pura normal dan ajak dia main', nextScene: 'bab2_escape_gaming' }
        ]
    },

    // BAB 2: PILIHAN & PENGARUH LINGKUNGAN
    'bab2_confess_nenek': {
        chapter: 2,
        scene: 'Rumah Nenek Tetangga yang hangat',
        narration: `Nenek membawaku ke rumahnya—rumah tua dengan bau kayu lama dan teh herbal. Dia memberiku selimut hangat dan menyiapkan minuman panas.

"Cerita, Nak. Siapa yang sakit?" tanya Nenek sambil duduk di sebelahku.

Aku ceritakan semuanya. Tentang Ayah. Tentang penyakit jantungnya yang sudah lama tapi kami kira bisa tertangani. Tentang pagi yang datang terlalu cepat dengan berita terburuk.

Nenek mendengarkan tanpa memotong. Tangannya yang keriput memegang tanganku.

"Nak, kehilangan itu berat. Tapi itu bukan akhir dari ceritamu. Ini awal dari cerita baru—cerita untukmu, bukan salinan cerita Ayahmu."

Kata-kata itu... entah kenapa, terasa seperti cahaya kecil di kegelapan.`,
        scene_description: 'Rumah tradisional yang hangat dengan cahaya lembut',
        characters: [
            { name: 'Nenek Tetangga', description: 'Nenek bijak yang pernah kehilangan orang tersayang' }
        ],
        dialog: {
            character: 'Nenek',
            text: '"Kamu berhasil datang ke sini, menunjukkan keberanianmu. Itu sudah langkah pertama untuk mencari arah."'
        },
        choices: [
            { id: 1, text: 'Minta Nenek untuk membantu aku menghadapi masa depan', nextScene: 'bab3_nenek_guide' },
            { id: 2, text: 'Berterima kasih tapi tetap merasa kosong', nextScene: 'bab3_doubt_begins' },
            { id: 3, text: 'Bertanya apakah Ayah pernah bilang sesuatu tentang arah hidupku', nextScene: 'bab3_ayah_wisdom' }
        ]
    },

    'bab2_silent': {
        chapter: 2,
        scene: 'Jalan rumah dalam hujan',
        narration: `Aku terima payungnya tapi tidak bicara banyak. Kami berjalan dalam diam—hanya suara hujan yang berbicara.

Nenek tidak memaksa aku berbicara. Dia hanya berjalan di sebelahku, memberi tempat untuk kesedihan aku. Entah kenapa, diam itu lebih membantu daripada ribuan kata.

Saat sampai di rumah, Nenek bilang: "Jika kamu perlu, aku selalu di sebelah. Tidak perlu cerita banyak. Hanya... jangan sendiri."

Kata-kata sederhana itu terasa penting. Dia mengerti tanpa perlu aku jelaskan.

Esok harinya, sekolah dimulai lagi. Dunia lanjut berputar, seolah aku tidak pernah berhenti bergerak.`,
        scene_description: 'Jalan malam dengan lampu jalan yang redup',
        choices: [
            { id: 1, text: 'Kembali ke sekolah dan coba normal-normal saja', nextScene: 'bab3_school_mask' },
            { id: 2, text: 'Meminta izin tidak masuk sekolah dulu', nextScene: 'bab3_skip_school' },
            { id: 3, text: 'Pergi ke sekolah dengan beban pikiran yang berat', nextScene: 'bab3_school_struggle' }
        ]
    },

    'bab2_refuse_help': {
        chapter: 2,
        scene: 'Hujan yang lebih deras, jalan yang lebih sepi',
        narration: `"Terima kasih, Nenek. Tapi aku... aku lebih suka sendiri dulu," kataku sambil pulang.

Nenek mengangguk dengan pandangan yang sedih. "Itu okayyy. Tapi ingat, sendiri itu tidak sama dengan sepi."

Aku pulang dan terus diam. Minggu berikutnya adalah mimpi buruk—tidak ada yang mengerti, tidak ada yang bisa menjelaskan kenapa dunia masih berjalan sementara duniaku berhenti.

Teman-teman sekolah mulai aneh padaku. Ada yang terlalu kasihan, ada yang menjauh karena tidak tahu harus bilang apa. Aku merasa seperti alien yang tersesat di planet yang sudah aku kenal.

Pada akhir minggu, Ibu menemukanku di kamar, berkat sampai saat tidur.`,
        scene_description: 'Kamar gelap dengan jendela yang hujan',
        characters: [
            { name: 'Ibu', description: 'Ibu yang khawatir' }
        ],
        dialog: {
            character: 'Ibu',
            text: '"Nak, Ibu khawatir. Kamu tidak makan, tidak keluar... Ini tidak sehat, Nak."'
        },
        choices: [
            { id: 1, text: 'Bercerita tentang kesulitanmu kepada Ibu', nextScene: 'bab3_confess_mom' },
            { id: 2, text: 'Berkata akan baik-baik saja dan bersikap "kuat"', nextScene: 'bab3_fake_strength' },
            { id: 3, text: 'Ledakan emosi dan berkata Ayah tidak seharusnya meninggalkan', nextScene: 'bab3_explosion' }
        ]
    },

    'bab2_emotional_break': {
        chapter: 2,
        scene: 'Ruang tamu, tangisan yang terlepas',
        narration: `Aku peluk Ibu dan aku menangis. Bukan air mata yang indah atau dramatis—ini tangisan yang berasal dari tempat paling dalam, tempat di mana nyeri disimpan.

Ibu juga menangis. Kami berpelukan di tengah ruang keluarga yang gelap, dua orang yang kehilangan satu orang yang sama.

Untuk pertama kalinya sejak Ayah pergi, aku tidak merasa sendirian.

Malam itu, kami duduk bersama dan berbicara tentang Ayah. Tentang memori indah. Tentang hal-hal kecil yang akan aku ingat selamanya.

"Ayah akan bangga dengan perjalananmu, Nak," kata Ibu. "Bahkan jika dia tidak di sini untuk melihatnya."

Perkataan itu terasa seperti tanggung jawab dan janji sekaligus.`,
        scene_description: 'Ruang tamu, cahaya lembut dari lampu ruang keluarga',
        choices: [
            { id: 1, text: 'Mulai merencanakan masa depan dengan Ibu', nextScene: 'bab3_planning_future' },
            { id: 2, text: 'Berjanji untuk kuat tapi tetap takut di dalam', nextScene: 'bab3_promise_fear' },
            { id: 3, text: 'Memutuskan untuk mencari jalan sendiri sebagai tribute ke Ayah', nextScene: 'bab3_tribute' }
        ]
    },

    'bab2_responsibility': {
        chapter: 2,
        scene: 'Ruang tamu, cahaya redup',
        narration: `"Aku akan membantu, Bu. Aku akan bertanggung jawab," kataku dengan determinasi.

Ibu tersenyum lemah. "Syukurlah, Nak. Tapi... tanggung jawab tidak berarti kamu harus kuat sendiri. Tanggung jawab juga berarti terbuka untuk bantuan."

Minggu berikutnya, aku mulai membantu—mengurus rumah, membantu Ibu dengan urusan finansial, merawat Kakak. Aku ada di sini untuk keluarga.

Tapi lambat laun, tanggung jawab itu jadi beban. Aku merasa tidak bisa istirahat. Setiap menit aku khawatir ada yang terlewat, ada yang tidak sempurna.

Teman-temanku mulai bertanya kenapa aku jarang keluar, kenapa nilai sekolah aku turun. Mereka tidak mengerti bahwa duniaku sudah berubah.

Pada suatu hari, guru BK memanggilku.`,
        scene_description: 'Ruang tamu dengan barang-barang keluarga tersebar',
        characters: [
            { name: 'Guru BK', description: 'Guru yang peduli' }
        ],
        dialog: {
            character: 'Guru BK',
            text: '"Aku lihat perubahan padamu. Ada yang tidak aman? Aku ingin membantu."'
        },
        choices: [
            { id: 1, text: 'Cerita semuanya kepada Guru BK', nextScene: 'bab3_seek_help' },
            { id: 2, text: 'Bilang semuanya baik-baik saja', nextScene: 'bab3_fake_okay' },
            { id: 3, text: 'Cerita setengah-setengah dan menanyakan bantuan universal', nextScene: 'bab3_partial_truth' }
        ]
    },

    'bab2_anger': {
        chapter: 2,
        scene: 'Ruang tamu, suasana tegang',
        narration: `"Kenapa, Bu?! Kenapa Ayah meninggalkan kita sendirian?! Bagaimana kita bisa terus hidup? Bagaimana aku bisa menentukan arah tanpa dia?!"

Kata-kata itu keluar seperti serangan yang tidak terkontrol. Ibu mundur, terkejut.

Aku tahu itu tidak adil. Ibu juga kehilangan seseorang. Tapi marah itu lebih mudah daripada sedih. Marah membuat aku merasa hidup, walau itu marah yang salah sasaran.

Aku berlari ke kamar dan mengunci pintu. Tidak bisa lihat Ibu menangis karena kata-kata kasar aku.

Malam itu, Kakak datang. Dia duduk di depan pintu kamarku.

"Kamu tahu apa yang aku rasa?" suara Kakak dari luar pintu. "Sama seperti kamu. Tapi aku lebih tua, aku harus mulai menerima."

Kakak tidak memaksa aku keluar. Dia hanya duduk di sana, menemani kegelapan aku dengan kegelapannya sendiri.`,
        scene_description: 'Kamar gelap dengan pintu tertutup',
        characters: [
            { name: 'Kakak', description: 'Kakak yang juga berduka namun lebih dewasa' }
        ],
        dialog: {
            character: 'Kakak (dari luar pintu)',
            text: '"Aku juga ingin mengamuk, tapi aku sudah terlalu lelah. Mungkin kita bisa lelah bersama?"'
        },
        choices: [
            { id: 1, text: 'Buka pintu dan peluk Kakak', nextScene: 'bab3_sibling_bond' },
            { id: 2, text: 'Tetap di dalam tapi mendengarkan Kakak', nextScene: 'bab3_listen_kakak' },
            { id: 3, text: 'Pergi keluar rumah dan jalan-jalan tanpa arah', nextScene: 'bab3_lost_walk' }
        ]
    },

    'bab2_confess_raka': {
        chapter: 2,
        scene: 'Chat dengan Raka',
        narration: `Aku ketik pesan panjang untuk Raka. Tentang Ayah. Tentang perasaanku yang kosong. Tentang ketakutan bahwa dunia sudah tidak sama lagi.

Beberapa menit kemudian, Raka telepon. "Gue datang, ya?" Dia tidak tanya lagi.

Raka tiba dalam 30 menit. Dia tidak bilang banyak, hanya duduk di sebelahku dan mendengarkan aku cerita. Tentang Ayah, tentang Ibu, tentang ketakutan yang terlalu besar untuk didefinisikan.

"Lu enggak sendirian, teman," kata Raka pada akhir malam. "Gue di sini. Kapanpun lu butuh."

Itu sederhana. Tapi itu berarti segalanya.

Minggu berikutnya, Raka ajak aku jalan, bermain, melakukan hal-hal normal. Dia tidak paksakan aku untuk kuat, tapi dia paksakan aku untuk hidup.

Suatu hari, Raka bilang: "Lu pernah pikir, apa Ayah lu mau lu lakukan sekarang?"`,
        scene_description: 'Kamarku dengan Raka duduk di tepi kasur',
        characters: [
            { name: 'Raka', description: 'Sahabat setia' }
        ],
        dialog: {
            character: 'Raka',
            text: '"Gue enggak tahu Ayah lu pribadi, tapi dari cerita lu, dia kayak orang yang peduli. Jadi mungkin... yang Ayah pengen adalah lu jadi versi terbaik dari lu sendiri?"'
        },
        choices: [
            { id: 1, text: 'Mulai berpikir tentang impian dan tujuan hidup sendiri', nextScene: 'bab3_self_discovery' },
            { id: 2, text: 'Merasa tertekan untuk menjadi "versi terbaik"', nextScene: 'bab3_pressure' },
            { id: 3, text: 'Berkat kepada Raka dan mulai menjalani hidup lebih normal', nextScene: 'bab3_recovery_raka' }
        ]
    },

    'bab2_distance_raka': {
        chapter: 2,
        scene: 'Chat dengan Raka dilanjutkan',
        narration: `Aku bilang padanya bahwa aku sibuk dan butuh waktu. Raka tidak tanya lagi. Tapi aku tahu dia mengerti sesuatu yang tidak biasa.

Hari-hari berlalu. Raka terus mengirim pesan, tapi aku tidak selalu balas. Aku merasa seperti aku akan meninggali dia dengan kesedihanku.

Sekolah jadi tempat yang aneh. Teman-teman mulai terasa seperti orang asing. Mereka tertawa dan bersenang-senang, sementara aku terasa seperti sedang di film berbeda.

Seminggu kemudian, Raka ambil inisiatif. Dia datang ke rumahku tanpa pemberitahuan.

Aku buka pintu dan terkejut melihatnya.

"Gue tahu lu bilang sibuk," kata Raka, "tapi gue enggak peduli. Gue khawatir sama lu. Kita perlu bicara, ya?"

Dalam diri aku, aku merasa lega dia tidak meninggalkan aku.`,
        scene_description: 'Pintu rumah, Raka datang mengejutkan',
        characters: [
            { name: 'Raka', description: 'Sahabat yang tidak menyerah' }
        ],
        dialog: {
            character: 'Raka',
            text: '"Gue tahu lu enggak mau direpotkan. Tapi lu itu bukan beban, teman. Lu itu penting."'
        },
        choices: [
            { id: 1, text: 'Terima Raka dan cerita semuanya', nextScene: 'bab3_accept_raka' },
            { id: 2, text: 'Merasa tersentuh tapi tetap berjarak', nextScene: 'bab3_grateful_distance' },
            { id: 3, text: 'Ajak Raka ke dalam dan duduk bersama dalam diam', nextScene: 'bab3_silent_support' }
        ]
    },

    'bab2_escape_gaming': {
        chapter: 2,
        scene: 'Gaming session dengan Raka',
        narration: `Aku bilang ke Raka bahwa aku mau main. Kami bertemu online di game favorit kami.

Untuk beberapa jam, aku bisa lupa. Karakterku maju, quest selesai, dan ada yang terasa seperti pencapaian nyata. Di dalam game, ada kontrol. Ada logika. Ada ending yang jelas.

Tapi saat kami offline, kekosongan itu kembali lagi.

Raka tanya: "Lo oke? Lo main tapi kayak sedang di mana gitu."

Aku tidak tahu harus jawab apa. "Yeah, semua fine. Cuma tired," aku berbohong.

Raka tidak percaya, tapi dia tidak memaksa. "Okay. Tapi lu tahu kan, kalau lu butuh cerita sesuatu, gue di sini?"

Hari-hari berlalu dan aku terus escape melalui game. Tapi lambat laun aku menyadari—game tidak bisa menggantikan kehidupan nyata. Game bisa membius, tapi tidak bisa menyembuhkan.

Pada suatu malam, Raka offline dan tidak ada yang bisa aku lakukan. Aku hanya duduk dengan pemikiranku sendiri.

Itu adalah malam yang paling berat.`,
        scene_description: 'Desktop komputer dengan game yang sedang loading',
        choices: [
            { id: 1, text: 'Akhirnya cerita kepada Raka tentang semuanya', nextScene: 'bab3_truth_to_raka' },
            { id: 2, text: 'Coba cari bantuan profesional atau konselor', nextScene: 'bab3_seek_professional' },
            { id: 3, text: 'Tidak tahu lagi harus berbuat apa, merasa kehilangan', nextScene: 'bab3_lowest_point' }
        ]
    },

    // BAB 3: TITIK TERENDAH & BANGKIT
    'bab3_nenek_guide': {
        chapter: 3,
        scene: 'Rumah Nenek, siang yang cerah',
        narration: `Nenek menjadi guide untuk aku. Setiap hari Sabtu, aku datang ke rumahnya. Kami tidak selalu berbicara tentang sedih. Kadang kami hanya duduk di beranda, melihat burung-burung, dan Nenek cerita tentang hidupnya.

"Aku juga kehilangan suami muda," kata Nenek suatu hari. "Aku pikir hidupku akan selalu gelap. Tapi ternyata, cahaya datang dari tempat yang tidak aku ekspektasikan."

Aku tanya: "Dari mana cahayanya, Nek?"

"Dari hal-hal kecil. Dari orang-orang yang aku bantu. Dari melihat matahari terbit. Dari menyadari bahwa aku masih bisa memilih untuk hidup, bukan hanya sekadar bertahan."

Kata-kata itu menyentuh sesuatu dalam diriku. Mungkin itu caranya—bukan melupakan Ayah, tapi belajar untuk hidup dengan ketidakhadirannya.

Bulan berikutnya, aku mulai membantu Nenek di rumah. Menanam bunga, merawat taman. Dan entah kenapa, menananam bunga membuat aku merasa seperti aku bisa mengontrol sesuatu.

Nenek bilang: "Kamu mulai menemukan arahmu, Nak. Lihat? Kamu sudah memilih untuk berkembang."

Aku baru menyadari—mungkin arah itu tidak ditemukan di depan mata. Arah itu dibangun, langkah demi langkah.`,
        scene_description: 'Taman belakang rumah Nenek yang penuh bunga',
        choices: [
            { id: 1, text: 'Lanjutkan perjalanan mencari arah dengan semangat baru', nextScene: 'bab4_new_beginning' },
            { id: 2, text: 'Mulai berpikir tentang masa depan dan pilihan karir', nextScene: 'bab4_future_planning' },
            { id: 3, text: 'Ingin berbagi pembelajaran ini dengan keluarga', nextScene: 'bab4_share_family' }
        ]
    },

    'bab3_doubt_begins': {
        chapter: 3,
        scene: 'Rumah Nenek, cahaya yang mulai pudar',
        narration: `Kata-kata Nenek terasa indah, tapi aku tidak bisa mempercayainya sepenuhnya. Kesedihan itu tidak hilang dengan mudah. Dia hanya bersembunyi untuk sesaat, lalu datang kembali dengan lebih kuat.

Minggu berikutnya, aku kembali ke rutinitas normal. Sekolah, rumah, makan, tidur. Tapi setiap aktivitas terasa seperti sandiwara.

Teman-temanku tidak tahu kenapa aku selalu terlihat jauh. Ada yang bertanya, ada yang menjauh. Aku mulai merasa seperti orang yang tidak cocok di dunia ini.

Pada malam hari, aku berbaring di kasur dan membayangkan—bagaimana jika Ayah tidak pergi? Bagaimana jika kehidupan tetap seperti sebelumnya?

Imajinasi itu berbahaya. Itu membuat aku semakin tenggelam.

Aku mulai menghindari Nenek karena merasa seperti aku mengecewakan dengan keraguanku.`,
        scene_description: 'Kamar gelap dengan cahaya bulan melalui jendela',
        choices: [
            { id: 1, text: 'Cerita kepada seseorang tentang kegelapan yang aku rasakan', nextScene: 'bab4_reach_out' },
            { id: 2, text: 'Terus menyimpan kesedihan dalam diri sendiri', nextScene: 'bab4_descent' },
            { id: 3, text: 'Mencari solusi melalui catatan atau jurnal pribadi', nextScene: 'bab4_journal' }
        ]
    },

    'bab3_ayah_wisdom': {
        chapter: 3,
        scene: 'Rumah Nenek, berbagi cerita',
        narration: `"Apakah Ayah pernah bilang sesuatu?" tanyaku kepada Nenek.

Nenek tertawa kecil. "Ayahmu itu sering datang ke sini, kamu tahu. Dia cerita tentang masa depanmu, tentang mimpi-mimpi dia untuk kamu."

"Apa?" mataku membelalak.

"Dia bilang, 'Aku tidak ingin anak aku jadi spekulan kehidupanku. Aku ingin dia tahu bahwa kehidupannya adalah miliknya, dan dia bebas untuk membuat pilihan sendiri.' Dia sangat membanggakan kamu, bahkan untuk hal-hal kecil sekalipun."

Mendengar itu membuat hatiku terasa berat tapi juga lega. Ayah tidak meninggalkan aku tanpa pesan. Pesan itu sederhana tapi kuat.

"Jadi, arah hidupmu bukan tentang melanjutkan jalur Ayah. Ini tentang menemukan jalur Anda sendiri," Nenek melanjutkan.

Untuk pertama kalinya, aku mengerti bahwa mencari arah bukan berarti takut salah. Itu berarti berani memilih.

Aku mulai membuat daftar hal-hal yang aku ingin coba, impian yang pernah aku tunda.`,
        scene_description: 'Ruang duduk Nenek dengan foto keluarga di dinding',
        choices: [
            { id: 1, text: 'Mulai mengejar satu impian dari daftar tersebut', nextScene: 'bab4_chase_dream' },
            { id: 2, text: 'Cerita kepada Ibu tentang filosofi Ayah', nextScene: 'bab4_share_wisdom' },
            { id: 3, text: 'Merasa terbeban karena Ayah memiliki ekspektasi', nextScene: 'bab4_burden_expectation' }
        ]
    },

    'bab3_confess_mom': {
        chapter: 3,
        scene: 'Ruang tamu, malam yang tenang',
        narration: `Aku membuka pintu kamar dan mengajak Ibu bicara.

"Bu, aku enggak sanggup. Aku merasa sendirian, tapi juga enggak bisa bicara dengan orang lain. Aku merasa seperti aku harusnya kuat, tapi aku enggak tahu kenapa aku sangat lemah," aku cerita sambil menangis.

Ibu mendengarkan tanpa memotong. Dia duduk di sebelahku dan memegang tangan aku.

"Nak, kuat itu bukan tidak boleh menangis. Kuat itu mampu bercerita ketika kamu lemah," Ibu berkata dengan lembut.

Kami berbicara lama tentang perasaan, tentang ketakutan, tentang masa depan yang tidak pasti. Untuk pertama kalinya, Ibu tidak mencoba untuk "menyembuhkan" kesedihanku. Dia hanya ada.

"Ibu juga tidak tahu arahnya sekarang, Nak. Tapi kita akan menemukan bersama," kata Ibu.

Setelah malam itu, sesuatu berubah. Komunikasi dengan Ibu menjadi lebih terbuka. Kami tidak lagi sendiri dalam kesedihan kami.`,
        scene_description: 'Ruang tamu dengan cahaya hangat',
        choices: [
            { id: 1, text: 'Memulai sesi konseling bersama Ibu', nextScene: 'bab4_family_counseling' },
            { id: 2, text: 'Menciptakan ritual bersama keluarga untuk mengingat Ayah dengan indah', nextScene: 'bab4_family_ritual' },
            { id: 3, text: 'Mulai melakukan aktivitas positif bersama Ibu', nextScene: 'bab4_bonding' }
        ]
    },

    'bab3_fake_strength': {
        chapter: 3,
        scene: 'Ruang makan, pagi yang rutin',
        narration: `"Aku baik-baik saja, Bu. Aku akan kuat untuk kita semua," kataku dengan penuh keyakinan yang palsu.

Ibu tersenyum tapi matanya tetap sedih. Dia tahu aku berbohong, tapi dia membiarkan aku.

Aku kembali ke rutinitas—sekolah, membantu di rumah, tidur. Tapi aku seperti robot. Aku ada tapi tidak benar-benar hidup.

Teman-temanku mulai menjauh. Mereka bertanya hanya beberapa kali, lalu berhenti. Aku menjadi orang yang mereka lihat di gang sekolah tapi tidak benar-benar kenal.

Minggu berlalu. Bulan berlalu. Aku tetap berpura-pura, dan semakin lama aku berpura-pura, semakin sulit untuk kembali ke keadaan nyata.

Suatu hari, saat aku sedang makan sendirian, aku menemukan jurnal Ayah di lemari dapur. Aku tidak tahu itu ada di sana sebelumnya.

Dengan tangan yang goyah, aku buka halamannya.`,
        scene_description: 'Dapur dengan cahaya pagi yang masuk melalui jendela',
        characters: [
            { name: 'Ayah (melalui jurnal)', description: 'Pesan dari Ayah melalui tulisannya' }
        ],
        dialog: {
            character: 'Tulisan Ayah di Jurnal',
            text: '"Jika kamu membaca ini, berarti aku sudah pergi. Aku ingin kamu tahu—yang paling aku takutkan bukan kematian, tapi kamu berpura-pura baik-baik saja. Hiduplah, Nak. Dengan semua emosi, dengan semua kelemahan. Itu adalah kehidupan sejati."'
        },
        choices: [
            { id: 1, text: 'Percakapan dengan Ibu tentang jurnal Ayah', nextScene: 'bab4_journal_conversation' },
            { id: 2, text: 'Membaca jurnal Ayah sepenuhnya dan mencari petunjuk', nextScene: 'bab4_ayah_guidance' },
            { id: 3, text: 'Merasa terbeban karena ekspektasi Ayah', nextScene: 'bab4_guilt' }
        ]
    },

    'bab3_explosion': {
        chapter: 3,
        scene: 'Kamar, emosi yang meledak',
        narration: `"AYAH TIDAK SEHARUSNYA MENINGGALKAN KITA! BAGAIMANA CARANYA KITA TERUS HIDUP TANPA DIA?!"

Kata-kata itu keluar seperti ledakan. Ibu mundur, terkejut. Kakak mendengar dari kamar sebelah dan datang ke pintu.

Aku melempar barang-barang, berteriak sampai suara aku hilang. Semua marah yang aku tahan selama berbulan-bulan akhirnya keluar.

Tapi setelah itu, ada kesunyian. Kesunyian yang lebih sakit daripada ledakan.

Ibu meninggalkan aku sendiri di kamar. Kakak datang berkali-kali tapi aku tidak membuka pintu.

Pada malam itu, aku menyadari—marah itu hanya menutupi rasa takut. Takut yang sesungguhnya adalah takut kehilangan kontrol, takut tidak bisa melanjutkan, takut sendirian.

Pagi berikutnya, aku keluar dari kamar. Ibu sedang membuat sarapan. Dia tidak bilang apa-apa tentang ledakan semalam. Dia hanya bilang: "Sarapan sudah siap."

Tapi dalam geturan itu ada maafnya juga.`,
        scene_description: 'Dapur pagi yang sunyi setelah ledakan',
        characters: [
            { name: 'Ibu', description: 'Ibu yang memahami' }
        ],
        choices: [
            { id: 1, text: 'Minta maaf kepada Ibu dan Kakak', nextScene: 'bab4_apology' },
            { id: 2, text: 'Mulai membuka diri dan berbicara tentang emosi', nextScene: 'bab4_open_up' },
            { id: 3, text: 'Mencari bantuan profesional untuk mengelola emosi', nextScene: 'bab4_professional_help' }
        ]
    },

    'bab3_sibling_bond': {
        chapter: 3,
        scene: 'Kamar gelap, pelukan yang penting',
        narration: `Aku buka pintu dan Kakak langsung peluk aku. Tidak ada kata-kata, hanya dua orang yang merasa sesuatu yang sama.

Kami duduk di lantai kamarku, berpegangan tangan dalam kegelapan.

"Gue juga ingin marah," bisik Kakak. "Tapi gue udah kehabisan energi. Sekarang gue cuma ingin... gue enggak tahu. Gue ingin ada orang yang mengerti."

"Aku mengerti," kataku.

"Aku tahu," kata Kakak.

Mereka hanya itu yang dibicarakan. Tapi itu cukup.

Setelah itu, hubungan kami berubah. Kakak bukan lagi hanya kakak yang lebih tua dan jauh. Kakak menjadi teman dalam kesedihan ini.

Kakak mulai ajak aku jalan, mengajak aku berbicara tentang kekhawatiran, bahkan tertawa bersama (meskipun tawanya terasa aneh pada awalnya).

"Kita bisa berhasil," kata Kakak suatu hari. "Bukan karena kita kuat. Tapi karena kita punya satu sama lain."

Dan untuk pertama kalinya, aku percaya bahwa aku tidak sendirian.`,
        scene_description: 'Kamar gelap dengan Kakak dan aku berdekatan',
        choices: [
            { id: 1, text: 'Mulai berbagi rencana masa depan dengan Kakak', nextScene: 'bab4_future_talk' },
            { id: 2, text: 'Mengajak keluarga untuk sesi terbuka dan jujur', nextScene: 'bab4_family_talk' },
            { id: 3, text: 'Fokus pada pencegahan agar keluarga tidak runtuh', nextScene: 'bab4_family_stability' }
        ]
    },

    'bab3_listen_kakak': {
        chapter: 3,
        scene: 'Kamar gelap dengan Kakak di luar pintu',
        narration: `Aku tidak buka pintu, tapi aku mendengarkan. Kakak berbicara tentang kehilangan Ayah, tentang rasa bersalah karena Kakak harus tumbuh dewasa lebih cepat, tentang ketakutan akan masa depan.

Mendengarkan Kakak berbicara membuatku menyadari—aku tidak sendirian. Kakak juga merasa sama.

Kakak terus bicara sampai suaranya hilang. "Gue akan di sini, ya? Kapanpun lu butuh."

Setelah Kakak pergi, aku membuka pintu. Kakak sudah tidur di sofa di luar kamar aku.

Aku lihat Kakak—orang yang selalu aku kira lebih kuat—sekarang terlihat rapuh seperti aku.

Itu membuat aku ingin melindungi Kakak, dan itu membuat aku ingin lebih kuat. Bukan karena paksaan, tapi karena cinta.

Malam berikutnya, aku keluar kamar dan duduk di sebelah Kakak.

"Gue juga dengar lu, tadi malam," kataku. "Gue juga takut. Tapi kita bisa takut bersama, ya?"

Kakak tersenyum lemah. "Yeah, we can."`,
        scene_description: 'Sofa di luar kamar dengan Kakak tertidur',
        choices: [
            { id: 1, text: 'Mulai rutin mengobrol dengan Kakak tentang segala hal', nextScene: 'bab4_kakak_support' },
            { id: 2, text: 'Mengajak Kakak untuk mencari bantuan profesional bersama', nextScene: 'bab4_together_counseling' },
            { id: 3, text: 'Membuat rencana untuk membantu Ibu bersama-sama', nextScene: 'bab4_teamwork' }
        ]
    },

    'bab3_lost_walk': {
        chapter: 3,
        scene: 'Jalanan malam yang sepi',
        narration: `Aku pergi keluar rumah tanpa tahu kemana. Kaki membawa aku ke tempat-tempat yang biasa Ayah dan aku kunjungi.

Taman tempat kami bermain ketika aku kecil. Kedai makanan favorit Ayah. Toko buku lama di ujung jalan.

Setiap tempat adalah pengingat bahwa Ayah sudah tidak ada.

Aku berjalan dan berjalan sampai kaki terasa sakit. Pada suatu momen, aku duduk di tepi jalan dan menangis—bukan karena sedih saja, tapi karena merasa kalah.

Seorang polisi mendekat dan tanya apakah aku baik-baik saja. Aku tidak tahu harus jawab apa. "Tidak," aku cukup katakan.

Polisi membawaku ke kantor polisi kecil dan memberiku air hangat. Dia tanya tentang keluargaku, dan aku cerita semuanya.

Polisi itu memanggil Ibu. Ibu datang dengan wajah khawatir yang aku tidak pernah lihat sebelumnya.

"Nak!" dia berlari dan peluk aku sambil menangis.

"Maaf, Bu," aku berbisik.

"Tidak apa-apa. Tapi kita perlu bicara dengan dokter, ya? Ibu khawatir."

Untuk pertama kalinya, Ibu menyarankan untuk aku bertemu dengan psikolog.`,
        scene_description: 'Tepi jalan malam yang sepi dengan cahaya jalan yang redup',
        characters: [
            { name: 'Polisi', description: 'Polisi yang peduli' }
        ],
        dialog: {
            character: 'Polisi',
            text: '"Nak, ada orang-orang yang peduli. Keluargamu peduli. Tapi kamu perlu bantuan. Tidak ada yang salah dengan itu."'
        },
        choices: [
            { id: 1, text: 'Setuju untuk bertemu dengan psikolog', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Menolak awalnya tapi akhirnya menerima', nextScene: 'bab4_reluctant_therapy' },
            { id: 3, text: 'Menyadari Ibu juga membutuhkan bantuan', nextScene: 'bab4_family_crisis' }
        ]
    },

    'bab3_self_discovery': {
        chapter: 3,
        scene: 'Kamarku dengan Raka yang sedang berbicara',
        narration: `Kata-kata Raka membuat aku berpikir dalam-dalam. "Apa yang aku inginkan? Bukan sebagai pengganti Ayah, tapi sebagai diriku sendiri?"

Pertanyaan itu sederhana tapi mengubah segalanya.

Aku mulai menulis daftar hal-hal yang aku suka, impian yang pernah aku tunda karena merasa tidak cukup bagus.

Aku suka menulis. Aku suka seni. Aku suka membantu orang. Aku tidak tahu harus menggabungkan itu menjadi apa, tapi itu dimulai dari sini.

Raka mendukung setiap ide aku. Saat aku ragu, dia ingatkan: "Hey, Ayah lu pasti akan bangga lihat lu explore."

Lambat laun, aku mulai mengambil kelas seni. Aku ikut klub menulis di sekolah. Aku memulai blog tentang perjalananku menghadapi kehilangan.

Dan orang mulai membaca tulisanku. Mereka cerita bagaimana tulisanku membantu mereka. Itu membuat aku merasa... penting. Bukan karena aku menggantikan Ayah, tapi karena aku menjadi diriku sendiri.

Untuk pertama kalinya, arah itu tidak terasa hampa. Arah itu terasa nyata.`,
        scene_description: 'Kamarku dengan daftar impian dan seni di dinding',
        choices: [
            { id: 1, text: 'Melanjutkan perjalanan seni dan menulis dengan serius', nextScene: 'bab5_passion_pursuit' },
            { id: 2, text: 'Berbagi caraku menemukan arah dengan orang lain', nextScene: 'bab5_mentoring' },
            { id: 3, text: 'Bertanya kepada Nenek tentang masa depan yang lebih jelas', nextScene: 'bab5_future_vision' }
        ]
    },

    'bab3_pressure': {
        chapter: 3,
        scene: 'Kamarku, malam yang panjang',
        narration: `Tapi kata-kata Raka juga membuat aku tertekan. "Versi terbaik dari diriku sendiri"—itu terdengar seperti ekspektasi besar.

Aku mulai membandingkan diri dengan orang lain. Nilai sekolah orang lain lebih bagus. Penampilan orang lain lebih sempurna. Masa depan orang lain lebih jelas.

Aku mulai bekerja sangat keras untuk menjadi "terbaik". Aku tidur hanya beberapa jam. Aku mengabaikan teman-teman. Aku tidak pernah puas dengan hasil.

Raka mulai khawatir. "Hey, ini kesehatan lu, ya? Bukan tentang kesempurnaan."

Tapi aku tidak dengar. Aku terus mendorong diri sendiri sampai aku hampir runtuh.

Saat aku collapse (secara emosional) di tengah ujian, guru BK membawaku ke ruang kesehatan sekolah.

"Kamu tidak baik-baik saja," kata guru BK. "Aku ingin kamu berbicara dengan konselor sekolah."

Itu saat aku menyadari—menjadi "terbaik" tidak akan membawaku lebih dekat kepada Ayah atau membuat kehilangan itu hilang.`,
        scene_description: 'Ruang kesehatan sekolah yang sepi',
        characters: [
            { name: 'Guru BK', description: 'Guru yang peduli' }
        ],
        dialog: {
            character: 'Guru BK',
            text: '"Kamu tidak perlu sempurna untuk layak dihargai. Bahkan sebelum Ayahmu pergi, kamu sudah layak dihargai."'
        },
        choices: [
            { id: 1, text: 'Mulai konseling dan belajar menerima diri sendiri', nextScene: 'bab4_self_acceptance' },
            { id: 2, text: 'Berbicara dengan Raka tentang tekanan yang aku rasakan', nextScene: 'bab4_raka_talk' },
            { id: 3, text: 'Membuat keseimbangan antara usaha dan istirahat', nextScene: 'bab4_balance' }
        ]
    },

    'bab3_recovery_raka': {
        chapter: 3,
        scene: 'Rumah Raka, sesi gaming biasa',
        narration: `Berkat Raka, aku mulai kembali ke kehidupan normal. Aku pergi ke sekolah dengan lebih percaya diri. Aku tersenyum lebih sering. Aku mulai bercerita dengan teman-teman, bukan hanya pura-pura baik-baik saja.

Tidak semua orang mengerti, tapi ada yang peduli. Ada yang dengarkan. Ada yang tetap di sini.

Raka malah jadi teman terdekat aku. Dia tidak hanya ada di saat-saat buruk, dia juga ada di saat-saat biasa. Dia ingatkan aku bahwa kehidupan itu tentang kebersamaan, bukan tentang kekuatan individual.

"Kamu tahu?" kata Raka suatu hari. "Gue banggaama elu. Gue tahu lu masih sedih, tapi lu tetap berjalan. Itu bagus."

Pujian itu sederhana tapi itu jantung hati aku.

Beberapa minggu kemudian, aku memutuskan untuk membuat proyek untuk sekolah—sebuah dokumentasi tentang perjalananku menghadapi kehilangan. Raka membantu aku menulis, mengedit, dan mempresentasikan.

Dan cerita itu... cerita itu ternyata resonan dengan banyak orang. Teman-teman yang aku kira jauh, ternyata mereka juga pernah menghadapi kehilangan.

Aku tidak sendirian.`,
        scene_description: 'Rumah Raka dengan controller game dan snacks di meja',
        choices: [
            { id: 1, text: 'Melanjutkan perjalanan recovery dan membantu orang lain', nextScene: 'bab5_helping_others' },
            { id: 2, text: 'Mulai berbicara lebih terbuka tentang kesehatan mental', nextScene: 'bab5_advocacy' },
            { id: 3, text: 'Mengadakan gathering kecil untuk mengenang Ayah bersama keluarga', nextScene: 'bab5_remembrance' }
        ]
    },

    // BAB 4: RESOLUSI & MENEMUKAN ARAH
    'bab4_new_beginning': {
        chapter: 4,
        scene: 'Taman Nenek, pagi yang cerah',
        narration: `Bulan-bulan berlalu dan aku mulai merasa berbeda. Bukan hilang rasa sedih—itu masih ada—tapi rasa sedih itu tidak lagi mengontrol aku sepenuhnya.

Aku mulai membuat keputusan. Keputusan yang berani. Keputusan yang menjadi milikku sendiri.

Aku daftar ke kelas seni di luar sekolah. Aku tulis cerita di blog pribadi aku. Aku ikutan volunteer program untuk membantu anak-anak yang menghadapi kehilangan juga.

Setiap langkah itu kecil, tapi setiap langkah adalah bukti bahwa aku bisa memilih.

Nenek bilang: "Ini adalah arahmu, Nak. Bukan arah yang Ayah tentukan, bukan arah yang orang lain tentukan. Ini arahmu sendiri."

Aku menyadari—arah itu tidak datang begitu saja. Arah itu dibangun melalui keberanian, kesalahan, dan pilihan untuk tetap berjalan meski terkadang terasa berat.

"Terima kasih, Nek," aku berkata sambil memeluk Nenek.

"Itu adalah kerja kerasmu, Nak. Aku hanya membantu aku melihat apa yang sudah ada di dalam dirimu."

Sekarang, aku siap untuk fase baru kehidupanku.`,
        scene_description: 'Taman yang indah dengan bunga-bunga yang mekar',
        choices: [
            { id: 1, text: 'Memulai proyek besar yang menggabungkan passion dan tujuan', nextScene: 'ending_good' },
            { id: 2, text: 'Berbagi pembelajaran dengan orang lain yang menghadapi kehilangan', nextScene: 'ending_healer' },
            { id: 3, text: 'Membuat memorial untuk Ayah dan menutup bab terakhir', nextScene: 'ending_closure' }
        ]
    },

    'bab4_future_planning': {
        chapter: 4,
        scene: 'Rumah Nenek, diskusi masa depan',
        narration: `Dengan dukungan Nenek, aku mulai membuat rencana konkret untuk masa depan.

"Apa yang ingin kamu pelajari?" tanya Nenek.

Aku berpikir. "Aku ingin belajar lebih banyak tentang psikologi dan konseling. Mungkin aku bisa membantu orang lain yang menghadapi apa yang aku hadapi."

Nenek tersenyum. "Itu adalah cita-cita yang mulia, Nak. Ayahmu akan sangat bangga."

Aku mulai fokus pada sekolah, mengambil kelas yang relevan dengan psikologi. Aku baca buku tentang trauma, grief, dan recovery. Aku mulai membayangkan diri sendiri membantu orang lain suatu hari nanti.

Tidak hanya tentang masa depan karir, tapi juga tentang masa depan pribadi. Aku belajar untuk peduli pada diri sendiri—tidur yang cukup, makan sehat, exercise.

Aku merawat diri sendiri seperti aku merawat sesuatu yang berharga. Karena memang aku berharga.

Setahun setelah Ayah pergi, aku mempersiapkan diri sendiri untuk SMA dengan semangat dan rencana yang jelas.`,
        scene_description: 'Meja belajar dengan buku-buku tentang psikologi',
        choices: [
            { id: 1, text: 'Lanjutkan perjalanan menuju menjadi konselor', nextScene: 'ending_healer' },
            { id: 2, text: 'Menyadari kehidupan lebih kompleks dari rencana', nextScene: 'ending_acceptance' },
            { id: 3, text: 'Berbagi visi masa depan dengan keluarga', nextScene: 'ending_growth' }
        ]
    },

    'bab4_share_family': {
        chapter: 4,
        scene: 'Ruang keluarga, malam berkumpul',
        narration: `Aku ajak Ibu dan Kakak untuk duduk bersama. Aku cerita tentang pembelajaran aku, tentang apa yang Nenek ajarkan, tentang bagaimana aku mulai menemukan arah.

"Aku menyadari," aku berkata, "bahwa Ayah tidak meninggalkan kita tanpa warisan. Warisan itu adalah cinta, adalah memori indah, adalah pelajaran bahwa kehidupan itu bermakna meski singkat."

Ibu menangis, tapi kali ini air matanya berbeda. Ada harapan di dalamnya.

"Aku mau kita bersama-sama menemukan arah baru," aku lanjutkan. "Bukan arah yang menggantikan Ayah, tapi arah yang menghormati memorinya sambil membangun masa depan kita."

Kakak bilang: "Aku setuju. Kita bisa mulai dari sekarang."

Keluargaku tidak lagi terasa seperti orang-orang yang terpecah oleh kesedihan. Keluargaku terasa seperti tim yang berjalan bersama menuju cahaya.

Kami mulai membuat ritual baru—setiap hari Minggu, kami duduk bersama dan berbicara tentang hari kami, tentang perasaan kami, tentang Ayah tanpa membuat semuanya terasa seperti duka.

Arah kami menjadi jelas—arah bersama.`,
        scene_description: 'Ruang keluarga yang hangat dengan ketiga anggota keluarga',
        choices: [
            { id: 1, text: 'Memulai ritual keluarga baru yang positif', nextScene: 'ending_family_unity' },
            { id: 2, text: 'Membantu teman dan keluarga lain yang mengalami kehilangan', nextScene: 'ending_advocate' },
            { id: 3, text: 'Merayakan hidup dengan cara yang Ayah inginkan', nextScene: 'ending_celebration' }
        ]
    },

    'bab4_reach_out': {
        chapter: 4,
        scene: 'Kantor guru BK sekolah',
        narration: `Aku memutuskan untuk cerita kepada guru BK sekolah tentang kegelapan yang aku rasakan.

"Saya merasa seperti saya hilang," aku cerita dengan suara yang bergetar. "Saya tahu Ayah sudah pergi, tapi saya masih mencari jalannya. Dan saya tidak menemukan apa pun kecuali kegelapan."

Guru BK mendengarkan dengan penuh empati. Dia tidak coba untuk "memperbaiki" aku dengan satu percakapan. Dia hanya dengarkan.

"Kami akan membantu," kata guru BK. "Ada konselor yang bisa membantu Anda memproses perasaan ini. Itu tidak berarti ada yang salah dengan Anda. Itu hanya berarti Anda membutuhkan support profesional, dan itu sangat okay."

Aku mulai bertemu dengan konselor sekolah secara teratur. Untuk pertama kalinya, aku memiliki tempat aman untuk mengekspresikan semua perasaan gelap aku tanpa takut dinilai.

Lambat laun, kegelapan itu mulai berkurang. Tidak hilang total, tapi berkurang cukup untuk aku lihat cahaya lagi.

"Kamu sedang melakukan pekerjaan yang berat," kata konselor aku suatu hari. "Pekerjaan untuk hidup, untuk belajar berdamai dengan kehilangan. Itu membutuhkan keberanian."

Aku mulai percaya bahwa aku benar-benar bisa menemukan arah.`,
        scene_description: 'Kantor guru BK yang tenang dan supportif',
        choices: [
            { id: 1, text: 'Melanjutkan konseling dan membuat progress nyata', nextScene: 'ending_healing' },
            { id: 2, text: 'Membagikan pengalaman dengan teman-teman sebaya', nextScene: 'ending_connection' },
            { id: 3, text: 'Menulis tentang perjalananku untuk membantu orang lain', nextScene: 'ending_storyteller' }
        ]
    },

    'bab4_descent': {
        chapter: 4,
        scene: 'Kamar gelap, hari-hari yang terus berlalu',
        narration: `Kegelapan itu terus bertambah. Aku tidak cerita kepada siapa pun. Aku hanya terus menyimpan hingga beban itu terasa seperti akan melepas nyawa aku.

Hari-hari menjadi warna abu-abu yang sama. Aku tidak merasakan kebahagiaan. Aku tidak merasakan apa pun kecuali kehampaan.

Aku mulai berpikir tentang pergi. Bukan pergi seperti Ayah, tapi pergi dengan cara yang aku pilih. Pikiran itu datang terus-menerus sampai terasa normal.

Suatu hari, Ibu menolak masuk ke kamarku. Dia lihat aku dan berteriak. "Nak! Anak Ibu!" Dia langsung telepon ambulans.

Aku dibawa ke rumah sakit psikiatri. Di sana, aku akhirnya cerita semuanya.

"Kamu mengalami depresi berat," kata dokter. "Ini bukan kelemahan. Ini adalah penyakit yang bisa diobati."

Aku mulai minum obat. Aku mulai terapi intensif. Dan lambat laun, fog itu mulai terangkat.

Aku menyadari—arah bukan hanya tentang menemukan tujuan. Arah juga tentang bertahan hidup, tentang meminta bantuan ketika kita membutuhkan.

Pertama kalinya sejak Ayah pergi, aku ingin hidup.`,
        scene_description: 'Kamar rumah sakit psikiatri yang terang dan bersih',
        characters: [
            { name: 'Dokter Psikiatri', description: 'Dokter yang peduli dan profesional' }
        ],
        dialog: {
            character: 'Dokter',
            text: '"Kamu melakukan hal yang paling berani—kamu minta bantuan. Itu adalah langkah pertama menuju pemulihan."'
        },
        choices: [
            { id: 1, text: 'Memulai perjalanan recovery yang sesungguhnya', nextScene: 'ending_recovery' },
            { id: 2, text: 'Menceritakan pengalaman aku untuk membantu orang lain', nextScene: 'ending_survivor' },
            { id: 3, text: 'Belajar bahwa hidup itu lebih dari sekedar bertahan', nextScene: 'ending_alive' }
        ]
    },

    'bab4_journal': {
        chapter: 4,
        scene: 'Kamarku dengan jurnal kosong di tangan',
        narration: `Aku membeli jurnal baru dan mulai menulis. Tidak tentang kehidupan normal—tentang kegelapan aku. Tentang pikiran suram. Tentang rasa putus asa.

Saat aku menulis, sesuatu terjadi. Pikiran-pikiran itu keluar dari kepala aku dan masuk ke halaman. Mereka terasa lebih kecil, lebih manageable.

Aku tulis tentang Ayah. Aku tulis tentang kemarahan aku terhadap Ayah karena meninggalkan aku. Aku tulis tentang cinta aku terhadap Ayah. Aku tulis tentang segala hal yang aku ingin bilang tapi tidak bisa.

Suatu hari, Ibu menemukan jurnal aku. Dia membaca beberapa halaman, lalu dia bilang: "Ini indah, Nak. Sebenarnya ini sangat penting. Kamu mengekspresikan perasaanmu dengan cara yang sehat."

Ibu menyarankan aku untuk melanjutkan menulis, bahkan untuk berbagi beberapa bagian dalam bentuk puisi atau cerita.

Aku mulai membagikan tulisan aku di blog pribadi. Beberapa orang meninggalkan komentar—mereka mengatakan bahwa tulisan aku membuat mereka merasa kurang sendirian.

Dalam membantu orang lain, aku membantu diri sendiri.

Arah aku menjadi jelas—aku ingin menjadi penulis yang membantu orang memproses emosi mereka.`,
        scene_description: 'Meja belajar dengan jurnal terbuka dan pena di tangan',
        choices: [
            { id: 1, text: 'Mulai blog resmi dan membagikan cerita lebih luas', nextScene: 'ending_writer' },
            { id: 2, text: 'Mengikuti workshop menulis dan mengembangkan skill', nextScene: 'ending_artist' },
            { id: 3, text: 'Mencari mentor yang juga seorang penulis', nextScene: 'ending_student' }
        ]
    },

    // ENDINGS - GOOD ENDING
    'ending_good': {
        chapter: 5,
        isEnding: true,
        title: 'Arah Baru Dimulai',
        content: `Dua tahun setelah Ayah pergi, aku berbeda. Tidak hilang kesedihannya—kesedihan itu akan selamanya—tapi aku telah belajar untuk hidup dengannya.

Aku sudah lulus SMA dan sekarang aku kuliah di jurusan Ilmu Sosial dengan fokus pada konseling dan mental health advocacy. Aku juga masih menulis, seni, dan volunteer di NGO yang fokus pada grief counseling.

Nenek bilang aku adalah yang tercerdasah—bukan karena nilai sekolah aku, tapi karena aku memilih untuk tumbuh dari kehilangan, bukan dihancurkan olehnya.

Ibu sudah mulai bekerja lagi, dan hubungan kami lebih kuat dari sebelumnya. Kakak sudah menikah dan punya anak kecil—cucu pertama keluarga kami. Mereka memberi nama anak mereka dengan nama tengah dari Ayah—sebagai cara menghormati memorinya.

Keluargaku sudah menemukan arahnya masing-masing, tapi semua arah itu tetap terhubung pada satu titik: cinta, kenangan, dan tekad untuk hidup bermakna.

Suatu hari, aku kembali ke taman tempat Ayah dan aku biasa pergi. Aku duduk di bangku yang sama, tapi kali ini aku tidak menangis. Aku hanya bersyukur.

"Terima kasih, Ayah," aku bisik. "Terima kasih meninggalkan aku kesempatan untuk menemukan arahku sendiri. Terima kasih meninggalkan aku warisan cinta."

Angin berhembus, membawa aroma bunga-bunga di taman. Itu terasa seperti Ayah mendengarkan.

Aku berdiri, dan aku mulai berjalan—bukan untuk mencari arah, tapi karena aku sudah tahu kemana aku ingin pergi.

Arahku sudah jelas. Arahku adalah hidup dengan penuh makna, membantu orang lain menemukan arah mereka, dan membawa cinta Ayah dalam setiap langkah yang aku ambil.

**ENDING: Pencerahan & Pertumbuhan**
Kamu telah menemukan arah bukan melalui penolakan atau penghapusan rasa sakit, tapi melalui penerimaan dan transformasi. Ini adalah ending yang paling indah—bukan karena semua baik-baik saja, tapi karena kamu belajar untuk hidup dengan sempurna imperfect.

Ending Type: GOOD ENDING ✓
`,
        endingType: 'good'
    },

    'ending_healer': {
        chapter: 5,
        isEnding: true,
        title: 'Pendamping Dalam Kegelapan',
        content: `Lima tahun setelah Ayah pergi, aku adalah konselor terlatih di sebuah organisasi yang membantu anak-anak menghadapi kehilangan.

Perjalananku sendiri menghadapi kehilangan Ayah telah memberi aku kemampuan untuk memahami pain yang mendalam dari klien aku. Aku tidak hanya mendengarkan mereka dengan telinga, tapi dengan hati yang tahu bagaimana rasanya kehilangan seseorang.

Kakakku juga memilih jalan serupa—dia menjadi terapis seni. Ibu kami membantu kami dalam foundation yang kami buat bernama "Cahaya Setelah Gelap"—organisasi yang fokus pada grief support untuk keluarga Indonesia.

Suatu hari, seorang anak laki-laki usia 13 tahun datang ke kantor kami. Dia baru saja kehilangan ayahnya juga. Aku lihat diriku di matanya—kebingungan, rasa takut, pertanyaan tentang arah.

"Arahnya kemana?" tanya dia kepada aku, dengan pertanyaan yang sama yang pernah aku tanyakan.

Aku uluran tanganku kepada dia. "Aku tidak tahu persis kemana. Tapi aku tahu bahwa ada orang yang bisa berjalan dengan Anda. Aku bisa. Keluargamu bisa. Kamu tidak sendirian."

Dia menangis. Aku duduk bersamanya dalam kesunyian itu—karena kadang yang paling penting bukan kata-kata, tapi kehadiran.

Dalam membantu orang lain menemukan arah mereka, aku telah menemukan arah aku sendiri. Arah aku adalah cahaya bagi mereka yang masih berada dalam kegelapan.

**ENDING: Misi & Makna**
Kamu telah mengubah rasa sakitmu menjadi daya penyembuh. Ini adalah ending yang penuh dengan harapan—bahwa kehilangan dapat menjadi awal dari panggilan untuk melayani.

Ending Type: GOOD ENDING ✓
`,
        endingType: 'good'
    },

    'ending_closure': {
        chapter: 5,
        isEnding: true,
        title: 'Menutup Bab, Membuka Halaman Baru',
        content: `Tiga tahun setelah Ayah pergi, kami (Ibu, Kakak, dan aku) memutuskan untuk membuat memorial khusus.

Kami membangun small garden di halaman belakang rumah, di mana kami tanam berbagai jenis bunga favorit Ayah. Ada pohon buah mangga (favorit Ayah), bunga mawar putih (warna kesukaan Ayah), dan banyak tanaman hijau lainnya.

Di tengah garden, kami letakkan batu dengan nama Ayah dan tanggal hidupnya. Bukan monumen yang sedih, tapi tempat yang penuh dengan kehidupan dan warna.

Kami membuat ritual—setiap tahunnya, pada hari ulang tahun Ayah, kami berkumpul di garden itu. Kami cerita tentang memories indah bersama Ayah, kami tertawa tentang hal-hal konyol yang pernah Ayah lakukan, kami bersyukur untuk waktu yang kami miliki dengannya.

Garden itu menjadi tempat di mana kami tidak hanya mengingat Ayah, tapi juga di mana kami diingatkan bahwa hidup itu indah. Setiap bunga yang mekar adalah bukti bahwa di tempat sedih, kehidupan tetap tumbuh.

Aku tidak lagi bertanya "Arahnya kemana?" dengan rasa putus asa. Aku sekarang bertanya dengan rasa penasaran dan harapan. Aku sudah tahu bahwa arah itu ada di depan, dan itu milikku untuk membentuknya.

Dalam garden itu, aku menemukan perdamaian. Bukan perdamaian yang berarti aku tidak lagi sedih tentang Ayah yang hilang, tapi perdamaian bahwa aku bisa hidup bermakna meski tanpa dia.

**ENDING: Penerimaan & Kedamaian**
Kamu telah mencapai tahap di mana kehilangan bukan lagi luka yang terbuka, tapi bagian dari cerita yang indah. Ini adalah ending yang matang—tentang belajar untuk hidup dengan rasa kehilangan sambil tetap bersyukur.

Ending Type: GOOD ENDING ✓
`,
        endingType: 'good'
    },

    'ending_family_unity': {
        chapter: 5,
        isEnding: true,
        title: 'Keluarga yang Utuh Dalam Ketidakutuhan',
        content: `Empat tahun setelah Ayah pergi, keluarga kami telah menjadi lebih kuat dari sebelumnya.

Ritual Minggu kami—duduk bersama di ruang keluarga, berbicara tentang perasaan dan kehidupan—telah menjadi hal yang paling kami tunggu-tunggu dalam setiap minggu.

Ibu sudah mulai tertawa lagi. Bukan tawa yang palsu, tapi tawa yang asli, tawa yang datang dari kebahagiaan yang mendalam. Kakak sekarang lebih terbuka tentang emosinya, dan aku melihat Kakak lebih santai, lebih bahagia.

Dan aku? Aku menjadi jembatan yang menghubungkan keluargaku. Aku yang memulai percakapan sulit. Aku yang mendorong Ibu untuk kembali bekerja. Aku yang membantu Kakak menemukan passion baru.

Suatu hari, Kakak bilang: "Lu tahu tidak? Aku grateful bahwa kamu ada. Kamu yang membuat keluargaku bersatu dalam kesedihan ini."

Aku tahu ini bukan hanya tentang kekuatan aku. Ini tentang bagaimana trauma bisa menyatukan orang, atau memecah mereka. Kami memilih untuk bersatu.

Kami masih merindukan Ayah setiap hari. Tapi kami juga tahu bahwa cinta itu tidak berakhir dengan kematian. Cinta itu hidup dalam setiap percakapan, dalam setiap momen kebersamaan, dalam setiap keputusan untuk tetap berjalan bersama.

Keluargaku tidak lagi terbelah oleh duka. Keluargaku bersatu oleh cinta.

**ENDING: Kesatuan & Kebersamaan**
Kamu telah belajar bahwa kehilangan bisa menjadi alasan untuk bersatu, bukan berpisah. Ini adalah ending tentang kekuatan keluarga dan pentingnya komunikasi terbuka.

Ending Type: GOOD ENDING ✓
`,
        endingType: 'good'
    },

    'ending_healing': {
        chapter: 5,
        isEnding: true,
        title: 'Dari Gelap Menuju Terang',
        content: `Enam tahun setelah Ayah pergi, aku adalah bukti hidup bahwa pemulihan itu mungkin.

Terapi intensif aku, dukungan dari keluarga dan guru BK, dan keputusanku sendiri untuk mau sembuh telah membawa aku ke tempat yang lebih baik.

Aku tidak lagi berpikir tentang pergi selamanya. Sebaliknya, aku berpikir tentang masa depan dengan harapan dan rencana.

Aku sekarang di tahun kedua kuliah, belajar tentang kesehatan mental dan ingin menjadi psikolog. Setiap hari, aku merasa lebih baik dari hari sebelumnya. Bukan karena sakitnya hilang, tapi karena aku sudah belajar mengelolanya.

Guru BK aku—yang pertama mendengarkan kegelapan aku—sekarang menjadi mentor aku. Dia bilang: "Apa yang kamu alami bukanlah kelemahan. Itu adalah kekuatan untuk terus berjalan meski mengetahui seberapa dalam lembah kesedihan itu bisa mencuri."

Ibu aku bangga. Kakak aku bangga. Dan yang paling penting—aku bangga pada diriku sendiri untuk tidak menyerah.

Aku percaya bahwa kehidupan itu berharga. Kehidupan aku berharga.

**ENDING: Kemenangan & Harapan**
Kamu telah mengalami kegelapan paling dalam dan tetap memilih untuk hidup. Ini adalah ending tentang resiliensi sejati dan kekuatan untuk recover dari edge of darkness.

Ending Type: GOOD ENDING ✓
`,
        endingType: 'good'
    },

    'ending_storyteller': {
        chapter: 5,
        isEnding: true,
        title: 'Kisah Sebagai Obat',
        content: `Tujuh tahun setelah Ayah pergi, aku adalah penulis pemenang penghargaan dengan buku pertama aku yang berjudul "Kalau Ga Ada Ayah, Arahnya Kemana?"

Buku itu adalah kompilasi dari jurnal aku, dikombinasikan dengan riset mendalam tentang grief dan recovery. Buku itu telah membantu ribuan orang merasa kurang sendirian dalam kehilangan mereka.

Setiap hari, aku menerima email dari pembaca yang mengatakan bahwa cerita aku menyelamatkan mereka. Bahwa cerita aku membuat mereka mengerti bahwa mereka tidak gila, tidak lemah, hanya sedang mengalami sesuatu yang sangat manusia.

Aku juga menulis esai, article, dan bahkan screenplay tentang tema kehilangan, duka, dan recovery. Setiap kata yang aku tulis adalah terapi bagi aku, dan sekaligus hadiah bagi orang-orang yang membacanya.

Dalam perjalananku menulis, aku telah bertemu dengan begitu banyak orang—orang yang kehilangan ayah, ibu, anak, pasangan. Setiap cerita adalah reminder bahwa kehilangan itu universal, tapi setiap orang memiliki cara unik mereka untuk menghadapinya.

Arahku sekarang jelas—aku ingin menceritakan kisah-kisah yang membuat orang merasa dilihat, didengar, dan tidak sendirian.

Dan dengan setiap buku yang aku tulis, aku membawa Ayah bersama aku. Bukan hanya dalam memori, tapi dalam warisan yang aku ciptakan.

**ENDING: Kreativitas & Legacy**
Kamu telah mengubah penderitaanmu menjadi karya seni yang membangkitkan orang lain. Ini adalah ending tentang bagaimana kreativitas bisa menjadi cara penyembuhan dan juga cara memberikan makna pada tragedy.

Ending Type: GOOD ENDING ✓
`,
        endingType: 'good'
    },

    'ending_acceptance': {
        chapter: 5,
        isEnding: true,
        title: 'Hidup Dalam Ketidakpastian',
        content: `Lima tahun setelah Ayah pergi, aku menyadari bahwa arah itu tidak selalu jelas. Dan itu okay.

Aku tidak lagi merasa seperti harus memiliki semua jawaban. Aku tidak lagi merasa seperti harus menjadi "terbaik" atau menjadi pengganti Ayah dalam keluarga.

Aku hanya... hidup. Aku pergi ke sekolah. Aku berteman. Aku tertawa. Aku menangis. Aku membuat kesalahan. Aku belajar.

Ibu mengatakan kepada aku suatu hari: "Kamu tahu, Ayahmu juga tidak selalu tahu arahnya. Dia hanya terus berjalan, dan dia membuat arahnya dengan keputusan-keputusan kecil."

Itu membuat aku menyadari—mungkin quest untuk menemukan "arah" itu sendiri adalah arah yang salah. Mungkin arah itu tidak ditemukan di depan mata. Mungkin arah itu dibangun di bawah kaki aku, satu langkah pada satu waktu.

Sekarang, aku tidak bertanya "Arahnya kemana?" dengan keputusasaan. Aku bertanya dengan rasa ingin tahu yang santai. Aku percaya bahwa arah itu akan terbentuk.

Dalam ketidakpastian, aku telah menemukan peace. Dan itu sudah cukup.

**ENDING: Penerimaan & Pertumbuhan Organik**
Kamu telah belajar bahwa kehidupan itu tidak perlu sempurna atau terlalu direncanakan. Ini adalah ending tentang menerima ketidakpastian dan belajar untuk hidup dalam flow.

Ending Type: GOOD ENDING ✓
`,
        endingType: 'good'
    },

    'ending_growth': {
        chapter: 5,
        isEnding: true,
        title: 'Pertumbuhan Bersama',
        content: `Enam tahun setelah Ayah pergi, keluargaku telah mengalami transformasi yang luar biasa.

Aku berbagi visi masa depan aku dengan Ibu dan Kakak. Aku tidak saja cerita tentang mimpi pribadi aku, tapi juga tentang bagaimana kami bisa tumbuh bersama sebagai keluarga.

Ibu memutuskan untuk mengambil kursus baru dan memulai bisnis kecil dari rumah. Kakak memutuskan untuk kembali kuliah dan mengejar passion yang lama tertunda.

Dan kami bertiga saling mendukung. Ketika Ibu merasa takut, kami mengingatkan dia tentang keberanian. Ketika Kakak merasa ragu, kami mendorong dia. Ketika aku merasa tersesat, mereka membantu aku menemukan jalan.

Kehilangan Ayah bisa menjadi alasan untuk menyerah. Tapi keluargaku memilih untuk menggunakannya sebagai alasan untuk tumbuh.

Kami telah menciptakan ritual baru—tidak hanya mengingat Ayah, tapi juga merayakan pertumbuhan kami. Setiap pencapaian kecil dirayakan. Setiap tantangan dihadapi bersama.

"Ayah pasti bangga," kata Ibu sambil melihat kami bertiga. "Bukan hanya karena apa yang kami capai, tapi karena kami masih bersama."

Arah keluargaku jelas—arah kami adalah pertumbuhan yang berkelanjutan, dukungan yang konsisten, dan cinta yang tidak tergoyahkan.

**ENDING: Evolusi & Transformasi Keluarga**
Kamu telah membawa keluargamu bukan hanya untuk bertahan, tapi untuk berkembang. Ini adalah ending tentang bagaimana krisis dapat menjadi katalis untuk transformasi positif.

Ending Type: GOOD ENDING ✓
`,
        endingType: 'good'
    },

    // ADDITIONAL SCENES - BAB 3
    'bab3_school_mask': {
        chapter: 3,
        scene: 'Sekolah, ruang kelas yang ramai',
        narration: `Aku kembali ke sekolah dan mencoba memainkan peran "orang yang baik-baik saja". Aku senyum, aku tertawa, aku menjawab soal-soal ujian. Dari luar, aku terlihat seperti aku. Dari dalam, aku kosong.

Teman-temanku tidak tahu. Ada yang bertanya, "Elo oke?" dan puas dengan jawaban "Yup, semua fine." Guru-guruku melihat penurunan nilai, tapi tidak tahu bagaimana mengadresnya.

Pada suatu hari, Raka temui aku di kantin. "Gue tahu lu pura-pura. Gue teman elu. Tolong jangan pura-pura sama gue."

Mataku membelalak. Ternyata seseorang memperhatikan.`,
        scene_description: 'Ruang kelas dengan meja-meja dan papan tulis',
        choices: [
            { id: 1, text: 'Cerita semuanya kepada Raka', nextScene: 'bab3_accept_raka' },
            { id: 2, text: 'Terima bantuan tapi masih dengan jarak', nextScene: 'bab3_grateful_distance' },
            { id: 3, text: 'Duduk dalam diam bersama Raka', nextScene: 'bab3_silent_support' }
        ]
    },

    'bab3_skip_school': {
        chapter: 3,
        scene: 'Rumah sendiri, hari sekolah',
        narration: `Aku tidak bisa masuk sekolah. Tubuh aku terlalu berat. Aku SMS Ibu bahwa aku sakit. Ibu memberiku izin untuk istirahat.

Aku tidur sampai siang. Ketika aku bangun, rumah sunyi. Aku membuka notebook dan mencoba belajar, tapi tidak bisa fokus. Aku hanya duduk dan menunggu.

Sore harinya, Ibu pulang lebih awal dari biasanya. "Nak, kamu benar-benar sakit?" tanya Ibu dengan tatapan yang dalam.`,
        scene_description: 'Rumah kosong dengan cahaya siang yang masuk',
        choices: [
            { id: 1, text: 'Cerita pada Ibu tentang kesulitan mental aku', nextScene: 'bab3_confess_mom' },
            { id: 2, text: 'Bilang sakit fisik', nextScene: 'bab3_accept_raka' },
            { id: 3, text: 'Meminta Ibu untuk tidak membuat keputusan sekarang', nextScene: 'bab3_silent_support' }
        ]
    },

    'bab3_school_struggle': {
        chapter: 3,
        scene: 'Sekolah, dengan beban pikiran yang berat',
        narration: `Aku pergi ke sekolah tapi dengan beban yang sangat berat. Di kelas, aku tidak bisa fokus. Guru menjelaskan matematika tapi semua terdengar seperti bahasa alien.

Saat istirahat, aku duduk sendiri di kantin. Jam pelajaran terakhir, guru bilang diskusi tentang keluarga dan pentingnya relationship. Itu terburuk.

Aku tahan beberapa menit, lalu aku minta ijin keluar kelas. Aku pergi ke toilet dan menangis dalam diam.

Saat keluar, Raka menunggu di luar.`,
        scene_description: 'Koridor sekolah yang kosong dengan pintu-pintu kelas',
        choices: [
            { id: 1, text: 'Cerita semuanya kepada Raka', nextScene: 'bab3_truth_to_raka' },
            { id: 2, text: 'Mengatakan kamu baik-baik saja', nextScene: 'bab3_grateful_distance' },
            { id: 3, text: 'Duduk dalam diam bersama Raka', nextScene: 'bab3_silent_support' }
        ]
    },

    // MISSING BAB 3 SCENES  
    'bab3_planning_future': {
        chapter: 3,
        scene: 'Ruang tamu bersama Ibu',
        narration: `Aku mulai merencanakan masa depan dengan Ibu. Kami berbicara tentang sekolah, impian, cara menghadapi hari mendatang. Masa depan tidak terasa sepenuhnya gelap.`,
        choices: [
            { id: 1, text: 'Fokus pada sekolah dan prestasi', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Berbicara tentang karir masa depan', nextScene: 'bab4_future_planning' },
            { id: 3, text: 'Hanya ingin hidup normal dulu', nextScene: 'bab4_bonding' }
        ]
    },

    'bab3_promise_fear': {
        chapter: 3,
        scene: 'Ruang tamu malam hari',
        narration: `"Aku berjanji akan kuat, Bu." Tapi dalam hati, aku masih takut. Takut tidak bisa mempertahankan janji ini.

Ibu memelukku. "Janji untuk mencoba sudah cukup, Nak."`,
        choices: [
            { id: 1, text: 'Mulai terapi untuk menghadapi ketakutan', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Coba jalani hidup dengan janji itu', nextScene: 'bab4_bonding' },
            { id: 3, text: 'Ceritakan ketakutan ke profesional', nextScene: 'bab4_professional_help' }
        ]
    },

    'bab3_tribute': {
        chapter: 3,
        scene: 'Kamar pribadi',
        narration: `Aku memutuskan untuk mencari jalan sendiri sebagai tribute untuk Ayah. Setiap keputusan adalah cara menghormatinya. Dengan menjalani kehidupan penuh makna.`,
        choices: [
            { id: 1, text: 'Mulai mencari passion dan hobi baru', nextScene: 'bab3_self_discovery' },
            { id: 2, text: 'Cari bimbingan dari Nenek', nextScene: 'bab3_ayah_wisdom' },
            { id: 3, text: 'Fokus pada penyembuhan diri sendiri', nextScene: 'bab4_therapy_start' }
        ]
    },

    'bab3_seek_help': {
        chapter: 3,
        scene: 'Ruang guru BK',
        narration: `Aku cerita semuanya kepada Guru BK. "Saya merasa hilang dan tidak tahu harus berbuat apa." Guru BK mendengarkan dengan sabar dan memberikan dukungan.`,
        choices: [
            { id: 1, text: 'Mulai berkonsultasi rutin dengan Guru BK', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Direferensikan ke psikolog profesional', nextScene: 'bab4_professional_help' },
            { id: 3, text: 'Dibantu menghubungi keluarga', nextScene: 'bab4_family_crisis' }
        ]
    },

    'bab3_fake_okay': {
        chapter: 3,
        scene: 'Ruang guru BK',
        narration: `"Semuanya baik-baik saja, Bu," kataku dengan senyum palsu. Tapi mata guru BK melihat melalui topeng aku.

"Nak, sudah berapa lama kamu pura-pura?"`,
        choices: [
            { id: 1, text: 'Akhirnya membuka diri sepenuhnya', nextScene: 'bab3_seek_help' },
            { id: 2, text: 'Menolak dan pergi', nextScene: 'bab3_lowest_point' },
            { id: 3, text: 'Minta waktu untuk pikirkan', nextScene: 'bab4_reluctant_therapy' }
        ]
    },

    'bab3_partial_truth': {
        chapter: 3,
        scene: 'Ruang guru BK',
        narration: `Aku cerita setengah-setengah. Tidak semua perasaan, hanya bagian yang aman dibagikan. Guru BK mengerti dan tidak memaksa.

"Ketika kamu siap, kami di sini."`,
        choices: [
            { id: 1, text: 'Mulai terbuka sedikit demi sedikit', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Tetap menjaga jarak tapi terima bantuan', nextScene: 'bab4_reluctant_therapy' },
            { id: 3, text: 'Cari dukungan dari teman lebih dulu', nextScene: 'bab3_accept_raka' }
        ]
    },

    'bab3_accept_raka': {
        chapter: 3,
        scene: 'Rumah, obrolan dengan Raka',
        narration: `Aku akhirnya buka hati untuk Raka. Sedikit demi sedikit. Raka mendengarkan tanpa menghakimi.

"Gue di sini, teman. Kapan pun lu butuh."`,
        choices: [
            { id: 1, text: 'Mulai merasa lebih baik dengan dukungannya', nextScene: 'bab3_recovery_raka' },
            { id: 2, text: 'Cerita kepada orang lain juga', nextScene: 'bab3_self_discovery' },
            { id: 3, text: 'Cari bantuan profesional juga', nextScene: 'bab4_professional_help' }
        ]
    },

    'bab3_grateful_distance': {
        chapter: 3,
        scene: 'Sekolah, tetap menjaga jarak',
        narration: `Aku berterima kasih pada Raka tapi tetap menjaga jarak emosional. Raka terlihat sedih tapi tidak memaksa. Aku merasa lega tapi juga sendirian.`,
        choices: [
            { id: 1, text: 'Akhirnya bergabung kembali dengan Raka', nextScene: 'bab3_accept_raka' },
            { id: 2, text: 'Mencari cara lain untuk sembuh', nextScene: 'bab4_journal' },
            { id: 3, text: 'Semakin tersesat dalam kesepian', nextScene: 'bab3_lowest_point' }
        ]
    },

    'bab3_silent_support': {
        chapter: 3,
        scene: 'Koridor sekolah, duduk berdiam diri',
        narration: `Raka dan aku duduk bersama tanpa berbicara. Kehadirannya saja sudah cukup. Kami tidak perlu banyak kata-kata.

Lama-lama, aku mulai berbicara sedikit demi sedikit.`,
        choices: [
            { id: 1, text: 'Terus membuka diri kepada Raka', nextScene: 'bab3_truth_to_raka' },
            { id: 2, text: 'Merasa nyaman dengan diam ini', nextScene: 'bab3_recovery_raka' },
            { id: 3, text: 'Coba cari bantuan profesional', nextScene: 'bab3_seek_professional' }
        ]
    },

    'bab3_truth_to_raka': {
        chapter: 3,
        scene: 'Gaming online dengan Raka',
        narration: `Aku akhirnya cerita semuanya. Tentang pikiran gelap, tentang takut tidak ada harapan. Raka bilang itu depresi dan bisa diobati.

"Lu enggak sendirian, teman. Kita cari bantuan," katanya.`,
        choices: [
            { id: 1, text: 'Cerita kepada keluarga dan mulai terapi', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Ragu-ragu tapi akhirnya setuju', nextScene: 'bab4_reluctant_therapy' },
            { id: 3, text: 'Tidak bisa menerima bantuannya dulu', nextScene: 'bab3_lowest_point' }
        ]
    },

    'bab3_seek_professional': {
        chapter: 3,
        scene: 'Kantor psikolog sekolah',
        narration: `Aku memutuskan sendiri untuk cari bantuan profesional. Psikolog sekolah mendengarkan dengan penuh empati.

"Apa yang kamu alami adalah normal response terhadap kehilangan."`,
        choices: [
            { id: 1, text: 'Mulai sesi terapi reguler', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Terapi pertama tapi belum yakin', nextScene: 'bab4_reluctant_therapy' },
            { id: 3, text: 'Cerita juga pada keluarga', nextScene: 'bab4_family_crisis' }
        ]
    },

    'bab3_lowest_point': {
        chapter: 3,
        scene: 'Kamar gelap malam hari',
        narration: `Aku sudah tidak tahan lagi. Pikiran-pikiran gelap terus datang. Aku tidak tahu berapa lama lagi aku bisa bertahan.

Ibu menemukan aku dan langsung panik. Dia telepon ambulans.

"Aku enggak bisa lagi, Bu."

"Kami akan temukan jalan, Nak. Bersama-sama."`,
        choices: [
            { id: 1, text: 'Mulai terapi intensif di rumah sakit', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Crisis intervention dan recovery path', nextScene: 'bab4_professional_help' },
            { id: 3, text: 'Mulai belajar hidup lagi', nextScene: 'ending_recovery' }
        ]
    },

    // MISSING BAB 4 SCENES (Tambahan untuk navigasi)
    'bab4_chase_dream': {
        chapter: 4,
        scene: 'Meja belajar aku',
        narration: `Aku mulai mengejar satu impian dari daftar aku. Tidak semua sekaligus, hanya satu yang paling diinginkan.`,
        choices: [
            { id: 1, text: 'Fokus penuh pada impian itu', nextScene: 'bab5_passion_pursuit' },
            { id: 2, text: 'Cerita rencana ke keluarga', nextScene: 'bab4_share_family' },
            { id: 3, text: 'Butuh guidance dari mentor', nextScene: 'bab4_share_wisdom' }
        ]
    },

    'bab4_share_wisdom': {
        chapter: 4,
        scene: 'Rumah Nenek',
        narration: `Aku cerita kepada Ibu tentang filosofi Ayah. Tentang bebas memilih arah sendiri. Ibu mendengarkan dengan mata berair.

"Ayahmu selalu bijak."`,
        choices: [
            { id: 1, text: 'Keluarga jadi lebih dekat', nextScene: 'bab4_share_family' },
            { id: 2, text: 'Mulai menjalankan rencana bersama keluarga', nextScene: 'bab4_bonding' },
            { id: 3, text: 'Cerita ke Kakak juga', nextScene: 'bab4_family_talk' }
        ]
    },

    'bab4_burden_expectation': {
        chapter: 4,
        scene: 'Kamar pribadi',
        narration: `Aku merasa terbeban dengan ekspektasi Ayah. Tapi kemudian menyadari—ekspektasi itu adalah cinta. Cara Ayah berkata: "Aku percaya padamu."`,
        choices: [
            { id: 1, text: 'Terima beban sebagai motivasi', nextScene: 'bab4_chase_dream' },
            { id: 2, text: 'Cari konseling untuk processed feelings', nextScene: 'bab4_therapy_start' },
            { id: 3, text: 'Cerita ke Nenek tentang perasaan ini', nextScene: 'bab4_share_wisdom' }
        ]
    },

    'bab4_family_counseling': {
        chapter: 4,
        scene: 'Kantor konselor keluarga',
        narration: `Keluargaku dan aku mulai sesi konseling bersama. Kami bicara terbuka tentang kesedihan dan kehilangan bersama.`,
        choices: [
            { id: 1, text: 'Lanjutkan sesi konseling reguler', nextScene: 'bab4_family_talk' },
            { id: 2, text: 'Mulai ritual keluarga baru', nextScene: 'bab4_family_ritual' },
            { id: 3, text: 'Keluarga jadi lebih kuat', nextScene: 'bab4_family_stability' }
        ]
    },

    'bab4_family_ritual': {
        chapter: 4,
        scene: 'Ruang keluarga malam Minggu',
        narration: `Keluargaku menciptakan ritual baru. Setiap Minggu, kami duduk bersama dan berbicara tentang hari, perasaan, tentang Ayah tanpa membuat semuanya terasa seperti duka.`,
        choices: [
            { id: 1, text: 'Ritual ini membantu penyembuhan', nextScene: 'ending_family_unity' },
            { id: 2, text: 'Ingin menambahkan aktivitas baru ke ritual', nextScene: 'bab4_bonding' },
            { id: 3, text: 'Keluarga jadi lebih dekat', nextScene: 'bab4_family_stability' }
        ]
    },

    'bab4_bonding': {
        chapter: 4,
        scene: 'Aktivitas keluarga',
        narration: `Aku mulai melakukan aktivitas positif bersama Ibu. Jalan-jalan, memasak, hanya berbicara. Momen-momen kecil itu jadi penyembuhan.

Ibu mulai tersenyum lebih sering.`,
        choices: [
            { id: 1, text: 'Keluargaku jadi lebih bahagia', nextScene: 'ending_family_unity' },
            { id: 2, text: 'Ajak Kakak bergabung juga', nextScene: 'bab4_family_talk' },
            { id: 3, text: 'Cerita kepada teman tentang perubahan ini', nextScene: 'bab5_mentoring' }
        ]
    },

    'bab4_journal_conversation': {
        chapter: 4,
        scene: 'Dapur, percakapan dengan Ibu',
        narration: `Aku dan Ibu berbicara tentang jurnal Ayah yang aku temukan. Ibu cerita tentang siapa Ayah sebenarnya. Itu membuat Ayah jadi lebih nyata.`,
        choices: [
            { id: 1, text: 'Membaca jurnal Ayah sepenuhnya', nextScene: 'bab4_ayah_guidance' },
            { id: 2, text: 'Merasa lebih dekat dengan Ayah', nextScene: 'bab4_bonding' },
            { id: 3, text: 'Merasa terbeban dengan expectations', nextScene: 'bab4_guilt' }
        ]
    },

    'bab4_ayah_guidance': {
        chapter: 4,
        scene: 'Membaca jurnal Ayah',
        narration: `Aku membaca jurnal Ayah sepenuhnya. Di setiap halaman, aku temukan petunjuk. Tentang siapa Ayah, tentang cinta Ayah untuk aku.

Jurnal itu adalah pesan: "Hiduplah dengan penuh makna."`,
        choices: [
            { id: 1, text: 'Merasa terhubung dengan Ayah', nextScene: 'bab4_bonding' },
            { id: 2, text: 'Ingin menjalani kehidupan sesuai filosofi Ayah', nextScene: 'bab4_chase_dream' },
            { id: 3, text: 'Bagikan wisdom Ayah dengan Ibu', nextScene: 'bab4_share_wisdom' }
        ]
    },

    'bab4_guilt': {
        chapter: 4,
        scene: 'Kamar pribadi',
        narration: `Aku merasa bersalah. Bersalah karena Ayah pergi tapi aku hidup. Tapi kemudian mengerti—yang terbaik untuk Ayah adalah aku hidup bermakna.`,
        choices: [
            { id: 1, text: 'Cerita perasaan bersalah ke konselor', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Cerita ke Ibu', nextScene: 'bab4_bonding' },
            { id: 3, text: 'Belajar menerima dan melanjutkan', nextScene: 'bab4_open_up' }
        ]
    },

    'bab4_apology': {
        chapter: 4,
        scene: 'Dapur pagi',
        narration: `Aku minta maaf kepada Ibu dan Kakak atas ledakan emosi aku. Mereka memelukku tanpa bicara. Itu sudah cukup.

"Kami mengerti, Nak."`,
        choices: [
            { id: 1, text: 'Keluarga jadi lebih kuat', nextScene: 'bab4_family_stability' },
            { id: 2, text: 'Mulai membuka diri lebih banyak', nextScene: 'bab4_open_up' },
            { id: 3, text: 'Bonding time bersama keluarga', nextScene: 'bab4_bonding' }
        ]
    },

    'bab4_open_up': {
        chapter: 4,
        scene: 'Ruang keluarga',
        narration: `Aku mulai membuka diri dan berbicara tentang emosi aku dengan jujur. Tentang marah, sedih, takut, bahkan kebahagiaan.

"Terima kasih sudah percaya kami."`,
        choices: [
            { id: 1, text: 'Komunikasi keluarga jadi lebih terbuka', nextScene: 'bab4_family_talk' },
            { id: 2, text: 'Mulai terapi untuk process emosi', nextScene: 'bab4_therapy_start' },
            { id: 3, text: 'Keluarga jadi lebih kuat', nextScene: 'ending_family_unity' }
        ]
    },

    'bab4_professional_help': {
        chapter: 4,
        scene: 'Kantor psikolog profesional',
        narration: `Aku mulai bertemu dengan psikolog profesional secara reguler. Dia membantu aku memproses trauma dan membimbing menuju recovery.

"Ini adalah perjalanan, bukan destinasi."`,
        choices: [
            { id: 1, text: 'Terapi berjalan baik', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Terapi bantu aku memahami diri sendiri', nextScene: 'bab4_self_acceptance' },
            { id: 3, text: 'Keluarga dilibatkan dalam healing', nextScene: 'bab4_family_crisis' }
        ]
    },

    'bab4_future_talk': {
        chapter: 4,
        scene: 'Kamar Kakak',
        narration: `Aku mulai berbagi rencana masa depan dengan Kakak. Kami bicara tentang impian, tentang harapan.

"Kita akan baik-baik saja," kata Kakak.`,
        choices: [
            { id: 1, text: 'Kakak jadi support system utama', nextScene: 'bab4_kakak_support' },
            { id: 2, text: 'Ajak Kakak konseling bersama', nextScene: 'bab4_together_counseling' },
            { id: 3, text: 'Rencanakan hidup sebagai keluarga', nextScene: 'bab4_teamwork' }
        ]
    },

    'bab4_family_talk': {
        chapter: 4,
        scene: 'Ruang keluarga malam hari',
        narration: `Aku ajak keluargaku untuk sesi terbuka dan jujur. Kami semua cerita perasaan, ketakutan, dan harapan kami.

"Ini adalah langkah pertama menuju penyembuhan keluarga," kata Ibu.`,
        choices: [
            { id: 1, text: 'Keluarga jadi lebih solid', nextScene: 'bab4_family_stability' },
            { id: 2, text: 'Mulai konseling keluarga', nextScene: 'bab4_family_counseling' },
            { id: 3, text: 'Hubungan membaik drastis', nextScene: 'ending_family_unity' }
        ]
    },

    'bab4_family_stability': {
        chapter: 4,
        scene: 'Rumah, suasana lebih stabil',
        narration: `Keluargaku jadi lebih stabil. Meskipun masih ada momen sedih, kami hadapi bersama. Ada rencana, ada komunikasi, ada dukungan.

Rumah jadi terasa seperti rumah lagi.`,
        choices: [
            { id: 1, text: 'Keluarga memulai kehidupan baru', nextScene: 'ending_family_unity' },
            { id: 2, text: 'Fokus pada pertumbuhan individual', nextScene: 'bab5_mentoring' },
            { id: 3, text: 'Bantu teman lain yang menghadapi kehilangan', nextScene: 'bab5_helping_others' }
        ]
    },

    'bab4_kakak_support': {
        chapter: 4,
        scene: 'Quality time dengan Kakak',
        narration: `Kakak jadi support system utama aku. Kami bicara tentang segalanya. "Gue bangga sama lu," kata Kakak.`,
        choices: [
            { id: 1, text: 'Hubungan dengan Kakak membaik', nextScene: 'ending_family_unity' },
            { id: 2, text: 'Ajak Kakak untuk bantuan juga', nextScene: 'bab4_together_counseling' },
            { id: 3, text: 'Jadi support system satu sama lain', nextScene: 'bab4_teamwork' }
        ]
    },

    'bab4_together_counseling': {
        chapter: 4,
        scene: 'Kantor konselor bersama Kakak',
        narration: `Aku dan Kakak mencari bantuan profesional bersama. Konselor membantu kami memproses duka bersama.

Kakak juga sedang berjuang. Kami berjuang bersama.`,
        choices: [
            { id: 1, text: 'Kakak dan aku jadi lebih dekat', nextScene: 'ending_family_unity' },
            { id: 2, text: 'Bandingkan catatan dan bantu satu sama lain', nextScene: 'bab4_teamwork' },
            { id: 3, text: 'Terapi membantu kami berdua healing', nextScene: 'bab4_kakak_support' }
        ]
    },

    'bab4_teamwork': {
        chapter: 4,
        scene: 'Keluarga bekerja sama',
        narration: `Aku, Kakak, dan Ibu membuat rencana bersama untuk membantu keluarga tetap kuat. Setiap orang punya peran.

"Kita adalah satu tim," kata Kakak.`,
        choices: [
            { id: 1, text: 'Keluarga jadi lebih kuat dengan teamwork', nextScene: 'ending_family_unity' },
            { id: 2, text: 'Rencana berjalan lancar', nextScene: 'ending_growth' },
            { id: 3, text: 'Mulai membantu orang lain', nextScene: 'bab5_advocacy' }
        ]
    },

    'bab4_therapy_start': {
        chapter: 4,
        scene: 'Sesi terapi pertama',
        narration: `Aku mulai terapi dengan psikolog. Untuk pertama kalinya, aku punya tempat aman untuk bicara tentang semuanya tanpa takut dinilai.

"Ini adalah awal dari perjalanan penyembuhan."`,
        choices: [
            { id: 1, text: 'Lanjutkan terapi dan mulai progress', nextScene: 'bab4_self_acceptance' },
            { id: 2, text: 'Terapi membuka mata tentang kesehatan mental', nextScene: 'ending_healing' },
            { id: 3, text: 'Keluarga jadi lebih memahami situasiku', nextScene: 'bab4_bonding' }
        ]
    },

    'bab4_reluctant_therapy': {
        chapter: 4,
        scene: 'Sesi konseling pertama',
        narration: `Aku tidak yakin soal terapi di awal, tapi aku coba. Konselor tidak memaksa. Dia hanya dengarkan dan memberikan ruang aman.

Lama-lama, aku mulai percaya.`,
        choices: [
            { id: 1, text: 'Semakin terbuka dalam sesi terapi', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Merasa lebih baik dengan dukungan konselor', nextScene: 'bab4_professional_help' },
            { id: 3, text: 'Keluarga dilibatkan dalam proses', nextScene: 'bab4_family_crisis' }
        ]
    },

    'bab4_family_crisis': {
        chapter: 4,
        scene: 'Keluargaku menyadari situasi krisis',
        narration: `Keluargaku menyadari bahwa aku butuh bantuan urgently. Mereka langsung ambil tindakan.

"Kita cari bantuan yang tepat untuk Nak."`,
        choices: [
            { id: 1, text: 'Mulai terapi intensif', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Konsultasi dengan ahli', nextScene: 'bab4_professional_help' },
            { id: 3, text: 'Crisis intervention dan recovery', nextScene: 'ending_recovery' }
        ]
    },

    'bab4_self_acceptance': {
        chapter: 4,
        scene: 'Terapi membantu penerimaan diri',
        narration: `Psikologku membantu aku menerima diri sendiri—tidak sempurna, tidak kuat setiap saat, tapi tetap berharga.

"Kelemahan adalah bagian dari kemanusiaan."`,
        choices: [
            { id: 1, text: 'Mulai menerima diri dan terus growth', nextScene: 'bab4_new_beginning' },
            { id: 2, text: 'Berbagi pembelajaran dengan orang lain', nextScene: 'bab5_mentoring' },
            { id: 3, text: 'Keluarga juga belajar menerima', nextScene: 'bab4_bonding' }
        ]
    },

    'bab4_raka_talk': {
        chapter: 4,
        scene: 'Bicara terbuka dengan Raka',
        narration: `Aku cerita dengan Raka tentang tekanan untuk jadi "terbaik." Raka berkata: "Lu enggak perlu sempurna untuk aku banggakan."`,
        choices: [
            { id: 1, text: 'Mulai relakskan ekspektasi', nextScene: 'bab4_balance' },
            { id: 2, text: 'Raka membantu aku perspektif baru', nextScene: 'bab3_recovery_raka' },
            { id: 3, text: 'Mulai konseling', nextScene: 'bab4_therapy_start' }
        ]
    },

    'bab4_balance': {
        chapter: 4,
        scene: 'Belajar keseimbangan',
        narration: `Aku belajar membuat keseimbangan antara usaha dan istirahat. Tidak harus perfect. Just be.

Ini konsep baru yang sangat membantu.`,
        choices: [
            { id: 1, text: 'Hidup jadi lebih seimbang dan bahagia', nextScene: 'bab4_new_beginning' },
            { id: 2, text: 'Keluarga melihat perubahannya', nextScene: 'bab4_bonding' },
            { id: 3, text: 'Mulai membantu teman dengan hal sama', nextScene: 'bab5_mentoring' }
        ]
    },

    // MISSING BAB 5 SCENES
    'bab5_passion_pursuit': {
        chapter: 5,
        scene: 'Mengejar passion',
        narration: `Aku serius mengejar passion aku. Seni, menulis, atau apapun yang aku cintai. Setiap karya adalah proses penyembuhan.`,
        choices: [
            { id: 1, text: 'Passion ini jadi cara hidup', nextScene: 'ending_storyteller' },
            { id: 2, text: 'Ingin berbagi dengan dunia', nextScene: 'bab5_mentoring' },
            { id: 3, text: 'Ini adalah arah hidupku', nextScene: 'ending_good' }
        ]
    },

    'bab5_mentoring': {
        chapter: 5,
        scene: 'Menjadi mentor untuk orang lain',
        narration: `Aku mulai berbagi pengalaman dan pembelajaran dengan orang lain. Terutama mereka yang juga menghadapi kehilangan.

Dalam membantu mereka, aku membantu diri sendiri.`,
        choices: [
            { id: 1, text: 'Menjadi support untuk banyak orang', nextScene: 'ending_healer' },
            { id: 2, text: 'Membangun komunitas support', nextScene: 'bab5_advocacy' },
            { id: 3, text: 'Merasa hidup jadi lebih bermakna', nextScene: 'ending_good' }
        ]
    },

    'bab5_future_vision': {
        chapter: 5,
        scene: 'Bersama Nenek melihat masa depan',
        narration: `Aku bertanya kepada Nenek tentang masa depan yang lebih jelas. Nenek bilang: "Masa depan adalah yang kamu ciptakan, Nak."`,
        choices: [
            { id: 1, text: 'Membuat rencana konkret', nextScene: 'ending_growth' },
            { id: 2, text: 'Menjalani hidup dengan more freedom', nextScene: 'ending_acceptance' },
            { id: 3, text: 'Masa depan terlihat penuh harapan', nextScene: 'ending_good' }
        ]
    },

    'bab5_helping_others': {
        chapter: 5,
        scene: 'Membantu orang lain yang menghadapi kehilangan',
        narration: `Aku secara aktif membantu orang lain yang menghadapi kehilangan. Melalui words, actions, dan presence aku.

Ini adalah cara aku menghormati Ayah dan membantu dunia.`,
        choices: [
            { id: 1, text: 'Jadi professional counselor atau advocate', nextScene: 'ending_healer' },
            { id: 2, text: 'Berbagi cerita aku di berbagai platform', nextScene: 'ending_storyteller' },
            { id: 3, text: 'Hidup jadi lebih bermakna dan penuh purpose', nextScene: 'ending_good' }
        ]
    },

    'bab5_advocacy': {
        chapter: 5,
        scene: 'Menjadi advocate untuk kesehatan mental',
        narration: `Aku mulai jadi advocate untuk kesehatan mental dan grief awareness. Saya bicara terbuka tentang pentingnya seeking help.

"Tidak ada yang salah dengan meminta bantuan," aku bilang.`,
        choices: [
            { id: 1, text: 'Menjadi public figure dalam mental health advocacy', nextScene: 'ending_advocate' },
            { id: 2, text: 'Menulis buku tentang pengalaman aku', nextScene: 'ending_storyteller' },
            { id: 3, text: 'Membangun organisasi support', nextScene: 'ending_healer' }
        ]
    },

    'bab5_remembrance': {
        chapter: 5,
        scene: 'Memorial untuk Ayah',
        narration: `Aku dan keluargaku membuat cara khusus untuk mengingat Ayah. Bukan dengan duka, tapi dengan cinta dan kebahagiaan akan memori indah bersama Ayah.`,
        choices: [
            { id: 1, text: 'Memorial menjadi tradition keluarga', nextScene: 'ending_family_unity' },
            { id: 2, text: 'Berbagi memorial dengan komunitas', nextScene: 'ending_closure' },
            { id: 3, text: 'Hidup dengan legacy Ayah', nextScene: 'ending_good' }
        ]
    },

    // MISSING ALTERNATIVE ENDINGS
    'ending_advocate': {
        chapter: 5,
        isEnding: true,
        title: 'Pembela Kesehatan Mental',
        content: `Kamu menjadi advocate yang kuat untuk kesehatan mental dan grief awareness. Melalui tulisan, percakapan, dan aksi, kamu mengubah cara orang berpikir tentang kehilangan dan penyembuhan.

Ending Type: GOOD ENDING ✓`,
        endingType: 'good'
    },

    'ending_celebration': {
        chapter: 5,
        isEnding: true,
        title: 'Merayakan Hidup',
        content: `Kamu merayakan hidup dengan cara yang Ayah inginkan. Penuh makna, penuh cinta, penuh kebahagiaan. Ayah bangga melihat dari mana pun dia sekarang.

Ending Type: GOOD ENDING ✓`,
        endingType: 'good'
    },

    'ending_connection': {
        chapter: 5,
        isEnding: true,
        title: 'Terhubung dengan Orang-orang',
        content: `Kamu belajar bahwa kehilangan membuat kita lebih terhubung dengan orang-orang di sekitar kita. Tidak ada yang sendirian dalam perjalanan ini.

Ending Type: GOOD ENDING ✓`,
        endingType: 'good'
    },

    'ending_recovery': {
        chapter: 5,
        isEnding: true,
        title: 'Dari Gelap Menuju Terang',
        content: `Kamu recover dari kegelapan terdalam. Terapi, dukungan keluarga, dan keputusan untuk hidup membawamu ke tempat yang lebih baik.

Ending Type: GOOD ENDING ✓`,
        endingType: 'good'
    },

    'ending_survivor': {
        chapter: 5,
        isEnding: true,
        title: 'Survivor',
        content: `Kamu adalah bukti hidup bahwa kita bisa bertahan dari kehilangan yang dalam. Kamu adalah survivor dan warrior.

Ending Type: GOOD ENDING ✓`,
        endingType: 'good'
    },

    'ending_alive': {
        chapter: 5,
        isEnding: true,
        title: 'Hidup Benar-benar Hidup',
        content: `Kamu belajar bahwa hidup itu lebih dari sekedar bertahan. Hidup adalah tentang merasakan, mencintai, dan membuat perbedaan.

Ending Type: GOOD ENDING ✓`,
        endingType: 'good'
    },

    'ending_writer': {
        chapter: 5,
        isEnding: true,
        title: 'Penulis Cerita Healing',
        content: `Kamu menjadi penulis yang berbagi cerita healing. Setiap kata yang kamu tulis menyentuh hati ribuan orang.

Ending Type: GOOD ENDING ✓`,
        endingType: 'good'
    },

    'ending_artist': {
        chapter: 5,
        isEnding: true,
        title: 'Seniman dari Penderitaan',
        content: `Melalui seni, kamu mengekspresikan kesedihanmu dan transformasimu. Karya senimu menginspirasi banyak orang.

Ending Type: GOOD ENDING ✓`,
        endingType: 'good'
    },

    'ending_student': {
        chapter: 5,
        isEnding: true,
        title: 'Murid Seumur Hidup',
        content: `Kamu menemukan mentor yang membimbing dalam perjalanan penyembuhan. Dari murid, kamu akan menjadi mentor untuk orang lain.

Ending Type: GOOD ENDING ✓`,
        endingType: 'good'
    },

    // MISSING BAB 3 SCENES
    'bab3_planning_future': {
        chapter: 3,
        scene: 'Ruang tamu bersama Ibu',
        narration: `Aku mulai merencanakan masa depan dengan Ibu. "Apa yang kamu inginkan, Nak?" tanya Ibu. Kami berbicara tentang sekolah, tentang impian, tentang cara menghadapi hari-hari mendatang. Untuk pertama kalinya, masa depan tidak terasa sepenuhnya gelap.`,
        choices: [
            { id: 1, text: 'Mulai fokus pada sekolah dan prestasi', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Berbicara tentang karir masa depan', nextScene: 'bab4_future_planning' },
            { id: 3, text: 'Hanya ingin hidup normal dulu', nextScene: 'bab4_bonding' }
        ]
    },

    'bab3_promise_fear': {
        chapter: 3,
        scene: 'Ruang tamu malam hari',
        narration: `"Aku berjanji akan kuat, Bu," aku bilang. Tapi dalam hati, aku masih takut. Takut tidak bisa mempertahankan janji ini. Takut ternyata aku terlalu lemah.

Ibu memelukku. "Janji untuk mencoba sudah cukup, Nak."`,
        choices: [
            { id: 1, text: 'Mulai terapi untuk menghadapi ketakutan', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Coba jalani hidup dengan janji itu', nextScene: 'bab4_bonding' },
            { id: 3, text: 'Ceritakan ketakutan ke profesional', nextScene: 'bab4_professional_help' }
        ]
    },

    'bab3_tribute': {
        chapter: 3,
        scene: 'Kamar pribadi',
        narration: `Aku memutuskan untuk mencari jalan sendiri sebagai tribute untuk Ayah. Setiap keputusan aku buat adalah cara aku menghormatinya. Tidak dengan meniru jalan Ayah, tapi dengan menjalani kehidupanku dengan penuh makna.`,
        choices: [
            { id: 1, text: 'Mulai mencari passion dan hobi baru', nextScene: 'bab3_self_discovery' },
            { id: 2, text: 'Cari bimbingan dari Nenek', nextScene: 'bab3_ayah_wisdom' },
            { id: 3, text: 'Fokus pada penyembuhan diri sendiri', nextScene: 'bab4_therapy_start' }
        ]
    },

    'bab3_seek_help': {
        chapter: 3,
        scene: 'Ruang guru BK',
        narration: `Aku cerita semuanya kepada Guru BK. "Saya merasa hilang dan tidak tahu harus berbuat apa." Guru BK mendengarkan dengan sabar dan mulai memberikan dukungan profesional.`,
        choices: [
            { id: 1, text: 'Mulai berkonsultasi rutin dengan Guru BK', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Direferensikan ke psikolog profesional', nextScene: 'bab4_professional_help' },
            { id: 3, text: 'Dibantu menghubungi keluarga untuk rencana tindakan', nextScene: 'bab4_family_crisis' }
        ]
    },

    'bab3_fake_okay': {
        chapter: 3,
        scene: 'Ruang guru BK',
        narration: `"Semuanya baik-baik saja, Bu," kataku kepada Guru BK dengan senyum palsu. Tapi matanya melihat melalui topeng aku.

"Nak, sudah berapa lama kamu pura-pura? Biarkan kami membantu."`,
        choices: [
            { id: 1, text: 'Akhirnya membuka diri sepenuhnya', nextScene: 'bab3_seek_help' },
            { id: 2, text: 'Menolak dan pergi', nextScene: 'bab3_lowest_point' },
            { id: 3, text: 'Minta waktu untuk pikirkan', nextScene: 'bab4_reluctant_therapy' }
        ]
    },

    'bab3_partial_truth': {
        chapter: 3,
        scene: 'Ruang guru BK',
        narration: `Aku cerita setengah-setengah. Tidak semua perasaan, hanya bagian yang rasakan aman untuk dibagikan. Guru BK mengerti dan tidak memaksa.

"Ketika kamu siap berbicara lebih banyak, kami di sini," kata dia.`,
        choices: [
            { id: 1, text: 'Mulai terbuka sedikit demi sedikit', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Tetap menjaga jarak tapi terima bantuan', nextScene: 'bab4_reluctant_therapy' },
            { id: 3, text: 'Cari dukungan dari teman lebih dulu', nextScene: 'bab3_accept_raka' }
        ]
    },

    'bab3_accept_raka': {
        chapter: 3,
        scene: 'Rumah, obrolan dengan Raka',
        narration: `Aku akhirnya buka hati untuk Raka. Tidak semua sekaligus, tapi sedikit demi sedikit. Raka mendengarkan tanpa menghakimi.

"Gue di sini, teman. Kapan pun lu butuh," katanya.`,
        choices: [
            { id: 1, text: 'Mulai merasa lebih baik dengan dukungannya', nextScene: 'bab3_recovery_raka' },
            { id: 2, text: 'Cerita kepada orang lain juga', nextScene: 'bab3_self_discovery' },
            { id: 3, text: 'Cari bantuan profesional juga', nextScene: 'bab4_professional_help' }
        ]
    },

    'bab3_grateful_distance': {
        chapter: 3,
        scene: 'Sekolah, tetap menjaga jarak',
        narration: `Aku berterima kasih pada Raka tapi tetap menjaga jarak emosional. Raka terlihat sedih tapi tidak memaksa. Aku merasa lega tapi juga sendirian.`,
        choices: [
            { id: 1, text: 'Akhirnya bergabung kembali dengan Raka', nextScene: 'bab3_accept_raka' },
            { id: 2, text: 'Mencari cara lain untuk sembuh', nextScene: 'bab4_journal' },
            { id: 3, text: 'Semakin tersesat dalam kesepian', nextScene: 'bab3_lowest_point' }
        ]
    },

    'bab3_silent_support': {
        chapter: 3,
        scene: 'Koridor sekolah, duduk berdiam diri',
        narration: `Raka dan aku duduk bersama tanpa berbicara. Kehadirannya saja sudah cukup. Kami tidak perlu banyak kata-kata.

Lama-lama, aku mulai berbicara sedikit demi sedikit.`,
        choices: [
            { id: 1, text: 'Terus membuka diri kepada Raka', nextScene: 'bab3_truth_to_raka' },
            { id: 2, text: 'Merasa nyaman dengan diam ini', nextScene: 'bab3_recovery_raka' },
            { id: 3, text: 'Coba cari bantuan profesional', nextScene: 'bab3_seek_professional' }
        ]
    },

    'bab3_truth_to_raka': {
        chapter: 3,
        scene: 'Gaming online dengan Raka',
        narration: `Aku akhirnya cerita semuanya. Tentang pikiran gelap, tentang takut tidak ada harapan. Raka bilang itu namanya depresi dan itu bisa diobati.

"Lu enggak sendirian, teman. Kita cari bantuan," kata Raka.`,
        choices: [
            { id: 1, text: 'Cerita kepada keluarga dan mulai terapi', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Ragu-ragu tapi akhirnya setuju', nextScene: 'bab4_reluctant_therapy' },
            { id: 3, text: 'Tidak bisa menerima bantuannya dulu', nextScene: 'bab3_lowest_point' }
        ]
    },

    'bab3_seek_professional': {
        chapter: 3,
        scene: 'Kantor psikolog sekolah',
        narration: `Aku memutuskan sendiri untuk cari bantuan profesional. Psikolog sekolah mendengarkan dengan penuh empati.

"Apa yang kamu alami adalah normal response terhadap kehilangan yang tidak normal," katanya.`,
        choices: [
            { id: 1, text: 'Mulai sesi terapi reguler', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Terapi pertama tapi belum yakin', nextScene: 'bab4_reluctant_therapy' },
            { id: 3, text: 'Cerita juga pada keluarga', nextScene: 'bab4_family_crisis' }
        ]
    },

    'bab3_lowest_point': {
        chapter: 3,
        scene: 'Kamar gelap malam hari',
        narration: `Aku sudah tidak tahan lagi. Pikiran-pikiran gelap terus datang. Aku tidak tahu berapa lama lagi aku bisa bertahan.

Ibu menemukan aku dan langsung panik. Dia telepon ambulans.

"Aku enggak bisa lagi, Bu," aku berbisik.

"Kami akan temukan jalan, Nak. Bersama-sama."`,
        choices: [
            { id: 1, text: 'Mulai terapi intensif di rumah sakit', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Crisis intervention dan recovery path', nextScene: 'bab4_professional_help' },
            { id: 3, text: 'Mulai belajar hidup lagi', nextScene: 'ending_recovery' }
        ]
    },

    // ========== TEMPLATE SCENE DENGAN GAMBAR ==========
    // Ganti scene ID, narration, dan foto path sesuai kebutuhan

    // TEMPLATE 1: Background Image (latar belakang scene)
    'template_background': {
        chapter: 1,
        scene: 'Tempat dengan latar belakang gambar',
        narration: `Ini adalah template scene dengan gambar background. Kamu bisa mengganti:
- 'template_background' dengan ID scene kamu
- Teks narasi ini dengan cerita kamu
- 'images/nama-gambar.jpg' dengan path gambar kamu
- Ganti nama gambar sesuai file di folder /images`,
        scene_description: 'Deskripsi scene ini',
        backgroundImage: 'images/nama-gambar.jpg',  // GANTI INI: path gambar background
        backgroundPosition: 'center',                 // Posisi: top, center, bottom, left, right
        backgroundSize: 'cover',                      // Ukuran: cover, contain, atau 100% 100%
        backgroundOpacity: 0.8,                       // Opacity: 0-1 (0=transparan, 1=opaque)
        choices: [
            { id: 1, text: 'Pilihan 1', nextScene: 'bab1_start' },
            { id: 2, text: 'Pilihan 2', nextScene: 'bab1_start' }
        ]
    },

    // TEMPLATE 2: Character Image (gambar karakter di scene)
    'template_character': {
        chapter: 1,
        scene: 'Scene dengan karakter bergan gambar',
        narration: `Ini template scene dengan gambar karakter. Kamu bisa lihat karakter muncul di layar dengan gambar. Ganti path di 'image' field.`,
        scene_description: 'Karakter muncul di scene',
        characters: [
            {
                name: 'Nama Karakter',
                description: 'Deskripsi karakter',
                image: 'images/nama-karakter.png',    // GANTI INI: path gambar karakter (PNG untuk transparansi)
                position: 'left'                       // Posisi: left, center, right
            }
        ],
        dialog: {
            character: 'Nama Karakter',
            text: 'Dialog karakter dalam scene ini.'
        },
        choices: [
            { id: 1, text: 'Pilihan 1', nextScene: 'bab1_start' },
            { id: 2, text: 'Pilihan 2', nextScene: 'bab1_start' }
        ]
    },

    // TEMPLATE 3: Multiple Images/Gallery (beberapa gambar dengan caption)
    'template_gallery': {
        chapter: 1,
        scene: 'Scene dengan gallery gambar (flashback/memories)',
        narration: `Ini template dengan beberapa gambar sekaligus, cocok untuk flashback atau menampilkan multiple memories. Setiap gambar bisa punya caption.`,
        scene_description: 'Gallery memories atau flashback',
        images: [
            {
                src: 'images/gambar-1.jpg',           // GANTI: path gambar pertama
                alt: 'Deskripsi alt gambar 1',
                caption: 'Judul atau deskripsi gambar 1'
            },
            {
                src: 'images/gambar-2.jpg',           // GANTI: path gambar kedua
                alt: 'Deskripsi alt gambar 2',
                caption: 'Judul atau deskripsi gambar 2'
            },
            {
                src: 'images/gambar-3.jpg',           // GANTI: path gambar ketiga
                alt: 'Deskripsi alt gambar 3',
                caption: 'Judul atau deskripsi gambar 3'
            }
        ],
        choices: [
            { id: 1, text: 'Pilihan 1', nextScene: 'bab1_start' },
            { id: 2, text: 'Pilihan 2', nextScene: 'bab1_start' }
        ]
    },

    // TEMPLATE 4: Background + Character (gabung dua)
    'template_bg_char': {
        chapter: 1,
        scene: 'Scene dengan background + karakter',
        narration: `Ini template dengan background scene PLUS karakter yang muncul. Kombinasi paling natural untuk visual storytelling.`,
        scene_description: 'Lokasi dengan karakter',
        backgroundImage: 'images/background.jpg',     // GANTI: path background
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        characters: [
            {
                name: 'Nama Karakter',
                description: 'Deskripsi karakter',
                image: 'images/karakter.png',          // GANTI: path karakter
                position: 'right'
            }
        ],
        dialog: {
            character: 'Nama Karakter',
            text: 'Karakter berbicara di depan background.'
        },
        choices: [
            { id: 1, text: 'Pilihan 1', nextScene: 'bab1_start' },
            { id: 2, text: 'Pilihan 2', nextScene: 'bab1_start' }
        ]
    },

    // TEMPLATE 5: Scene dengan Background + Gallery
    'template_bg_gallery': {
        chapter: 1,
        scene: 'Scene dengan background + gallery gambar',
        narration: `Template lengkap dengan background scene dan beberapa gambar gallery di dalamnya. Untuk scene kompleks dengan banyak visual.`,
        scene_description: 'Kompleks visual dengan background dan gallery',
        backgroundImage: 'images/background.jpg',     // GANTI: path background
        backgroundOpacity: 0.6,
        images: [
            {
                src: 'images/memory-1.jpg',            // GANTI: path gambar
                alt: 'Memory 1',
                caption: 'Penjelasan gambar 1'
            },
            {
                src: 'images/memory-2.jpg',            // GANTI: path gambar
                alt: 'Memory 2',
                caption: 'Penjelasan gambar 2'
            }
        ],
        choices: [
            { id: 1, text: 'Pilihan 1', nextScene: 'bab1_start' },
            { id: 2, text: 'Pilihan 2', nextScene: 'bab1_start' }
        ]
    }
};

// Export untuk digunakan di main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = STORY_DATA;
}
