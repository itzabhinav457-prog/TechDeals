// ==========================================
// TechDeals - Products Page
// products.js
// ==========================================

// ==========================================
// Imports
// ==========================================

// Search
import { initializeSearch } from "./search.js";

// Categories
import { initializeCategories } from "./categories.js";

// Navbar
import { initializeNavbar } from "./navbar.js";

// Dropdown
import { initializeDropdown } from "./dropdown.js";

// Utilities
import {
    getBadgeIcon,
    getBadgeClass,
    formatPrice
} from "./utils.js";

// Firebase Config
import { auth, db } from "../firebase/firebase.js";

import { trackAffiliateClick } from "./affiliate.js";

// Firebase Authentication
import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

// Firestore
import {
    collection,
    getDocs,
    addDoc,
    query,
    where,
    getDocs as getWishlistDocs,
    doc,
    updateDoc,
    increment
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";
// ==========================================
// DOM Elements
// ==========================================

// Products
const productGrid = document.getElementById("productGrid");
const featuredProducts = document.getElementById("featuredProducts");

// Search
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

// Category Buttons
const laptops = document.getElementById("laptops");
const mobiles = document.getElementById("mobiles");
const headphones = document.getElementById("headphones");
const watches = document.getElementById("watches");
const monitors = document.getElementById("monitors");

// Hero Filters
const brandFilter = document.getElementById("brandFilter");
const priceFilter = document.getElementById("priceFilter");
const shopNowBtn = document.getElementById("shopNowBtn");
const clearFiltersBtn = document.getElementById("clearFilters");

// Navbar
const profileBtn = document.getElementById("profileBtn");
const profileDropdown = document.getElementById("profileDropdown");

const navUserName = document.getElementById("navUserName");
const navProfileImage = document.getElementById("navProfileImage");

const dropdownUserName = document.getElementById("dropdownUserName");
const dropdownUserEmail = document.getElementById("dropdownUserEmail");
const dropdownProfileImage = document.getElementById("dropdownProfileImage");

const logoutNav = document.getElementById("logoutNav");
const adminLink = document.getElementById("adminLink");

// ==========================================
// Global Variables
// ==========================================

// Stores every product from Firestore
let allProducts = [];

// URL Parameters
const params = new URLSearchParams(window.location.search);

const selectedBrand = params.get("brand");
const selectedPrice = params.get("price");

// ==========================================
// Load Products from Firestore
// ==========================================

async function loadProducts() {

    try {

        // Loading Message
        productGrid.innerHTML = `
            <div style="
                color:white;
                text-align:center;
                padding:60px;
                font-size:20px;
            ">
                Loading Products...
            </div>
        `;

        // Fetch Products
        const snapshot = await getDocs(
            collection(db, "products")
        );

        // Store Products
        allProducts = snapshot.docs.map(doc => ({

            id: doc.id,

            ...doc.data()

        }));

        console.log(
            `✅ ${allProducts.length} products loaded`
        );

        // Apply URL Filters (if any)
        if (selectedBrand || selectedPrice) {

            filterProducts(
                selectedBrand,
                selectedPrice
            );

        } else {

            displayProducts(allProducts);

        }

    }

    catch (error) {

        console.error(error);

        productGrid.innerHTML = `

        <div style="
            color:white;
            text-align:center;
            padding:60px;
        ">

            <h2>
                Failed to Load Products
            </h2>

            <p>
                Please try again later.
            </p>

        </div>

        `;

    }

}

// ==========================================
// Display Products
// ==========================================




function displayProducts(products) {

    // No Products Found
    if (!products || products.length === 0) {

        productGrid.innerHTML = `
            <div class="no-products">

                <i class="fa-solid fa-box-open"></i>

                <h2>No Products Found</h2>

                <p>
                    Try changing your search or filters.
                </p>

            </div>
        `;

        return;
    }

    let html = "";

    products.forEach(product => {

        // Safe Discount Calculation
        let discount = 0;

        if (product.oldPrice && product.oldPrice > product.price) {

            discount = Math.round(

                ((product.oldPrice - product.price) /
                product.oldPrice) * 100

            );

        }

        html += `

<div
class="product-card"
onclick="window.location='product-details.html?id=${product.id}'">

    <!-- Image -->

    <div class="product-image">

        <div class="deal-corner ${getBadgeClass(product.badge)}">

            ${getBadgeIcon(product.badge)}
            ${product.badge || ""}

        </div>

       <button
    class="wishlist-btn"
    title="Add to Wishlist"
    onclick="event.stopPropagation(); addToWishlist('${product.id}')">

    <i class="fa-regular fa-heart"></i>

</button>
        <img
    src="${product.image}"
    alt="${product.name}"
    loading="lazy"
    onerror="this.src='images/no-image.png'">
    </div>

    <!-- Rating -->

    <div class="rating">

        ⭐ ${product.rating || "4.8"}

        <span>

            (${product.reviews || 0})

        </span>

    </div>

    <!-- Product Name -->

    <h3>

        ${product.name}

    </h3>

    <!-- Price -->

   <div class="price-box">

    <span class="price">
        ₹${formatPrice(product.price)}
    </span>

    <span class="old-price">
        ₹${formatPrice(product.oldPrice)}
    </span>

    <span class="discount">
        ${discount}% OFF
    </span>

</div>

<div class="stock-status ${product.stock === 'Out of Stock' ? 'out-stock' : 'in-stock'}">

    ${product.stock || "In Stock"}

</div>

    <!-- Description -->

    <p>

        ${(product.description || "").substring(0,80)}...

    </p>

    <!-- Buy Button -->

    <button
    class="buy-btn"
    onclick="event.stopPropagation(); buyProduct('${product.id}')">

    <i class="fa-brands fa-amazon"></i>

    Buy on Amazon

</button>

</div>

`;

    });

    productGrid.innerHTML = html;

}

// ==========================================
// Hero Filters
// ==========================================

function filterProducts(brand = "", price = "") {

    let filteredProducts = [...allProducts];

    // ==========================
    // Brand Filter
    // ==========================

    if (brand) {

        filteredProducts = filteredProducts.filter(product =>

            product.brand &&
            product.brand.toLowerCase() === brand.toLowerCase()

        );

    }

    // ==========================
    // Price Filter
    // ==========================

    if (price) {

        const [min, max] = price.split("-").map(Number);

        filteredProducts = filteredProducts.filter(product => {

            const productPrice = Number(product.price);

            if (max) {

                return productPrice >= min &&
                       productPrice <= max;

            }

            return productPrice >= min;

        });

    }

    // Display Products

    displayProducts(filteredProducts);

}


// ==========================================
// Shop Now Button
// ==========================================

if (shopNowBtn) {

    shopNowBtn.addEventListener("click", () => {

        const brand = brandFilter ? brandFilter.value : "";

        const price = priceFilter ? priceFilter.value : "";

        filterProducts(brand, price);

        featuredProducts.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

}


// ==========================================
// Clear Filters
// ==========================================

if (clearFiltersBtn) {

    clearFiltersBtn.addEventListener("click", () => {

        if (brandFilter) brandFilter.value = "";

        if (priceFilter) priceFilter.value = "";

        displayProducts(allProducts);

        featuredProducts.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

}


// ==========================================
// Live Filtering
// ==========================================

if (brandFilter) {

    brandFilter.addEventListener("change", () => {

        filterProducts(

            brandFilter.value,

            priceFilter.value

        );

    });

}

if (priceFilter) {

    priceFilter.addEventListener("change", () => {

        filterProducts(

            brandFilter.value,

            priceFilter.value

        );

    });

}

// ==========================================
// Wishlist
// ==========================================

async function addToWishlist(productId) {

    const user = auth.currentUser;

    if (!user) {

        alert("Please login first.");
        return;
    }

    try {

        const wishlistRef = collection(db, "wishlist");

        const existing = await getWishlistDocs(

            query(

                wishlistRef,

                where("userId", "==", user.uid),

                where("productId", "==", productId)

            )

        );

        if (!existing.empty) {

            alert("Already in wishlist ❤️");
            return;
        }

        await addDoc(wishlistRef, {

            userId: user.uid,

            productId,

            createdAt: Date.now()

        });

        alert("Added to Wishlist ❤️");

    }

    catch (error) {

        console.error(error);

    }

}

// ==========================================
// Initialize Search
// ==========================================

if (searchInput && searchBtn) {

    initializeSearch(

        searchInput,
        searchBtn,

        () => allProducts,

        displayProducts,

        featuredProducts

    );

}


// ==========================================
// Initialize Categories
// ==========================================

initializeCategories(

    laptops,
    mobiles,
    headphones,
    watches,
    monitors,

    () => allProducts,

    displayProducts,

    featuredProducts

);


// ==========================================
// Initialize Navbar
// ==========================================

initializeNavbar();


// ==========================================
// Initialize Profile Dropdown
// ==========================================

initializeDropdown();


// ==========================================
// Authentication State
// ==========================================

onAuthStateChanged(auth, (user) => {

    if (!user) return;

    // Navbar User Name
    if (navUserName)
        navUserName.textContent =
            user.displayName || "User";

    // Dropdown User Name
    if (dropdownUserName)
        dropdownUserName.textContent =
            user.displayName || "User";

    // Email
    if (dropdownUserEmail)
        dropdownUserEmail.textContent =
            user.email || "";

    // Profile Image
    const image =

        user.photoURL ||

        `https://ui-avatars.com/api/?name=${encodeURIComponent(
            user.displayName || "User"
        )}&background=ff9800&color=fff`;

    if (navProfileImage)
        navProfileImage.src = image;

    if (dropdownProfileImage)
        dropdownProfileImage.src = image;

});


// ==========================================
// Logout
// ==========================================

if (logoutNav) {

    logoutNav.addEventListener("click", async (e) => {

        e.preventDefault();

        try {

            await signOut(auth);

            window.location.href = "login.html";

        }

        catch (error) {

            console.error(error);

        }

    });

}

window.buyProduct = async function(id) {

    const product = allProducts.find(p => p.id === id);

    if (!product) return;

    try {

        await trackAffiliateClick(product);

    } catch (error) {

        console.error("Click tracking failed:", error);

    }

    window.open(product.link, "_blank");

};

// ==========================================
// Start Application
// ==========================================

loadProducts();

window.addToWishlist = addToWishlist;

// ==========================================
// Featured Product Slider
// ==========================================

const productSlider = document.getElementById("productGrid");
const scrollLeftBtn = document.getElementById("scrollLeft");
const scrollRightBtn = document.getElementById("scrollRight");

if (productSlider && scrollLeftBtn && scrollRightBtn) {

    scrollLeftBtn.addEventListener("click", () => {

        productSlider.scrollBy({
            left: -900,
            behavior: "smooth"
        });

    });

    scrollRightBtn.addEventListener("click", () => {

        productSlider.scrollBy({
            left: 900,
            behavior: "smooth"
        });

    });

}