const app = new Vue({
    el: '#app',
    data: {
        currentTab: 'home',
        state: {
            upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar", "Bogor"], // Bogor Ditambahkan
            kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
            pengirimanList: [],
            paket: [],
            tracking: [],
            stok: [
                // Data Asli
                { kode: "EKMA4116", judul: "Pengantar Manajemen", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A3", qty: 28, safety: 20, catatanHTML: "<em>Edisi 2024</em>" },
                { kode: "EKMA4115", judul: "Pengantar Akuntansi", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A4", qty: 7, safety: 15, catatanHTML: "<strong>Cover baru</strong>" },
                // 10 Data Dummy Baru
                { kode: "STAT4111", judul: "Statistik Sosial", kategori: "MK Wajib", upbjj: "Bogor", lokasiRak: "R5-A1", qty: 45, safety: 10, catatanHTML: "" },
                { kode: "ADPU4410", judul: "Kebijakan Publik", kategori: "MK Pilihan", upbjj: "Padang", lokasiRak: "R2-B3", qty: 5, safety: 10, catatanHTML: "<span style='color:red'>Best Seller</span>" },
                { kode: "PANG4322", judul: "Teknologi Pangan", kategori: "Praktikum", upbjj: "Denpasar", lokasiRak: "R4-C2", qty: 15, safety: 5, catatanHTML: "" },
                { kode: "HKUM4209", judul: "Ilmu Negara", kategori: "MK Wajib", upbjj: "Makassar", lokasiRak: "R1-D5", qty: 0, safety: 20, catatanHTML: "<b>Kosong dari pusat</b>" },
                { kode: "IPEM4317", judul: "Birokrasi Indonesia", kategori: "MK Pilihan", upbjj: "Jakarta", lokasiRak: "R3-A2", qty: 30, safety: 15, catatanHTML: "" },
                { kode: "LUHT4212", judul: "Psikologi Belajar", kategori: "Problem-Based", upbjj: "Surabaya", lokasiRak: "R6-B1", qty: 8, safety: 10, catatanHTML: "" },
                { kode: "SKOM4316", judul: "Komunikasi Antar Budaya", kategori: "MK Wajib", upbjj: "Bogor", lokasiRak: "R5-C3", qty: 22, safety: 10, catatanHTML: "" },
                { kode: "LING1101", judul: "Linguistik Umum", kategori: "MK Pilihan", upbjj: "Padang", lokasiRak: "R2-A4", qty: 18, safety: 12, catatanHTML: "" },
                { kode: "BIOL4317", judul: "Ekologi Manusia", kategori: "Praktikum", upbjj: "Jakarta", lokasiRak: "R3-C1", qty: 4, safety: 8, catatanHTML: "<i>Kit rentan pecah</i>" },
                { kode: "ISIP4216", judul: "Metode Penelitian Sosial", kategori: "MK Wajib", upbjj: "Surabaya", lokasiRak: "R6-D2", qty: 50, safety: 25, catatanHTML: "" }
            ]
        }
    },
    async created() {
        const data = await ApiService.getData();
        if (data) {
            this.state.pengirimanList = data.pengirimanList;
            this.state.paket = data.paket;
            this.state.tracking = data.tracking;
            // Tips: Jika ingin data stok dari JSON juga, gunakan concat.
        }
    }
});