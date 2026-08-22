// =====================================================
// AIHUB - FIREBASE AUTHENTICATION
// Login + Google Login + Registration + Google Register
// =====================================================

import { initializeApp } from
    "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    updateProfile
} from
    "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";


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
// INITIALIZE FIREBASE
// =====================================================

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();


// =====================================================
// DOM READY
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    () => {


        // =================================================
        // LOGIN ELEMENTS
        // =================================================

        const loginForm =
            document.getElementById("loginForm");

        const googleLoginBtn =
            document.getElementById("googleLogin");

        const loginMessage =
            document.getElementById("loginMessage");


        // =================================================
        // REGISTER ELEMENTS
        // =================================================

        const registerForm =
            document.getElementById("registerForm");

        const googleRegisterBtn =
            document.getElementById("googleRegister");

        const registerMessage =
            document.getElementById("registerMessage");


        // =================================================
        // LOGIN MESSAGE
        // =================================================

        function showLoginMessage(
            text,
            isError = true
        ) {

            if (loginMessage) {

                loginMessage.textContent = text;

                loginMessage.style.color =
                    isError
                        ? "#ff7777"
                        : "#4caf50";

            }

        }


        // =================================================
        // REGISTER MESSAGE
        // =================================================

        function showRegisterMessage(
            text,
            isError = true
        ) {

            if (registerMessage) {

                registerMessage.textContent = text;

                registerMessage.style.color =
                    isError
                        ? "#ff7777"
                        : "#4caf50";

            }

        }


        // =================================================
        // GOOGLE LOGIN
        // =================================================

        if (googleLoginBtn) {

            googleLoginBtn.addEventListener(
                "click",
                async (e) => {

                    e.preventDefault();

                    try {

                        const result =
                            await signInWithPopup(
                                auth,
                                provider
                            );


                        const user =
                            result.user;


                        console.log(
                            "Google Login:",
                            user
                        );


                        showLoginMessage(
                            `Welcome ${
                                user.displayName ||
                                "User"
                            }!`,
                            false
                        );


                        // =================================
                        // LOGIN → DASHBOARD
                        // =================================

                        setTimeout(
                            () => {

                                window.location.href =
                                    "dashboard.html";

                            },
                            700
                        );

                    }


                    catch (error) {

                        console.error(
                            "Google Auth Error:",
                            error
                        );


                        if (
                            error.code ===
                            "auth/popup-closed-by-user"
                        ) {

                            showLoginMessage(
                                "Google login was cancelled."
                            );

                        }

                        else if (
                            error.code ===
                            "auth/popup-blocked"
                        ) {

                            showLoginMessage(
                                "Please allow popups for AIHub."
                            );

                        }

                        else if (
                            error.code ===
                            "auth/unauthorized-domain"
                        ) {

                            showLoginMessage(
                                "This domain is not authorized in Firebase."
                            );

                        }

                        else {

                            showLoginMessage(
                                "Google login failed. Please try again."
                            );

                        }

                    }

                }
            );

        }


        // =================================================
        // EMAIL / PASSWORD LOGIN
        // =================================================

        if (loginForm) {

            loginForm.addEventListener(
                "submit",
                async (e) => {

                    e.preventDefault();


                    const email =
                        document
                            .getElementById("email")
                            ?.value
                            .trim();


                    const password =
                        document
                            .getElementById("password")
                            ?.value;


                    if (!email || !password) {

                        showLoginMessage(
                            "Please enter email and password."
                        );

                        return;

                    }


                    try {

                        const result =
                            await signInWithEmailAndPassword(
                                auth,
                                email,
                                password
                            );


                        console.log(
                            "Email Login:",
                            result.user
                        );


                        showLoginMessage(
                            "Login successful! Redirecting...",
                            false
                        );


                        // =================================
                        // LOGIN → DASHBOARD
                        // =================================

                        setTimeout(
                            () => {

                                window.location.href =
                                    "dashboard.html";

                            },
                            700
                        );

                    }


                    catch (error) {

                        console.error(
                            "Email Login Error:",
                            error
                        );


                        if (
                            error.code ===
                            "auth/invalid-credential"
                        ) {

                            showLoginMessage(
                                "Invalid email or password."
                            );

                        }

                        else if (
                            error.code ===
                            "auth/user-not-found"
                        ) {

                            showLoginMessage(
                                "No account found with this email."
                            );

                        }

                        else if (
                            error.code ===
                            "auth/wrong-password"
                        ) {

                            showLoginMessage(
                                "Incorrect password."
                            );

                        }

                        else if (
                            error.code ===
                            "auth/invalid-email"
                        ) {

                            showLoginMessage(
                                "Please enter a valid email."
                            );

                        }

                        else {

                            showLoginMessage(
                                "Something went wrong. Please try again."
                            );

                        }

                    }

                }
            );

        }


        // =================================================
        // EMAIL REGISTRATION
        // =================================================

        if (registerForm) {

            registerForm.addEventListener(
                "submit",
                async (e) => {

                    e.preventDefault();


                    const name =
                        document
                            .getElementById("name")
                            ?.value
                            .trim();


                    const email =
                        document
                            .getElementById("registerEmail")
                            ?.value
                            .trim();


                    const password =
                        document
                            .getElementById("registerPassword")
                            ?.value;


                    const confirmPassword =
                        document
                            .getElementById("confirmPassword")
                            ?.value;


                    // =====================================
                    // VALIDATION
                    // =====================================

                    if (!name) {

                        showRegisterMessage(
                            "Please enter your name."
                        );

                        return;

                    }


                    if (!email) {

                        showRegisterMessage(
                            "Please enter your email."
                        );

                        return;

                    }


                    if (password !== confirmPassword) {

                        showRegisterMessage(
                            "Passwords do not match."
                        );

                        return;

                    }


                    try {

                        // =================================
                        // CREATE ACCOUNT
                        // =================================

                        const result =
                            await createUserWithEmailAndPassword(
                                auth,
                                email,
                                password
                            );


                        // =================================
                        // SAVE USER NAME
                        // =================================

                        await updateProfile(
                            result.user,
                            {
                                displayName: name
                            }
                        );


                        console.log(
                            "Registration:",
                            result.user
                        );


                        showRegisterMessage(
                            "Account created successfully!",
                            false
                        );


                        // =================================
                        // REGISTER → DASHBOARD
                        // =================================

                        setTimeout(
                            () => {

                                window.location.href =
                                    "dashboard.html";

                            },
                            700
                        );

                    }


                    catch (error) {

                        console.error(
                            "Registration Error:",
                            error
                        );


                        if (
                            error.code ===
                            "auth/email-already-in-use"
                        ) {

                            showRegisterMessage(
                                "This email is already registered."
                            );

                        }

                        else if (
                            error.code ===
                            "auth/weak-password"
                        ) {

                            showRegisterMessage(
                                "Password should be at least 6 characters."
                            );

                        }

                        else if (
                            error.code ===
                            "auth/invalid-email"
                        ) {

                            showRegisterMessage(
                                "Please enter a valid email."
                            );

                        }

                        else {

                            showRegisterMessage(
                                "Registration failed. Please try again."
                            );

                        }

                    }

                }
            );

        }


        // =================================================
        // GOOGLE REGISTRATION
        // =================================================

        if (googleRegisterBtn) {

            googleRegisterBtn.addEventListener(
                "click",
                async (e) => {

                    e.preventDefault();


                    try {

                        const result =
                            await signInWithPopup(
                                auth,
                                provider
                            );


                        const user =
                            result.user;


                        console.log(
                            "Google Registration:",
                            user
                        );


                        showRegisterMessage(
                            `Welcome ${
                                user.displayName ||
                                "User"
                            }!`,
                            false
                        );


                        // =================================
                        // REGISTER → DASHBOARD
                        // =================================

                        setTimeout(
                            () => {

                                window.location.href =
                                    "dashboard.html";

                            },
                            700
                        );

                    }


                    catch (error) {

                        console.error(
                            "Google Registration Error:",
                            error
                        );


                        showRegisterMessage(
                            "Google registration failed. Please try again."
                        );

                    }

                }
            );

        }

    }
);