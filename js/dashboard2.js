// ==========================================
// TechDeals Dashboard V2
// ==========================================

import { auth, db } from "../firebase/firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import {
    collection,
    getDocs,
    doc,
    getDoc,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

// ==========================================
// Elements
// ==========================================

// Statistics

const totalProducts =
document.getElementById("totalProducts");

const totalClicks =
document.getElementById("totalClicks");

const todayClicks =
document.getElementById("todayClicks");

const estimatedEarnings =
document.getElementById("estimatedEarnings");

// Analytics

const topProduct =
document.getElementById("topProduct");

const topBrand =
document.getElementById("topBrand");

const monthClicks =
document.getElementById("monthClicks");

// Website Overview

const visitorCount =
document.getElementById("visitorCount");

const productCount =
document.getElementById("productCount");

const clickCount =
document.getElementById("clickCount");

const revenueCount =
document.getElementById("revenueCount");

// Lists

const trendingProducts =
document.getElementById("trendingProducts");

const topBrands =
document.getElementById("topBrands");

const recentClicks =
document.getElementById("recentClicks");

// Profile

const userName =
document.getElementById("userName");

const heroName =
document.getElementById("heroName");

const profileImage =
document.getElementById("profileImage");

const currentDate =
document.getElementById("currentDate");

const lastUpdated =
document.getElementById("lastUpdated");

// Buttons

const logoutBtn =
document.getElementById("logoutBtn");

// ==========================================
// Authentication
// ==========================================

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    // Verify Admin

    const adminRef =
        doc(db, "admins", user.uid);

    const adminSnap =
        await getDoc(adminRef);

    if (!adminSnap.exists()) {

        await signOut(auth);

        window.location.href =
        "../index.html";

        return;

    }

    // User Name

    const name =
        user.displayName ||
        user.email.split("@")[0];

    userName.textContent = name;

    if(heroName){

        heroName.textContent = name;

    }

    // Profile Image

    profileImage.src =
    `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=ff9800&color=fff`;

    // Date

    currentDate.textContent =
    new Date().toLocaleDateString("en-IN",{

        weekday:"long",

        day:"numeric",

        month:"long",

        year:"numeric"

    });

    // Last Updated

    if(lastUpdated){

        lastUpdated.textContent =
        new Date().toLocaleTimeString([],{

            hour:"2-digit",

            minute:"2-digit"

        });

    }

    // Initial Load

    await loadDashboard();

    // Live Updates

    onSnapshot(

        collection(db,"affiliateClicks"),

        ()=>{

            loadDashboard();

        }

    );

});

// ==========================================
// Counter Animation
// ==========================================

function animateCounter(element,target){

    if(!element) return;

    const start = Number(
        element.textContent.replace(/[^\d]/g,"")
    ) || 0;

    let current = start;

    const increment =
    Math.max(1,Math.ceil((target-start)/40));

    const timer = setInterval(()=>{

        current += increment;

        if(current>=target){

            element.textContent = target;

            clearInterval(timer);

            return;

        }

        element.textContent = current;

    },20);

}
// ==========================================
// Dashboard Loader
// ==========================================

