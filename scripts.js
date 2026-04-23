/* Navbar Scroll Effect */
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('scrolled', scrollY > 50);
});

/* Product Filtering (Shop Page only) */
function filterProducts(category) {
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.display = (category === 'all' || card.dataset.category === category) ? 'block' : 'none';
    });
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', category === 'all' ? btn.textContent === 'All' : btn.textContent.toLowerCase().includes(category));
    });
}
