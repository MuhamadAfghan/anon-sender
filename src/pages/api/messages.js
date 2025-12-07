let messages = [
    { id: 1, content: "Lagi ngapain nih?", isSave: true, timestamp: new Date() },
    { id: 2, content: "Kamu udah nonton film terbaru?", isSave: true, timestamp: new Date() },
    { id: 3, content: "Mau nongkrong bareng nggak besok?", isSave: true, timestamp: new Date() },
    { id: 4, content: "Ada rekomendasi tempat makan enak?", isSave: true, timestamp: new Date() },
    { id: 5, content: "Tadi baru aja ketemu teman lama, seru banget!", isSave: false, timestamp: new Date() },
    { id: 6, content: "Kamu suka dengerin lagu apa?", isSave: true, timestamp: new Date() },
    { id: 7, content: "Btw, kamu udah tau kabar si A?", isSave: false, timestamp: new Date() },
    { id: 8, content: "Punya tips buat belajar biar nggak bosan?", isSave: true, timestamp: new Date() },
    { id: 9, content: "Kenapa tiba-tiba kamu diem gitu?", isSave: true, timestamp: new Date() },
    { id: 10, content: "Gimana sih cara jadi lebih percaya diri?", isSave: false, timestamp: new Date() },
    { id: 11, content: "Aku pengen belajar fotografi, ada saran nggak?", isSave: true, timestamp: new Date() },
    { id: 12, content: "Kemarin aku coba resep masakan baru, enak banget!", isSave: false, timestamp: new Date() },
    { id: 13, content: "Menurutmu lebih enak liburan ke gunung atau pantai?", isSave: true, timestamp: new Date() },
    { id: 14, content: "Lagi sibuk apa akhir-akhir ini?", isSave: false, timestamp: new Date() },
    { id: 15, content: "Kalau weekend biasanya kamu ngapain aja?", isSave: true, timestamp: new Date() },
    { id: 16, content: "Kamu udah cobain kafe baru di dekat kampus belum?", isSave: true, timestamp: new Date() },
    { id: 17, content: "Serius kamu suka sama drama korea?", isSave: true, timestamp: new Date() },
    { id: 18, content: "Eh, kamu kemarin ke mana aja?", isSave: false, timestamp: new Date() },
    { id: 19, content: "Aku butuh bantuan buat tugas, bisa bantu nggak?", isSave: true, timestamp: new Date() },
    { id: 20, content: "Kamu tau nggak tempat beli barang murah tapi bagus?", isSave: true, timestamp: new Date() },
    { id: 21, content: "Makan bareng yuk, aku lagi laper banget nih!", isSave: false, timestamp: new Date() },
    { id: 22, content: "Apa pendapatmu tentang tren fashion sekarang?", isSave: true, timestamp: new Date() },
    { id: 23, content: "Punya ide buat jalan-jalan akhir pekan?", isSave: true, timestamp: new Date() },
    { id: 24, content: "Kamu denger kabar apa hari ini?", isSave: false, timestamp: new Date() },
    { id: 25, content: "Ayo kita workout bareng, biar sehat!", isSave: true, timestamp: new Date() },
    { id: 26, content: "Aku lagi nyari buku bagus, ada saran?", isSave: true, timestamp: new Date() },
    { id: 27, content: "Kamu udah ngerjain tugas matematika?", isSave: false, timestamp: new Date() },
    { id: 28, content: "Apa kamu suka main game?", isSave: true, timestamp: new Date() },
    { id: 29, content: "Aku kepikiran buat belajar bahasa baru, gimana menurutmu?", isSave: true, timestamp: new Date() },
    { id: 30, content: "Gimana kalau kita coba challenge masak bareng?", isSave: false, timestamp: new Date() },
    { id: 31, content: "Punya playlist musik yang seru buat dibagi?", isSave: true, timestamp: new Date() },
    { id: 32, content: "Kamu suka baca buku apa?", isSave: true, timestamp: new Date() },
    { id: 33, content: "Baru aja balik dari jogging, capek tapi puas!", isSave: false, timestamp: new Date() },
    { id: 34, content: "Gimana kabar kamu hari ini?", isSave: true, timestamp: new Date() },
    { id: 35, content: "Aku mau mulai nonton serial baru, ada rekomendasi?", isSave: true, timestamp: new Date() },
    { id: 36, content: "Eh, kamu udah makan belum?", isSave: false, timestamp: new Date() },
    { id: 37, content: "Ada rencana buat liburan akhir tahun?", isSave: true, timestamp: new Date() },
    { id: 38, content: "Menurutmu, mana yang lebih penting, uang atau kebahagiaan?", isSave: true, timestamp: new Date() },
    { id: 39, content: "Aku lagi pengen coba hobi baru, tapi bingung mulai dari mana.", isSave: false, timestamp: new Date() },
    { id: 40, content: "Kamu suka main di luar rumah atau di dalam rumah?", isSave: true, timestamp: new Date() },
    { id: 41, content: "Ada film yang pengen kamu tonton bareng?", isSave: true, timestamp: new Date() },
    { id: 42, content: "Eh, kamu tau nggak ada event seru minggu depan?", isSave: false, timestamp: new Date() },
    { id: 43, content: "Mau ikut aku ke bazaar minggu ini?", isSave: true, timestamp: new Date() },
    { id: 44, content: "Punya tips buat bikin konten media sosial yang menarik?", isSave: true, timestamp: new Date() },
    { id: 45, content: "Lagi nyari ide buat project kreatif, ada saran?", isSave: false, timestamp: new Date() },
    { id: 46, content: "Kamu suka jalan-jalan ke tempat bersejarah nggak?", isSave: true, timestamp: new Date() },
    { id: 47, content: "Punya cerita lucu akhir-akhir ini?", isSave: true, timestamp: new Date() },
    { id: 48, content: "Aku kepikiran buat coba diet sehat, menurutmu gimana?", isSave: false, timestamp: new Date() },
    { id: 49, content: "Kamu suka nonton YouTube, channel favoritmu apa?", isSave: true, timestamp: new Date() },
    { id: 50, content: "Ada tantangan seru yang bisa kita coba?", isSave: true, timestamp: new Date() },
    { id: 51, content: "Eh, kamu tau nggak ada promo diskon gede di mal?", isSave: false, timestamp: new Date() },
    { id: 52, content: "Aku mau coba resep kue baru, mau ikut?", isSave: true, timestamp: new Date() },
    { id: 53, content: "Kamu punya tips supaya cepat belajar bahasa Inggris?", isSave: true, timestamp: new Date() },
    { id: 54, content: "Lagi nyari tempat buat staycation nih, ada ide?", isSave: false, timestamp: new Date() },
    { id: 55, content: "Kamu lebih suka musik pop atau rock?", isSave: true, timestamp: new Date() },
    { id: 56, content: "Punya trik supaya nggak bosen di rumah?", isSave: true, timestamp: new Date() },
    { id: 57, content: "Kemarin aku nemu tempat makan yang enak banget!", isSave: false, timestamp: new Date() },
    { id: 58, content: "Kamu pernah coba yoga? Gimana rasanya?", isSave: true, timestamp: new Date() },
    { id: 59, content: "Eh, kamu lebih suka kerja kelompok atau sendiri?", isSave: true, timestamp: new Date() },
    { id: 60, content: "Aku lagi belajar desain grafis, ada tips nggak?", isSave: false, timestamp: new Date() },
    { id: 61, content: "Mau join aku main game malam ini?", isSave: true, timestamp: new Date() },
    { id: 62, content: "Kamu lebih suka nonton film di bioskop atau streaming?", isSave: true, timestamp: new Date() },
    { id: 63, content: "Aku baru aja beli buku baru nih, mau pinjam?", isSave: false, timestamp: new Date() },
    { id: 64, content: "Punya rekomendasi film horor seru?", isSave: true, timestamp: new Date() },
    { id: 65, content: "Kamu suka main game online atau offline?", isSave: true, timestamp: new Date() },
    { id: 66, content: "Aku lagi nyari tempat les bahasa Inggris, ada saran?", isSave: false, timestamp: new Date() },
    { id: 67, content: "Kamu lebih suka nonton film komedi atau drama?", isSave: true, timestamp: new Date() },
    { id: 68, content: "Aku lagi nyari tempat makan enak, ada rekomendasi?", isSave: true, timestamp: new Date() },
    { id: 69, content: "Punya tips biar bisa tidur nyenyak?", isSave: false, timestamp: new Date() },
    { id: 70, content: "Kamu suka main game strategi atau action?", isSave: true, timestamp: new Date() },
    { id: 71, content: "Aku lagi nyari tempat beli baju murah, ada saran?", isSave: true, timestamp: new Date() },
    { id: 72, content: "Kamu lebih suka nonton film romantis atau thriller?", isSave: true, timestamp: new Date() },
    { id: 73, content: "Aku lagi nyari tempat les musik, ada rekomendasi?", isSave: false, timestamp: new Date() },
    { id: 74, content: "Punya tips biar bisa bangun pagi dengan semangat?", isSave: true, timestamp: new Date() },
    { id: 75, content: "Kamu suka main game RPG atau FPS?", isSave: true, timestamp: new Date() },
    { id: 76, content: "Aku lagi nyari tempat beli sepatu murah, ada saran?", isSave: true, timestamp: new Date() },
    { id: 77, content: "Kamu lebih suka nonton film animasi atau dokumenter?", isSave: false, timestamp: new Date() },
];
  
export default function handler(req, res) {
    let page;
    let limit;
    let paginatedMessages = messages;
    let totalPages = 1;

    // get saved messages
    if (req.query.isSave ) {
        const savedMessages = messages.filter((msg) => msg.isSave);
        messages = savedMessages;
        return res.status(200).json({ messages: savedMessages });
    }

    if (req.query.page && req.query.limit) {
        page = req.query.page;
        limit = req.query.limit;
        const pageNumber = parseInt(page, 10);
        const limitNumber = parseInt(limit, 10);

        const startIndex = (pageNumber - 1) * limitNumber;
        const endIndex = startIndex + limitNumber;

        paginatedMessages = messages.slice(startIndex, endIndex);
        totalPages = Math.ceil(messages.length / limitNumber);
    } else {
        page = 0;
        limit = 10;
    }

    // search id
    if (req.query.id) {
        const { id } = req.query;
        const message = messages.find((msg) => msg.id === parseInt(id));
        return res.status(200).json({ message });
    }

    res.status(200).json({ messages: paginatedMessages, totalPages });
}