async function loadDashboard(){

    // ----------------------------------
    // Products
    // ----------------------------------

    const productSnapshot =
    await getDocs(collection(db,"products"));

    // ----------------------------------
    // Affiliate Clicks
    // ----------------------------------

    const clickSnapshot =
    await getDocs(collection(db,"affiliateClicks"));

    let amazonClicks = 0;

    let flipkartClicks = 0;

    let todayCount = 0;

    const today = new Date();

    today.setHours(0,0,0,0);

    const trending = {};

    const brands = {};

    const recent = [];

    clickSnapshot.forEach(doc=>{

        const click = doc.data();

        // Amazon / Flipkart

        if(click.affiliate==="Amazon"){

            amazonClicks++;

        }

        else if(click.affiliate==="Flipkart"){

            flipkartClicks++;

        }

        // Today's Clicks

        if(click.clickedAt){

            const date =
            click.clickedAt.toDate();

            if(date>=today){

                todayCount++;

            }

        }

        // Trending Products

        trending[click.productName] =
        (trending[click.productName]||0)+1;

        // Brands

        if(click.brand){

            brands[click.brand] =
            (brands[click.brand]||0)+1;

        }

        recent.push(click);

    });

    // ----------------------------------
    // Dashboard Statistics
    // ----------------------------------

    animateCounter(

        totalProducts,

        productSnapshot.size

    );

    animateCounter(

        totalClicks,

        clickSnapshot.size

    );

    animateCounter(

        todayClicks,

        todayCount

    );

    const revenue =

        amazonClicks*2.75+

        flipkartClicks*3.10;

    estimatedEarnings.textContent =
    "₹"+revenue.toFixed(2);

        // ----------------------------------
    // Top Product
    // ----------------------------------

    const sortedProducts =
    Object.entries(trending)

    .sort((a,b)=>b[1]-a[1]);

    if(topProduct){

        topProduct.textContent =

        sortedProducts.length

        ? sortedProducts[0][0]

        : "-";

    }

    // ----------------------------------
    // Top Brand
    // ----------------------------------

    const sortedBrands =

    Object.entries(brands)

    .sort((a,b)=>b[1]-a[1]);

    if(topBrand){

        topBrand.textContent =

        sortedBrands.length

        ? sortedBrands[0][0]

        : "-";

    }

    // ----------------------------------
    // Monthly Clicks
    // ----------------------------------

    animateCounter(

        monthClicks,

        clickSnapshot.size

    );

    // ----------------------------------
    // Website Overview
    // ----------------------------------

    animateCounter(

        visitorCount,

        clickSnapshot.size

    );

    animateCounter(

        productCount,

        productSnapshot.size

    );

    animateCounter(

        clickCount,

        clickSnapshot.size

    );

    if(revenueCount){

        revenueCount.textContent =

        "₹"+revenue.toFixed(2);

    }

    // ----------------------------------
    // Trending Products
    // ----------------------------------

    trendingProducts.innerHTML =

    sortedProducts

    .slice(0,5)

    .map(item=>`

    <p>

        <span>${item[0]}</span>

        <strong>${item[1]} Clicks</strong>

    </p>

    `)

    .join("");

        // ----------------------------------
    // Top Brands
    // ----------------------------------

    if(topBrands){

        topBrands.innerHTML =

        sortedBrands

        .slice(0,5)

        .map(item=>{

            const percent =

            clickSnapshot.size

            ? Math.round(

                (item[1]/clickSnapshot.size)*100

              )

            : 0;

            return `

            <div class="brand-row">

                <div class="brand-info">

                    <span>${item[0]}</span>

                    <strong>${item[1]} Clicks</strong>

                </div>

                <div class="progress">

                    <div

                    class="progress-fill"

                    style="width:${percent}%">

                    </div>

                </div>

            </div>

            `;

        })

        .join("");

    }

    // ----------------------------------
    // Recent Activity
    // ----------------------------------

    recent.sort((a,b)=>{

        if(!a.clickedAt || !b.clickedAt)

            return 0;

        return b.clickedAt.seconds -

               a.clickedAt.seconds;

    });

    recentClicks.innerHTML =

    recent

    .slice(0,5)

    .map(click=>`

    <div class="activity-card">

        <div class="activity-icon">

            ${

                click.affiliate==="Amazon"

                ? '<i class="fa-brands fa-amazon"></i>'

                : '<i class="fa-solid fa-bag-shopping"></i>'

            }

        </div>

        <div class="activity-info">

            <h4>${click.productName}</h4>

            <span>${click.affiliate}</span>

        </div>

        <div class="activity-time">

            ${

                click.clickedAt

                ? click.clickedAt

                    .toDate()

                    .toLocaleDateString()

                : "-"

            }

        </div>

    </div>

    `)

    .join("");

    // ----------------------------------
    // Last Updated
    // ----------------------------------

    if(lastUpdated){

        lastUpdated.textContent =

        new Date().toLocaleTimeString([],{

            hour:"2-digit",

            minute:"2-digit"

        });

    }

    // ----------------------------------
    // Update Chart
    // ----------------------------------

    createChart(clickSnapshot.docs);
}
    // ==========================================
// Live Click Chart
// ==========================================

let dashboardChart = null;

function createChart(clickDocs){

    const labels = [
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat",
        "Sun"
    ];

    const values = [
        0,0,0,0,0,0,0
    ];

    clickDocs.forEach(doc=>{

        const click = doc.data();

        if(!click.clickedAt) return;

        const date = click.clickedAt.toDate();

        let day = date.getDay();

        day = day===0 ? 6 : day-1;

        values[day]++;

    });

    const ctx =
    document.getElementById("clickChart");

    if(!ctx) return;

    if(dashboardChart){

        dashboardChart.destroy();

    }

    dashboardChart = new Chart(ctx,{

        type:"line",

        data:{

            labels:labels,

            datasets:[{

                label:"Affiliate Clicks",

                data:values,

                borderColor:"#ff9800",

                backgroundColor:"rgba(255,152,0,.18)",

                fill:true,

                tension:.45,

                borderWidth:4,

                pointRadius:5,

                pointHoverRadius:8

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            plugins:{

                legend:{

                    display:false

                }

            },

            scales:{

                x:{

                    grid:{

                        display:false

                    }

                },

                y:{

                    beginAtZero:true,

                    ticks:{

                        stepSize:1

                    }

                }

            }

        }

    });

}

// ==========================================
// Logout
// ==========================================

logoutBtn.addEventListener("click",async()=>{

    await signOut(auth);

    window.location.href="login.html";

});

