// Controlador: conecta la vista y el modelo, gestiona eventos

console.log('🚀 Controller.js cargado');

document.addEventListener('DOMContentLoaded', async function() {
    console.log('📱 DOM completamente cargado');
    
    const searchBtn = document.getElementById('searchBtn');
    const resetBtn = document.getElementById('resetBtn');
    const searchInput = document.getElementById('searchInput');
    const recommendationsElement = document.getElementById('recommendations');

    console.log('🔍 Elementos DOM encontrados:', {
        searchBtn: !!searchBtn,
        resetBtn: !!resetBtn,
        searchInput: !!searchInput,
        recommendations: !!recommendationsElement
    });

    // Verificar que el modelo esté disponible
    if (typeof RecommendationModel === 'undefined') {
        console.error('❌ RecommendationModel no está definido');
        return;
    }

    if (typeof RecommendationView === 'undefined') {
        console.error('❌ RecommendationView no está definido');
        return;
    }

    try {
        console.log('📂 Iniciando carga de datos...');
        await RecommendationModel.load();
        console.log('✅ Datos cargados:', RecommendationModel.data.length, 'elementos');
        console.log('📊 Primeros datos:', RecommendationModel.data.slice(0, 2));
    } catch (error) {
        console.error('❌ Error cargando datos:', error);
        RecommendationView.showMessage('Error al cargar los datos de recomendaciones.');
        return;
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            console.log('Botón limpiar presionado');
            RecommendationView.clear();
            if (searchInput) searchInput.value = '';
        });
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            console.log('🔍 Botón buscar presionado');
            const keyword = searchInput.value;
            if (!keyword.trim()) {
                RecommendationView.showMessage('Por favor, ingresa una palabra clave.');
                RecommendationView.scrollToResults();
                return;
            }
            console.log('🔎 Buscando:', keyword);
            const results = RecommendationModel.search(keyword);
            console.log('📊 Resultados encontrados:', results.length);
            RecommendationView.render(results, keyword);
        });
    }

    // También permitir búsqueda con Enter
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }
});
