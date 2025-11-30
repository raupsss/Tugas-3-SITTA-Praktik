Vue.component('ba-stock-table', {
    template: '#tpl-stock',
    props: ['initialData', 'masterUpbjj', 'masterKategori'],
    data() {
        return {
            localData: JSON.parse(JSON.stringify(this.initialData)),
            filter: { upbjj: '', kategori: '', onlyReorder: false },
            sortKey: 'judul', sortDesc: false,
            showModal: false, modalMode: 'create',
            form: { kode: '', judul: '', upbjj: '', kategori: '', lokasiRak: '', qty: 0, safety: 0, catatanHTML: '' }
        };
    },
    computed: {
        processedData() {
            let result = this.localData;
            if (this.filter.upbjj) result = result.filter(item => item.upbjj === this.filter.upbjj);
            if (this.filter.upbjj && this.filter.kategori) result = result.filter(item => item.kategori === this.filter.kategori);
            if (this.filter.onlyReorder) result = result.filter(item => item.qty < item.safety || item.qty === 0);

            return result.sort((a, b) => {
                let valA = a[this.sortKey];
                let valB = b[this.sortKey];

                if (this.sortKey === 'status') {
                    const getScore = (item) => (item.qty === 0 ? 0 : (item.qty < item.safety ? 1 : 2));
                    valA = getScore(a); valB = getScore(b);
                } else if (typeof valA === 'string') {
                    valA = valA.toLowerCase(); valB = valB.toLowerCase();
                }

                if (valA < valB) return this.sortDesc ? -1 : 1;
                if (valA > valB) return this.sortDesc ? 1 : -1;
                return 0;
            });
        }
    },
    filters: { unit(val) { return val + " buah"; } },
    methods: {
        sort(key) {
            if (this.sortKey === key) this.sortDesc = !this.sortDesc;
            else { this.sortKey = key; this.sortDesc = false; }
        },
        getArrowClass(key) {
            if (this.sortKey === key) return this.sortDesc ? 'desc' : 'asc';
            return '';
        },
        resetFilter() { this.filter = { upbjj: '', kategori: '', onlyReorder: false }; },
        openModal(mode, item) {
            this.modalMode = mode;
            this.form = mode === 'edit' && item ? { ...item } : { kode: '', judul: '', upbjj: '', kategori: '', lokasiRak: '', qty: 0, safety: 0, catatanHTML: '' };
            this.showModal = true;
        },
        saveData() {
            if (this.modalMode === 'create') {
                if (this.localData.find(i => i.kode === this.form.kode)) { alert("Kode ada!"); return; }
                this.localData.push({ ...this.form });
            } else {
                const idx = this.localData.findIndex(i => i.kode === this.form.kode);
                if (idx !== -1) this.localData.splice(idx, 1, { ...this.form });
            }
            this.showModal = false;
        },
        deleteItem(item) {
            if (confirm("Hapus " + item.judul + "?")) this.localData = this.localData.filter(i => i.kode !== item.kode);
        }
    }
});