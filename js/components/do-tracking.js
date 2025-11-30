Vue.component('do-tracking', {
    template: '#tpl-tracking',
    props: ['initialTracking', 'masterPaket', 'masterUpbjj', 'masterEkspedisi'],
    data() {
        return {
            localTracking: this.initialTracking,
            keyword: '',
            searchResult: [], // [REQ 3] Array untuk menampung banyak hasil
            hasSearched: false,
            form: {
                nim: '',
                nama: '',
                ekspedisi: '',
                paketKode: '',
                // Default tanggal hari ini (YYYY-MM-DD untuk input type=date)
                tanggalInput: new Date().toISOString().slice(0, 10),
                totalHarga: 0
            }
        };
    },
    computed: {
        generatedDONumber() {
            const count = this.localTracking.length + 1;
            return `DO${new Date().getFullYear()}-${count.toString().padStart(3, '0')}`;
        },
        selectedPaketDetail() {
            return this.masterPaket.find(p => p.kode === this.form.paketKode);
        }
    },
    watch: {
        'form.paketKode': function(newVal) {
            const p = this.masterPaket.find(i => i.kode === newVal);
            this.form.totalHarga = p ? p.harga : 0;
        }
    },
    filters: {
        currency(v) { return "Rp " + (v || 0).toLocaleString('id-ID'); }
    },
    methods: {
        // Helper: Format Tanggal Indonesia (dd MMMM yyyy)
        formatDateIndo(dateString) {
            if (!dateString) return "-";
            const date = new Date(dateString);
            return date.toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            }); // Output: 25 Agustus 2025
        },

        // Helper: Format Waktu Lokal (untuk history)
        getLocalTime() {
            return new Date().toLocaleString('id-ID', {
                day: 'numeric', month: 'short', year: 'numeric',
                hour: '2-digit', minute: '2-digit', second: '2-digit'
            });
        },

        getStatusClass(status) {
            if(status === 'Diproses') return 'status-warning';
            if(status === 'Terkirim') return 'status-aman';
            return 'status-warning';
        },

        // [REQ 3] Logic Search Multi Result
        performSearch() {
            this.hasSearched = true;
            const key = this.keyword.toLowerCase();

            // Filter semua data yang cocok (bukan find)
            const results = this.localTracking.filter(t =>
                t.nomorDO.toLowerCase().includes(key) ||
                t.nim.includes(key)
            );

            // Tambahkan property reaktif 'newLogInput' ke setiap hasil untuk form update status individual
            this.searchResult = results.map(item => ({
                ...item,
                newLogInput: '' // Field sementara untuk input status baru
            }));
        },

        resetSearch() {
            this.keyword = '';
            this.searchResult = [];
            this.hasSearched = false;
        },

        // [REQ 1] Create DO dengan Format Tanggal
        createNewDO() {
            if (!this.form.nim || !this.form.nama || !this.form.ekspedisi) {
                return alert("Mohon lengkapi semua data!");
            }

            // Format Tanggal Kirim menjadi "25 Agustus 2025" sebelum disimpan
            const formattedDate = this.formatDateIndo(this.form.tanggalInput);

            const newDO = {
                nomorDO: this.generatedDONumber,
                nim: this.form.nim,
                nama: this.form.nama,
                status: 'Diproses',
                ekspedisi: this.form.ekspedisi,
                paket: this.form.paketKode,
                total: this.form.totalHarga,
                tanggalKirim: formattedDate, // Simpan format text [REQ 1]
                perjalanan: [
                    {
                        waktu: this.getLocalTime(),
                        keterangan: "DO Dibuat"
                    }
                ]
            };

            this.localTracking.push(newDO);
            alert("DO Berhasil Dibuat: " + newDO.nomorDO);

            // Reset Form (kecuali tanggal, biarkan hari ini)
            this.form.nim = '';
            this.form.nama = '';
        },

        // [REQ 2] Logic Tambah Status Progress
        addProgress(item) {
            if (!item.newLogInput) return alert("Keterangan tidak boleh kosong");

            // Cari referensi objek asli di localTracking agar data terupdate secara global
            const originalItem = this.localTracking.find(t => t.nomorDO === item.nomorDO);

            if (originalItem) {
                originalItem.perjalanan.unshift({ // Tambah ke paling atas (unshift)
                    waktu: this.getLocalTime(), // Auto date [REQ 2]
                    keterangan: item.newLogInput // Input user [REQ 2]
                });

                // Update status utama (opsional)
                originalItem.status = "Dalam Perjalanan";

                // Clear input
                item.newLogInput = '';

                // Force update UI karena memanipulasi deep object array
                this.$forceUpdate();
            }
        }
    }
});