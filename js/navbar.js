import { auth, db } from "../firebase/firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

export function initializeNavbar() {

    const profileBtn = document.getElementById("profileBtn");
    const navUserName = document.getElementById("navUserName");
    const navProfileImage = document.getElementById("navProfileImage");

    const dropdownUserName = document.getElementById("dropdownUserName");
    const dropdownUserEmail = document.getElementById("dropdownUserEmail");
    const dropdownProfileImage = document.getElementById("dropdownProfileImage");

    const adminLink = document.getElementById("adminLink");
    const logoutNav = document.getElementById("logoutNav");
    const profileDropdown = document.getElementById("profileDropdown");

    // ===============================
    // Check Login
    // ===============================

    onAuthStateChanged(auth, async (user) => {

        if (!user) {

            navUserName.textContent = "Login";

            const guestAvatar =
                "https://ui-avatars.com/api/?name=Guest&background=666666&color=ffffff";

            navProfileImage.src = guestAvatar;
            dropdownProfileImage.src = guestAvatar;

            dropdownUserName.textContent = "Guest User";
            dropdownUserEmail.textContent = "Please login";

            if (adminLink) adminLink.style.display = "none";

            profileBtn.onclick = () => {

                window.location.href = "login.html";

            };

            return;

        }

        // ===============================
        // Logged In User
        // ===============================

        const name =
            user.displayName ||
            user.email.split("@")[0];

        const avatar =
            user.photoURL ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=ff9800&color=ffffff`;

        navUserName.textContent = name;
        navProfileImage.src = avatar;

        dropdownUserName.textContent = name;
        dropdownUserEmail.textContent = user.email;
        dropdownProfileImage.src = avatar;

        profileBtn.onclick = () => {

            profileDropdown.classList.toggle("show");

        };

        // ===============================
        // Check Firestore Admin
        // ===============================

        try {

            const adminDoc = await getDoc(doc(db, "admins", user.uid));

            if (adminDoc.exists()) {

                adminLink.style.display = "flex";

            } else {

                adminLink.style.display = "none";

            }

        } catch (error) {

            console.error("Admin check failed:", error);

            adminLink.style.display = "none";

        }

    });

    // ===============================
    // Logout
    // ===============================

    logoutNav?.addEventListener("click", async (e) => {

        e.preventDefault();

        await signOut(auth);

        window.location.href = "login.html";

    });

    // ===============================
    // Close dropdown when clicking outside
    // ===============================

    window.addEventListener("click", (e) => {

        if (
            profileBtn &&
            profileDropdown &&
            !profileBtn.contains(e.target) &&
            !profileDropdown.contains(e.target)
        ) {

            profileDropdown.classList.remove("show");

        }

    });

}