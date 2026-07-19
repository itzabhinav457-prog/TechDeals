import { auth } from "../firebase/firebase.js";

import {
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

// Inputs
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Buttons
const registerBtn = document.getElementById("registerBtn");

// Eye Icons
const togglePassword = document.getElementById("togglePassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");


function showPopup(type, title, message) {

    const popup = document.getElementById("popup");
    const icon = document.getElementById("popupIcon");
    const popupTitle = document.getElementById("popupTitle");
    const popupMessage = document.getElementById("popupMessage");

    popupTitle.textContent = title;
    popupMessage.textContent = message;

    if (type === "success") {

        icon.className = "popup-icon success";
        icon.innerHTML = "✓";

    } else {

        icon.className = "popup-icon error";
        icon.innerHTML = "✕";

    }

    popup.classList.add("show");
}

document.getElementById("popupBtn").addEventListener("click", () => {

    document.getElementById("popup").classList.remove("show");

});

// ----------------------------
// Show / Hide Password
// ----------------------------

togglePassword.addEventListener("click", () => {

    if(password.type === "password"){

        password.type = "text";
        togglePassword.innerHTML = "🙈";

    }else{

        password.type = "password";
        togglePassword.innerHTML = "👁️";

    }

});

toggleConfirmPassword.addEventListener("click", () => {

    if(confirmPassword.type === "password"){

        confirmPassword.type = "text";
        toggleConfirmPassword.innerHTML = "🙈";

    }else{

        confirmPassword.type = "password";
        toggleConfirmPassword.innerHTML = "👁️";

    }

});


// ----------------------------
// Register User
// ----------------------------

registerBtn.addEventListener("click", async () => {

    const emailValue = email.value.trim();
    const passwordValue = password.value;
    const confirmValue = confirmPassword.value;

    if(emailValue === "" || passwordValue === "" || confirmValue === ""){

        showPopup(
    "error",
    "Missing Information",
    "Please fill all fields."
);
        return;

    }

    if(passwordValue !== confirmValue){

        showPopup(
    "error",
    "Password Mismatch",
    "Passwords do not match."
);
        confirmPassword.focus();
        return;

    }

    try{

        registerBtn.disabled = true;
        registerBtn.innerHTML = "Creating Account...";

        await createUserWithEmailAndPassword(
            auth,
            emailValue,
            passwordValue
        );

        showPopup(
    "success",
    "Success",
    "Account Created Successfully!"
);

setTimeout(() => {

   window.location.href = "login.html";

}, 2000);

        

    }catch(error){

        showPopup(
    "error",
    "Registration Failed",
    error.message
);

    }finally{

        registerBtn.disabled = false;
        registerBtn.innerHTML = "Create Account";

    }

});