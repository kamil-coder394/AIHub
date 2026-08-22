// Model comparison logic
/* =====================================================
   AIHUB MODEL COMPARISON
   ===================================================== */


async function loadComparison() {

    const area =
        document.getElementById(
            "compareArea"
        );


    const compareIds =
        JSON.parse(
            localStorage.getItem(
                "compareModels"
            )
        ) || [];


    /* ================= EMPTY ================= */

    if (compareIds.length === 0) {

        area.innerHTML = `

            <div class="empty-compare">

                <div class="compare-icon">
                    ⚖️
                </div>

                <h2>
                    No models selected
                </h2>

                <p>
                    Go to the marketplace and
                    select models to compare.
                </p>

                <br>

                <a
                    href="marketplace.html"
                    class="primary-btn">

                    Explore Marketplace

                </a>

            </div>

        `;

        return;

    }


    /* ================= LOAD DATA ================= */

    const response =
        await fetch("../data/models.json");


    const models =
        await response.json();


    const selected =
        models.filter(
            model =>
                compareIds.includes(
                    model.id
                )
        );


    /* ================= TABLE ================= */

    let html = `

        <div class="compare-table-wrapper">

            <table class="compare-table">

                <tr>

                    <th>
                        Feature
                    </th>

    `;


    selected.forEach(
        model => {

            html += `

                <th>

                    <div class="compare-icon">

                        ${model.icon}

                    </div>

                    <div class="compare-name">

                        ${model.name}

                    </div>

                </th>

            `;

        }
    );


    html += `

                </tr>

                <tr>

                    <td>
                        Category
                    </td>

    `;


    selected.forEach(
        model => {

            html += `

                <td>
                    ${model.category}
                </td>

            `;

        }
    );


    html += `

                </tr>

                <tr>

                    <td>
                        Monthly Price
                    </td>

    `;


    selected.forEach(
        model => {

            html += `

                <td>
                    ₹${model.price}
                </td>

            `;

        }
    );


    html += `

                </tr>

                <tr>

                    <td>
                        Rating
                    </td>

    `;


    selected.forEach(
        model => {

            html += `

                <td>
                    ⭐ ${model.rating}
                </td>

            `;

        }
    );


    html += `

                </tr>

                <tr>

                    <td>
                        Trust Score
                    </td>

    `;


    selected.forEach(
        model => {

            html += `

                <td>
                    🛡️ ${model.trustScore}/100
                </td>

            `;

        }
    );


    html += `

                </tr>

            </table>

        </div>


        <button
            class="clear-compare"
            id="clearCompare">

            Clear Comparison

        </button>

    `;


    area.innerHTML =
        html;


    document
        .getElementById(
            "clearCompare"
        )
        .addEventListener(
            "click",
            () => {

                localStorage.removeItem(
                    "compareModels"
                );

                loadComparison();

            }
        );

}


loadComparison();