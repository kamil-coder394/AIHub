// Search, filter and model listing logic
/* =====================================================
   AIHUB MARKETPLACE
   Search + Filter + Sort + Save
   ===================================================== */


let models = [];

let savedModels =
    JSON.parse(
        localStorage.getItem("savedModels")
    ) || [];


/* ================= LOAD MODELS ================= */

async function loadModels() {

    try {

        const response =
            await fetch("../data/models.json");


        models =
            await response.json();


        displayModels(models);

    }

    catch (error) {

        console.error(
            "Could not load models:",
            error
        );

    }

}


/* ================= DISPLAY MODELS ================= */

function displayModels(modelList) {

    const grid =
        document.getElementById(
            "modelGrid"
        );


    const noResults =
        document.getElementById(
            "noResults"
        );


    const resultCount =
        document.getElementById(
            "resultCount"
        );


    grid.innerHTML = "";


    resultCount.textContent =
        `${modelList.length} models found`;


    if (modelList.length === 0) {

        noResults.style.display =
            "block";

        return;

    }


    noResults.style.display =
        "none";


    modelList.forEach(
        model => {

            const isSaved =
                savedModels.includes(
                    model.id
                );


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "model-card";


            card.innerHTML = `

                <div class="model-top">

                    <div class="model-icon">
                        ${model.icon}
                    </div>

                    <button
                        class="save-btn
                        ${isSaved ? "saved" : ""}"
                        onclick="toggleSave(${model.id})">

                        ${isSaved ? "♥" : "♡"}

                    </button>

                </div>


                <h3>
                    ${model.name}
                </h3>


                <span class="model-tag">
                    ${model.category}
                </span>


                <p class="model-description">
                    ${model.description}
                </p>


                <div class="model-rating">

                    <span class="rating">
                        ⭐ ${model.rating}
                    </span>

                    <span class="trust">
                        🛡️ ${model.trustScore}/100
                    </span>

                </div>


                <div class="model-price">

                    <div>

                        <strong>
                            ₹${model.price}
                        </strong>

                        <small>
                            /month
                        </small>

                    </div>


                    <a
                        href="model-details.html?id=${model.id}"
                        class="view-btn">

                        View Model

                    </a>

                </div>

            `;


            grid.appendChild(card);

        }
    );

}


/* ================= FILTER MODELS ================= */

function filterModels() {

    const search =
        document
        .getElementById("searchInput")
        .value
        .toLowerCase();


    const category =
        document
        .getElementById("categoryFilter")
        .value;


    const price =
        Number(
            document
            .getElementById("priceFilter")
            .value
        );


    const rating =
        Number(
            document
            .getElementById("ratingFilter")
            .value
        );


    let filtered =
        models.filter(
            model => {

                const matchesSearch =

                    model.name
                    .toLowerCase()
                    .includes(search)

                    ||

                    model.description
                    .toLowerCase()
                    .includes(search)

                    ||

                    model.category
                    .toLowerCase()
                    .includes(search);


                const matchesCategory =

                    category === "all"

                    ||

                    model.category ===
                    category;


                const matchesPrice =
                    model.price <= price;


                const matchesRating =
                    model.rating >= rating;


                return (

                    matchesSearch &&

                    matchesCategory &&

                    matchesPrice &&

                    matchesRating

                );

            }
        );


    sortModels(filtered);

}


/* ================= SORT ================= */

function sortModels(modelList) {

    const sort =
        document
        .getElementById("sortFilter")
        .value;


    if (sort === "rating") {

        modelList.sort(
            (a, b) =>
                b.rating - a.rating
        );

    }


    if (sort === "price-low") {

        modelList.sort(
            (a, b) =>
                a.price - b.price
        );

    }


    if (sort === "price-high") {

        modelList.sort(
            (a, b) =>
                b.price - a.price
        );

    }


    if (sort === "trust") {

        modelList.sort(
            (a, b) =>
                b.trustScore -
                a.trustScore
        );

    }


    displayModels(modelList);

}


/* ================= SAVE MODEL ================= */

function toggleSave(id) {

    if (savedModels.includes(id)) {

        savedModels =
            savedModels.filter(
                modelId =>
                    modelId !== id
            );

    }

    else {

        savedModels.push(id);

    }


    localStorage.setItem(
        "savedModels",
        JSON.stringify(savedModels)
    );


    filterModels();

}


/* ================= EVENT LISTENERS ================= */

document
    .getElementById("searchInput")
    .addEventListener(
        "input",
        filterModels
    );


document
    .getElementById("categoryFilter")
    .addEventListener(
        "change",
        filterModels
    );


document
    .getElementById("priceFilter")
    .addEventListener(
        "change",
        filterModels
    );


document
    .getElementById("ratingFilter")
    .addEventListener(
        "change",
        filterModels
    );


document
    .getElementById("sortFilter")
    .addEventListener(
        "change",
        filterModels
    );


/* ================= CLEAR FILTERS ================= */

document
    .getElementById("clearFilters")
    .addEventListener(
        "click",
        () => {

            document
                .getElementById(
                    "searchInput"
                )
                .value = "";


            document
                .getElementById(
                    "categoryFilter"
                )
                .value = "all";


            document
                .getElementById(
                    "priceFilter"
                )
                .value = "999999";


            document
                .getElementById(
                    "ratingFilter"
                )
                .value = "0";


            document
                .getElementById(
                    "sortFilter"
                )
                .value = "rating";


            displayModels(models);

        }
    );


/* ================= START ================= */

loadModels();