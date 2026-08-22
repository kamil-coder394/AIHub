// =====================================================
// AIHUB - USER DASHBOARD
// =====================================================

import {
    auth,
    db
} from "./firebase.js";


import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";


import {
    doc,
    getDoc,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";


// =====================================================
// DOM
// =====================================================

const welcomeName =
    document.getElementById("welcomeName");

const navUserName =
    document.getElementById("navUserName");

const navUserPhoto =
    document.getElementById("navUserPhoto");

const profileName =
    document.getElementById("profileName");

const profileEmail =
    document.getElementById("profileEmail");

const profilePhoto =
    document.getElementById("profilePhoto");

const savedCount =
    document.getElementById("savedCount");

const compareCount =
    document.getElementById("compareCount");

const searchCount =
    document.getElementById("searchCount");

const matchScore =
    document.getElementById("matchScore");

const savedModelsArea =
    document.getElementById("savedModelsArea");

const recommendationArea =
    document.getElementById(
        "recommendationArea"
    );


// =====================================================
// AUTH STATE
// =====================================================

onAuthStateChanged(
    auth,
    async (user) => {

        // ---------------------------------------------
        // GUEST
        // ---------------------------------------------

        if (!user) {

            window.location.href =
                "login.html";

            return;

        }


        // ---------------------------------------------
        // USER
        // ---------------------------------------------

        console.log(
            "Dashboard user:",
            user
        );


        const name =
            user.displayName ||
            "AI Explorer";


        const email =
            user.email ||
            "";


        const photo =
            user.photoURL ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=211f45&color=ffffff`;


        // ---------------------------------------------
        // UPDATE UI
        // ---------------------------------------------

        welcomeName.textContent =
            name;


        navUserName.textContent =
            name;


        profileName.textContent =
            name;


        profileEmail.textContent =
            email;


        navUserPhoto.src =
            photo;


        profilePhoto.src =
            photo;


        // ---------------------------------------------
        // LOAD USER DATA
        // ---------------------------------------------

        await loadUserData(user);

    }
);


// =====================================================
// LOAD USER DATA
// =====================================================

async function loadUserData(user) {

    try {

        /*
         * User document:
         *
         * users/{uid}
         */

        const userRef =
            doc(
                db,
                "users",
                user.uid
            );


        const userSnapshot =
            await getDoc(userRef);


        if (userSnapshot.exists()) {

            const data =
                userSnapshot.data();


            savedCount.textContent =
                data.savedCount || 0;


            searchCount.textContent =
                data.searchCount || 0;


            matchScore.textContent =
                data.bestMatch
                    ? `${data.bestMatch}%`
                    : "--";

        }


        // ---------------------------------------------
        // LOCAL COMPARE DATA
        // ---------------------------------------------

        const compareModels =
            JSON.parse(
                localStorage.getItem(
                    "compareModels"
                )
            ) || [];


        compareCount.textContent =
            compareModels.length;


        // ---------------------------------------------
        // SAVED MODELS
        // ---------------------------------------------

        await loadSavedModels(user);


        // ---------------------------------------------
        // RECOMMENDATION
        // ---------------------------------------------

        await loadRecommendation(user);

    }

    catch (error) {

        console.error(
            "Dashboard data error:",
            error
        );

    }

}


// =====================================================
// SAVED MODELS
// =====================================================

async function loadSavedModels(user) {

    try {

        const savedRef =
            collection(
                db,
                "users",
                user.uid,
                "savedModels"
            );


        const snapshot =
            await getDocs(
                savedRef
            );


        if (snapshot.empty) {

            savedModelsArea.innerHTML = `

                <div class="dashboard-loading">

                    <p>
                        You haven't saved any AI models yet.
                    </p>

                    <a
                        href="marketplace.html"
                        class="primary-btn">

                        Explore AI Models

                    </a>

                </div>

            `;

            return;

        }


        savedModelsArea.innerHTML = "";


        snapshot.forEach(
            (docSnapshot) => {

                const model =
                    docSnapshot.data();


                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "saved-model";


                card.innerHTML = `

                    <div class="saved-model-icon">

                        ${model.icon || "🤖"}

                    </div>

                    <h3>

                        ${model.name || "AI Model"}

                    </h3>

                    <p>

                        ${model.category || "AI"}

                    </p>

                    <a
                        href="model-details.html?id=${model.id}">

                        View Model →

                    </a>

                `;


                savedModelsArea.appendChild(
                    card
                );

            }
        );

    }

    catch (error) {

        console.error(
            "Saved models error:",
            error
        );


        savedModelsArea.innerHTML = `

            <div class="dashboard-loading">

                Unable to load saved models.

            </div>

        `;

    }

}


// =====================================================
// RECOMMENDATION
// =====================================================

async function loadRecommendation(user) {

    try {

        const recommendationRef =
            doc(
                db,
                "users",
                user.uid,
                "preferences",
                "recommendation"
            );


        const snapshot =
            await getDoc(
                recommendationRef
            );


        if (!snapshot.exists()) {

            recommendationArea.innerHTML = `

                <div class="dashboard-loading">

                    <p>
                        Complete the AI Finder to get
                        personalized recommendations.
                    </p>

                    <a
                        href="recommend.html"
                        class="primary-btn">

                        Find My AI →

                    </a>

                </div>

            `;

            return;

        }


        const recommendation =
            snapshot.data();


        matchScore.textContent =
            recommendation.matchScore
                ? `${recommendation.matchScore}%`
                : "--";


        recommendationArea.innerHTML = `

            <div class="recommendation-item">

                <div class="recommendation-icon">

                    ${recommendation.icon || "🤖"}

                </div>


                <div class="recommendation-info">

                    <h3>

                        ${recommendation.name}

                    </h3>

                    <p>

                        ${recommendation.category || "AI Model"}

                    </p>


                    <div class="dashboard-actions">

                        <a
                            href="model-details.html?id=${recommendation.modelId}">

                            View Model →

                        </a>

                    </div>

                </div>


                <div class="match-badge">

                    ${recommendation.matchScore || 0}%
                    Match

                </div>

            </div>

        `;

    }

    catch (error) {

        console.error(
            "Recommendation error:",
            error
        );

    }

}


// =====================================================
// LOGOUT
// =====================================================

const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );


if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        async () => {

            try {

                await signOut(auth);


                window.location.href =
                    "../index.html";

            }

            catch (error) {

                console.error(
                    "Logout error:",
                    error
                );

                alert(
                    "Logout failed. Please try again."
                );

            }

        }
    );

}