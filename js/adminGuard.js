// =====================================================
// TechDeals Admin Guard
// =====================================================

import { auth, db } from "../firebase/firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

export function protectAdminPage(callback) {

    onAuthStateChanged(auth, async (user) => {

        if (!user) {

            window.location.href = "login.html";
            return;

        }

        try {

            const adminDoc = await getDoc(
                doc(db, "admins", user.uid)
            );

            if (!adminDoc.exists()) {

                alert("Access Denied!");

                await signOut(auth);

                window.location.href = "../index.html";

                return;

            }

            // User is verified admin
            callback(user);

        } catch (error) {

            console.error(error);

            window.location.href = "../index.html";

        }

    });

}