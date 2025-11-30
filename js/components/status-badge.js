Vue.component('status-badge', {
    template: '#tpl-badge',
    props: ['qty', 'safety'],
    computed: {
        statusType() {
            if (this.qty === 0) return 'status-danger';
            if (this.qty < this.safety) return 'status-warning';
            return 'status-aman';
        },
        badgeClass() { return this.statusType; },
        badgeText() {
            if (this.qty === 0) return 'KOSONG';
            if (this.qty < this.safety) return 'MENIPIS';
            return 'AMAN';
        }
    }
});