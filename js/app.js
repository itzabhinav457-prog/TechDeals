// =====================================
// TechDeals Main App
// =====================================

import "./products.js";

import { initializeNavbar } from "./navbar.js";
import { initializeDropdown } from "./dropdown.js";

// =====================================
// Initialize
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("🚀 TechDeals Loaded");

    initializeNavbar();
    initializeDropdown();

    initHeader();
    smoothScrolling();

});

// =====================================
// Liquid Navbar Scroll
// =====================================

function initHeader(){

    const header = document.querySelector(".liquid-navbar");

    if(!header) return;

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 40){

            header.classList.add("scrolled");

        }else{

            header.classList.remove("scrolled");

        }

    });

}

// =====================================
// Smooth Anchor Scrolling
// =====================================

function smoothScrolling(){

    document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

        anchor.addEventListener("click",(e)=>{

            const target=document.querySelector(anchor.getAttribute("href"));

            if(!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        });

    });

}