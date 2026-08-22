// =====================================================
// AIHUB - FIREBASE CONFIGURATION
// =====================================================

import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";


// =====================================================
// FIREBASE CONFIG
// =====================================================

const firebaseConfig = {

    apiKey: "AIzaSyD2F8BuyOdED_hchhNJS7ICTJYP7DYAVi0",

    authDomain: "aihub-edc9d.firebaseapp.com",

    projectId: "aihub-edc9d",

    storageBucket: "aihub-edc9d.firebasestorage.app",

    messagingSenderId: "314211236734",

    appId: "1:314211236734:web:9eb46302fa41cad01b112f"

};


// =====================================================
// INITIALIZE
// =====================================================

const app = initializeApp(firebaseConfig);


// =====================================================
// SERVICES
// =====================================================

const auth = getAuth(app);

const db = getFirestore(app);


// =====================================================
// EXPORT
// =====================================================

export {
    app,
    auth,
    db
};