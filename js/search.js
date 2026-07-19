// ==========================================
// Search Module
// ==========================================

export function initializeSearch(searchInput, searchBtn, allProducts, displayProducts, featuredProducts) {

    function searchProducts() {

        const text = searchInput.value.toLowerCase().trim();

        const filteredProducts = allProducts().filter(product =>
            product.name.toLowerCase().includes(text)
        );

        displayProducts(filteredProducts);

        featuredProducts.scrollIntoView({
            behavior: "smooth"
        });

    }

    searchInput.addEventListener("keyup", searchProducts);
    searchBtn.addEventListener("click", searchProducts);

}