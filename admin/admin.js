// ======================================================
// TechDeals - Secure Add Product
// ======================================================

import { auth, db } from "../firebase/firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import {
    collection,
    addDoc,
    doc,
    getDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

// ======================================================
// Protect Page
// ======================================================

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    const adminRef = doc(db, "admins", user.uid);
    const adminSnap = await getDoc(adminRef);

    if (!adminSnap.exists()) {
        alert("Access Denied!");
        window.location.href = "../index.html";
        return;
    }

    console.log("✅ Verified Admin");
});

// ======================================================
// Form Elements
// ======================================================

const name = document.getElementById("name");
const price = document.getElementById("price");
const oldPrice = document.getElementById("oldPrice");
const category = document.getElementById("category");
const image = document.getElementById("image");
const link = document.getElementById("link");
const description = document.getElementById("description");
const rating = document.getElementById("rating");
const reviews = document.getElementById("reviews");
const badge = document.getElementById("badge");
const stock = document.getElementById("stock");
const brand = document.getElementById("brand");
const processor = document.getElementById("processor");
const ram = document.getElementById("ram");
const storage = document.getElementById("storage");
const display = document.getElementById("display");
const graphics = document.getElementById("graphics");
const battery = document.getElementById("battery");
const weight = document.getElementById("weight");
const os = document.getElementById("os");
const warranty = document.getElementById("warranty");

const saveBtn = document.getElementById("saveBtn");

// ======================================================
// Save Product
// ======================================================

saveBtn.addEventListener("click", saveProduct);

async function saveProduct() {

    try {

        await addDoc(collection(db, "products"), {

            name: name.value.trim(),

            price: Number(price.value),

            oldPrice: Number(oldPrice.value),

            category: category.value,

            image: image.value.trim(),

            link: link.value.trim(),

            description: description.value.trim(),

            rating: Number(rating.value),

            reviews: Number(reviews.value),

            badge: badge.value,

            stock: stock.value,

            brand: brand.value,

            processor: processor.value,

            ram: ram.value,

            storage: storage.value,

            display: display.value,

            graphics: graphics.value,

            battery: battery.value,

            weight: weight.value,

            os: os.value,

            warranty: warranty.value,

            createdAt: serverTimestamp()

        });

        alert("✅ Product Added Successfully");

        document.querySelector("form").reset();

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

}