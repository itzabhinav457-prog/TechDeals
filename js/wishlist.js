import { auth, db } from "../firebase/firebase.js";

import {
    doc,
    setDoc,
    deleteDoc,
    getDoc
}
from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

export async function addToWishlist(product){

    const user = auth.currentUser;

    if(!user){

        window.location.href="login.html";
        return;

    }

    await setDoc(

        doc(
            db,
            "wishlist",
            user.uid,
            "products",
            product.id
        ),

        {

            ...product,

            addedAt:Date.now()

        }

    );

}

export async function removeFromWishlist(productId){

    const user = auth.currentUser;

    if(!user) return;

    await deleteDoc(

        doc(
            db,
            "wishlist",
            user.uid,
            "products",
            productId
        )

    );

}

export async function isWishlisted(productId){

    const user = auth.currentUser;

    if(!user) return false;

    const snapshot = await getDoc(

        doc(
            db,
            "wishlist",
            user.uid,
            "products",
            productId
        )

    );

    return snapshot.exists();

}