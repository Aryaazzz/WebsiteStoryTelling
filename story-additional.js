// Additional Story Scenes - Appended to STORY_DATA
// Paste this content at the end of story.js before the last closing brace

    // ADDITIONAL BAB 3 SCENES

    'bab3_school_mask': {
        chapter: 3,
        scene: 'Sekolah, ruang kelas yang ramai',
        narration: `Aku kembali ke sekolah dan mencoba memainkan peran "orang yang baik-baik saja". Aku senyum, aku tertawa, aku menjawab soal-soal ujian. Dari luar, aku terlihat seperti aku.

Dari dalam, aku kosong.

Teman-temanku tidak tahu. Atau mungkin mereka tahu tapi tidak tahu harus bilang apa. Ada yang melihatku dan mengalihkan pandangan. Ada yang bertanya, "Elo oke?" dan puas dengan jawaban "Yup, semua fine."

Guru-guruku melihat penurunan nilai, tapi mereka juga tidak tahu bagaimana mengadresnya. Semuanya hanya... normal. Sampai aku mulai tidak datang ke sekolah sesekali, pura-pura sakit.

Pada suatu hari, Raka temui aku di kantin.

"Gue tahu lu pura-pura," kata Raka tanpa intro. "Gue teman elu. Tolong jangan pura-pura sama gue."

Mataku membelalak. Ternyata seseorang memperhatikan.`,
        scene_description: 'Ruang kelas dengan meja-meja dan papan tulis',
        characters: [
            { name: 'Raka', description: 'Teman setia yang memperhatikan' }
        ],
        dialog: {
            character: 'Raka',
            text: '"Gue enggak butuh lu jadi orang yang kuat. Gue butuh lu jadi orang yang jujur. Bahkan kalo jujurnya sedih, gue tetap di sini."'
        },
        choices: [
            { id: 1, text: 'Cerita semuanya kepada Raka', nextScene: 'bab3_confess_raka' },
            { id: 2, text: 'Terima bantuan tapi masih dengan jarak', nextScene: 'bab3_grateful_distance' },
            { id: 3, text: 'Ajak Raka bermain dan mengalihkan pikiran', nextScene: 'bab3_escape_gaming' }
        ]
    },

    'bab3_skip_school': {
        chapter: 3,
        scene: 'Rumah sendiri, hari sekolah',
        narration: `Aku tidak bisa masuk sekolah. Tubuh aku terlalu berat. Kepala aku terlalu penuh. Aku SMS Ibu bahwa aku sakit.

Ibu percaya (atau memilih untuk percaya). Dia memberiku izin untuk istirahat.

Aku tidur sampai siang. Malam sebelumnya aku tidak tidur sama sekali—hanya tiduran sambil menatap langit-langit, menghitung napas, berharap napas itu akan berhenti.

Ketika aku bangun, rumah sunyi. Ibu bekerja. Kakak di rumah orang tua nenek. Aku sendiri.

Aku membuka notebook dan mencoba belajar, tapi tidak bisa fokus. Aku membuka YouTube tapi semua konten terasa annoying. Aku mencoba game tapi bahkan itu terasa hampa.

Aku hanya duduk. Dan menunggu. Menunggu apa? Aku tidak tahu.

Sore harinya, Ibu pulang lebih awal dari biasanya.

"Nak, kamu benar-benar sakit?" tanya Ibu dengan tatapan yang dalam.`,
        scene_description: 'Rumah kosong dengan cahaya siang yang masuk',
        choices: [
            { id: 1, text: 'Cerita pada Ibu tentang kesulitan mental aku', nextScene: 'bab3_confess_mom' },
            { id: 2, text: 'Bilang sakit fisik dan tidak bisa dijelaskan', nextScene: 'bab3_unexplained_illness' },
            { id: 3, text: 'Meminta Ibu untuk tidak membuat keputusan apa pun sekarang', nextScene: 'bab3_buyin_time' }
        ]
    }

    'bab3_school_struggle': {
        chapter: 3,
        scene: 'Sekolah, dengan beban pikiran yang berat',
        narration: `Aku pergi ke sekolah tapi dengan beban yang sangat berat. Setiap langkah terasa seperti berjalan melalui air.

Di kelas, aku tidak bisa fokus. Guru menjelaskan matematika tapi semua terdengar seperti bahasa alien. Teman-teman berbisik tapi aku hanya mendengar buzz yang tidak berarti.

Saat istirahat, aku duduk sendiri di kantin sambil teman-teman aku bersenang-senang. Ada yang mengajak aku, tapi aku bilang tidak lapar.

Tidak lapar adalah bohong. Aku hanya tidak bisa makan. Tenggorokan aku terasa tertutup. Makanan terasa tidak punya rasa.

Jam pelajaran terakhir, guru bilang, "Hari ini kita akan diskusi tentang keluarga dan impor relationship dalam kehidupan."

Itu adalah hal terburuk yang bisa dia ajarkan hari ini.

Aku tahan beberapa menit, lalu aku minta ijin keluar kelas. Aku pergi ke toilet dan menangis—tangisan yang dalam dan tanpa suara, takut jika ada yang mendengar.

Saat keluar, Raka menunggu di luar.`,
        scene_description: 'Koridor sekolah yang kosong dengan pintu-pintu kelas',
        characters: [
            { name: 'Raka', description: 'Teman yang memperhatikan' }
        ],
        dialog: {
            character: 'Raka',
            text: '"Gue liat lu keluar kelas tadi. Gue ngikutin gue. Kamu enggak apa? Gue bawa air." Dia memberiku botol air dan duduk di sebelahku.'
        },
        choices: [
            { id: 1, text: 'Cerita semuanya kepada Raka', nextScene: 'bab3_truth_to_raka' },
            { id: 2, text: 'Mengatakan kamu baik-baik saja dan ingin sendiri', nextScene: 'bab3_grateful_distance' },
            { id: 3, text: 'Duduk dalam diam bersama Raka', nextScene: 'bab3_silent_support' }
        ]
    },

    'bab3_accept_raka': {
        chapter: 3,
        scene: 'Rumah aku, obrolan panjang dengan Raka',
        narration: `Aku buka hati aku untuk Raka. Aku cerita tentang Ayah, tentang kesedihan, tentang kebingungan yang terus-menerus.

Raka mendengarkan tanpa memotong. Dia tidak coba untuk membuat aku merasa lebih baik dengan platitude. Dia hanya ada.

"Banyak banget yang lu tahan sendiri," kata Raka akhirnya. "Tapi lu enggak harus tahan sendiri lagi. Gue di sini. Dan gue akan di sini."

Sesuatu pecah di dalam diriku—tapi kali ini bukan ledakan marah. Ini adalah ledakan dari relief. Relief karena akhirnya ada yang mengerti dan tidak pergi.

Kami berbicara sepanjang malam. Tentang Ayah, tentang hidup, tentang masa depan yang tidak pasti.

Menjelang fajar, Raka bilang, "Gue tidak bisa ubah apa yang sudah terjadi. Tapi gue bisa jaga lu tetap hidup dan berjalan. Deal?"

"Deal," aku jawab.

Itu adalah momen di mana aku benar-benar mulai percaya bahwa aku tidak sendirian.`,
        scene_description: 'Rumahku dengan Raka duduk di sebelahku',
        choices: [
            { id: 1, text: 'Mulai terbuka kepada teman-teman lain juga', nextScene: 'bab4_opening_up_to_friends' },
            { id: 2, text: 'Fokus pada recovery dengan dukungan Raka', nextScene: 'bab3_recovery_raka' },
            { id: 3, text: 'Mulai merasa lebih baik dan berpikir tentang masa depan', nextScene: 'bab4_self_discovery' }
        ]
    },

    'bab3_grateful_distance': {
        chapter: 3,
        scene: 'Sekolah, dengan Raka',
        narration: `Aku terima kehadiran Raka dengan hati yang berterima kasih, tapi aku tetap menjaga jarak emosional.

"Terima kasih sudah peduli," aku bilang kepada Raka. "Tapi aku perlu waktu sendiri untuk figure things out."

Raka terlihat kecewa, tapi dia tidak memaksa. "Okay. Tapi jangan terlalu lama sendiri, ya? Solitude bisa jadi solution tapi bisa juga jadi trap."

Aku mengangguk, tapi aku tetap mempertahankan jarak itu.

Minggu-minggu berlalu. Aku masih menjaga jarak dari Raka, meski dalam hati aku tahu ini salah. Aku sedang melindungi diriku sendiri dengan cara yang justru melukai diriku sendiri.

Satu hari, Raka tidak lagi usaha untuk dekat. Dia berhenti mengajak aku makan siang, berhenti bertanya kabar, berhenti peduli—atau setidaknya berhenti menunjukkan bahwa dia peduli.

Itu membuat aku merasa lebih sendirian dari sebelumnya.

Saat aku menyadari kesalahan aku, sudah terlambat. Raka sudah bergerak maju dengan kehidupannya sendiri.

Aku kehilangan satu-satunya orang yang benar-benar memahami.`,
        scene_description: 'Sekolah dengan lorong yang kosong',
        choices: [
            { id: 1, text: 'Coba memperbaiki hubungan dengan Raka', nextScene: 'bab4_reconciliation_raka' },
            { id: 2, text: 'Belajar dari kesalahan dan cari dukungan lain', nextScene: 'bab4_alternative_support' },
            { id: 3, text: 'Tenggelam lebih dalam dalam kesepian', nextScene: 'bab3_lowest_point' }
        ]
    },

    'bab3_silent_support': {
        chapter: 3,
        scene: 'Koridor sekolah, duduk bersama dalam diam',
        narration: `Kami duduk bersama tanpa berbicara. Raka tidak memaksa aku untuk berbicara, tidak mencoba untuk "fix" apa yang sedang aku alami.

Dia hanya ada.

Kehadiran itu sendiri adalah obat. Mengetahui bahwa ada seseorang yang siap mendengarkan tanpa menilai, yang mau duduk dalam kesunyian tanpa membuat aku merasa buruk tentang kesunyian itu.

Setelah beberapa menit yang terasa seperti jam, Raka bilang pelan, "Gue enggak tahu harus bilang apa. Tapi gue tahu lu enggak sendirian."

Aku mengangguk. Itu sudah cukup.

Mulai hari itu, Raka dan aku punya ritual kecil—setiap hari saat istirahat, kami duduk di tempat yang sama, kadang berbicara, kadang hanya diam. Tapi selalu bersama.

Ritual itu sederhana, tapi itu mengubah semuanya. Itu membuat aku tahu bahwa ada seseorang yang peduli, bahkan ketika aku tidak bisa bicara tentang mengapa aku sedih.

Lambat laun, aku mulai berbicara. Bukan sekaligus, tapi sedikit demi sedikit. Raka mendengarkan setiap kata seolah itu adalah yang paling penting di dunia.`,
        scene_description: 'Koridor sekolah yang tenang dengan Raka duduk di sebelahku',
        choices: [
            { id: 1, text: 'Mulai membuka diri lebih banyak kepada Raka', nextScene: 'bab3_truth_to_raka' },
            { id: 2, text: 'Terus ritual diam ini dan perlahan recovering', nextScene: 'bab3_recovery_raka' },
            { id: 3, text: 'Membuat teman baru dengan bantuan Raka', nextScene: 'bab4_expanding_circle' }
        ]
    },

    'bab3_truth_to_raka': {
        chapter: 3,
        scene: 'Gaming session dengan Raka online',
        narration: `Aku akhirnya cerita semuanya kepada Raka. Bukan segala-galanya sekaligus, tapi piece by piece, seperti puzzle yang perlahan terbentuk.

"Aku pikir aku gila," aku bisik suatu malam saat kami gaming bersama. "Aku tidak bisa mengontrol pikiran aku. Aku tidak bisa tidur. Aku tidak bisa makan. Aku tidak bisa lakukan apa pun kecuali membayangkan dunia tanpa aku di dalamnya."

Raka tidak jawab seketika. Dia hanya meneruskan game sambil mendengarkan.

Setelah beberapa menit, dia bilang, "Lu tahu apa yang itu? Itu disebut depresi. Itu bukan gila. Itu adalah penyakit yang real dan bisa diobati."

"Bagaimana caranya?" aku tanya dengan putus asa.

"Pertama, kamu perlu menceritakan ini kepada Ibu. Kedua, kamu perlu bertemu dengan profesional. Ketiga, kamu perlu tahu bahwa aku ada di sini, dan aku akan ada di sini sampai kamu merasa lebih baik."

Kata-kata itu terasa seperti kehidupan baru.

Malam berikutnya, aku cerita kepada Ibu. Ibu langsung membuat appointment dengan dokter.

Untuk pertama kalinya, aku merasa seperti ada yang bisa dilakukan. Ada jalan keluar dari gelap.`,
        scene_description: 'Layar komputer dengan game yang sedang berjalan',
        choices: [
            { id: 1, text: 'Mulai treatment dan recovery', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Bertemu dengan dokter bersama Raka sebagai support', nextScene: 'bab4_professional_help' },
            { id: 3, text: 'Merasa lega tapi masih takut untuk take action', nextScene: 'bab4_reluctant_therapy' }
        ]
    },

    'bab3_seek_professional': {
        chapter: 3,
        scene: 'Kunjungan pertama ke psikolog sekolah',
        narration: `Aku memutuskan untuk cari bantuan profesional sendiri. Aku datang ke kantor guru BK dan minta direferensikan ke psikolog.

"Aku perlu bicara dengan seseorang yang profesional," aku bilang dengan nada yang tegas. "Aku tidak bisa handle ini sendiri."

Guru BK langsung arrange appointment dengan psikolog sekolah kami.

Ruang psikolog itu nyaman—ada sofa yang empuk, cahaya yang lembut, dan banyak tumbuhan. Psikolognya, Dr. Rina, adalah seorang wanita muda dengan mata yang penuh empati.

"Ceritakan apa yang membawa kamu ke sini," dia bilang tanpa memulai dengan pertanyaan-pertanyaan formal yang menakutkan.

Aku cerita. Tentang Ayah. Tentang perasaan kosong. Tentang ketakutan. Tentang kehilangan arah.

Dr. Rina mendengarkan dengan penuh perhatian. Dia tidak memberi saran yang murah. Dia hanya membantu aku memahami apa yang sedang aku rasakan.

"Apa yang kamu alami adalah normal response terhadap kehilangan yang abnormal," kata Dr. Rina. "Mari kita bekerja bersama untuk membantu kamu menavigasi ini."

Untuk pertama kalinya, aku merasa seperti ada seseorang yang benar-benar memahami.`,
        scene_description: 'Ruang konseling yang nyaman dengan sofa dan tumbuhan',
        characters: [
            { name: 'Dr. Rina', description: 'Psikolog sekolah yang profesional dan peduli' }
        ],
        dialog: {
            character: 'Dr. Rina',
            text: '"Kehilangan itu tidak ada timeline. Jadi kita tidak perlu terburu-buru. Kita ambil waktu yang perlu untuk memproses ini, okay?"'
        },
        choices: [
            { id: 1, text: 'Memulai terapi reguler dengan Dr. Rina', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Mulai terapi dan cerita kepada keluarga tentang bantuan profesional', nextScene: 'bab4_family_crisis' },
            { id: 3, text: 'Terapi membantu, tapi aku juga perlu dukungan dari teman-teman', nextScene: 'bab4_holistic_support' }
        ]
    },

    'bab3_lowest_point': {
        chapter: 3,
        scene: 'Kamar gelap, malam terakhir sebelum crisis',
        narration: `Aku sudah tidak tahan lagi. Kesedihan itu tidak berkurang—malah semakin dalam.

Aku berbaring di kasur aku, melihat botol obat tidur di meja. Pil-pil kecil itu berbisik kepadaku, "Ini adalah jalannya. Ini adalah cara untuk tidak merasa lagi."

Aku tidak tahu berapa lama aku berbaring di sana. Waktu terasa tidak bermakna.

Sesuatu terjadi—Ibu memukul pintu kamarku dengan keras.

"BUKA PINTU SEKARANG!" teriak Ibu dari luar. Aku jarang mendengar Ibu berteriak seperti itu.

Ibu telah menemukan rencana aku di draft pesan di ponselku. Surat perpisahan yang belum dikirim.

"ANAK IBU!" Ibu berlari keluar dan memelukku dengan kuat. Dia menangis—tangisan yang paling dalam yang pernah aku dengar.

"Maaf, Bu," aku berbisik lemah. "Aku enggak bisa lagi."

"TIDAK! Kami belum selesai, Nak. Kita belum selesai. Ayah juga tidak akan menginginkan ini untuk kamu!"

Ibu langsung telepon ambulans. Aku dibawa ke rumah sakit mental.

Di sana, aku akhirnya menyadari—aku membutuhkan bantuan. Bukan hanya dari keluarga, tapi dari profesional yang tahu bagaimana caranya membawa aku kembali dari edge.

Di sini, aku akhirnya bisa mulai sembuh.`,
        scene_description: 'Kamar gelap dengan botol obat di meja samping',
        characters: [
            { name: 'Ibu', description: 'Ibu yang menyelamatkan' },
            { name: 'Paramedis', description: 'Tim paramedis yang helpful' }
        ],
        dialog: {
            character: 'Ibu',
            text: '"ANAK IBU! Kamu tidak bisa pergi! Ibu masih membutuhkanmu! Kakakmu membutuhkanmu! Kita masih punya masa depan bersama!"'
        },
        choices: [
            { id: 1, text: 'Memulai recovery di rumah sakit', nextScene: 'bab4_therapy_start' },
            { id: 2, text: 'Belajar bahwa crisis bisa menjadi turning point', nextScene: 'bab4_professional_help' },
            { id: 3, text: 'Merayakan kehidupan dan kedua kesempatan', nextScene: 'ending_recovery' }
        ]
    },

    // ADDITIONAL BAB 4 SCENES

    'bab4_self_acceptance': {
        chapter: 4,
        scene: 'Ruang konseling dengan psikolog',
        narration: `Dr. Rina membantu aku memahami bahwa menjadi sempurna bukan persyaratan untuk hidup.

"Kamu pikir kamu harus menjadi kuat untuk layak dicintai?" tanya Dr. Rina suatu hari.

Aku mengangguk lemah.

"Itu yang salah," dia lanjutkan. "Kamu layak dicintai bahkan ketika kamu sedang dalam chaos paling dalam. Bahkan ketika kamu tidak tahu arahnya. Bahkan ketika kamu gagal. Kamu layak dicintai karena kamu ada."

Kata-kata itu sederhana tapi mengubah sesuatu di dalam diriku.

Aku mulai belajar untuk menerima diri sendiri—tidak sempurna, tidak kuat, tidak punya semua jawaban.

Aku mulai belajar bahwa kelemahan itu bukan kemaluan. Itu adalah kemanusiaan.

Aku mulai belajar bahwa arah itu tidak perlu jelas. Arah itu bisa berkembang sambil aku berkembang.

Dalam sesi berikutnya dengan Dr. Rina, aku bilang, "Aku pikir aku siap untuk mulai belajar hidup lagi. Bukan kembali ke normal—normal tidak ada—tapi belajar hidup dengan cara yang baru."

Dr. Rina tersenyum. "Itu adalah langkah terbesar yang pernah kamu ambil."`,
        scene_description: 'Ruang konseling yang tenang dengan cahaya lembut',
        characters: [
            { name: 'Dr. Rina', description: 'Psikolog yang mendukung perjalanan aku' }
        ],
        dialog: {
            character: 'Dr. Rina',
            text: '"Penerimaan diri bukanlah kekalahan. Itu adalah kemenangan terbesar yang bisa kamu dapatkan. Itu adalah peace."'
        },
        choices: [
            { id: 1, text: 'Mulai fase baru pemulihan dengan mindset baru', nextScene: 'bab4_new_beginning' },
            { id: 2, text: 'Berbagi pembelajaran dengan keluarga', nextScene: 'bab4_share_family' },
            { id: 3, text: 'Memulai proyek personal yang meaningful', nextScene: 'bab5_passion_pursuit' }
        ]
    },

    'bab4_therapy_start': {
        chapter: 4,
        scene: 'Mulai sesi terapi reguler',
        narration: `Terapi itu bukan magic cure. Terapi itu adalah kerja keras.

Setiap sesi, aku dihadapkan dengan emosi-emosi yang lebih suka aku hindari. Aku diajak untuk berbicara tentang hal-hal yang sakit. Aku dibantu untuk memahami pola pikir aku yang menghancurkan.

Tapi lambat laun, aku mulai lihat progress.

Aku mulai bisa tidur 6 jam tanpa bangun di tengah malam dengan panik attack.

Aku mulai bisa makan tanpa merasa seperti ada yang memblokir tenggorokan aku.

Aku mulai bisa bicara tentang Ayah tanpa merasa seperti dunia akan berakhir.

Dr. Rina ajarkan aku teknik-teknik untuk manage anxiety—breathing exercises, journaling, mindfulness.

Paling penting, Dr. Rina mengajarkan aku bahwa recover itu tidak linear. Ada hari-hari baik dan hari-hari buruk. Dan dua-duanya itu okay.

Setelah tiga bulan terapi, aku mulai bisa bayangkan masa depan. Bukan masa depan di mana Ayah ada—itu tidak akan terjadi. Tapi masa depan di mana aku bisa hidup bermakna meski tanpa dia.`,
        scene_description: 'Ruang terapi dengan kursi yang empuk',
        characters: [
            { name: 'Dr. Rina', description: 'Terapis yang sabar' }
        ],
        dialog: {
            character: 'Dr. Rina',
            text: '"Setiap hari kamu datang ke sini, itu adalah bukti bahwa kamu peduli pada diri sendiri. Dan itu adalah hal paling courageous yang bisa kamu lakukan."'
        },
        choices: [
            { id: 1, text: 'Lanjutkan terapi dan starting to rebuild life', nextScene: 'bab4_new_beginning' },
            { id: 2, text: 'Mulai terbuka kepada orang lain tentang perjalanan recovery', nextScene: 'bab5_advocacy' },
            { id: 3, text: 'Menggunakan pembelajaran untuk membantu orang lain', nextScene: 'bab5_mentoring' }
        ]
    }


// Note: Merge this with the existing STORY_DATA object in story.js
// The scenes above should be added to the STORY_DATA object
