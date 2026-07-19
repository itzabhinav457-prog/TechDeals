// =====================================================
// TechDeals Admin Dashboard (Professional)
// =====================================================

import { auth, db } from "../firebase/firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import {
    collection,
    getDocs,
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

// =====================================================
// Elements
// =====================================================

const totalProducts = document.getElementById("totalProducts");
const totalClicks = document.getElementById("totalClicks");
const topProduct = document.getElementById("topProduct");
const topBrand = document.getElementById("topBrand");
const todayClicks = document.getElementById("todayClicks");

const logoutBtn = document.getElementById("logoutBtn");

const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const profileImage = document.getElementById("profileImage");

// =====================================================
// Protect Dashboard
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

        const name =
            user.displayName ||
            user.email.split("@")[0];

        if (userName) userName.textContent = name;
        if (userEmail) userEmail.textContent = user.email;

        if (profileImage) {

            profileImage.src =
                `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=ff9800&color=ffffff`;

        }

        await loadDashboard();

    } catch (error) {

        console.error(error);

        alert("Unable to verify admin access.");

        window.location.href = "../index.html";

    }

});
// =====================================================
// Dashboard Statistics
// =====================================================

async function loadDashboard() {

    try {

        // -------------------------
        // Total Products
        // -------------------------

        const productSnapshot = await getDocs(
            collection(db, "products")
        );

        if (totalProducts) {
            totalProducts.textContent = productSnapshot.size;
        }

        // -------------------------
        // Affiliate Clicks
        // -------------------------

        const clickSnapshot = await getDocs(
            collection(db, "affiliateClicks")
        );

        // Total Clicks

        if (totalClicks) {
            totalClicks.textContent = clickSnapshot.size;
        }

        // -------------------------
        // Trending Product
        // -------------------------

        const productClicks = {};

        clickSnapshot.forEach((docSnap) => {

            const click = docSnap.data();

            const productName = click.productName || "Unknown";

            productClicks[productName] =
                (productClicks[productName] || 0) + 1;

        });

        let trendingProduct = "-";
        let highestClicks = 0;

        for (const product in productClicks) {

            if (productClicks[product] > highestClicks) {

                highestClicks = productClicks[product];
                trendingProduct = product;

            }

        }

        if (topProduct) {
            topProduct.textContent = trendingProduct;
        }

        // -------------------------
        // Top Brand
        // -------------------------

        const brandClicks = {};

        clickSnapshot.forEach((docSnap) => {

            const click = docSnap.data();

            const brand = click.brand || "Unknown";

            brandClicks[brand] =
                (brandClicks[brand] || 0) + 1;

        });

        let bestBrand = "-";
        let bestBrandClicks = 0;

        for (const brand in brandClicks) {

            if (brandClicks[brand] > bestBrandClicks) {

                bestBrandClicks = brandClicks[brand];
                bestBrand = brand;

            }

        }

        if (topBrand) {
            topBrand.textContent = bestBrand;
        }

        // -------------------------
        // Today's Clicks
        // -------------------------

        let todayCount = 0;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        clickSnapshot.forEach((docSnap) => {

            const click = docSnap.data();

            if (!click.clickedAt) return;

            const clickDate = click.clickedAt.toDate();

            if (clickDate >= today) {
                todayCount++;
            }

        });

        if (todayClicks) {
            todayClicks.textContent = todayCount;
        }

    } catch (error) {

        console.error("Dashboard Error:", error);

    }

}

function animateCounter(element, target){

let current=0;

const increment=Math.max(1,Math.ceil(target/50));

const timer=setInterval(()=>{

current+=increment;

if(current>=target){

current=target;

clearInterval(timer);

}

element.textContent=current;

},20);

}