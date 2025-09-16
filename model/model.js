// Modelo: gestiona los datos de recomendaciones
console.log('🗃️ Model.js cargado');

const RecommendationModel = {
    data: [],
    async load() {
        try {
            console.log('📥 Cargando datos del JSON...');
            const response = await fetch('../public/destinations.json');
            console.log('🌐 Response status:', response.status);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.data = await response.json();
            console.log('✅ Datos cargados exitosamente:', this.data.length, 'elementos');
            console.log('📋 Primer elemento:', this.data[0]);
        } catch (error) {
            console.error('❌ Error cargando JSON:', error);
            throw error;
        }
    },
    search(keyword) {
        console.log('🔎 Buscando palabra clave:', keyword);
        const k = keyword.trim().toLowerCase();
        console.log('🔤 Palabra normalizada:', k);
        
        let results = [];
        
        if (["playa", "playas"].includes(k)) {
            results = this.data.filter(item => item.type === "playa");
        } else if (["templo", "templos"].includes(k)) {
            results = this.data.filter(item => item.type === "templo");
        } else if (["país", "pais", "países", "paises"].includes(k)) {
            results = this.data.filter(item => item.type === "país");
        } else if (["ciudad", "ciudades"].includes(k)) {
            results = this.data.filter(item => item.type === "ciudad");
        } else {
            results = this.data.filter(item =>
                item.name.toLowerCase().includes(k) ||
                item.country.toLowerCase().includes(k) ||
                item.description.toLowerCase().includes(k) ||
                item.type.toLowerCase().includes(k)
            );
        }
        
        console.log('📊 Resultados encontrados:', results.length);
        console.log('📝 Resultados:', results);
        return results;
    }
};
