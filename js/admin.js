// =====================================================
// TechDeals Admin - Secure Add Product
// =====================================================

import { auth, db } from "../firebase/firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import {
    collection,
    addDoc,
    doc,
    getDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

// =====================================================
// Elements
// =====================================================

const saveBtn = document.getElementById("saveBtn");

let adminVerified = false;

// =====================================================
// Protect Page
// =====================================================

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    try {

        const adminRef = doc(db, "admins", user.uid);
        const adminSnap = await getDoc(adminRef);

        if (!adminSnap.exists()) {

            alert("Access Denied!");

            await signOut(auth);

            window.location.href = "../index.html";
            return;
        }

        adminVerified = true;

        console.log("✅ Admin Verified");

    } catch (error) {

        console.error(error);

        alert("Unable to verify admin.");

        window.location.href = "../index.html";
    }

});

// =====================================================
// Save Product
// =====================================================

saveBtn.addEventListener("click", async () => {

    if (!adminVerified) {
        alert("Admin verification failed.");
        return;
    }

    saveBtn.disabled = true;
    saveBtn.textContent = "Saving...";

    try {

        const product = {

            name: document.getElementById("name").value.trim(),

            price: Number(document.getElementById("price").value),

            oldPrice: Number(document.getElementById("oldPrice").value),

            category: document.getElementById("category").value,

            image: document.getElementById("image").value.trim(),

            link: document.getElementById("link").value.trim(),

            description: document.getElementById("description").value.trim(),

            rating: Number(document.getElementById("rating").value),

            reviews: Number(document.getElementById("reviews").value),

            badge: document.getElementById("badge").value,

            stock: document.getElementById("stock").value,

            brand: document.getElementById("brand").value,

            processor: document.getElementById("processor").value,

            ram: document.getElementById("ram").value,

            storage: document.getElementById("storage").value,

            display: document.getElementById("display").value,

            graphics: document.getElementById("graphics").value,

            battery: document.getElementById("battery")?.value || "",

            weight: document.getElementById("weight")?.value || "",

            os: document.getElementById("os")?.value || "",

            warranty: document.getElementById("warranty")?.value || "",

            createdAt: serverTimestamp()
        };

        // Required fields
        if (
            !product.name ||
            !product.price ||
            !product.oldPrice ||
            !product.category ||
            !product.image ||
            !product.link ||
            !product.description
        ) {

            alert("Please fill all required fields.");

            saveBtn.disabled = false;
            saveBtn.textContent = "Save Product";

            return;
        }

        await addDoc(collection(db, "products"), product);

        alert("✅ Product Added Successfully!");

        document.querySelector("form").reset();

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

    saveBtn.disabled = false;
    saveBtn.textContent = "Save Product";

});

console.log("✅ Secure Admin Add Product Loaded");