import { db } from "../firebase/firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const featuredProducts = document.getElementById("featuredProducts");

const laptops = document.getElementById("laptops");
const mobiles = document.getElementById("mobiles");
const headphones = document.getElementById("headphones");
const watches = document.getElementById("watches");
const monitors = document.getElementById("monitors");

let allProducts = [];

async function loadProducts() {
    console.log("products.js loaded");

    productGrid.innerHTML = "";

    const querySnapshot = await getDocs(collection(db, "products"));

    allProducts = [];

    querySnapshot.forEach((doc) => {
    allProducts.push({
        id: doc.id,
        ...doc.data()
    });
});
    console.log(allProducts);

   const laptops = allProducts.filter(product =>
    product.category === "Laptops"
);

displayProducts(laptops); 
}
function displayProducts(products) {

    productGrid.innerHTML = "";

    if (products.length === 0) {
        productGrid.innerHTML = "<h2>No products found.</h2>";
        return;
    }

    products.forEach((product) => {

        productGrid.innerHTML += `
    <div class="product-card" onclick="openProduct('${product.id}')">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <p>${product.description.substring(0, 80)}...</p>

                <a href="${product.link}" target="_blank">
                    <button>Buy on Amazon</button>
                </a>
            </div>
        `;
    });

}

function searchProducts() {

    const text = searchInput.value.toLowerCase().trim();

    const filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(text)
    );

    displayProducts(filteredProducts);

    featuredProducts.scrollIntoView({
        behavior: "smooth"
    });

}
searchInput.addEventListener("keyup", searchProducts);

searchBtn.addEventListener("click", searchProducts);
loadProducts();

laptops.addEventListener("click", () => {
    const filtered = allProducts.filter(product =>
        product.category === "Laptops"
    );
    displayProducts(filtered);
    featuredProducts.scrollIntoView({ behavior: "smooth" });
});

mobiles.addEventListener("click", () => {
    const filtered = allProducts.filter(product =>
        product.category === "Mobiles"
    );
    displayProducts(filtered);
    featuredProducts.scrollIntoView({ behavior: "smooth" });
});

headphones.addEventListener("click", () => {
    const filtered = allProducts.filter(product =>
        product.category === "Headphones"
    );
    displayProducts(filtered);
    featuredProducts.scrollIntoView({ behavior: "smooth" });
});

watches.addEventListener("click", () => {
    const filtered = allProducts.filter(product =>
        product.category === "Smart Watches"
    );
    displayProducts(filtered);
    featuredProducts.scrollIntoView({ behavior: "smooth" });
});

monitors.addEventListener("click", () => {
    const filtered = allProducts.filter(product =>
        product.category === "Monitors"
    );
    displayProducts(filtered);
    featuredProducts.scrollIntoView({ behavior: "smooth" });
});