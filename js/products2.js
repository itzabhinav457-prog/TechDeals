// =====================================================
// TechDeals Products
// =====================================================

// Navbar
import { initializeNavbar } from "./navbar.js";
import { initializeDropdown } from "./dropdown.js";

// Search
import { initializeSearch } from "./search.js";

// Categories
import { initializeCategories } from "./categories.js";

// Utils
import {
    getBadgeIcon,
    getBadgeClass,
    formatPrice
} from "./utils.js";

// Firebase
import { auth, db } from "../firebase/firebase.js";

import { trackAffiliateClick } from "./affiliate.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import {
    collection,
    getDocs,
    addDoc,
    query,
    where,
    getDocs as getWishlistDocs
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";
// =====================================================
// DOM Elements
// =====================================================

// Product Grid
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
const navUserName = document.getElementById("navUserName");
const navProfileImage = document.getElementById("navProfileImage");

const dropdownUserName = document.getElementById("dropdownUserName");
const dropdownUserEmail = document.getElementById("dropdownUserEmail");
const dropdownProfileImage = document.getElementById("dropdownProfileImage");

const logoutNav = document.getElementById("logoutNav");
const adminLink = document.getElementById("adminLink");

// =====================================================
// Global Variables
// =====================================================

// Stores every product loaded from Firestore
let allProducts = [];

// URL Parameters
const params = new URLSearchParams(window.location.search);

const selectedBrand = params.get("brand");
const selectedPrice = params.get("price");

// =====================================================
// Load Products
// =====================================================

async function loadProducts(){

    try{

        productGrid.innerHTML = `

        <div class="loading-products">

            <i class="fa-solid fa-spinner fa-spin"></i>

            <h2>Loading Products...</h2>

        </div>

        `;

        const snapshot = await getDocs(

            collection(db,"products")

        );

        allProducts = snapshot.docs.map(doc=>({

            id:doc.id,

            ...doc.data()

        }));

        console.log(`✅ ${allProducts.length} Products Loaded`);

        if(selectedBrand || selectedPrice){

            filterProducts(

                selectedBrand,

                selectedPrice

            );

        }else{

            displayProducts(allProducts);

        }

    }

    catch(error){

        console.error(error);

        productGrid.innerHTML = `

        <div class="loading-products">

            <i class="fa-solid fa-circle-exclamation"></i>

            <h2>Unable to load products</h2>

        </div>

        `;

    }

}
// =====================================================
// Display Products
// =====================================================

function displayProducts(products){

    if(!products.length){

        productGrid.innerHTML = `

        <div class="empty-products">

            <i class="fa-solid fa-box-open"></i>

            <h2>No Products Found</h2>

            <p>Try another search or filter.</p>

        </div>

        `;

        return;

    }

    productGrid.innerHTML = products.map(product=>`

    <div class="product-card">

        <div class="product-image">

            <img
                src="${product.image}"
                alt="${product.name}">

            <span class="badge ${getBadgeClass(product.badge)}">

                ${getBadgeIcon(product.badge)}
                ${product.badge || "Featured"}

            </span>

        </div>

        <div class="product-content">

            <h3>

                ${product.name}

            </h3>

            <p class="brand">

                ${product.brand || "TechDeals"}

            </p>

            <div class="price">

                ₹${formatPrice(product.price)}

            </div>

            <div class="buttons">

                <button
                    class="view-btn"
                    onclick="window.location.href='product.html?id=${product.id}'">

                    View Details

                </button>

                <button
                    class="buy-btn"
                    onclick="buyProduct('${product.id}')">

                    Buy Now

                </button>

            </div>

        </div>

    </div>

    `).join("");

}
// =====================================================
// Buy Product
// =====================================================

window.buyProduct = async function(productId){

    const product = allProducts.find(

        p => p.id === productId

    );

    if(!product) return;

    try{

        await trackAffiliateClick(product);

    }catch(err){

        console.log("Tracking skipped");

    }

    if(product.link){

        window.open(

            product.link,

            "_blank"

        );

    }

};
// =====================================================
// Search
// =====================================================

function searchProducts(){

    const keyword =

        searchInput.value
        .trim()
        .toLowerCase();

    const filtered = allProducts.filter(product=>{

        return(

            product.name
            ?.toLowerCase()
            .includes(keyword)

            ||

            product.brand
            ?.toLowerCase()
            .includes(keyword)

            ||

            product.category
            ?.toLowerCase()
            .includes(keyword)

        );

    });

    displayProducts(filtered);

}

searchBtn?.addEventListener(

    "click",

    searchProducts

);

searchInput?.addEventListener(

    "keyup",

    e=>{

        if(e.key==="Enter"){

            searchProducts();

        }

    }

);
// =====================================================
// Filters
// =====================================================

function filterProducts(brand="",price=""){

    let filtered=[...allProducts];

    if(brand){

        filtered = filtered.filter(

            p=>p.brand===brand

        );

    }

    if(price){

        const range = price.split("-");

        const min = Number(range[0]);

        const max = Number(range[1] || 9999999);

        filtered = filtered.filter(product=>{

            return(

                Number(product.price)>=min &&

                Number(product.price)<=max

            );

        });

    }

    displayProducts(filtered);

}

shopNowBtn?.addEventListener("click",()=>{

    filterProducts(

        brandFilter.value,

        priceFilter.value

    );

});

clearFiltersBtn?.addEventListener("click",()=>{

    brandFilter.value="";

    priceFilter.value="";

    displayProducts(allProducts);

});
// =====================================================
// Authentication
// =====================================================

onAuthStateChanged(auth,(user)=>{

    if(user){

        const name =

            user.displayName ||

            user.email.split("@")[0];

        if(navUserName){

            navUserName.textContent = name;

        }

        if(dropdownUserName){

            dropdownUserName.textContent = name;

        }

        if(dropdownUserEmail){

            dropdownUserEmail.textContent = user.email;

        }

        const avatar =

        `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=ff9800&color=fff`;

        navProfileImage.src = avatar;

        dropdownProfileImage.src = avatar;

        if(adminLink){

            adminLink.style.display="block";

        }

    }

});

// =====================================================
// Logout
// =====================================================

logoutNav?.addEventListener("click",async(e)=>{

    e.preventDefault();

    await signOut(auth);

    location.reload();

});

// =====================================================
// Initialize
// =====================================================

document.addEventListener("DOMContentLoaded",()=>{

    initializeNavbar();

    initializeDropdown();

    initializeSearch?.();

    initializeCategories?.();

    loadProducts();

});

console.log("✅ Products Module Loaded");