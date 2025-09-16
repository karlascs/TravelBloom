// Vista: renderiza los resultados y la interfaz
console.log('🎨 View.js cargado');

const RecommendationView = {
    get recommendationsSection() {
        const element = document.getElementById('recommendations');
        console.log('🎯 Elemento recommendations encontrado:', !!element);
        return element;
    },
    clear() {
        console.log('🧹 Limpiando vista...');
        if (this.recommendationsSection) {
            this.recommendationsSection.innerHTML = '';
            console.log('✅ Vista limpiada');
        } else {
            console.error('❌ No se pudo limpiar: elemento recommendations no encontrado');
        }
    },
    showMessage(msg) {
        console.log('💬 Mostrando mensaje:', msg);
        if (this.recommendationsSection) {
            this.recommendationsSection.innerHTML = `<p style="color: #e0e0e0; text-align: center; padding: 20px;">${msg}</p>`;
        } else {
            console.error('❌ No se pudo mostrar mensaje: elemento recommendations no encontrado');
        }
    },
    render(recommendations, searchTerm = '') {
        console.log('🖼️ Renderizando recomendaciones:', recommendations.length);
        
        if (!this.recommendationsSection) {
            console.error('❌ Elemento recommendations no encontrado');
            return;
        }
        
        if (!recommendations.length) {
            console.log('📭 No hay resultados para mostrar');
            this.showMessage(`No se encontraron recomendaciones para "${searchTerm}".`);
            this.scrollToResults();
            return;
        }
        
        console.log('🎨 Generando HTML para', recommendations.length, 'elementos');
        
        // Agregar encabezado con término de búsqueda
        const searchHeader = searchTerm ? 
            `<div class="search-results-header">
                <h2>Resultados para: "${searchTerm}"</h2>
                <p>Se encontraron ${recommendations.length} resultado${recommendations.length > 1 ? 's' : ''}</p>
            </div>` : '';
        
        const cardsHTML = recommendations.map(item => `
            <div class="recommendation-card">
                <img src="../public/${item.imageUrl}" alt="${item.name}" onerror="this.src='../public/vinadelmar.png'">
                <h3>${item.name}</h3>
                <p><strong>País:</strong> ${item.country}</p>
                <p>${item.description}</p>
                ${item.timezone ? `<p><strong>Hora local:</strong> ${this.getLocalTime(item.timezone)}</p>` : ''}
            </div>
        `).join('');
        
        this.recommendationsSection.innerHTML = searchHeader + cardsHTML;
        console.log('✅ HTML generado y insertado');
        
        // Hacer scroll automático a los resultados
        this.scrollToResults();
    },
    scrollToResults() {
        if (this.recommendationsSection) {
            // Esperar un poco para que el DOM se actualice
            setTimeout(() => {
                this.recommendationsSection.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
            }, 100);
        }
    },
    getLocalTime(timezone) {
        if (!timezone) return '';
        try {
            const options = { timeZone: timezone, hour12: true, hour: 'numeric', minute: 'numeric', second: 'numeric' };
            return new Date().toLocaleTimeString('es-MX', options);
        } catch (e) {
            return '';
        }
    }
};
