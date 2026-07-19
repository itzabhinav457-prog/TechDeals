// =====================================================
// TechDeals Secure Admin Login
// =====================================================

import { auth, db } from "../firebase/firebase.js";

import {
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

// =====================================================
// Elements
// =====================================================

const loginBtn = document.getElementById("loginBtn");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// =====================================================
// Login
// =====================================================

async function loginUser() {

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        alert("Please enter email and password.");
        return;
    }

    loginBtn.disabled = true;
    loginBtn.textContent = "Signing In...";

    try {

        // Login
        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        // Verify admin
        const adminRef = doc(db, "admins", user.uid);
        const adminSnap = await getDoc(adminRef);

        if (!adminSnap.exists()) {

            await signOut(auth);

            alert("Access Denied!\nYou are not an administrator.");

            loginBtn.disabled = false;
            loginBtn.textContent = "Login";

            return;
        }

        loginBtn.textContent = "Success!";

setTimeout(() => {

    window.location.href = "dashboard2.html";

}, 800);

    } catch (error) {

        console.error(error);

        alert("Invalid email or password.");

    }

    loginBtn.disabled = false;
    loginBtn.textContent = "Login";

}

// =====================================================
// Events
// =====================================================

loginBtn.addEventListener("click", loginUser);

passwordInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        loginUser();

    }

});