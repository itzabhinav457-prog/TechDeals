import { db } from "../firebase/firebase.js";

import {
    doc,
    getDoc,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

const productDetails = document.getElementById("productDetails");
const relatedProducts = document.getElementById("relatedProducts");

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

loadProduct();

async function loadProduct() {

    const docRef = doc(db, "products", productId);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        productDetails.innerHTML = "<h2>Product not found.</h2>";
        return;
    }

    const product = docSnap.data();

    productDetails.innerHTML = `

    <div class="details-card">

        <img src="${product.image}" alt="${product.name}">

        <div class="details-info">

            <h1>${product.name}</h1>

            <p class="deal-badge">🔥 Limited Time Deal</p>

            <div class="rating">
                ⭐⭐⭐⭐⭐ <span>(4.8/5)</span>
            </div>

            <h2>₹${product.price}</h2>

            <div class="product-actions">

                <button id="wishlistBtn" class="wishlist-btn">
                    <i class="fa-regular fa-heart"></i>
                    Add to Wishlist
                </button>

                <a href="${product.link}" target="_blank">
                    <button class="buy-btn">
                        <i class="fa-solid fa-cart-shopping"></i>
                        Buy on Amazon
                    </button>
                </a>

            </div>

            <p>${product.description}</p>

            <h3>Specifications</h3>

            <ul class="specs">

                <li><strong>Brand:</strong> ${product.brand || "N/A"}</li>

                <li><strong>Processor:</strong> ${product.processor || "N/A"}</li>

                <li><strong>RAM:</strong> ${product.ram || "N/A"}</li>

                <li><strong>Storage:</strong> ${product.storage || "N/A"}</li>

                <li><strong>Display:</strong> ${product.display || "N/A"}</li>

                <li><strong>Graphics:</strong> ${product.graphics || "N/A"}</li>

            </ul>

        </div>

    </div>

    `;

    loadRelatedProducts(product.category, productId);

}

async function loadRelatedProducts(category, currentProductId) {

    const snapshot = await getDocs(collection(db, "products"));

    let html = "";

    snapshot.forEach((doc) => {

        const product = {

            id: doc.id,

            ...doc.data()

        };

        if (

            product.category === category &&
            product.id !== currentProductId

        ) {

            html += `

            <div class="product-card"
                 onclick="window.location.href='product-details.html?id=${product.id}'">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

            </div>

            `;

        }

    });

    relatedProducts.innerHTML = html;

}