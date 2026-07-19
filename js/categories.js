// ==========================================
// Categories Module
// ==========================================

export function initializeCategories(

    laptops,
    mobiles,
    headphones,
    watches,
    monitors,

    allProducts,

    displayProducts,

    featuredProducts

){

    function filterCategory(category){

        const filtered = allProducts().filter(product =>

            product.category === category

        );

        displayProducts(filtered);

        featuredProducts?.scrollIntoView({

            behavior:"smooth"

        });

    }

    laptops?.addEventListener("click",()=>{

        filterCategory("Laptops");

    });

    mobiles?.addEventListener("click",()=>{

        filterCategory("Mobiles");

    });

    headphones?.addEventListener("click",()=>{

        filterCategory("Headphones");

    });

    watches?.addEventListener("click",()=>{

        filterCategory("Smart Watches");

    });

    monitors?.addEventListener("click",()=>{

        filterCategory("Monitors");

    });

}