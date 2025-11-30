const ApiService = {
    async getData() {
        try {
            const response = await fetch('data/dataBahanAjar.json');
            const data = await response.json();
            // Normalisasi data tracking (dari object key dynamic ke array flat)
            const normalizedTracking = [];
            if (data.tracking) {
                data.tracking.forEach(item => {
                    const keys = Object.keys(item);
                    keys.forEach(key => {
                        normalizedTracking.push({ nomorDO: key, ...item[key] });
                    });
                });
            }
            data.tracking = normalizedTracking;
            return data;
        } catch (error) {
            console.error("Gagal load data, gunakan data dummy", error);
            return null;
        }
    }
};