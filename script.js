// Show Filter menu
function showFilter() {
    document.getElementById("filterContent").style.display = "block";
    document.getElementById("newContent").style.display = "none";
}

// Show Add New Article form
function showAddNew() {
    document.getElementById("newContent").style.display = "flex"; // must stay flex
    document.getElementById("filterContent").style.display = "none";
}

// Filter Articles
function filterArticles() {

    const showOpinion = document.getElementById("opinionCheckbox").checked;
    const showRecipe = document.getElementById("recipeCheckbox").checked;
    const showUpdate = document.getElementById("updateCheckbox").checked;

    const articles = document.querySelectorAll("#articleList article");

    articles.forEach(article => {

        if (
            (article.classList.contains("opinion") && showOpinion) ||
            (article.classList.contains("recipe") && showRecipe) ||
            (article.classList.contains("update") && showUpdate)
        ) {
            article.style.display = "block";
        } else {
            article.style.display = "none";
        }

    });
}

// Add New Article
function addNewArticle() {

    const title = document.getElementById("inputHeader").value;
    const text = document.getElementById("inputArticle").value;
    const type = document.querySelector('input[name="articleType"]:checked');

    if (!title || !text || !type) {
        alert("Please complete all fields.");
        return;
    }

    let articleClass = "";
    let markerText = "";

    if (type.id === "opinionRadio") {
        articleClass = "opinion";
        markerText = "Opinion";
    }
    else if (type.id === "recipeRadio") {
        articleClass = "recipe";
        markerText = "Recipe";
    }
    else if (type.id === "lifeRadio") {
        articleClass = "update";
        markerText = "Update";
    }

    const article = document.createElement("article");
    article.className = articleClass;

    article.innerHTML = `
        <span class="marker">${markerText}</span>
        <h2>${title}</h2>
        <p>${text}</p>
        <p><a href="moreDetails.html">Read more...</a></p>
    `;

    document.getElementById("articleList").prepend(article);

    // Clear form
    document.getElementById("inputHeader").value = "";
    document.getElementById("inputArticle").value = "";
    type.checked = false;

    document.getElementById("newContent").style.display = "none";
}
