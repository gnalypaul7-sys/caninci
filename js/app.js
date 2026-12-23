// Logique de l'application CaninCI

document.addEventListener('DOMContentLoaded', function() {
    // Afficher les produits au chargement
    displayProducts('all');

    // Gestion des filtres
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            // Filtrer les produits
            const category = this.dataset.category;
            displayProducts(category);
        });
    });
});

function displayProducts(category) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';

    // Filtrer les produits par catégorie
    const filteredProducts = category === 'all'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === category);

    // Créer les cartes produits
    filteredProducts.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    const whatsappUrl = `https://wa.me/${product.whatsapp}?text=Bonjour, je suis intéressé par ${encodeURIComponent(product.name)}`;

    card.innerHTML = `
        <div class="product-image">${product.image}</div>
        <div class="product-info">
            <span class="product-category">${product.categoryLabel}</span>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">${product.price}</div>
            <a href="${whatsappUrl}" target="_blank" class="product-contact">
                📱 Commander sur WhatsApp
            </a>
        </div>
    `;

    return card;
}

// Smooth scroll pour les liens d'ancrage
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
