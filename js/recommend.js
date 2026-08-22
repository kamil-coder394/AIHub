/* =====================================================
   AIHUB SMART RECOMMENDATION ENGINE
   ===================================================== */


let models = [];


/* ================= LOAD MODELS ================= */

async function loadModels() {

    try {

        const response =
            await fetch("../data/models.json");


        models =
            await response.json();


    }

    catch (error) {

        console.error(
            "Model loading failed:",
            error
        );

    }

}


loadModels();


/* ================= FORM ================= */

const form =
    document.getElementById(
        "recommendForm"
    );


form.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        /* GET USER REQUIREMENTS */

        const useCase =
            document
            .getElementById("useCase")
            .value;


        const budget =
            Number(
                document
                .getElementById("budget")
                .value
            );


        const technicalLevel =
            document
            .getElementById("technicalLevel")
            .value;


        const performance =
            document
            .getElementById("performance")
            .value;


        const priority =
            document
            .getElementById("priority")
            .value;


        /* CALCULATE */

        const recommendations =
            calculateRecommendations(
                useCase,
                budget,
                technicalLevel,
                performance,
                priority
            );


        displayRecommendations(
            recommendations
        );

    }
);


/* =====================================================
   RECOMMENDATION ALGORITHM
   ===================================================== */

function calculateRecommendations(
    useCase,
    budget,
    technicalLevel,
    performance,
    priority
) {

    const results =
        models.map(
            model => {

                let score = 0;


                /* ================= CATEGORY ================= */

                if (
                    model.category ===
                    useCase
                ) {

                    score += 40;

                }


                /* ================= BUDGET ================= */

                if (
                    model.price <= budget
                ) {

                    score += 25;

                }

                else {

                    /*
                        Slight penalty if
                        model exceeds budget.
                    */

                    const difference =
                        model.price -
                        budget;


                    if (difference <= 500) {

                        score += 10;

                    }

                }


                /* ================= PERFORMANCE ================= */

                if (
                    performance === "high"
                ) {

                    if (
                        model.rating >= 4.8
                    ) {

                        score += 15;

                    }

                }

                else if (
                    performance === "medium"
                ) {

                    if (
                        model.rating >= 4.6
                    ) {

                        score += 12;

                    }

                }

                else {

                    score += 10;

                }


                /* ================= PRIORITY ================= */

                if (
                    priority === "price"
                ) {

                    if (
                        model.price <= 1000
                    ) {

                        score += 10;

                    }

                }


                if (
                    priority === "performance"
                ) {

                    score +=
                        model.rating * 2;

                }


                if (
                    priority === "trust"
                ) {

                    score +=
                        model.trustScore / 10;

                }


                if (
                    priority === "rating"
                ) {

                    score +=
                        model.rating * 2;

                }


                /* ================= TECHNICAL LEVEL ================= */

                if (
                    technicalLevel ===
                    "beginner"
                ) {

                    /*
                        Lower-priced models
                        are easier for beginners.
                    */

                    if (
                        model.price <= 1000
                    ) {

                        score += 5;

                    }

                }


                if (
                    technicalLevel ===
                    "intermediate"
                ) {

                    if (
                        model.rating >= 4.7
                    ) {

                        score += 5;

                    }

                }


                if (
                    technicalLevel ===
                    "advanced"
                ) {

                    if (
                        model.trustScore >= 92
                    ) {

                        score += 5;

                    }

                }


                return {

                    ...model,

                    score:
                        Math.min(
                            Math.round(score),
                            100
                        )

                };

            }
        );


    /* SORT */

    results.sort(
        (a, b) =>
            b.score - a.score
    );


    return results.slice(0, 3);

}


/* =====================================================
   DISPLAY RESULTS
   ===================================================== */

function displayRecommendations(
    recommendations
) {

    const resultsContainer =
        document.getElementById(
            "recommendationResults"
        );


    if (
        recommendations.length === 0
    ) {

        resultsContainer.innerHTML = `

            <div class="result-placeholder">

                <div class="big-icon">
                    😕
                </div>

                <h2>
                    No recommendation found
                </h2>

                <p>
                    Try increasing your budget
                    or changing your requirements.
                </p>

            </div>

        `;

        return;

    }


    let html = `

        <h2 class="recommendation-title">
            🎯 Recommended For You
        </h2>

    `;


    recommendations.forEach(
        (model, index) => {

            const best =
                index === 0;


            html += `

                <div class="
                    recommendation-card
                    ${best ? "best" : ""}
                ">

                    ${
                        best
                        ?
                        `<span class="best-badge">
                            🥇 Best Match
                        </span>`
                        :
                        ""
                    }


                    <div class="rec-top">

                        <div class="rec-icon">
                            ${model.icon}
                        </div>


                        <div>

                            <h3>
                                ${model.name}
                            </h3>

                            <span class="rec-category">
                                ${model.category}
                            </span>

                        </div>

                    </div>


                    <div class="score">

                        <div>
                            Match Score:
                            <strong>
                                ${model.score}%
                            </strong>
                        </div>


                        <div class="score-bar">

                            <div
                                class="score-fill"
                                style="
                                    width:
                                    ${model.score}%;
                                ">
                            </div>

                        </div>

                    </div>


                    <div class="rec-details">

                        <span>
                            💰 ₹${model.price}/month
                        </span>

                        <span>
                            ⭐ ${model.rating}
                        </span>

                        <span>
                            🛡️ ${model.trustScore}
                        </span>

                    </div>

                </div>

            `;

        }
    );


    resultsContainer.innerHTML =
        html;

}