// =====================================================
// TechDeals - Secure Manage Products
// =====================================================

import { auth, db } from "../firebase/firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import {
    collection,
    getDocs,
    deleteDoc,
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

// =====================================================
// Elements
// =====================================================

const productTable = document.getElementById("productTable");

// =====================================================
// Protect Page
// =====================================================

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    try {

        // Check Admin Permission

        const adminRef = doc(db, "admins", user.uid);

        const adminSnap = await getDoc(adminRef);

        if (!adminSnap.exists()) {

            alert("Access Denied!");

            await signOut(auth);

            window.location.href = "../index.html";

            return;

        }

        // Load Products

        loadProducts();

    } catch (error) {

        console.error(error);

        window.location.href = "../index.html";

    }

});

// =====================================================
// Load Products
// =====================================================

async function loadProducts() {

    try {

        productTable.innerHTML = "";

        const snapshot = await getDocs(
            collection(db, "products")
        );

        snapshot.forEach((productDoc) => {

            const product = productDoc.data();

            productTable.innerHTML += `
                <tr>

                    <td>

                        <img src="${product.image}" width="80">

                    </td>

                    <td>${product.name}</td>

                    <td>₹${product.price}</td>

                    <td>${product.category}</td>

                    <td>

                        <button onclick="editProduct('${productDoc.id}')">

                            Edit

                        </button>

                        <button onclick="deleteProduct('${productDoc.id}')">

                            Delete

                        </button>

                    </td>

                </tr>
            `;

        });

    } catch (error) {

        console.error(error);

    }

}

// =====================================================
// Delete Product
// =====================================================

window.deleteProduct = async function(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {

        await deleteDoc(doc(db, "products", id));

        alert("✅ Product Deleted");

        loadProducts();

    } catch (error) {

        console.error(error);

        alert("Unable to delete product.");

    }

};

// =====================================================
// Edit Product
// =====================================================

window.editProduct = function(id) {

    window.location.href =
        `edit-product.html?id=${id}`;

};

console.log("✅ Secure Manage Products Loaded");