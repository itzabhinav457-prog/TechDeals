import { auth } from "../firebase/firebase.js";

import {
    signInWithEmailAndPassword,
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

const loginBtn = document.getElementById("loginBtn");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

// Show / Hide Password
togglePassword.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.innerHTML = "🙈";

    } else {

        password.type = "password";
        togglePassword.innerHTML = "👁️";

    }

});

function showPopup(type, title, message) {

    const popup = document.getElementById("popup");
    const icon = document.getElementById("popupIcon");
    const popupTitle = document.getElementById("popupTitle");
    const popupMessage = document.getElementById("popupMessage");

    popup.classList.add("show");

    popupTitle.innerHTML = title;
    popupMessage.innerHTML = message;

    if(type === "success"){

        icon.innerHTML = "✓";
        icon.className = "popup-icon success";

    }else{

        icon.innerHTML = "✕";
        icon.className = "popup-icon error";

    }

}

// Login
loginBtn.addEventListener("click", async () => {

    const email = document.getElementById("email").value.trim();
    const passwordValue = password.value;

   if(email==="" || passwordValue===""){

    showPopup(
        "error",
        "Missing Information",
        "Please fill in all fields."
    );

    setTimeout(()=>{

        document.getElementById("popup").classList.remove("show");

    },2000);

    if(email===""){

        document.getElementById("email").focus();

    }else{

        password.focus();

    }

    return;

    }

    // Loading State
    loginBtn.innerHTML = "⏳ Signing In...";
    loginBtn.disabled = true;

    try {

        await signInWithEmailAndPassword(auth, email, passwordValue);

        // Success Button
        loginBtn.innerHTML = "✔ Welcome Back";

       showPopup(
    "success",
    "Welcome!",
    "Login Successful"
);

setTimeout(()=>{

    window.location.href="dashboard2.html";

},2000);

    } catch (error) {

        loginBtn.innerHTML = "Login";
        loginBtn.disabled = false;

        showPopup(

    "error",

    "Login Failed",

    "Invalid Email or Password"

);

// Reset button
loginBtn.innerHTML = "Login";
loginBtn.disabled = false;

// Clear only password
password.value = "";

// Put cursor back in password field
password.focus();

// Hide popup after 2.5 seconds
setTimeout(() => {

    document.getElementById("popup").classList.remove("show");

},2500);
    }

});

const forgotPassword = document.getElementById("forgotPassword");

forgotPassword.addEventListener("click", async (e) => {

    e.preventDefault();

    const emailValue = email.value.trim();

    if(emailValue === ""){

        showPopup(
            "error",
            "Email Required",
            "Please enter your email first."
        );

        return;

    }

    try{

        await sendPasswordResetEmail(auth, emailValue);

        showPopup(
            "success",
            "Reset Email Sent",
            "Check your inbox to reset your password."
        );

    }catch(error){

        showPopup(
            "error",
            "Failed",
            error.message
        );

    }

});

const popupBtn = document.getElementById("popupBtn");

popupBtn.addEventListener("click", () => {

    document.getElementById("popup").classList.remove("show");

});