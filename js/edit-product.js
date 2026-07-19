// =====================================================
// TechDeals Secure Edit Product
// =====================================================

import { db } from "../firebase/firebase.js";

import {
    doc,
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

import { protectAdminPage } from "./adminGuard.js";

// =====================================================
// Product ID
// =====================================================

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// =====================================================
// Elements
// =====================================================

const name = document.getElementById("name");
const price = document.getElementById("price");
const category = document.getElementById("category");
const image = document.getElementById("image");
const link = document.getElementById("link");
const description = document.getElementById("description");
const updateBtn = document.getElementById("updateBtn");

// =====================================================
// Protect Page
// =====================================================

protectAdminPage(async () => {

    loadProduct();

});

// =====================================================
// Load Product
// =====================================================

async function loadProduct() {

    try {

        const productRef = doc(db, "products", productId);

        const productSnap = await getDoc(productRef);

        if (!productSnap.exists()) {

            alert("Product not found.");

            window.location.href = "manage-products.html";

            return;

        }

        const product = productSnap.data();

        name.value = product.name || "";
        price.value = product.price || "";
        category.value = product.category || "";
        image.value = product.image || "";
        link.value = product.link || "";
        description.value = product.description || "";

    } catch (error) {

        console.error(error);

        alert("Failed to load product.");

    }

}

// =====================================================
// Update Product
// =====================================================

updateBtn.addEventListener("click", async () => {

    try {

        await updateDoc(doc(db, "products", productId), {

            name: name.value.trim(),

            price: Number(price.value),

            category: category.value,

            image: image.value.trim(),

            link: link.value.trim(),

            description: description.value.trim()

        });

        alert("✅ Product Updated Successfully");

        window.location.href = "manage-products.html";

    } catch (error) {

        console.error(error);

        alert("Unable to update product.");

    }

});

console.log("✅ Secure Edit Product Loaded");