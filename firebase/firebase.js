// =====================================================
// TechDeals Firebase Configuration
// =====================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

// =====================================================
// Firebase Config
// =====================================================

const firebaseConfig = {

    apiKey: "AIzaSyCvsxHgl4cK85pOuFAgB_ZsRMB8_DGko2E",

    authDomain: "techdeals-8d273.firebaseapp.com",

    projectId: "techdeals-8d273",

    storageBucket: "techdeals-8d273.firebasestorage.app",

    messagingSenderId: "1073771523316",

    appId: "1:1073771523316:web:5f5a7c6b489824b3f242a1"

};

// =====================================================
// Initialize Firebase
// =====================================================

const app = initializeApp(firebaseConfig);

// =====================================================
// Services
// =====================================================

const db = getFirestore(app);

const auth = getAuth(app);

// =====================================================
// Exports
// =====================================================

export { app, db, auth };

console.log("✅ Firebase Initialized");