import { db } from "../firebase/firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

const productGrid = document.getElementById("productGrid");
const categoryTitle = document.getElementById("categoryTitle");

const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get("category");

categoryTitle.textContent = category;

async function loadProducts() {

    productGrid.innerHTML = "";

    const querySnapshot = await getDocs(collection(db, "products"));

    let allProducts = [];

    querySnapshot.forEach((doc) => {
        allProducts.push({
            id: doc.id,
            ...doc.data()
        });
    });

    const filteredProducts = allProducts.filter(product =>
        product.category === category
    );

    displayProducts(filteredProducts);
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
                <p>${product.description.substring(0,80)}...</p>

                <a href="${product.link}" target="_blank">
                    <button>Buy on Amazon</button>
                </a>
            </div>
        `;
    });

}

loadProducts();

window.openProduct = function(productId) {

    window.location.href = `product-details.html?id=${productId}`;

}