// Global JavaScript
function searchModels() {

    const search =
        document.getElementById("homeSearch").value.trim();


    if (search === "") {

        alert("Please enter what you are looking for.");

        return;

    }


    localStorage.setItem(
        "searchQuery",
        search
    );


    window.location.href =
        "pages/marketplace.html";

}