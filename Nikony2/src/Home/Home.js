const btnOscuroMain = () => {
    // 1. CORRECCIÓN SINTAXIS: Usar paréntesis para llamar a las funciones
    const main = document.querySelector('main');
    const btn = document.getElementById('ModoOscuro');
    
    // Definimos las constantes de color para claridad
    const DARK_BG = "black";
    const LIGHT_BG = "white";
    const DARK_TEXT = "white";
    const LIGHT_TEXT = "black";

    if (btn && main) {
        // Establecer un estado inicial si no lo tiene CSS (por defecto, Light)
        if (!main.style.backgroundColor) {
            main.style.backgroundColor = LIGHT_BG;
            main.style.color = LIGHT_TEXT;
        }

        // Añadir transición (si no está en CSS)
        main.style.transition = "background-color 0.5s ease, color 0.5s ease";
        
        btn.addEventListener("click", () => {
            
            // 2. CORRECCIÓN LÓGICA: Comprobar el estado actual con '==='
            if (main.style.backgroundColor === DARK_BG) {
                // Si está oscuro, cambiar a modo claro
                main.style.backgroundColor = LIGHT_BG;
                main.style.color = LIGHT_TEXT;
                btn.textContent = "Modo Oscuro";
            } else {
                // Si está claro, cambiar a modo oscuro
                main.style.backgroundColor = DARK_BG;
                main.style.color = DARK_TEXT;
                btn.textContent = "Modo Claro";
            }
        });

        // Configurar el texto inicial del botón
        btn.textContent = main.style.backgroundColor === DARK_BG ? "Modo Claro" : "Modo Oscuro";

    } else {
        console.error("Falta el botón 'ModoOscuro' o el elemento <main>.");
    }
}

btnOscuroMain();


// --- INICIO DEL NUEVO CÓDIGO JS PARA EL SLIDER ---

document.addEventListener('DOMContentLoaded', () => {
    // Solo si los elementos del slider existen en el DOM, ejecutar la lógica
    const sliderContent = document.getElementById('slider-content');
    const prevButton = document.getElementById('prev-button');
    const nextButton = document.getElementById('next-button');

    if (sliderContent && prevButton && nextButton) {
        const recommendedItems = [
            {
                name: "Barber lic100",
                rating: "4.9",
                reviews: "128 reseñas",
                address: "calle los crucellos 36 bajo, 29011, Santander",
                sponsored: true,
                image: "https://images.unsplash.com/photo-1590007064791-7d6ed58f1cfc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            },
            {
                name: "Barbería •ISMAEL AYALA•",
                rating: "4.9",
                reviews: "929 reseñas",
                address: "Calle Medina, N77, 11402, Jerez de la Frontera",
                sponsored: true,
                image: "https://images.unsplash.com/photo-1590007064791-7d6ed58f1cfc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            },
            {
                name: "Peluquería Barbería Samuel G...",
                rating: "5.0",
                reviews: "966 reseñas",
                address: "Calle General Mas de Gamtinde, 41, 35006, Las Palmas de Gran Canaria",
                sponsored: true,
                image: "https://images.unsplash.com/photo-1590007064791-7d6ed58f1cfc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            },
            {
                name: "Brooklyn Barber Shop Paterna",
                rating: "4.8",
                reviews: "942 reseñas",
                address: "Avenida Vicente Montes 62, Bajo A - 46980, Paterna",
                sponsored: true,
                image: "https://images.unsplash.com/photo-1590007064791-7d6ed58f1cfc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            },
            {
                name: "Peluquería El Barbero",
                rating: "4.7",
                reviews: "500 reseñas",
                address: "Ronda del María, 10, 29017, Málaga",
                sponsored: true,
                image: "https://images.unsplash.com/photo-1590007064791-7d6ed58f1cfc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            },
            {
                name: "Corte y Estilo",
                rating: "4.9",
                reviews: "300 reseñas",
                address: "Calle Nueva, 5, 41001, Sevilla",
                sponsored: false,
                image: "https://images.unsplash.com/photo-1590007064791-7d6ed58f1cfc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            }
        ];

        function createCard(item) {
            const card = document.createElement('div');
            card.classList.add('slider-card');

            card.innerHTML = `
                <div class="card-image-container">
                    <img src="${item.image}" alt="${item.name}" class="card-image">
                    <div class="rating-badge">${item.rating} (${item.reviews})</div>
                </div>
                <div class="card-info">
                    <div class="card-title">${item.name}</div>
                    <div class="card-address">${item.address}</div>
                    ${item.sponsored ? '<div class="card-sponsored">Patrocinado</div>' : ''}
                </div>
            `;
            return card;
        }

        // 1. Añadir todas las tarjetas al slider
        recommendedItems.forEach(item => {
            sliderContent.appendChild(createCard(item));
        });

        // 2. Lógica de Desplazamiento
        const cardWidth = 300; // Ancho de la tarjeta (280px) + margen derecho (20px)
        let currentIndex = 0;

        function updateSliderPosition() {
            // Utilizamos el transform para desplazar el contenido
            sliderContent.style.transform = `translateX(${-currentIndex * cardWidth}px)`;
        }

        prevButton.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateSliderPosition();
            }
        });

        nextButton.addEventListener('click', () => {
            // Calcular cuántas tarjetas caben en la vista actual
            const containerWidth = sliderContent.parentElement.offsetWidth;
            const visibleCards = Math.floor(containerWidth / cardWidth);
            
            // Límite de desplazamiento: no ir más allá del punto donde la última tarjeta es visible
            const maxIndex = recommendedItems.length - visibleCards;

            if (currentIndex < maxIndex) {
                currentIndex++;
                updateSliderPosition();
            } else if (currentIndex < recommendedItems.length - 1) { 
                // Permite un último desplazamiento si aún no se ve la última tarjeta completamente
                currentIndex++;
                updateSliderPosition();
            }
        });

        // Inicializar la posición del slider
        updateSliderPosition();
    }
});

// --- FIN DEL NUEVO CÓDIGO JS PARA EL SLIDER ---