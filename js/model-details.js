/* ================= MODEL DETAILS ================= */

async function loadModel() {

    const params =
        new URLSearchParams(
            window.location.search
        );


    const modelId =
        Number(
            params.get("id")
        );


    const response =
        await fetch("../data/models.json");


    const models =
        await response.json();


    const model =
        models.find(
            item =>
                item.id === modelId
        );


    const container =
        document.getElementById(
            "modelDetails"
        );


    if (!model) {

        container.innerHTML = `

            <div class="loading">

                <h2>
                    Model not found
                </h2>

                <a href="marketplace.html">
                    Return to Marketplace
                </a>

            </div>

        `;

        return;

    }


    container.innerHTML = `

        <div class="details-top">

            <div class="details-icon">

                ${model.icon}

            </div>


            <div class="details-info">

                <span class="category">

                    ${model.category}

                </span>


                <h1>

                    ${model.name}

                </h1>


                <p class="description">

                    ${model.description}

                </p>


                <div class="details-actions">

                    <button
                        class="primary-btn"
                        onclick="saveModel(${model.id})">

                        ❤️ Save Model

                    </button>


                    <button
                        class="compare-btn"
                        onclick="addToCompare(${model.id})">

                        ⚖️ Add to Compare

                    </button>

                </div>

            </div>

        </div>


        <div class="details-stats">

            <div class="stat">

                <span>
                    MONTHLY PRICE
                </span>

                <strong>
                    ₹${model.price}
                </strong>

            </div>


            <div class="stat">

                <span>
                    RATING
                </span>

                <strong>
                    ⭐ ${model.rating}
                </strong>

            </div>


            <div class="stat">

                <span>
                    TRUST SCORE
                </span>

                <strong>
                    🛡️ ${model.trustScore}/100
                </strong>

            </div>


            <div class="stat">

                <span>
                    CATEGORY
                </span>

                <strong>
                    ${model.category}
                </strong>

            </div>

        </div>


        <div>

            <h2>
                Why choose ${model.name}?
            </h2>

            <p class="description">

                This model is recommended by
                AIHub based on its rating,
                pricing and trust score.

                Use the AI Finder to determine
                whether it matches your specific
                requirements.

            </p>

        </div>

    `;

}


function saveModel(id) {

    let saved =
        JSON.parse(
            localStorage.getItem(
                "savedModels"
            )
        ) || [];


    if (!saved.includes(id)) {

        saved.push(id);

        localStorage.setItem(
            "savedModels",
            JSON.stringify(saved)
        );

        alert(
            "Model saved successfully!"
        );

    }

    else {

        alert(
            "Model is already saved."
        );

    }

}


function addToCompare(id) {

    let compare =
        JSON.parse(
            localStorage.getItem(
                "compareModels"
            )
        ) || [];


    if (
        compare.length >= 2
    ) {

        alert(
            "You can compare maximum 2 models."
        );

        return;

    }


    if (
        !compare.includes(id)
    ) {

        compare.push(id);

        localStorage.setItem(
            "compareModels",
            JSON.stringify(compare)
        );

        alert(
            "Model added to comparison!"
        );

    }


    window.location.href =
        "compare.html";

}


loadModel();