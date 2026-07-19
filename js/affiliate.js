import { db } from "../firebase/firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp,
    doc,
    updateDoc,
    increment
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

export async function trackAffiliateClick(product) {

    try {

        // Save click history
        await addDoc(collection(db, "affiliateClicks"), {

            productId: product.id,
            productName: product.name,
            brand: product.brand || "",
            category: product.category || "",
            affiliate: product.link.includes("amazon")
                ? "Amazon"
                : "Flipkart",

            clickedAt: serverTimestamp(),

            url: product.link

        });

       

        console.log("✅ Click tracked");

    } catch (error) {

        console.error(error);

    }

}